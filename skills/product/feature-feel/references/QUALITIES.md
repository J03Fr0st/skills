# The six qualities

For each quality: what good looks like, what to observe, and the usual causes. Numbers are starting points from general research and practice. The product's own conventions and a person's reaction outrank them.

## Immediate

The feature answers the input at once, even when the result takes longer.

| Time from input | What the user experiences | What to show |
| --- | --- | --- |
| Up to 0.1 s | They did it themselves | The result, or a pressed or pending state |
| Up to 1 s | A noticeable wait, thought unbroken | The result; skip the spinner |
| 1 to 10 s | Waiting on the machine | What is happening, near the control they used |
| Over 10 s | Attention leaves | Real progress, cancel, and freedom to go elsewhere |

- **Observe:** input to first visible reaction, and input to usable result, as two separate numbers. During a drag or slider, whether the object stays with the pointer.
- **Usual causes:** feedback tied to the server reply; debounce on a discrete action; a long entrance or exit animation; a blocked main thread; a spinner that flashes for a fast reply.
- **Routine and reversible:** show the result at once and roll back visibly on failure. **Consequential:** show pending at once and the result only when confirmed.

## Effortless

The user supplies intent and the feature does the rest.

- **Observe:** inputs, decisions, and screens from intent to done, and how many the task itself requires. Anything typed that the product already knows. Travel between pointer and keyboard.
- **Usual causes:** no default; a question asked before it matters; confirmation in place of undo; strict formats ("no spaces in card number"); filters and choices forgotten between visits; small or distant targets for frequent actions.
- **Read intent:** accept near misses, such as pasted whitespace, a diagonal path to a submenu, or an Enter pressed slightly early.
- A step that prevents a costly mistake is not friction. Keep it and make it quick.

## Steady

Things stay where the user left them, and change is traceable.

- **Observe:** whether controls move under the pointer; where focus lands after each action; whether scroll, selection, and typed input survive save, error, back, and refresh; whether a quick second input is honoured mid-animation.
- **Usual causes:** content arriving without reserved space; labels that change width; a list re-sorting during editing; the focused element removed from the page; refetching that clears visible data; animations that must finish first or restart when reversed.
- **Motion** earns its place by showing where something came from or went. Open from the trigger, leave faster than arriving, and let it reverse from its current position. Actions repeated all day, and anything started from the keyboard, usually need none.

## Clear

The user always knows what just happened and what they can do next.

- **Observe:** at each step, whether the next action is visible and named for its result; after each action, whether the change is visible where they are looking; at the end, whether they would check elsewhere that it worked.
- **Usual causes:** success shown only in a distant toast; a silent no-op; disabled controls with no reason; several equally loud actions; a flow that ends on a blank or unrelated screen.
- **The ending** confirms what was achieved in the user's terms and offers the likely next step.

## Forgiving

Exploring is safe and mistakes are cheap.

- **Observe:** the cost of each plausible mistake in inputs and lost work; what survives a failed request or reload; whether a double press acts twice.
- **Usual causes:** irreversible actions beside routine ones; forms cleared on error; validation that scolds while the user is still typing; errors with no way forward; "Are you sure?" on everything, which trains people to agree without reading.
- Prefer undo to confirmation. Keep confirmation for what cannot be undone, and say exactly what will happen.

## Fitting

Weight and tone match the moment and the rest of the product.

- **Observe:** the attention each event demands compared with its importance; how this feature behaves compared with its neighbours; whether the tenth viewing is still welcome.
- **Usual causes:** celebration on routine actions; modals for small news; jokes in error messages; one feature with its own timing, sounds, or vocabulary; decoration that hides which change mattered.
- Spend delight on rare, earned moments such as first success, completion, or a hard task finished. Moderate feedback works better than either none or maximum.

## Interfaces without a screen

The same qualities apply to a CLI, an API, or an agent:

- **Immediate:** the first line of output arrives quickly and long work reports progress.
- **Effortless:** the common case needs no flags.
- **Steady:** output order and formats stay stable, and scripts are not surprised by prompts.
- **Clear:** the last line says what changed and what to run next.
- **Forgiving:** there is a dry run, interruption is safe, and an error names the fix.
- **Fitting:** success is quiet and colour means something.
