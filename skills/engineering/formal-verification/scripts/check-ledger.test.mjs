import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { COLUMNS, LedgerError, checkLedger, contentHash, coveredPaths, parseArgs, parseLedger } from './check-ledger.mjs';

const SCRIPT = fileURLToPath(new URL('./check-ledger.mjs', import.meta.url));

function project() {
  const root = mkdtempSync(join(tmpdir(), 'ledger-test-'));
  mkdirSync(join(root, 'src'));
  mkdirSync(join(root, 'verify'));
  writeFileSync(join(root, 'src', 'refund.js'), 'export const refund = (s) => s;\n');
  writeFileSync(join(root, 'src', 'pay.js'), 'export const pay = (s) => s;\n');
  return { root, cleanup: () => rmSync(root, { recursive: true, force: true }) };
}

function row(values) {
  const base = {
    id: 'refund-never-exceeds-paid',
    kind: 'invariant',
    property: 'refunded never exceeds paid',
    covers: 'src/refund.js#refund',
    sync_ref: '',
    command: 'node verify/explicit-state-checker.mjs verify/refund.model.mjs --require-exhaustive',
    level: 'exhaustive',
    assumptions: 'single actor; amounts 0..3',
    red_evidence: 'removed the refund guard: invariant failed in 2 steps',
    status: 'holds',
    ...values,
  };
  return COLUMNS.map((c) => base[c]).join('\t');
}

function ledger(root, ...rows) {
  writeFileSync(join(root, 'verify', 'ledger.tsv'), [COLUMNS.join('\t'), ...rows].join('\n'));
}

const verdicts = (report) => Object.fromEntries(report.results.map((r) => [r.id, r.verdict]));

test('the content hash ignores line endings and covers order but not content or names', () => {
  const { root, cleanup } = project();
  try {
    const lf = contentHash(root, ['src/refund.js', 'src/pay.js']);
    assert.match(lf, /^sha256:[0-9a-f]{16}$/);
    assert.equal(contentHash(root, ['src/pay.js', 'src/refund.js']), lf);
    writeFileSync(join(root, 'src', 'refund.js'), 'export const refund = (s) => s;\r\n');
    assert.equal(contentHash(root, ['src/refund.js', 'src/pay.js']), lf);
    writeFileSync(join(root, 'src', 'refund.js'), 'export const refund = (s) => ({ ...s });\n');
    assert.notEqual(contentHash(root, ['src/refund.js', 'src/pay.js']), lf);
  } finally {
    cleanup();
  }
});

test('a synced row holds until its covered code changes, then reads stale', () => {
  const { root, cleanup } = project();
  try {
    ledger(root, row({ sync_ref: contentHash(root, ['src/refund.js']) }));
    assert.deepEqual(checkLedger(root, 'verify/ledger.tsv'), { ok: true, results: [{ id: 'refund-never-exceeds-paid', verdict: 'holds', issues: [] }] });
    writeFileSync(join(root, 'src', 'refund.js'), 'export const refund = (s, a) => ({ ...s, refunded: a });\n');
    const report = checkLedger(root, 'verify/ledger.tsv');
    assert.equal(report.ok, false);
    assert.equal(report.results[0].verdict, 'stale');
    assert.match(report.results[0].issues[0], /src\/refund\.js/);
  } finally {
    cleanup();
  }
});

