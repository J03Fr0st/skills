# Design doc

Use these sections in this order. Keep each section as short as the feature allows; a section that does not apply says "Not applicable" and why in one line, so readers know it was considered.

1. **Summary.** The feature in two sentences: who it is for and what they can now do.
2. **Problem and evidence.** Who has the problem, on what occasion, what happens today, and the evidence with its grade (`observed`, `reported`, `assumed`) and links.
3. **Outcome.** The change in what users can do, as behaviour.
4. **Options considered.** Each option in a sentence with cost and trade-off, the chosen one, and why.
5. **User flow.** Entry points, then numbered steps to the confirmed outcome, with decision points.
6. **Screens and states.** One subsection per screen or panel: components used, then a table of states.
7. **Feedback, recovery, and words.** Feedback model per action, undo or confirmation for consequential actions, and the key labels and error messages.
8. **Accessibility.** The requirements for new controls.
9. **Permissions, data, and notifications.** Roles, data stored, shown, logged, or excluded, and messages sent.
10. **First release and non-goals.**
11. **Success measure.** Behaviour, how it is observed, proposed target, and guardrail.
12. **Acceptance criteria.** Numbered, observable, each able to fail.
13. **Risks and open questions.** Each question with an owner and a blocking flag.

## Worked fragment

This fragment shows the level of detail for sections 6 and 12 of a "scheduled report email" feature. It is an illustration, not a template to copy.

### Screen: Schedule report panel

Components: existing `Drawer`, `Select`, `TimePicker`; new `RecipientList`.

| State | Behaviour |
| --- | --- |
| Empty (no schedules) | Short explanation and a "Schedule this report" button; no empty table |
| Loading | Skeleton rows matching the table layout |
| Save pending | Button shows "Saving..." and is disabled; schedule appears only after the server confirms |
| Save failed | Inline error above the form: "Couldn't save the schedule. Check the recipients and try again." Form keeps its values |
| No permission | Panel hidden; report page shows "Ask an admin to schedule this report" |
| 50+ recipients | List collapses after 10 with "Show all 52" |
| Recipient outside the organisation | Warning before save: "2 recipients are outside Acme. They will receive the report data." |
| Two editors save at once | Second save sees "This schedule changed since you opened it" with the current version |

### Acceptance criteria

1. Given a schedule for Mondays at 09:00 in the owner's time zone, when Monday 09:00 arrives, each recipient receives one email with the report attached.
2. Given a member without the `reports:schedule` permission, when they open a report, no schedule control is shown.
3. Given a save that fails on the server, the form keeps every value the user entered and shows the error above the form.
