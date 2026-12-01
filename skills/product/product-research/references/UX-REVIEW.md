# UX review

Use this branch to judge an interface or a plan against UX practice: the user's own product, a competitor's flow, a prototype, or a feature plan. Read the section that matches what exists.

## An interface that exists

1. **Render it.** Use a browser or the running app when available. Source code is not the interface. With only screenshots or code, mark the review partial and list the lenses below you could not apply.
2. **State the purpose.** Name the primary task, who does it, and how often. Keep a short log of each context question as answered (cite where), assumed (state the assumption), or open.
3. **Walk the primary task end to end** as that user, with realistic data volume. Note every hesitation, guess, backtrack, and re-read. These are the raw findings.
4. **Pass the lenses in order**, so structural problems surface before cosmetic ones:
   - **Hierarchy**: what matters most reads first; nothing unimportant shouts.
   - **Language**: labels say what happens, in the user's words; no jargon or ambiguous verbs.
   - **Affordance and feedback**: clickable things look clickable and every action acknowledges itself. Consequential actions (payments, medication, sends, deletes) show as pending until the system confirms them; optimistic success with rollback suits only low-stakes, reversible actions.
   - **States**: empty, loading, error, zero results, partial permission, very long content, offline. Reach each you can and list the ones you could not.
   - **Control and recovery**: cancel, back, undo, and confirmation or undo on destructive actions; errors recoverable without losing work.
   - **Density and scan**: the eye finds one item among many.
   - **Accessibility basics**: text contrast of at least 4.5:1, visible focus, keyboard reach for every action, targets of at least 24 by 24 CSS pixels, labelled controls. A WCAG conformance audit is separate work; name it rather than implying it.
   - **Consistency**: with the rest of the product and with platform conventions.
5. **Cross-check** against Nielsen's ten usability heuristics and add any finding the lenses missed.
6. **Write each finding in four parts**: where it is, what the user does wrong or slowly because of it, the evidence (screenshot, quoted string, state reached), and one concrete fix. A note without a user consequence goes in a separate "taste, not defect" list.
7. **Rank by user cost multiplied by frequency**, never by ease of fix, and band the list: blocks the task, costs time or confidence, polish.

For competitor flows, run the same task on each product and compare steps, time to first value, and where each one hesitates. Mark what to copy or avoid as inference.

Report the findings; changing the interface is separate, authorized work.

## A plan or prototype

- **Problem first.** Check that the problem is validated; if not, run the customer evidence branch or name the gap.
- **Fidelity matches the question.** A sketch answers navigation questions, a clickable prototype answers multi-step flows, and code answers performance-sensitive interactions. For an interaction with no precedent in the product, propose two or three competing low-fidelity options before committing.
- **States per screen.** List empty, loading, error, success, and partial states, and the feedback model for each action (pending or optimistic, per the rule above).
- **Accessibility baseline.** Name the basics above as design requirements, not later fixes.
- **Success measure.** Say what behaviour will show the feature works and how it will be observed.
- **Discovery cadence.** Recommend at least one customer touchpoint a week, involving product, design, and engineering, while the feature is built.

**Complete when:** for an interface, the task was walked, every lens was passed or named as not passed, each finding has four parts, and findings are ranked and banded; for a plan, the problem status, fidelity choice, states, accessibility baseline, and success measure are all stated.
