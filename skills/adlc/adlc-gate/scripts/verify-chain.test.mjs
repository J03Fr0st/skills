import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { contentHash } from './content-hash.mjs';
import { verifyChain } from './verify-chain.mjs';

const TABLE = '\n| Stage | Decision | Approver | Date | Reviewed revision | Conditions / reasons |\n| --- | --- | --- | --- | --- | --- |\n';

function approve(stage, body, decision = 'approved') {
  const hash = contentHash(body);
  return {
    hash,
    text: body.replace('status: draft', `status: ${decision}`) + TABLE +
      `| ${stage} | ${decision} | Jane (owner) | 2026-11-21 | ${hash} | none |\n`,
  };
}

test('verifyChain accepts a complete approved intent -> spec -> plan -> progress chain', (t) => {
  const dir = mkdtempSync(join(tmpdir(), 'adlc-chain-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));

  const intent = approve('intent', '---\nadlc: intent\nslug: demo\nstatus: draft\n---\n\n# Intent\n\nShip X.\n\n## Approvals\n');
  writeFileSync(join(dir, 'intent.md'), intent.text);

  const spec = approve('spec', `---\nadlc: spec\nslug: demo\nsource: intent.md@${intent.hash}\nstatus: draft\n---\n\n# Spec\n\nAC-001.\n\n## Approvals\n`);
  writeFileSync(join(dir, 'spec.md'), spec.text);

  const plan = approve('plan', `---\nadlc: plan\nslug: demo\nsource: spec.md@${spec.hash}\nstatus: draft\n---\n\n# Plan\n\nS1.\n\n## Approvals\n`);
  writeFileSync(join(dir, 'plan.md'), plan.text);

  writeFileSync(join(dir, 'progress.md'), `---\nadlc: progress\nslug: demo\nplan: plan.md@${plan.hash}\n---\n\n# Progress\n`);

  const result = verifyChain(dir);
  assert.equal(result.ok, true, result.issues.join('; '));
  assert.equal(result.stages.intent.approved, true);
  assert.equal(result.stages.spec.approved, true);
  assert.equal(result.stages.plan.approved, true);
  assert.equal(result.progress.valid, true);
});

test('verifyChain flags edited approved content and stale downstream source hashes', (t) => {
  const dir = mkdtempSync(join(tmpdir(), 'adlc-chain-stale-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));

  const intent = approve('intent', '---\nadlc: intent\nslug: demo\nstatus: draft\n---\n\n# Intent\n\nShip X.\n\n## Approvals\n');
  writeFileSync(join(dir, 'intent.md'), intent.text.replace('Ship X.', 'Ship Y.'));

  const spec = approve('spec', `---\nadlc: spec\nslug: demo\nsource: intent.md@${intent.hash}\nstatus: draft\n---\n\n# Spec\n\nAC-001.\n\n## Approvals\n`);
  writeFileSync(join(dir, 'spec.md'), spec.text);

  const result = verifyChain(dir);
  assert.equal(result.ok, false);
  assert.ok(result.issues.some((m) => m.includes('intent.md') && m.includes('differs from current hash')));
  assert.ok(result.issues.some((m) => m.includes('spec.md') && m.includes('stale')));
});

function workItem(t) {
  const dir = mkdtempSync(join(tmpdir(), 'adlc-plan-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  return dir;
}

function combined(workflow, source = '') {
  return approve('plan', '---\nadlc: plan\nslug: demo\nworkflow: ' + workflow + '\n' + source +
    'status: draft\n---\nOutcome and AC-1.\n## Approvals\n');
}

test('standard review binds the whole plan and rejects edits or mixed artifacts', (t) => {
  const dir = workItem(t);
  const file = join(dir, 'plan.md');
  const plan = combined('standard');
  writeFileSync(file, plan.text);
  assert.equal(verifyChain(dir).stages.plan.approved, true);
  writeFileSync(file, plan.text.replace('AC-1', 'AC-2'));
  assert.equal(verifyChain(dir).stages.plan.approved, false);
  writeFileSync(file, plan.text);
  writeFileSync(join(dir, 'spec.md'), '---\nstatus: draft\n---\n');
  assert.equal(verifyChain(dir).stages.plan.approved, false);
});

test('complex plan requires a current approved intent and no separate spec', (t) => {
  const dir = workItem(t);
  const intent = approve('intent', '---\nadlc: intent\nslug: demo\nworkflow: complex\nstatus: draft\n---\nOutcome\n## Approvals\n');
  const plan = combined('complex', 'source: intent.md@' + intent.hash + '\n');
  writeFileSync(join(dir, 'plan.md'), plan.text);
  assert.equal(verifyChain(dir).ok, false);
  writeFileSync(join(dir, 'intent.md'), intent.text);
  assert.equal(verifyChain(dir).stages.plan.approved, true);
  writeFileSync(join(dir, 'intent.md'), intent.text.replace('Outcome', 'Changed'));
  assert.equal(verifyChain(dir).stages.plan.approved, false);
});

test('a matching hash cannot bind a complex plan to another work item', (t) => {
  const dir = workItem(t);
  const intent = approve('intent', '---\nadlc: intent\nslug: demo\nworkflow: complex\nstatus: draft\n---\nOutcome\n## Approvals\n');
  writeFileSync(join(dir, 'intent.md'), intent.text);
  const plan = combined('complex', 'source: ../other/intent.md@' + intent.hash + '\n');
  writeFileSync(join(dir, 'plan.md'), plan.text);
  assert.equal(verifyChain(dir).stages.plan.approved, false, 'source must name the reviewed sibling intent');
});

test('combined artifacts require an unambiguous workflow and work item', (t) => {
  const dir = workItem(t);
  for (const fields of ['workflow: standard', 'slug: demo\nworkflow: strict\nworkflow: standard']) {
    const plan = approve('plan', `---\nadlc: plan\n${fields}\nstatus: draft\n---\nAC-1.\n## Approvals\n`);
    writeFileSync(join(dir, 'plan.md'), plan.text);
    assert.equal(verifyChain(dir).ok, false, fields);
  }
});

test('unknown and strict workflows cannot skip the spec', (t) => {
  const dir = workItem(t);
  for (const mode of ['strict', 'typo']) {
    writeFileSync(join(dir, 'plan.md'), combined(mode).text);
    assert.equal(verifyChain(dir).stages.plan.approved, false);
  }
});

test('a conditional approval needs a condition even with approved frontmatter', (t) => {
  const dir = workItem(t);
  const file = join(dir, 'plan.md');
  const text = combined('standard').text.replace('| approved |', '| approved-with-conditions |');
  writeFileSync(file, text);
  assert.equal(verifyChain(dir).stages.plan.approved, false);
  writeFileSync(file, text.replace('| none |', '| C1 Jane to verify exports before S2 |'));
  assert.equal(verifyChain(dir).stages.plan.approved, true);
});

test('a draft can be consistent without granting approval', (t) => {
  const dir = workItem(t);
  writeFileSync(join(dir, 'plan.md'), '---\nadlc: plan\nslug: demo\nworkflow: standard\nstatus: draft\n---\n## Approvals\n');
  const result = verifyChain(dir);
  assert.equal(result.ok, true);
  assert.equal(result.stages.plan.approved, false);
});
