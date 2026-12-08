import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { ModelError, canonical, check, format } from './explicit-state-checker.mjs';

const CHECKER = fileURLToPath(new URL('./explicit-state-checker.mjs', import.meta.url));

function refuse() {
  throw new Error('refused');
}

const order = {
  pay: (s, amount) => {
    if (s.status !== 'open' || !Number.isInteger(amount) || amount <= 0 || s.paid + amount > s.total) refuse();
    const paid = s.paid + amount;
    return { ...s, paid, status: paid === s.total ? 'paid' : 'open' };
  },
  ship: (s) => (s.status === 'paid' ? { ...s, status: 'shipped' } : refuse()),
  cancel: (s) => (s.status === 'open' && s.paid === 0 ? { ...s, status: 'cancelled' } : refuse()),
};

function orderSpec(impl = {}, extra = {}) {
  const code = { ...order, ...impl };
  return {
    name: 'order',
    init: { status: 'open', total: 3, paid: 0 },
    refuses: 'throw',
    actions: {
      pay: {
        params: [0, -1, 0.5, 1, 2, 4],
        pre: (s, a) => s.status === 'open' && Number.isInteger(a) && a > 0 && s.paid + a <= s.total,
        apply: code.pay,
        post: {
          paid: (b, a, x) => a.paid === b.paid + x,
          status: (b, a) => a.status === (a.paid === a.total ? 'paid' : 'open'),
          total: (b, a) => a.total === b.total,
        },
      },
      ship: { pre: (s) => s.status === 'paid', apply: code.ship, post: { status: (b, a) => a.status === 'shipped', paid: (b, a) => a.paid === b.paid } },
      cancel: { pre: (s) => s.status === 'open' && s.paid === 0, apply: code.cancel, post: { status: (b, a) => a.status === 'cancelled', paid: (b, a) => a.paid === b.paid } },
    },
    invariants: { paidWithinTotal: (s) => s.paid >= 0 && s.paid <= s.total },
    terminal: (s) => s.status === 'shipped' || s.status === 'cancelled',
    liveness: { settles: { from: (s) => s.status === 'open', to: (s) => s.status === 'shipped' || s.status === 'cancelled' } },
    ...extra,
  };
}

const names = (result) => result.violations.map((v) => v.name);
const violation = (result, name) => result.violations.find((v) => v.name === name);

test('a correct model is exhaustive and its liveness holds', () => {
  const result = check(orderSpec());
  assert.equal(result.ok, true, format(result));
  assert.equal(result.level, 'exhaustive');
  assert.equal(result.states, 6);
  assert.deepEqual(result.liveness, [{ name: 'settles', fairness: 'strong', result: 'holds' }]);
  assert.deepEqual(result.warnings, []);
});

test('code that accepts a forbidden value is a guard violation with the shortest steps', () => {
  const pay = (s, amount) => {
    if (s.status !== 'open' || amount <= 0 || s.paid + amount > s.total) refuse();
    const paid = s.paid + amount;
    return { ...s, paid, status: paid === s.total ? 'paid' : 'open' };
  };
  const result = check(orderSpec({ pay }));
  assert.equal(result.ok, false);
  assert.deepEqual(violation(result, 'guard:pay').steps, ['pay(0.5)']);
  assert.ok(result.offModelStates > 0);
});

test('a silent no-op fails a throw refusal contract, and a throw fails an unchanged contract', () => {
  const ship = (s) => (s.status === 'paid' ? { ...s, status: 'shipped' } : s);
  assert.ok(names(check(orderSpec({ ship }))).includes('refusal:ship'));
  const strict = orderSpec();
  strict.actions.ship.refuses = 'unchanged';
  assert.ok(names(check(strict)).includes('refusal:ship'));
});

test('a wrong write is caught by the postcondition that pins the field', () => {
  const pay = (s, amount) => ({ ...order.pay(s, amount), status: 'paid' });
  const result = check(orderSpec({ pay }));
  assert.deepEqual(violation(result, 'post:pay:status').steps, ['pay(1)']);
});

test('an invariant failure is reported with the shortest steps, and a hit limit makes the run bounded', () => {
  const pay = (s, amount) => {
    if (s.status !== 'open' || amount <= 0) refuse();
    return { ...s, paid: s.paid + amount };
  };
  const spec = orderSpec({ pay }, { limits: { maxStates: 50 } });
  spec.actions.pay.params = [1, 4];
  spec.actions.pay.pre = (s, a) => s.status === 'open' && a > 0;
  spec.actions.pay.post = {};
  const result = check(spec);
  assert.deepEqual(violation(result, 'invariant:paidWithinTotal').steps, ['pay(4)']);
  assert.equal(result.level, 'bounded');
  assert.deepEqual(result.bounds, ['maxStates']);
  assert.equal(result.liveness[0].result, 'not decided (bounded)');
});

