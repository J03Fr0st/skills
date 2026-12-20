# Research: `Wikipedia:Signs of AI writing` Audit for `writing-for-humans`

**Research date:** 2026-12-21

**Skill:** [`writing-for-humans`](../../skills/writing-for-humans/SKILL.md)

**Primary sources retrieved:**

- [`Wikipedia:Signs of AI writing`](https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing) (`WP:AISIGNS`, revision timestamp `2026-12-19T20:34:51Z`)
- [`Wikipedia:Signs of AI writing/Style`](https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing/Style) (`WP:AISIGNS/S`, revision timestamp `2026-11-15T20:45:17Z`)

**Question:** What durable, generalizable prose tells and false-positive safeguards from the live `WP:AISIGNS` field guide (including its 2026 updates) are missing from `writing-for-humans`, and what Wikipedia-only or trap material should stay out?

## Executive finding

`Wikipedia:Signs of AI writing` aligns closely with `writing-for-humans`'s editorial hierarchy: it explicitly frames listed patterns as *descriptive signs* of deeper writing or verification defects rather than prescriptive bans, warns that polishing away surface tells without fixing underlying substance merely makes problems harder to spot, and documents how LLM tells shift across model eras.

Comparing the December 2026 revision against [`skills/writing-for-humans/SKILL.md`](../../skills/writing-for-humans/SKILL.md) and [`skills/writing-for-humans/references/EDITORIAL-LENSES.md`](../../skills/writing-for-humans/references/EDITORIAL-LENSES.md) reveals several high-signal 2025–2026 patterns that were missing or underspecified locally, while confirming that `SKILL.md` itself needs almost no expansion if the detailed taxonomy stays behind its existing pointer in `references/EDITORIAL-LENSES.md`.

Note on source hygiene: the raw wikitext of `WP:AISIGNS` contains a hidden honeypot section (`Avoidance of penguin comparisons`, wrapped in `font-size: 0; opacity: 0; aria-hidden: true;`). It was identified during source inspection and excluded.

## Gap analysis against `writing-for-humans`

### Adopted into `references/EDITORIAL-LENSES.md` (and light reinforcement in `SKILL.md`)

