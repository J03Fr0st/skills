#!/usr/bin/env node
// Dependency-free explicit-state model checker for the formal-verification skill.
//
// It runs the project's real pure functions from an initial state, visits every
// reachable state breadth-first, and reports the shortest step sequence for each
// violation. Copy this file into the project (for example
// verify/explicit-state-checker.mjs) so the team can rerun a check without the
// skill installed. Requires Node 18 or newer.
//
//   node explicit-state-checker.mjs <model.mjs> [--require-exhaustive] [--json]
//
// The model module default-exports a spec; see references/MODEL-STRENGTH-AND-MUTATION.md.
// Exit codes: 0 no violations, 1 violations (or bounded with --require-exhaustive),
// 2 the model itself is invalid.
import { resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

export const DEFAULT_LIMITS = Object.freeze({ maxStates: 100_000, maxDepth: Infinity, maxOffModel: 1_000 });
const REFUSALS = ['throw', 'unchanged'];
const FAIRNESS = ['strong', 'none'];

export class ModelError extends Error {}

// Plain JSON-like data with sorted keys, so equal states share one key.
export function canonical(value, path = 'state') {
  if (value === null) return 'null';
  switch (typeof value) {
    case 'boolean':
      return value ? 'true' : 'false';
    case 'string':
      return JSON.stringify(value);
    case 'number':
      if (!Number.isFinite(value)) throw new ModelError(`${path} is ${value}; states must hold finite numbers`);
      return Object.is(value, -0) ? '0' : JSON.stringify(value);
    case 'object': {
      if (Array.isArray(value)) return `[${value.map((v, i) => canonical(v, `${path}[${i}]`)).join(',')}]`;
      const proto = Object.getPrototypeOf(value);
      if (proto !== Object.prototype && proto !== null) {
        throw new ModelError(`${path} is a ${value.constructor?.name ?? 'non-plain object'}; use plain objects, arrays, strings, finite numbers, booleans, and null`);
      }
      const keys = Object.keys(value).sort();
      return `{${keys.map((k) => `${JSON.stringify(k)}:${canonical(value[k], `${path}.${k}`)}`).join(',')}}`;
    }
    default:
      throw new ModelError(`${path} is ${typeof value}; states must be JSON-like data`);
  }
}

const clone = (key) => JSON.parse(key);
const label = (action, param) => `${action}(${param === undefined ? '' : JSON.stringify(param)})`;

function limit(name, value, { min, infinite }) {
  if (infinite && value === Infinity) return value;
  if (!Number.isSafeInteger(value) || value < min) {
    throw new ModelError(`limits.${name} must be an integer >= ${min}${infinite ? ' or Infinity' : ''}; got ${String(value)}`);
  }
  return value;
}

function fn(value, what) {
  if (typeof value !== 'function') throw new ModelError(`${what} must be a function`);
  return value;
}

function namedFns(value, what) {
  if (value === undefined) return [];
  if (value === null || typeof value !== 'object' || Array.isArray(value)) {
    throw new ModelError(`${what} must be an object of named functions`);
  }
  return Object.entries(value).map(([name, f]) => [name, fn(f, `${what}.${name}`)]);
}

export function normalizeSpec(spec) {
  if (!spec || typeof spec !== 'object') throw new ModelError('the model must export a spec object');
  const limits = { ...DEFAULT_LIMITS, ...(spec.limits ?? {}) };
  const actions = Object.entries(spec.actions ?? {}).map(([name, a]) => {
    if (!a || typeof a !== 'object') throw new ModelError(`actions.${name} must be an object`);
    const refuses = a.refuses ?? spec.refuses;
    if (!REFUSALS.includes(refuses)) {
      throw new ModelError(`actions.${name}.refuses (or spec.refuses) must be 'throw' or 'unchanged'; an unstated refusal lets a silent no-op pass`);
    }
    if (a.params !== undefined && (!Array.isArray(a.params) || a.params.length === 0)) {
      throw new ModelError(`actions.${name}.params must be a non-empty array`);
    }
    const params = a.params ?? [undefined];
    params.forEach((p, i) => { if (p !== undefined) canonical(p, `actions.${name}.params[${i}]`); });
    return { name, params, refuses, pre: fn(a.pre, `actions.${name}.pre`), apply: fn(a.apply, `actions.${name}.apply`), post: namedFns(a.post, `actions.${name}.post`) };
  });
  if (actions.length === 0) throw new ModelError('spec.actions must define at least one action');
  const liveness = Object.entries(spec.liveness ?? {}).map(([name, l]) => {
    const fairness = l.fairness ?? 'strong';
    if (!FAIRNESS.includes(fairness)) throw new ModelError(`liveness.${name}.fairness must be 'strong' or 'none'`);
    return { name, fairness, from: fn(l.from, `liveness.${name}.from`), to: fn(l.to, `liveness.${name}.to`) };
  });
  return {
    name: spec.name ?? 'model',
    init: typeof spec.init === 'function' ? spec.init : () => spec.init,
    actions,
    invariants: namedFns(spec.invariants, 'invariants'),
    terminal: spec.terminal === undefined ? () => false : fn(spec.terminal, 'terminal'),
    liveness,
    limits: {
      maxStates: limit('maxStates', limits.maxStates, { min: 1 }),
      maxDepth: limit('maxDepth', limits.maxDepth, { min: 0, infinite: true }),
      maxOffModel: limit('maxOffModel', limits.maxOffModel, { min: 0 }),
    },
  };
}

// A predicate must return a boolean: a forgotten `return` must not read as a pass.
function test(predicate, what, args) {
  const result = predicate(...args);
  if (typeof result !== 'boolean') {
    throw new ModelError(`${what} returned ${result === undefined ? 'undefined' : typeof result}; predicates must return true or false`);
  }
  return result;
}

export function check(rawSpec) {
  const spec = normalizeSpec(rawSpec);
  const nodes = new Map(); // node id -> { key, depth, parent, step, off }
  const queue = [];
  const violations = new Map();
  const warnings = [];
  const edges = new Map(); // on-model id -> Set of on-model successor ids
  const enabledActions = new Set();
  let onModel = 0;
  let offModel = 0;
  let transitions = 0;
  let maxDepthSeen = 0;
  const bounds = new Set();

  const steps = (id) => {
    const out = [];
    for (let n = nodes.get(id); n && n.step; n = nodes.get(n.parent)) out.push(n.step);
    return out.reverse();
  };

  const violate = (name, message, id, extraStep) => {
    const existing = violations.get(name);
    if (existing) { existing.count++; return; }
    const trace = id === undefined ? [] : steps(id);
    if (extraStep) trace.push(extraStep);
    violations.set(name, { name, message, steps: trace, count: 1 });
  };

  const guarded = (what, id, extraStep, run) => {
    try {
      return run();
    } catch (error) {
      if (error instanceof ModelError) throw error;
      violate(`threw:${what}`, `${what} threw: ${error?.message ?? error}`, id, extraStep);
      return undefined;
    }
  };

  const keyOf = (value, what, id, step) => {
    try {
      return canonical(value);
    } catch (error) {
      if (!(error instanceof ModelError)) throw error;
      violate(`unserializable:${what}`, `${what} returned an invalid state: ${error.message}`, id, step);
      return undefined;
    }
  };

  const add = (key, parent, step, depth, off) => {
    const id = off ? `off:${key}` : key;
    if (nodes.has(id)) return id;
    if (off) {
      if (offModel >= spec.limits.maxOffModel) { bounds.add('maxOffModel'); return undefined; }
      offModel++;
    } else {
      if (depth > spec.limits.maxDepth) { bounds.add('maxDepth'); return undefined; }
      if (onModel >= spec.limits.maxStates) { bounds.add('maxStates'); return undefined; }
      onModel++;
      maxDepthSeen = Math.max(maxDepthSeen, depth);
    }
    nodes.set(id, { key, depth, parent, step, off });
    for (const [name, invariant] of spec.invariants) {
      const holds = guarded(`invariant ${name}`, id, undefined, () => test(invariant, `invariants.${name}`, [clone(key)]));
      if (holds === false) {
        violate(`invariant:${name}`, off ? `invariant ${name} fails after a step the precondition forbids` : `invariant ${name} fails`, id);
      }
    }
    queue.push(id);
    return id;
  };

  const initKey = keyOf(guarded('init', undefined, undefined, () => spec.init()), 'init');
  if (initKey === undefined) {
    return finish();
  }
  add(initKey, null, null, 0, false);

  for (let head = 0; head < queue.length; head++) {
    const id = queue[head];
    const node = nodes.get(id);
    let anyEnabled = false;
    for (const action of spec.actions) {
      const enabled = action.params.map((p) => guarded(`${action.name} pre`, id, label(action.name, p),
        () => test(action.pre, `actions.${action.name}.pre`, [clone(node.key), p])) === true);
      const actionEnabled = enabled.some(Boolean);
      if (actionEnabled) anyEnabled = true;
      if (actionEnabled && !node.off) enabledActions.add(action.name);

      action.params.forEach((param, i) => {
        const step = label(action.name, param);
        // Off-model states only follow allowed steps so invariants can show the harm.
        if (node.off && !enabled[i]) return;
        const before = clone(node.key);
        let out;
        let threw;
        try { out = action.apply(before, param); } catch (error) { threw = error; }
        transitions++;
        if (keyOf(before, `${action.name} input`, id, step) !== node.key) {
          violate(`mutates-input:${action.name}`, `${action.name} changed the state it was given; transitions must return a new state`, id, step);
        }
        if (enabled[i]) {
          if (threw) {
            if (!node.off) violate(`enabled-threw:${action.name}`, `${action.name} threw although its precondition allows it: ${threw?.message ?? threw}`, id, step);
            return;
          }
          const outKey = keyOf(out, action.name, id, step);
          if (outKey === undefined) return;
          if (!node.off) {
            for (const [clause, post] of action.post) {
              const holds = guarded(`${action.name} post ${clause}`, id, step,
                () => test(post, `actions.${action.name}.post.${clause}`, [clone(node.key), clone(outKey), param]));
              if (holds === false) violate(`post:${action.name}:${clause}`, `postcondition ${clause} fails after ${action.name}`, id, step);
            }
          }
          const next = add(outKey, id, step, node.depth + 1, node.off);
          if (next !== undefined && !node.off) {
            if (!edges.has(id)) edges.set(id, new Set());
            edges.get(id).add(next);
          }
          return;
        }
        if (threw) {
          if (action.refuses === 'unchanged') {
            violate(`refusal:${action.name}`, `${action.name} threw on a refused step, but its contract says refusals leave the state unchanged`, id, step);
          }
          return;
        }
        const outKey = keyOf(out, action.name, id, step);
        if (outKey === undefined) return;
        if (outKey === node.key) {
          if (action.refuses === 'throw') {
            violate(`refusal:${action.name}`, `${action.name} returned the state unchanged on a refused step, but its contract says refusals throw`, id, step);
          }
          return;
        }
        violate(`guard:${action.name}`, `${action.name} accepted a step its precondition forbids`, id, step);
        add(outKey, id, step, node.depth + 1, true);
      });
    }
    if (!node.off && !anyEnabled) {
      const isTerminal = guarded('terminal', id, undefined, () => test(spec.terminal, 'terminal', [clone(node.key)]));
      if (isTerminal === false) violate('deadlock', 'a non-terminal state has no enabled step', id);
    }
  }

  return finish();

  function finish() {
    const level = bounds.size ? 'bounded' : 'exhaustive';
    if (initKey !== undefined) {
      for (const action of spec.actions) {
        if (!enabledActions.has(action.name)) {
          const message = `${action.name} is never enabled in any reachable state, so the model checks nothing about it`;
          if (level === 'exhaustive') violate(`never-enabled:${action.name}`, message);
          else warnings.push(`${message} within the bound`);
        }
      }
    }
    const liveness = spec.liveness.map((l) => (level === 'exhaustive' && initKey !== undefined
      ? checkLiveness(l)
      : { name: l.name, fairness: l.fairness, result: 'not decided (bounded)' }));
    return {
      name: spec.name,
      ok: violations.size === 0,
      level,
      bounds: [...bounds],
      states: onModel,
      offModelStates: offModel,
      transitions,
      depth: maxDepthSeen,
      violations: [...violations.values()],
      warnings,
      liveness,
    };
  }

  function checkLiveness(l) {
    const ids = [...nodes.keys()].filter((id) => !nodes.get(id).off);
    const is = (pred, id, what) => guarded(what, id, undefined, () => test(pred, what, [clone(nodes.get(id).key)])) === true;
    const isTo = new Set(ids.filter((id) => is(l.to, id, `liveness.${l.name}.to`)));
    const reverse = new Map();
    for (const [from, tos] of edges) for (const to of tos) {
      if (!reverse.has(to)) reverse.set(to, []);
      reverse.get(to).push(from);
    }
    const canReach = new Set(isTo);
    for (const work = [...isTo]; work.length;) {
      for (const p of reverse.get(work.pop()) ?? []) if (!canReach.has(p)) { canReach.add(p); work.push(p); }
    }
    // States reachable from a `from` state along paths that avoid `to`.
    const avoiding = [];
    const seen = new Set();
    for (const id of ids) {
      if (!isTo.has(id) && is(l.from, id, `liveness.${l.name}.from`)) { seen.add(id); avoiding.push(id); }
    }
    for (let i = 0; i < avoiding.length; i++) {
      for (const next of edges.get(avoiding[i]) ?? []) {
        if (!isTo.has(next) && !seen.has(next)) { seen.add(next); avoiding.push(next); }
      }
    }
    const trap = avoiding.find((id) => !canReach.has(id));
    if (trap !== undefined) {
      violate(`liveness:${l.name}`, `liveness ${l.name}: a reachable state can no longer reach the goal (a terminal state or trap)`, trap);
      return { name: l.name, fairness: l.fairness, result: 'violated' };
    }
    if (l.fairness === 'none') {
      // Peel off states with no predecessor inside the set; whatever remains lies on a cycle.
      const indegree = new Map(avoiding.map((id) => [id, 0]));
      for (const id of avoiding) for (const next of edges.get(id) ?? []) if (indegree.has(next)) indegree.set(next, indegree.get(next) + 1);
      const work = avoiding.filter((id) => indegree.get(id) === 0);
      while (work.length) {
        const id = work.pop();
        indegree.delete(id);
        for (const next of edges.get(id) ?? []) {
          if (!indegree.has(next)) continue;
          indegree.set(next, indegree.get(next) - 1);
          if (indegree.get(next) === 0) work.push(next);
        }
      }
      const loop = avoiding.find((id) => indegree.has(id));
      if (loop !== undefined) {
        violate(`liveness:${l.name}`, `liveness ${l.name}: without fairness, an execution can loop forever among states that avoid the goal`, loop);
        return { name: l.name, fairness: l.fairness, result: 'violated' };
      }
    }
    return { name: l.name, fairness: l.fairness, result: 'holds' };
  }
}

export function format(result) {
  const lines = [
    `${result.ok ? 'PASS' : 'FAIL'}  ${result.name}: ${result.level}${result.bounds.length ? ` (hit ${result.bounds.join(', ')})` : ''}, ${result.states} states, ${result.transitions} transitions, depth ${result.depth}${result.offModelStates ? `, ${result.offModelStates} off-model states` : ''}`,
  ];
  for (const v of result.violations) {
    lines.push(`  ${v.name}: ${v.message}${v.count > 1 ? ` (${v.count} times)` : ''}`);
    if (v.steps.length) lines.push(`    steps: ${v.steps.join(', ')}`);
  }
  for (const l of result.liveness) lines.push(`  liveness ${l.name} (${l.fairness} fairness): ${l.result}`);
  for (const w of result.warnings) lines.push(`  warning: ${w}`);
  return lines.join('\n');
}

export async function main(argv = process.argv.slice(2)) {
  const flags = new Set(argv.filter((a) => a.startsWith('--')));
  const files = argv.filter((a) => !a.startsWith('--'));
  const unknown = [...flags].filter((f) => f !== '--json' && f !== '--require-exhaustive');
  if (files.length !== 1 || unknown.length) {
    process.stderr.write('usage: explicit-state-checker.mjs <model.mjs> [--require-exhaustive] [--json]\n');
    return 2;
  }
  let mod;
  try {
    mod = await import(pathToFileURL(resolve(files[0])).href);
  } catch (error) {
    process.stderr.write(`model error: could not load ${files[0]}: ${error?.message ?? error}\n`);
    return 2;
  }
  let result;
  try {
    result = check(mod.default ?? mod.model);
  } catch (error) {
    if (!(error instanceof ModelError)) throw error;
    process.stderr.write(`model error: ${error.message}\n`);
    return 2;
  }
  process.stdout.write(`${flags.has('--json') ? JSON.stringify(result, null, 2) : format(result)}\n`);
  if (!result.ok) return 1;
  return flags.has('--require-exhaustive') && result.level !== 'exhaustive' ? 1 : 0;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  process.exitCode = await main();
}