test('missing red evidence, missing sync, missing files, and non-holds statuses need attention', () => {
  const { root, cleanup } = project();
  const hash = contentHash(root, ['src/refund.js']);
  try {
    ledger(root,
      row({ id: 'never-red', sync_ref: hash, red_evidence: '' }),
      row({ id: 'never-synced' }),
      row({ id: 'gone', covers: 'src/missing.js', sync_ref: hash }),
      row({ id: 'failing', sync_ref: hash, status: 'broken' }),
      row({ id: 'layout', kind: 'waiver', property: 'pure layout; nothing to state', covers: '', sync_ref: '', command: '', level: '', red_evidence: '', status: 'waived' }),
      row({ id: 'bad-waiver', sync_ref: hash, status: 'waived' }),
      row({ id: 'waiver-claims-holds', kind: 'waiver', property: 'static copy', level: '', status: 'holds' }));
    const report = checkLedger(root, 'verify/ledger.tsv');
    assert.equal(report.ok, false);
    assert.deepEqual(verdicts(report), { 'never-red': 'unproven', 'never-synced': 'invalid', gone: 'invalid', failing: 'broken', layout: 'waived', 'bad-waiver': 'invalid', 'waiver-claims-holds': 'invalid' });
  } finally {
    cleanup();
  }
});

test('a commit sync_ref is compared with git, including files added after the commit', () => {
  const { root, cleanup } = project();
  const git = (...args) => {
    const r = spawnSync('git', ['-c', 'user.email=t@example.com', '-c', 'user.name=t', '-c', 'commit.gpgsign=false', ...args], { cwd: root, encoding: 'utf8' });
    assert.equal(r.status, 0, r.stderr);
    return r.stdout.trim();
  };
  try {
    git('init', '-q');
    git('config', 'core.autocrlf', 'false');
    git('add', 'src');
    git('commit', '-q', '-m', 'init');
    const sha = git('rev-parse', 'HEAD');
    writeFileSync(join(root, 'src', 'audit.js'), 'export const audit = 1;\n');
    ledger(root,
      row({ id: 'synced', sync_ref: sha.slice(0, 12) }),
      row({ id: 'new-file', covers: 'src/refund.js, src/audit.js', sync_ref: sha }),
      row({ id: 'bad-ref', sync_ref: 'deadbeefdeadbeef' }));
    assert.deepEqual(verdicts(checkLedger(root, 'verify/ledger.tsv')), { synced: 'holds', 'new-file': 'stale', 'bad-ref': 'invalid' });
    writeFileSync(join(root, 'src', 'refund.js'), 'export const refund = () => null;\n');
    assert.equal(verdicts(checkLedger(root, 'verify/ledger.tsv')).synced, 'stale');
  } finally {
    cleanup();
  }
});

test('ledger parsing rejects a bad header, duplicate ids, and unknown values', () => {
  assert.throws(() => parseLedger('id\tkind\n'), /header is missing/);
  const header = COLUMNS.join('\t');
  assert.throws(() => parseLedger([header, row({}), row({})].join('\n')), /duplicate id/);
  assert.throws(() => parseLedger([header, row({ status: 'green' })].join('\n')), /status "green"/);
  assert.throws(() => parseLedger([header, row({ level: 'proven' })].join('\n')), /level "proven"/);
  assert.deepEqual(coveredPaths('src/a.js#refund; src/b.js, src/a.js#pay'), ['src/a.js', 'src/b.js']);
  assert.throws(() => parseArgs(['--fix']), LedgerError);
  assert.throws(() => parseArgs(['hash']), /at least one path/);
});

test('the command line exits 0 when fresh, 1 when a row needs attention, and 2 on a bad ledger', () => {
  const { root, cleanup } = project();
  const run = (...args) => spawnSync(process.execPath, [SCRIPT, '--root', root, ...args], { encoding: 'utf8' });
  try {
    const hash = spawnSync(process.execPath, [SCRIPT, 'hash', '--root', root, 'src/refund.js'], { encoding: 'utf8' });
    assert.equal(hash.status, 0, hash.stderr);
    ledger(root, row({ sync_ref: hash.stdout.trim() }));
    assert.equal(run().status, 0);
    ledger(root, row({ status: 'unchecked', sync_ref: hash.stdout.trim() }));
    const attention = run();
    assert.equal(attention.status, 1);
    assert.match(attention.stdout, /UNCHECKED/);
    assert.equal(run('--ledger', 'verify/absent.tsv').status, 2);
  } finally {
    cleanup();
  }
});
