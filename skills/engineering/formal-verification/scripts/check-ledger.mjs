#!/usr/bin/env node
// Read-only staleness check for a formal-verification ledger (verify/ledger.tsv).
//
//   node check-ledger.mjs [--ledger verify/ledger.tsv] [--root .] [--json]
//   node check-ledger.mjs hash [--root .] <path>...
//
// The first form reports every row that is not a fresh `holds` or a `waived` waiver:
// covered code changed since `sync_ref`, a missing file, no red evidence, or a status
// other than `holds`. It never edits the ledger; advance `sync_ref` only after the
// check has failed on a planted defect and passed again on the current code.
// The `hash` form prints a content hash to use as `sync_ref` (sha256:...).
// Exit codes: 0 every row is fresh, 1 some row needs attention, 2 usage or ledger error.
// Copy this file into the project alongside the ledger to run it in CI. Node 18+.
import { createHash } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

export const COLUMNS = ['id', 'kind', 'property', 'covers', 'sync_ref', 'command', 'level', 'assumptions', 'red_evidence', 'status'];
export const KINDS = ['state', 'transition', 'precondition', 'postcondition', 'invariant', 'liveness', 'seam', 'waiver'];
export const LEVELS = ['exhaustive', 'bounded', 'sampled'];
export const STATUSES = ['holds', 'stale', 'broken', 'unproven', 'unchecked', 'waived'];

export class LedgerError extends Error {}

export function parseLedger(text) {
  const lines = text.replace(/^\uFEFF/, '').split(/\r?\n/);
  const rows = [];
  let header;
  lines.forEach((line, index) => {
    if (!line.trim() || line.startsWith('#')) return;
    const cells = line.split('\t').map((c) => c.trim());
    if (!header) {
      const missing = COLUMNS.filter((c) => !cells.includes(c));
      if (missing.length) throw new LedgerError(`line ${index + 1}: header is missing ${missing.join(', ')}`);
      header = cells;
      return;
    }
    if (cells.length > header.length) throw new LedgerError(`line ${index + 1}: ${cells.length} cells but the header has ${header.length}; escape no tabs inside cells`);
    const row = Object.fromEntries(header.map((name, i) => [name, cells[i] ?? '']));
    row.line = index + 1;
    rows.push(row);
  });
  if (!header) throw new LedgerError('the ledger has no header row');
  const ids = new Set();
  for (const row of rows) {
    if (!row.id) throw new LedgerError(`line ${row.line}: empty id`);
    if (ids.has(row.id)) throw new LedgerError(`line ${row.line}: duplicate id ${row.id}`);
    ids.add(row.id);
    if (!KINDS.includes(row.kind)) throw new LedgerError(`line ${row.line}: kind "${row.kind}" is not one of ${KINDS.join(', ')}`);
    if (!STATUSES.includes(row.status)) throw new LedgerError(`line ${row.line}: status "${row.status}" is not one of ${STATUSES.join(', ')}`);
    if (row.kind !== 'waiver' && !LEVELS.includes(row.level)) throw new LedgerError(`line ${row.line}: level "${row.level}" is not one of ${LEVELS.join(', ')}`);
  }
  return rows;
}