test('a depth limit stops exploration and makes the run bounded', () => {
  const counter = (limits) => check({
    init: { n: 0 },
    refuses: 'throw',
    limits,
    actions: { inc: { pre: (s) => s.n < 5, apply: (s) => (s.n < 5 ? { n: s.n + 1 } : refuse()) } },
    terminal: (s) => s.n === 5,
  });
  const shallow = counter({ maxDepth: 2 });
  assert.equal(shallow.level, 'bounded');
  assert.deepEqual(shallow.bounds, ['maxDepth']);
  assert.equal(shallow.states, 3);
  assert.equal(counter({ maxDepth: 5 }).level, 'exhaustive');
});

test('liveness fails when one branch reaches the goal and another enters a trap', () => {
  const step = (from, to) => ({ pre: (s) => s.at === from, apply: (s) => (s.at === from ? { at: to } : refuse()) });
  const result = check({
    init: { at: 'start' },
    refuses: 'throw',
    actions: { finish: step('start', 'done'), stall: step('start', 'trap'), spin: step('trap', 'trap') },
    terminal: (s) => s.at === 'done',
    liveness: { finishes: { from: (s) => s.at === 'start', to: (s) => s.at === 'done' } },
  });
  assert.equal(result.liveness[0].result, 'violated');
  assert.deepEqual(violation(result, 'liveness:finishes').steps, ['stall()']);
});

test('without fairness a loop that can avoid the goal forever is a violation', () => {
  const step = (from, to) => ({ pre: (s) => s.at === from, apply: (s) => (s.at === from ? { at: to } : refuse()) });
  const spec = (fairness) => ({
    init: { at: 'a' },
    refuses: 'throw',
    actions: { away: step('a', 'c'), back: step('c', 'a'), finish: step('a', 'done') },
    terminal: (s) => s.at === 'done',
    liveness: { finishes: { from: (s) => s.at === 'a', to: (s) => s.at === 'done', fairness } },
  });
  assert.equal(check(spec('strong')).liveness[0].result, 'holds');
  assert.equal(check(spec('none')).liveness[0].result, 'violated');
});

test('a transition that mutates its input is flagged', () => {
  const pay = (s, amount) => {
    const next = order.pay(s, amount);
    s.paid = next.paid;
    return next;
  };
  assert.ok(names(check(orderSpec({ pay }))).includes('mutates-input:pay'));
});

test('an action never enabled and a deadlock are reported', () => {
  const spec = orderSpec();
  spec.actions.refund = { params: [1], pre: () => false, apply: refuse };
  spec.terminal = (s) => s.status === 'shipped';
  const result = check(spec);
  assert.ok(names(result).includes('never-enabled:refund'));
  assert.deepEqual(violation(result, 'deadlock').steps, ['cancel()']);
});

test('an invalid model is a ModelError, not a pass', () => {
  const noReturn = orderSpec();
  noReturn.actions.ship.pre = (s) => { s.status === 'paid'; };
  assert.throws(() => check(noReturn), ModelError);
  const noRefusal = orderSpec();
  delete noRefusal.refuses;
  assert.throws(() => check(noRefusal), /refuses/);
  assert.throws(() => check(orderSpec({}, { limits: { maxStates: Number('1O') } })), /maxStates/);
});

test('canonical keys ignore key order and reject non-data values', () => {
  assert.equal(canonical({ b: 1, a: [true, null] }), canonical({ a: [true, null], b: 1 }));
  assert.throws(() => canonical({ a: NaN }), ModelError);
  assert.throws(() => canonical({ a: new Map() }), ModelError);
  assert.throws(() => canonical({ a: undefined }), ModelError);
});

test('the command line exits 0, 1, or 2 by outcome', () => {
  const dir = mkdtempSync(join(tmpdir(), 'checker-test-'));
  try {
    const model = (body) => {
      const path = join(dir, `m${Math.random().toString(36).slice(2)}.mjs`);
      writeFileSync(path, body);
      return path;
    };
    const counter = (max) => `export default { init: { n: 0 }, refuses: 'throw', limits: { maxStates: 5 },
      actions: { inc: { pre: (s) => s.n < ${max}, apply: (s) => { if (s.n >= ${max}) throw new Error('no'); return { n: s.n + 1 }; } } },
      terminal: (s) => s.n === ${max} };`;
    const run = (...args) => spawnSync(process.execPath, [CHECKER, ...args], { encoding: 'utf8' });
    const small = run(model(counter(3)), '--require-exhaustive');
    assert.equal(small.status, 0, small.stdout + small.stderr);
    assert.match(small.stdout, /PASS {2}model: exhaustive, 4 states/);
    assert.equal(run(model(counter(10))).status, 0);
    assert.equal(run(model(counter(10)), '--require-exhaustive').status, 1);
    assert.equal(run(model('export default { actions: {} };')).status, 2);
    assert.equal(run(model('export default {')).status, 2);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});
