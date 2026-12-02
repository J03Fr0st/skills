# Meeting summary

Use `meeting-summary` to turn a meeting into a record you can act on. It
accepts:

- a transcript, captions, a chat log, or rough notes
- a Teams meeting identified by name or date
- an audio or video recording

The skill is model-invoked, so "summarize this call" or "what did we decide
on Tuesday?" is enough to start it.

## What you get

The record has these sections:

1. A header with the attendees the record shows, the input used, and any
   coverage gaps.
2. Decisions.
3. Action items, each with an owner, a due date, and a timestamp.
4. Open questions and disagreements, with each position attributed.
5. Short discussion notes.

Stand-ups, planning and design reviews, 1:1s, customer calls, and incident
reviews each change what the record emphasizes. The faithfulness rules are
the same for all of them.

## How it stays faithful

- **Owners need evidence.** Someone is an owner only if they took the task or
  were assigned it. Otherwise the task is listed as `unassigned`. A person who
  is mentioned in the meeting but did not attend is never the default owner.
- **Dates as said.** Due dates stay as they were said. A calendar date worked
  out from "Friday" is marked as inferred.
- **Hedges stay proposals.** "Maybe we could" is recorded as a proposal, not a
  decision.
- **Disagreement stays visible.** An unresolved disagreement keeps each side.
- **Quotes are checked.** `scripts/check_quotes.py` confirms that every quote
  appears word for word in the record.
- **Generic speakers stay generic.** Diarized labels such as `SPEAKER_00` are
  not turned into names until you say who is who.
- **AI recaps are leads only.** A Copilot or notetaker recap can point to
  something to check, but it is never the source.

## Teams and video

- **Teams.** For a Teams meeting, the skill uses the Claude Microsoft 365
  connector: it searches the calendar for the meeting, reads the event, and
  opens the transcript from the event's transcript link. Microsoft Graph
  details are included for scripted use. Transcripts need a work or school
  account and the Teams admin's Graph transcript setting.
- **Video.** For a recording, the skill checks for local tools first: ffmpeg,
  then WhisperX or Whisper. With them, it transcribes the audio with
  timestamps and picks slide frames on scene changes and at intervals. It
  drops duplicate frames, aligns each frame to the transcript, and keeps the
  images within the model's image budget. It does not install tools or upload
  recordings without asking.

## Side effects

The summary appears in chat unless you ask for a file. Tickets, Teams or
email recaps, and issue comments are drafted and shown to you first. Nothing
is created or sent until you confirm. To polish a recap message's prose,
hand the record to `writing-for-humans`.

## Example

"Summarize this transcript for the team: decisions, action items, anything
still open." Example output:

- a moved cutover date, noting the date it replaced
- a runbook action owned by the person who took it
- a legal check left `unassigned` instead of being given to an absent
  colleague
- a retention-period disagreement kept open, with both positions attributed

## Design basis

The [research report](../research/meeting-summary-skill-research.md) covers
the full background:

- the 15 preferred-source repositories (none has a meeting-summary skill)
- the local skill boundaries
- recent community reports of invented and misassigned action items
- the Microsoft Graph and Teams transcript APIs
- the video tooling

Two upstream skills shaped it:

- `testdouble/han`'s stakeholder-summary: never pad a template slot.
- `wshobson/agents`' stand-up notes: the stand-up fields and graceful
  fallback when integrations are missing. This skill does not adopt its
  automatic task creation.
