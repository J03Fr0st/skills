# Make setup explicit only for hard dependencies

Some workflows need project configuration to act correctly. Others benefit from optional context.

- **Hard dependency** — When publishing to an issue tracker or applying exact labels, check the project configuration first. If a required mapping is missing, ask for it before publishing.
- **Soft dependency** — For work such as `diagnosing-bugs`, `tdd`, or `codebase-design`, consult the project's glossary and relevant decision records when present. Continue without them if they are absent.
