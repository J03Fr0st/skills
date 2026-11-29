---
"j03fr0st-skills": minor
---

`orchestrate` now keeps work with the root by default and delegates only for a fresh, discardable context (parallel work or context-heavy reading), an independent review or check, or a user or repository requirement. Slices are split by context rather than role, so chained steps that consume each other's output go to one worker; dependent workers receive artifacts ahead of reports; and the worker contract gains a shared return shape.
