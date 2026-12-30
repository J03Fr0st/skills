# Preferred Source Repositories: December 21 Delta Sweep

## Freshness fingerprint

Retrieved 2026-12-21 through fresh clones of all 17 repositories in
[`docs/source-repos.md`](../source-repos.md), in preference order. The baseline is
the head recorded by the [2026-12-09 sweep](2026-12-09-source-repos-sweep.md), or by
the [2026-12-18 review](2026-12-18-tstack-review.md) for `tstack`. Head dates are as
committed, so a date can be ahead of the retrieval date in another time zone.

| # | Repository | Baseline | Head | Head date | Commits | Monitored paths |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | [`mattpocock/skills`](https://github.com/mattpocock/skills) | `9169c92c5e53` | `6634aff3416b` | 2026-12-19 | 22 | `skills/`, `docs/` |
| 2 | [`DeadInternetStudios/100x-engineer-skill`](https://github.com/DeadInternetStudios/100x-engineer-skill) | `cf97366ce586` | `da712c6837d1` | 2026-12-19 | 132 | `skills/`, `docs/` |
| 3 | [`obra/superpowers`](https://github.com/obra/superpowers) | `22f0b463e7a5` | `522986dabe61` | 2026-12-11 | 1 | `skills/`, `RELEASE-NOTES.md` |
| 4 | [`addyosmani/agent-skills`](https://github.com/addyosmani/agent-skills) | `57d90c8b288b` | `6d9652ef3c1d` | 2026-12-19 | 41 | `skills/`, `references/`, `evals/` |
| 5 | [`cursor/plugins`](https://github.com/cursor/plugins) | `faa9c56d0f80` | `6e5454d31229` | 2026-12-20 | 138 | `pstack/`, `third_party/` |
| 6 | [`DietrichGebert/ponytail`](https://github.com/DietrichGebert/ponytail) | `ebd8654c2c62` | `c01848810e99` | 2026-12-14 | 24 | `skills/`, `hooks/` |
| 7 | [`mvanhorn/last30days-skill`](https://github.com/mvanhorn/last30days-skill) | `7b4eb89f7497` | `d95277f2d684` | 2026-12-21 | 179 | `skills/last30days/` |
| 8 | [`anthropics/skills`](https://github.com/anthropics/skills) | `c82f95bc9d46` | `c82f95bc9d46` | 2026-12-04 | 0 | `skills/` |
| 9 | [`trailofbits/skills`](https://github.com/trailofbits/skills) | `149d7b21f406` | `c8b882174a4a` | 2026-12-10 | 1 | `plugins/` |
| 10 | [`EveryInc/compound-engineering-plugin`](https://github.com/EveryInc/compound-engineering-plugin) | `ae7c28d91644` | `033b13e3c335` | 2026-12-22 | 30 | `skills/`, `docs/solutions/` |
| 11 | [`garrytan/gstack`](https://github.com/garrytan/gstack) | `2457eab6ce7e` | `b473cb0e05b0` | 2026-12-21 | 287 | `*/SKILL.md.tmpl`, `docs/`, `ETHOS.md` |
| 12 | [`affaan-m/ECC`](https://github.com/affaan-m/ECC) | `4adeee6732a1` | `2cf567c031dc` | 2026-12-21 | 780 | `skills/` |
| 13 | [`wshobson/agents`](https://github.com/wshobson/agents) | `31c8c6b062bf` | `9b7e23a38c22` | 2026-12-21 | 22 | `plugins/` |
| 14 | [`nahid-sparktales/agent-dispatcher`](https://github.com/nahid-sparktales/agent-dispatcher) | `564c3f0e39d9` | `564c3f0e39d9` | 2026-09-29 | 0 | `skills/` |
| 15 | [`humanlayer/skills`](https://github.com/humanlayer/skills) | `4d69d20f6e9b` | `4d69d20f6e9b` | 2026-11-01 | 0 | `plugins/` |
| 16 | [`testdouble/han`](https://github.com/testdouble/han) | `46e5499d0769` | `46e5499d0769` | 2026-12-01 | 0 | repository root |
| 17 | [`t3dotgg/tstack`](https://github.com/t3dotgg/tstack) | `b4260d887cf2` | `b4260d887cf2` | 2026-12-13 | 0 | `skills/` |

`git diff <baseline>..<head> -- <paths>` reproduces each delta.

## Scope and conclusion

**Question:** What changed in the preferred repositories since the last sweep, and
which changes fix a real gap in the local skills?

**Conclusion:** Twelve of 17 repositories moved. No new skill is needed. Eighteen
existing skills get small corrections, and one gets a new on-demand reference. The
changes with the most consequence are:

1. `git-worktrees` no longer allows a never-committed file to be removed by any
   route before the user decides.
2. `diagnosing-bugs` can reconcile two reports that disagree on one metric.
3. `security-review` covers mass assignment, proxy trust, and path-root checks.
4. `accessibility-engineering` covers widgets, live regions, and structure.
5. `writing-for-agents` isolates evals better and gives a body limit that survives
   context compaction.

The anti-bloat rule from the previous sweep still applies: sharpen an existing line
or use a reference, and add nothing already covered locally.

## Evidence and dispositions

Upstream text is first-party evidence of what each project recommends, not proof that
the recommendation improves results. Every adopted item was compared with the current
local text first.

| Repository | Adopted | Not adopted, and why |
| --- | --- | --- |
| `mattpocock/skills` | Mock drift in `tdd` (`5bcbaba`); all facts looked up before `grilling` ends (`1fffdf0`) | Citing only opened URLs (`6227b3e`) is already in `research`. Removing report word caps (`665a2d0`) has no local counterpart. GitLab note commands (`6634aff`) are outside the GitHub-based PR skills |
| `100x-engineer-skill` | None | Mostly documentation, version bumps, tables of contents, and tool configuration |
| `obra/superpowers` 7.1.0 | Protection for never-committed files, start-commit check, task branch before the first edit, body size limit | Multi-repository worktree matching is too narrow. Path-scoped commits, transcript-as-data, and private terms in searches are already covered |
| `addyosmani/agent-skills` | Allowed-root `realpath` (`10dc43c`), field allowlist (`86cc31c`), proxy hop count (`f8e38fa`), ignored fixtures (`e0cd6d3`), refetch after optimistic updates (`b35bce3`), eval containment (`7577cb6`, `3ce6762`) | The Lighthouse tool note (`028038e`) is specific to one MCP server |
| `cursor/plugins` | None | `pstack` and the other first-party skill folders did not change. The commits touch vendor plugins and CI |
| `DietrichGebert/ponytail` | Values around every limit (`c11c373`) | The new task-to-PR skill overlaps `ship-it` and `babysit-pr` |
| `mvanhorn/last30days-skill` | None | Failed searches are already kept separate from empty ones in `research`. The rest is engine code |
| `anthropics/skills` | None | Unchanged |
| `trailofbits/skills` | None | One library-specific Python migration skill |
| `EveryInc/compound-engineering-plugin` | Rule audit verdicts and managed blocks (`0e9ed303`), single-batch eval arms (`391045f7`), proof from outside the gated run (`5a7d04cf`), linked plans (`b1c12a37`), attaching images after creation (`4855b993`), review-bot checks (`d440f0e1`) | Greenfield ideation overlaps `feature-design`. Windows temp-path handling is specific to its scripts |
| `garrytan/gstack` | User harm in the one-way-door test, failed checks as leads, no finding quotas (`d26318f5b`), stateful interleavings and virtual time (`890dfcdb8`), eval error accounting | The convergence rule (`32ece0318`) is already in `babysit-pr`. Merge-queue and complexity-removal skills depend on its own tooling |
| `affaan-m/ECC` | `metric-reconciliation`, adapted as a reference; image re-encoding, row versus column limits, `same-site` requests, `NOT RUN` scanners | A standalone metric skill would add permanent catalog cost for an occasional need, and its Python checker only verifies a sum |
| `wshobson/agents` | Widget and live-region checklist, "not verified" in worker reports (`ec7a90c`), judge repeatability versus correctness (`ab5755d`), compensation rules | Its framework-specific examples |
| `agent-dispatcher`, `humanlayer/skills`, `testdouble/han`, `tstack` | None | Unchanged |

One claim was checked outside the preferred repositories. Superpowers says Claude Code
cuts a re-attached skill to 20,000 characters after compaction. The
[Claude Code documentation](https://code.claude.com/docs/en/skills), retrieved
2026-12-21, states the limit as the first 5,000 tokens per skill, with 25,000 tokens
shared across skills. The local rule links the documented token limit and uses 20,000
characters as an approximation. All local `SKILL.md` files are below it; the largest
is `code-review`, at about 16,000.

Two upstream details were changed on adoption. The ECC worked example is replaced by a
simpler one, and its habit of declaring one definition canonical is replaced by leaving
that choice to the metric's owner.

## Limitations and evidence gaps

- For `gstack`, `ECC`, and `EveryInc`, the relevant skill, policy, and documentation
  changes were read, not every changed file.
- No paired behavioral evals were run. The five new eval scenarios are written but
  unscored, so no improvement in agent behavior is claimed.
- The accessibility items were not tested with a screen reader.

## Applied

- **Reference added:** `diagnosing-bugs/references/METRIC-RECONCILIATION.md`, with a
  matching trigger in the skill description.
- **Skills corrected:** `accessibility-engineering`, `babysit-pr`, `code-review`,
  `codebase-design`, `coding-standards`, `diagnosing-bugs`, `git-workflow`,
  `git-worktrees`, `grilling`, `implement`, `orchestrate`, `pr-description`,
  `pr-images`, `property-based-testing`, `security-review`, `tdd`,
  `verification-before-completion`, and `writing-for-agents`.
- **Eval scenarios added:** one each for `accessibility-engineering`,
  `diagnosing-bugs`, `git-worktrees`, `security-review`, and `tdd`.

## Next action

Run the five new scenarios against the previous versions before claiming a behavioral
gain. Start the next sweep from the heads in the table above.