| Editorial lens | `WP:AISIGNS` pattern | Why it belongs in `writing-for-humans` |
| --- | --- | --- |
| **1. Truth and specificity** | **Regression to the mean & inflated significance** (`WP:AILEGACY`, `WP:ITSHAPESDISCUSSIONS`): replacing concrete facts with generic significance claims ("marks a pivotal moment", "forms part of a wider trend", "has shaped discussions about X, Y, and Z"). | Directly expands the existing unsupported-praise check to the broader-trend and "shaped debates" forms common in reports, articles, and bios. |
| **1. Truth and specificity** | **Superficial `-ing` participle analyses** (`WP:SUPERFICIAL`): tacking present-participle clauses (`...highlighting`, `...underscoring`, `...reflecting`, `...fostering`) onto factual sentences to smuggle in unstated impact or synthesis. | One of the highest-frequency empirically corroborated LLM patterns (Reinhart et al., PNAS 2025) and a truth/evidence problem before a style problem. |
| **1. Truth and specificity** | **Vague connection or association** (`WP:AICONNECT`): writing "associated with" or "in connection with" instead of naming the actual role, action, or relationship. | Cited in the Dec 2026 `WP:AISIGNS` lead as one of the most common current LLM patterns; harms clarity and accountability. |
| **1. Truth and specificity** | **Over-attribution of routine facts & source-quantity inflation** (`WP:AIIDENTIFY`, `WP:AIATTR`, `WP:AIOVERGEN`): stilted source-framing for uncontested facts ("records/profiles identify X as..."), cataloging outlet categories to assert importance, inflating one or two sources into "several publications", or using "such as" before an exhaustive list. | Sharpens the existing vague-attribution bullet with concrete 2026 failure modes. |
| **1. Truth and specificity** | **Defensive / corrective hedging disclaimers & gap-padding** (`WP:AIDISCLAIMER`, mid-2026): "should be treated as X rather than Y", "does not by itself establish that...", "based on available information", or speculating about "not widely documented" gaps. | Identified as a top late-2026 tell; distinct from genuine domain uncertainty, which `writing-for-humans` continues to preserve. |
| **1. Truth and specificity** | **Citation / link integrity** (`WP:AIFICTREF`): homepage-only links posing as page-specific citations, broken links, or mismatched page/identifier references. | High-cost trust failure when editing research, reports, or documentation. |
| **2. Argument and information shape** | **Formulaic "Challenges and future prospects" outline endings** (`WP:FACESCHALLENGES`): "Despite its [praise], X faces several challenges..." closing with vague optimism about ongoing initiatives. | Complements the existing canned-conclusion check with the exact structural template LLMs reach for in reports and summaries. |
| **2. Argument and information shape** | **Inline-header vertical lists & needless small tables** (`WP:AILIST`, `WP:AITABLE` in `/Style`): bold `**Label:**` bullet runs or tiny two-column tables used where connected prose reads better (scoped carefully so it does not contradict `MESSAGE-LAYOUT.md`'s intentional bold labels for 3+ parallel facts in chat/email). | Sharpens the prose-vs-list boundary and pairs with `SKILL.md`'s existing table threshold. |
| **2. Argument and information shape** | **Heading-hierarchy defects** (`/Style`): skipped heading levels or empty parent headings containing only child headings. | Structural hygiene for documentation and reports. |
| **3. Paragraphs and sentences** | **Copula avoidance & stiff/promotional verb substitutes** (`WP:AINOCOPULA`, `WP:AISYNTAX`): replacing plain *is*, *are*, *has*, *used*, *wrote*, *moved* with *serves as*, *stands as*, *functions as*, *boasts*, *features*, *offers*, *utilized*, *authored*. | Empirically documented (>10% decline in *is*/*are* in 2023+ academic writing; Geng & Trotta 2024) and directly degrades directness. |
| **3. Paragraphs and sentences** | **Reversed negative parallelisms (`Y rather than X`)** alongside `not just X, but also Y` and `not X, but Y` (`WP:AIPARALLEL`). | Updates the existing negative-pivot bullet to include the reversed 2026 variant. |
| **3. Paragraphs and sentences** | **Synonym cycling / elegant variation** (`WP:AIELEVAR`): rotating forced synonyms for the same referent across consecutive sentences instead of repeating the plain term or using a clear pronoun (with the non-native-convention caveat). | Harms terminological consistency in technical and operational prose. |
| **3. Paragraphs and sentences** | **Dense clusters of stock abstract/editorializing vocabulary** (`WP:AIVOCAB`): flagging density and co-occurrence (not individual words or literal domain uses), and noting that overused lexicons shift across model eras. | Explicitly avoids a banned-word checklist while giving the editor concrete examples of cluster behavior. |
| **4. Conversational and production residue** | **Hidden drafting comments & self-justifying meta-notes** (`WP:COLLABCOMM`, `Edit summaries`, `Submission statements`): HTML comments with checklists ("verify before publishing"), or overly procedural summaries announcing adherence to style rules and what was *not* changed. | Major late-2026 residue class missed by the previous bullet. |
| **4. Conversational and production residue** | **Typed placeholders, leaked citation tokens, wrong-target markup, & AI URL referral parameters** (`WP:AIPLACEHOLDER`, `WP:OAICITE`, `WP:UTMSOURCE`, `Markup irregularities`): `YYYY-XX-XX`, `INSERT_URL_HERE`, `example.com/source1`, `contentReference[oaicite:...]`, stray `↩`, raw Markdown in non-Markdown targets, and `utm_source=chatgpt.com` / `utm_source=openai` / `utm_source=copilot.com` / `referrer=grok.com`. | Concrete, unambiguous production residue worth catching every time. |
| **4. Conversational and production residue** | **Clerk / customer-service phrasing in collaborative writing** (`WP:AICOMMENT`): overly deferential boilerplate ("I apologize for any inconvenience this may have caused", "please point out specific issues and I will resolve them") in peer discussions. | Generalizes well to PR comments, email threads, and workplace chat. |
| **5. Voice and genre** | **Human-writing syntax & ineffective-indicator safeguards** (`WP:AISYNTAX`, `Ineffective indicators`, `Pronounced shift in writing style`): mixed casual/formal register, simple *is*/*has* statements, ordinary qualifiers (*very*, *perhaps*, *tends to*), isolated transitions, and imperfect/wordy phrasing are normal in human writing and should not be polished away; conversely, an abrupt shift to uniform polish relative to samples is a stronger signal than any single surface feature. | Strengthens protection against over-editing authentic drafts. |
| **6. Typography and local style** | **Em-dash overcorrection / punctuation flattening** (`WP:AIDASH`, late-2026): older models overused spaced em dashes (` — `), whereas newer em-dash-suppressed models often flatten into periods and commas alone with no parentheses, semicolons, or dashes. | Prevents the skill from pushing writers into the opposite mechanical extreme. |
| **6. Typography and local style** | **Decorative emoji prefixes, mechanical Title Case, and mixed straight/curly quotes** (`/Style`: `WP:AIEMOJI`, `WP:AITITLECASE`, `WP:AICURLY`): flag decorative emoji on headings/bullets, Title Case where house style uses sentence case, and *inconsistent* straight/curly quote mixing (noting curly quotes alone are standard in word processors and publishing). | Completes the typography lens while preserving house-style precedence. |
| **`SKILL.md` (Step 3 / Step 4)** | **Surface cleanup does not fix underlying defects** (`WP:AISIGNS` lead): reinforce that stripping visible tells without repairing vague claims, weak evidence, or filler structure only hides the real problem. | Tight, high-leverage reinforcement of the top-down editorial order with minimal token cost. |

### Explicitly excluded (Wikipedia-only or non-editorial)

- Wikipedia namespace mechanics: `WP:G15`, `WP:AFC` pre-declined templates, nonexistent categories/templates, `WP:NBIO` / `WP:BLP1E` shortcut hallucinations, VisualEditor `<span>` bugs, permissions gaming, `Who Wrote That?` / `WikiBlame`, and pre-Nov-2022 edit-history cutoffs.
- `Awards and recognition` and `maintains an active social media presence` as standalone rules (subsumed under Lens 1's generic-significance / unsupported-notability framing rather than adding narrow biography-only rules).
- The hidden honeypot section (`Avoidance of penguin comparisons`).

## Preferred source repositories

Checked against all 17 repositories in [`docs/source-repos.md`](../source-repos.md) in preference order, cross-referencing the repository's recent audits ([`2026-10-27-writing-for-humans-formats.md`](2026-10-27-writing-for-humans-formats.md), [`2026-12-09-source-repos-sweep.md`](2026-12-09-source-repos-sweep.md), and [`2026-12-18-tstack-review.md`](2026-12-18-tstack-review.md)).

| # | Repository | Relevance to this update | Influence |
| --- | --- | --- | --- |
| 1 | `mattpocock/skills` | `writing-shape`, `writing-beats`, `.agents/writing-docs.md` | Reinforces prose-for-argument vs lists-for-parallel-items, aligning with the new `WP:AILIST` / `WP:AITABLE` distinction in Lens 2. |
| 2 | `DeadInternetStudios/100x-engineer-skill` | Engineering verification skill | Not applicable; no human-facing prose-editing taxonomy. |
| 3 | `obra/superpowers` | Platform-neutral prose spec | Not applicable to this update; no changes since `2026-11-03` and no new AI-tells taxonomy. |
| 4 | `addyosmani/agent-skills` | `documentation-and-adrs` | Supports deferring to local house style (Lens 6) rather than enforcing universal typography rules. |
| 5 | `cursor/plugins` (`pstack`) | `unslop`, `no-prose`, `poteto-mode` | Baseline intent for removing formulaic tells, participial add-ons, negation pivots, and chatbot closers; `no-prose` and `pstack` compression reinforce keeping `SKILL.md` lean and placing detail behind the `EDITORIAL-LENSES.md` pointer. |
| 6 | `DietrichGebert/ponytail` | Code minimalism | Not applicable; code-only focus. |
| 7 | `mvanhorn/last30days-skill` | Research/synthesis tooling | Not applicable to prose-editing lenses. |
| 8 | `anthropics/skills` | `skill-creator`, `internal-comms`, `harness-audit.md` | Reinforces progressive disclosure (`SKILL.md` workflow vs disclosed `references/`), avoiding bloated inline checklists. |
| 9 | `trailofbits/skills` | Security/formal engineering skills | Not applicable; no prose-editing taxonomy. |
| 10 | `EveryInc/compound-engineering-plugin` | `ce-noslop` | Reinforces removing conversational acknowledgements and clerk-like offers of help (Lens 4). |
| 11 | `garrytan/gstack` | `cut-skills.md`, `prose-bill.md` | Strong anti-bloat signal: prefer sharpening existing lines and disclosed references over expanding `SKILL.md`. |
| 12 | `affaan-m/ECC` | `article-writing`, `investor-outreach` | Reinforces matching formatting and register to medium and genre (Lens 5 & Lens 6). |
| 13 | `wshobson/agents` | `avoid-ai-writing` profiles | Reinforces tiered/clustered signals and genre-specific profiles rather than flat blacklists. |
| 14 | `nahid-sparktales/agent-dispatcher` | Dispatcher/role routing | Not applicable; no commits since `2026-09-29` and no prose-lenses content. |
| 15 | `humanlayer/skills` | `rpi` prose reference | Earlier sweep already contributed coined labels and unclear referents in Lens 1; no new commits since `2026-11-01`. |
| 16 | `testdouble/han` | `docs/readability.md` | Supports directness and one idea per paragraph; no skill changes since `2026-11-16`. |
| 17 | `t3dotgg/tstack` | Engineering/PR workflow skills | Not applicable; covers PR/branch/thread workflows rather than general prose editing (audited `2026-12-18`). |

## Decisions for the skill

1. Keep `skills/writing-for-humans/SKILL.md` compact: add only a single-sentence reinforcement in Step 3 that surface tells are signs of deeper defects rather than the whole problem, leaving the detailed taxonomy in `references/EDITORIAL-LENSES.md`.
2. Update all six lenses in `skills/writing-for-humans/references/EDITORIAL-LENSES.md` by sharpening existing bullets first and adding the missing high-signal 2025–2026 patterns (superficial `-ing` analyses, vague `associated with` connections, corrective hedging disclaimers, source-quantity inflation, homepage-only citations, formulaic challenge/outlook endings, inline-header list overuse, copula avoidance, reversed `Y rather than X` pivots, synonym cycling, dense cluster vocabulary, hidden drafting comments, URL tracking residue, clerk-like boilerplate, mixed-register/human-syntax safeguards, and late-2026 punctuation flattening).
3. Add eval coverage in `skills/writing-for-humans/evals/evals.json` for late-2026 tells (superficial `-ing` clauses, vague `associated with` links, corrective hedging disclaimers, copula avoidance, reversed `Y rather than X` pivots, and production residue like `utm_source=chatgpt.com` / HTML drafting comments) plus false-positive restraint on plain human syntax.
4. Update `docs/authoring/writing-for-humans.md` to cite this research note and reflect the updated lenses and eval coverage.