// `src/a.ts#refund, src/b.ts` -> ['src/a.ts', 'src/b.ts']; a #fragment names a function inside the file.
export function coveredPaths(covers) {
  const paths = covers.split(/[,;]/).map((p) => p.trim().replace(/#.*$/, '').trim()).filter(Boolean);
  return [...new Set(paths)];
}

const posix = (path) => path.split(sep).join('/');

// Stable across checkouts: sorted relative paths, LF line endings, BOM stripped.
export function contentHash(root, paths) {
  const hash = createHash('sha256');
  for (const path of [...paths].map((p) => posix(relative(root, resolve(root, p)))).sort()) {
    const text = readFileSync(resolve(root, path)).toString('utf8').replace(/^\uFEFF/, '').replace(/\r\n/g, '\n');
    hash.update(`${path}\0${text}\0`);
  }
  return `sha256:${hash.digest('hex').slice(0, 16)}`;
}

function git(root, args) {
  return spawnSync('git', args, { cwd: root, encoding: 'utf8' });
}

// Returns the covered paths that differ from sync_ref, or throws when the ref cannot be read.
export function changedSince(root, ref, paths) {
  if (ref.startsWith('sha256:')) return contentHash(root, paths) === ref ? [] : paths;
  if (!/^[0-9a-f]{7,40}$/i.test(ref)) throw new LedgerError(`sync_ref "${ref}" is neither a sha256: content hash nor a commit SHA`);
  const exists = git(root, ['rev-parse', '--verify', '--quiet', `${ref}^{commit}`]);
  if (exists.status !== 0) throw new LedgerError(`sync_ref ${ref} is not a commit in this repository`);
  return paths.filter((path) => {
    const rel = `./${posix(path)}`;
    if (git(root, ['cat-file', '-e', `${ref}:${rel}`]).status !== 0) return true;
    const diff = git(root, ['diff', '--quiet', ref, '--', rel]);
    if (diff.status === 0) return false;
    if (diff.status === 1) return true;
    throw new LedgerError(`git diff failed for ${path}: ${diff.stderr.trim()}`);
  });
}

export function checkRow(root, row) {
  const issues = [];
  if (row.kind === 'waiver') {
    if (row.status !== 'waived') issues.push(`a waiver row must have status waived, not ${row.status}`);
    if (!row.property) issues.push('a waiver needs a reason in the property column');
    return { id: row.id, verdict: issues.length ? 'invalid' : 'waived', issues };
  }
  if (row.status === 'waived') {
    return { id: row.id, verdict: 'invalid', issues: ['only rows of kind waiver can be waived'] };
  }
  const paths = coveredPaths(row.covers);
  if (!paths.length) issues.push('covers names no files');
  const missing = paths.filter((p) => !existsSync(resolve(root, p)));
  if (missing.length) issues.push(`covered files are missing: ${missing.join(', ')}`);
  if (!row.command) issues.push('no rerun command');
  let changed = [];
  if (!row.sync_ref) issues.push('no sync_ref; the check was never synced to the code');
  else if (paths.length && !missing.length) {
    try {
      changed = changedSince(root, row.sync_ref, paths);
    } catch (error) {
      if (!(error instanceof LedgerError)) throw error;
      issues.push(error.message);
    }
  }
  if (changed.length) issues.push(`covered code changed since ${row.sync_ref}: ${changed.join(', ')}`);
  if (!row.red_evidence) issues.push('no red evidence; the check has never been seen to fail');
  let verdict = row.status;
  if (row.status === 'holds') {
    if (changed.length) verdict = 'stale';
    else if (!row.red_evidence) verdict = 'unproven';
    else if (issues.length) verdict = 'invalid';
  } else if (row.status === 'stale' && !changed.length && !issues.length) {
    issues.push('marked stale; read the diff, re-prove red, and sync before calling it holds');
  }
  return { id: row.id, verdict, issues };
}

export function checkLedger(root, ledgerPath) {
  const rows = parseLedger(readFileSync(resolve(root, ledgerPath), 'utf8'));
  const results = rows.map((row) => checkRow(root, row));
  return { ok: results.every((r) => r.verdict === 'holds' || r.verdict === 'waived'), results };
}

export function format(report) {
  const lines = report.results.map((r) => `${r.verdict.toUpperCase().padEnd(9)} ${r.id}${r.issues.length ? `\n          ${r.issues.join('\n          ')}` : ''}`);
  const attention = report.results.filter((r) => r.verdict !== 'holds' && r.verdict !== 'waived').length;
  lines.push(report.ok ? `${report.results.length} rows fresh` : `${attention} of ${report.results.length} rows need attention`);
  return lines.join('\n');
}

export function parseArgs(argv) {
  const options = { command: 'check', ledger: 'verify/ledger.tsv', root: '.', json: false, paths: [] };
  const args = [...argv];
  if (args[0] === 'hash') { options.command = 'hash'; args.shift(); }
  while (args.length) {
    const arg = args.shift();
    if (arg === '--json') options.json = true;
    else if (arg === '--ledger' || arg === '--root') {
      if (!args.length) throw new LedgerError(`${arg} needs a value`);
      options[arg.slice(2)] = args.shift();
    } else if (arg.startsWith('--')) throw new LedgerError(`unknown option ${arg}`);
    else if (options.command === 'hash') options.paths.push(arg);
    else throw new LedgerError(`unexpected argument ${arg}`);
  }
  if (options.command === 'hash' && !options.paths.length) throw new LedgerError('hash needs at least one path');
  return options;
}

export function main(argv = process.argv.slice(2)) {
  try {
    const options = parseArgs(argv);
    const root = resolve(options.root);
    if (options.command === 'hash') {
      process.stdout.write(`${contentHash(root, options.paths)}\n`);
      return 0;
    }
    const report = checkLedger(root, options.ledger);
    process.stdout.write(`${options.json ? JSON.stringify(report, null, 2) : format(report)}\n`);
    return report.ok ? 0 : 1;
  } catch (error) {
    if (!(error instanceof LedgerError) && error?.code !== 'ENOENT') throw error;
    process.stderr.write(`check-ledger: ${error.message}\n`);
    return 2;
  }
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  process.exitCode = main();
}
