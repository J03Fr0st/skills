# Measured Claims

Use this before reporting or acting on a number you measured: a speedup, a
regression, a throughput or latency figure, or an eval score. A run that went
wrong still prints a plausible number. Failed requests, a cache that skipped the
work, code that never ran, a side left on default settings, and run-to-run noise
all produce results that look fine.

## Before running

- Write the claim you expect to make, in the words you would report: "export is
  30% faster at p50 on the 60k-row dataset". The checks below test that
  sentence.
- Write the decision each possible result would lead to. If every result leads
  to the same action, the measurement changes nothing: do not run it. Measure
  the unchanged baseline at least twice to establish the **baseline spread
  floor**, and treat any gain inside that spread as `inconclusive` (lowering a
  threshold never overrides measured spread).
- Read the measurement script. Note what it times, what it counts, and what it
  ignores.
- Check machine load and core count. Always compare **within one interleaved
  run** (A/B, B/A) rather than against an earlier hour's or day's baseline, so
  both sides share the same load and environment noise.

## The checks

1. **Limiter.** Ask "why not twice as good?" and name what bounds the result: a
   core, a lock, the disk, the network, or the load generator itself. Take it
   from a profile or system counters in a run you do not report, then map it to
   source. A guess from reading code is not a limiter.
2. **Tuning parity.** Run every side the way production runs it: release build,
   production flags, pools, batching, cache warmth, versions, and data. One side
   on defaults compares configurations, not implementations.
3. **Physical limits.** Compare the result with disk, network, and CPU capacity,
   and the time saved with the time the changed piece took. Removing a piece
   that takes 10% of the run can save at most about 10%. A result past a limit
   measured something else.
4. **Errors.** Count failures and non-success responses, and check outputs are
   correct, not just present. Rejections are often fast; timeouts are slow.
5. **Repeatability & evidence-tiered numbers.** Run each side at least five
   times, alternating A and B. Report the median and range. A gap smaller than
   the run-to-run spread is no measurable difference. Label numbers strictly by
   provenance (`timed` for direct measurements, `estimated` for extrapolations,
   or relative buckets `largest/medium/small` for code reads — never make
   estimates look measured), quote percentiles only when sample size supports
   them (never p99 from 50 samples), and label un-evaled speedups `"quality not
   checked"`.
6. **Relevance.** Next to a micro result, measure the end-to-end path a user
   waits on and report the micro result as a share of it.
7. **The work happened.** Confirm the work ran inside the timed region: the
   request arrived, the rows were written, the result was used. Unconsumed lazy
   values, unawaited promises, and timeouts all time nothing.

For a quick ballpark the user asked for, one run is enough, but still apply
checks 4 and 7 and say it was one run. A choice between options is never a
ballpark.

For an eval score, ask the same of the trials: did every trial do the task,
does the gap hold across trials and models, and does the scenario matter. Four
more checks apply to evals:

- **A baseline arm.** Run each model once with no skill or prompt variant
  loaded, on the same inputs, so a gain is measured against nothing as well as
  against the other variant.
- **A checked judge.** A model judge comes from a different model family than
  every arm, is checked against hand-labelled outputs and two calibration
  controls (a known-degraded pair the intact side must win, and an identical
  pair that must tie) before its scores count, and sees anonymised labels, never
  the arm's name or model.
- **Order-swap blinding and leak scrubbing.** Judge every pair in both orders
  (A/B and B/A); count a pair decisive only when both orders pick the same side,
  and report the flip rate. Scrub arm names, skill names, and self-identifying
  markers (such as mode banners or "UNREVIEWED" labels) from judged files and
  rendered output so the judge cannot unblind the pair.
- **A planted zero.** Any count the results may report as zero, such as
  "no regressions", needs a fixture that holds at least one case, shown to be
  found.
- **Frozen terms, holdout hygiene, and honest denominators.** Write the pass
  bar, arms, and stop rules before the first scored run. Changing them
  afterwards starts a new eval. Separate hard constraints from aggregate scores;
  never accept an optimizing agent's self-score as acceptance evidence; once
  acceptance cases inform tuning, treat them as dev evidence and validate on
  fresh holdout cases. Never stop early because one side is ahead; keep failed
  runs, ties, and order flips in the reported denominator.

## Report

Lead with the measured outcome (`faster`, `slower`, `no measurable difference`, or `inconclusive`) and map it to the receipt verdict in `../SKILL.md`: `VERIFIED` only when the claimed effect holds above the noise floor with all checks satisfied, `NOT VERIFIED` when the measurement contradicts the claim, and `INCONCLUSIVE` when the limiter is unnamed, a side ran untuned, or checks 4 or 7 could not be done. Give the number with its unit, run count, range, and limiter (and for judged/optimization gains, state the triad: `cleared_spread`, `runs` per side, and `confirmed_by` — `measurement`, `judge_checked_against_user_labels`, or explicitly `"confirmed only by an unvalidated judge"`), for example "p50 41 ms to 33 ms, median of 7 runs per side, range 32 to 35 ms, bound by JSON parsing on one core", and name any gap.
