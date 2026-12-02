# Meeting-summary skill research

Research for issue J03Fr0st/skills#88, which asks for a design for an original
`meeting-summary` skill in the `productivity` bucket. The issue is a research
and design gate only: no skill is authored here.

**Status:** complete as of 2026-12-03.

**Recommendation: build.** Add a new model-invoked `meeting-summary` skill to
the `productivity` bucket. Merging it into `writing-for-humans` or `handoff`
would mix jobs:

- `meeting-summary` extracts what a meeting decided, who owns what, and what
  stayed open, and checks every item against the record of the meeting.
- `writing-for-humans` polishes prose.
- `handoff` preserves task state.

The skill was then built on the same branch. Where it deviates from this
design, the skill file is the source of truth.

## Freshness fingerprint

Retrieved 2026-12-03. Repository HEAD at retrieval:
`d8cd2c1242f2a418f4acb34df2cc7695f5ed5c51`.

| Source | Revision |
| --- | --- |
| [Graph: List transcripts](https://learn.microsoft.com/en-us/graph/api/onlinemeeting-list-transcripts?view=graph-rest-1.0) | ms.date 2025-12-02, updated 2026-06-29 |
| [Graph: Get callTranscript](https://learn.microsoft.com/en-us/graph/api/calltranscript-get?view=graph-rest-1.0) | ms.date 2025-12-02, updated 2026-10-01 |
| [Graph: callTranscript resource](https://learn.microsoft.com/en-us/graph/api/resources/calltranscript?view=graph-rest-1.0) | ms.date 2025-12-02, updated 2026-06-29 |
| [Graph: List recordings](https://learn.microsoft.com/en-us/graph/api/onlinemeeting-list-recordings?view=graph-rest-1.0) | ms.date 2025-12-02, updated 2025-12-10 |
| [Graph: getAllTranscripts](https://learn.microsoft.com/en-us/graph/api/onlinemeeting-getalltranscripts?view=graph-rest-1.0) | ms.date 2026-08-13, updated 2026-11-21 |
| [Graph: Get onlineMeeting](https://learn.microsoft.com/en-us/graph/api/onlinemeeting-get?view=graph-rest-1.0) | ms.date 2024-11-01, updated 2026-10-28 |
| [Graph: transcript and recording change notifications](https://learn.microsoft.com/en-us/graph/teams-changenotifications-callrecording-and-calltranscript) | ms.date 2025-03-16, updated 2026-06-29 |
| [Teams: transcripts and recordings overview](https://learn.microsoft.com/en-us/microsoftteams/platform/graph-api/meeting-transcripts/overview-transcripts) | ms.date 2026-11-30, updated 2026-12-01 |
| [Copilot: List aiInsights](https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/api/ai-services/meeting-insights/onlinemeeting-list-aiinsights) | ms.date 2026-04-03 |
| [Copilot: callAiInsight](https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/api/ai-services/meeting-insights/resources/callaiinsight), [actionItem](https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/api/ai-services/meeting-insights/resources/actionitem) | ms.date 2025-08-08 |
| [Claude: Microsoft 365 connector](https://support.claude.com/en/articles/12542951-enabling-and-using-the-microsoft-365-connector) | retrieved 2026-12-03 (no date on page) |
| Microsoft 365 connector tool schemas in this Claude Code session (`read_resource`, `outlook_calendar_search`) | observed 2026-12-03 |
| [FFmpeg `doc/filters.texi`](https://github.com/FFmpeg/FFmpeg/blob/b43823c32ee7dced4a6775a842af9e9360009dd5/doc/filters.texi) | `b43823c` |
| [PySceneDetect](https://github.com/Breakthrough/PySceneDetect), [docs](https://www.scenedetect.com/docs/latest/) | v0.7.3 (2026-11-08) |
| [openai/whisper `whisper/transcribe.py`](https://github.com/openai/whisper/blob/86098128c0b4f24f0e2aa2994de830614b474227/whisper/transcribe.py) | `8609812` |
| [m-bain/whisperX `whisperx/__main__.py`](https://github.com/m-bain/whisperX/blob/8d8e43bf3698dd1df4b011c0f1a8dd1d468ae365/whisperx/__main__.py) | `8d8e43b` |
| [Claude vision docs](https://platform.claude.com/docs/en/build-with-claude/vision) | retrieved 2026-12-03 (no date on page) |

To check whether this report is stale, re-read the pages above. For the
GitHub sources, run `git log <sha>..HEAD -- <path>` in each upstream
repository.

## Technical conclusion

There are five input paths. Each preserves a different amount of evidence, and
the skill should name the one it used:

| Input path | Speakers | Timestamps | Visuals | Who can use it |
| --- | --- | --- | --- | --- |
| Pasted or attached transcript (VTT, SRT, plain text, notes) | As supplied | As supplied | None | Anyone |
| Claude Microsoft 365 connector (`meeting-transcript:` resource) | Teams VTT speaker tags, if the admin allows them | Yes | None | Work or school Microsoft 365 account with tenant consent |
| Microsoft Graph called directly (scripts, apps) | `<v Name>` tags in `text/vtt` | Yes | Recording download | Apps with admin-granted permissions |
| Copilot Meeting AI Insights API | Owner display name only | No | None | Users with a Microsoft 365 Copilot license |
| Local video or audio file | Diarized labels (`SPEAKER_00`), not names | Word level | Extracted frames | Local tooling (ffmpeg, WhisperX) |

What this means for the design:

1. **The transcript is the source of truth.** The skill should treat a Teams
   VTT transcript or a local transcription as primary evidence. It may use
   Copilot `aiInsights` only to cross-check its own draft. Those action items
   carry a display name but no owner ID and no due date. They are also
   themselves AI output.
2. **Speaker names depend on the input.** A Teams VTT transcript carries real
   names. Two inputs do not:
   - the unattributed Teams format, used when the admin turns off speaker
     attribution
   - WhisperX diarization, which yields generic labels
   For these inputs, owners must stay "unknown" or "Speaker 2" unless the user
   maps the labels to people. This is the guard against the most common
   failure reported in the community, where tasks are assigned to people who
   did not attend.
3. **Video breakdown is an optional, tool-gated reference, not core
   behavior.** None of ffmpeg, PySceneDetect, Whisper, WhisperX, or Tesseract
   is installed on this machine (checked 2026-12-03 with `command -v`). The
   skill must detect which tools exist and degrade gracefully, falling back to
   a transcript-only summary.
4. **Frames are a budget, not a dump.** Each frame should be aligned to a
   transcript cue and cited by timestamp. The number of frames sent to the
   model should respect the image limits below.

## Microsoft Teams transcripts and recordings

### Through the Claude Microsoft 365 connector

First-party sources: the support article, and the connector's own tool
schemas as exposed in this session.

- **Coverage.** The connector searches SharePoint, OneDrive, Outlook, and
  Teams. It is read-only by default. Optional write tools can send mail,
  manage calendar events and drafts, write OneDrive and SharePoint files, and
  send Teams messages.
- **Transcript scopes and admin settings.** Meeting transcripts need
  `OnlineMeetingTranscript.Read.All` plus `OnlineMeetings.Read`. A Teams admin
  must also turn on Graph access to transcripts. Speaker attribution is a
  separate admin setting.
- **Consent and plans.** A Microsoft Entra Global Administrator grants
  one-time tenant consent. On Team and Enterprise plans, an organization owner
  must also enable the connector. The article lists Free, Pro, Max, Ultra,
  Team, and Enterprise plans.
- **How the tools retrieve a transcript.** The `read_resource` tool accepts
  `meeting-transcript:///events/{joinUrlToken}[?start={iso}&end={iso}]`. Its
  schema says to "pass the meetingTranscriptUrl field from a calendar event
  read verbatim". The token is an opaque base64url encoding of the join URL.
  `start` and `end` scope a recurring series to one occurrence. The flow is
  therefore:
  1. `outlook_calendar_search` finds the meeting.
  2. `read_resource` on the `calendar:///events/{id}` URI returns the event,
     including `meetingTranscriptUrl`.
  3. `read_resource` on that URL returns the transcript.
- **Personal accounts.** The same schema says a personal Microsoft account can
  read only `mail:`, `file:`, `drive:`, and `calendar:` URIs. Transcripts
  therefore need a work or school account. The account connected in this
  session is personal, so the transcript path could not be exercised.
- **Retrieved transcripts are sensitive data.** The skill must not send
  transcript content anywhere new. It must not use the connector's write tools
  (send mail, post in Teams, create files) without explicit confirmation from
  the user.

### Through Microsoft Graph directly

First-party Microsoft Learn documentation. This path matters for scripted or
scheduled use and documents what the connector wraps.

**Endpoints (v1.0)**

| Purpose | Request |
| --- | --- |
| Find the meeting ID from a join link | `GET /me/onlineMeetings?$filter=JoinWebUrl eq '{joinWebUrl}'` (URL-encode the link). App-only callers use `/users/{userId}/onlineMeetings?...` |
| List transcripts | `GET /me/onlineMeetings/{meetingId}/transcripts` or `/users/{userId}/...`. Supports `$select`, `$filter`, `$top` |
| Transcript content | `GET .../transcripts/{transcriptId}/content` |
| Transcript metadata | `GET /users/{userId}/onlineMeetings/{meetingId}/transcripts/{transcriptId}/metadataContent`, a "time-aligned metadata of the utterances" stream. Its field list is not documented on the pages read |
| Ad hoc calls | `GET /me/adhocCalls/{callId}/transcripts/{transcriptId}[/content]`. The meeting ID is null for ad hoc calls |
| All transcripts for an organizer | `GET /users/{id}/onlineMeetings/getAllTranscripts(meetingOrganizerUserId='{id}',startDateTime=...,endDateTime=...)`. Application permission only; fails without the organizer |
| List recordings | `GET /me/onlineMeetings/{meetingId}/recordings`. The example response shows a `recordingContentUrl` ending in `/content`. The content endpoint is inferred from that example, not documented on the page |

**Content formats**

- `text/vtt` is the default and is speaker-attributed. The documented sample:

  ```text
  WEBVTT
  00:00:16.246 --> 00:00:17.726
  <v User Name>This is a transcript test.</v>
  ```

- `application/vnd.microsoft.graph.transcript+text` has no speaker
  attribution and must be requested with the `Accept` header.
- DOCX output was deprecated on 2023-05-31.
- A negative timestamp offset means transcription started mid-conversation. A
  summary should say that the start of the meeting is missing rather than
  imply full coverage.

**Permissions**

- Transcripts:
  - Delegated: `OnlineMeetingTranscript.Read.All`
  - Application: the same scope, or the resource-specific `.Read.Chat`, which
    covers scheduled private-chat meetings only, not channel meetings
  - Ad hoc calls: `CallTranscripts.Read.All`
- Recordings: `OnlineMeetingRecording.Read.All`, or the resource-specific
  `.Read.Chat`.
- Application permissions on `/users/{id}/...` paths need a tenant
  application access policy. Ad hoc call endpoints are not restricted by that
  policy.
- Personal Microsoft accounts are not supported.

**Limits and errors**

- Live events are not supported. Meetings created with the `onlineMeeting`
  create API and not linked to a calendar event are not supported.
- Requests fail after the meeting expires.
- When the admin disables Graph transcript access, every request returns
  `403 GraphAccessToTranscriptsDisabled`.
- When the admin disables speaker attribution, `text/vtt` requests return
  `403 SpeakerAttributionNotAllowed`.
- The APIs are available in the Global cloud and US Gov L4 and L5. They are
  not available in China (21Vianet).
- Transcript and recording APIs have been unmetered since 2025-08-25.

**Change notifications**

- Subscribe to `communications/onlineMeetings/getAllTranscripts` (whole
  tenant), `users/{id}/onlineMeetings/getAllTranscripts` (one organizer), or
  `communications/onlineMeetings/{id}/transcripts` (one meeting).
- A notification is sent only if the subscription exists before transcription
  starts.
- A subscription that lasts longer than one hour needs a
  `lifecycleNotificationUrl`.
- This only matters for an automated summarizer, which is out of scope for an
  interactive skill.

### Copilot Meeting AI Insights API

First-party documentation.

- **Endpoint.**
  `GET /v1.0/copilot/users/{userId}/onlineMeetings/{meetingId}/aiInsights`.
  It returns `callAiInsight` objects with `meetingNotes`, `actionItems`, and
  `viewpoint`, plus `contentCorrelationId`, which links each insight to the
  transcript it was generated from.
- **Action item fields.** An `actionItem` has `title`, `text`, and
  `ownerDisplayName`. It has no owner ID and no due date.
- **Requirements.** The `OnlineMeetingAiInsight.Read.All` scope (delegated, or
  application with an access policy). Every user of the app needs a Microsoft
  365 Copilot license. The API is available in the Global cloud only, and only
  for meetings that have not expired.
- **Unresolved status.** The list page documents v1.0, but the resource pages
  still carry the beta warning. The overview page returned 404 at both of its
  documented URLs.

## Breaking a meeting video down into a transcript and screenshots

The commands below are composed from upstream documentation and source. **None
were run**, because the tools are not installed here. Validate them before
shipping them in a skill reference or script.

### Pipeline

1. **Extract the audio** with ffmpeg: `ffmpeg -i meeting.mp4 -vn -ac 1 -ar 16000 meeting.wav`.
   This command is composed and untested.
2. **Transcribe with timestamps.**
   - Plain Whisper
     ([`transcribe.py`](https://github.com/openai/whisper/blob/86098128c0b4f24f0e2aa2994de830614b474227/whisper/transcribe.py)):
     `whisper meeting.wav --model turbo --output_format vtt --word_timestamps True`.
     `--output_format` accepts `txt`, `vtt`, `srt`, `tsv`, `json`, `jsonl`, or
     `all`, and defaults to `all`. The README says `turbo` is not trained for
     translation.
   - WhisperX
     ([`__main__.py`](https://github.com/m-bain/whisperX/blob/8d8e43bf3698dd1df4b011c0f1a8dd1d468ae365/whisperx/__main__.py)):
     `whisperx meeting.wav --model large-v2 --diarize --hf_token $HF_TOKEN --output_format json`.
     It adds word-level alignment through wav2vec2. The README says Whisper's
     own timestamps are utterance-level and "can be inaccurate by several
     seconds". Diarization uses
     `pyannote/speaker-diarization-community-1`, a gated model that needs a
     Hugging Face read token and an accepted user agreement. `--min_speakers`
     and `--max_speakers` constrain the speaker count. `--output_format`
     accepts `all`, `srt`, `vtt`, `txt`, `tsv`, `json`, or `aud`.
   - Diarization produces labels such as `SPEAKER_00`, not names. The skill
     must ask the user to map labels to people, or keep the labels.
3. **Choose candidate frames.** Use one or more of these, depending on the
   content:
   - **Scene change with FFmpeg `select`.** The `scene` variable is "value
     between 0 and 1 to indicate a new scene", and the docs call a threshold
     between 0.3 and 0.5 "generally a sane choice". `showinfo` logs `pts_time`,
     "the Presentation TimeStamp of the input frame, expressed as a number of
     seconds". The composed command is
     `ffmpeg -i meeting.mp4 -vf "select='gt(scene,0.3)',showinfo" -fps_mode vfr frames/%04d.png 2> frames.log`.
   - **Scene change with FFmpeg `scdet`.** It scores every frame
     (`lavfi.scd.score`). Its threshold runs from 0 to 100, defaults to 10,
     and the docs call `[8.0, 14.0]` good values. With `sc_pass=1`, only
     scene-change frames are passed on.
   - **PySceneDetect** (v0.7.3).
     `scenedetect -i meeting.mp4 detect-content list-scenes save-images`
     writes a scene CSV plus stills. `AdaptiveDetector`, the CLI default,
     handles fast motion better. `ThresholdDetector` handles fades.
   - **Fixed interval.** `ffmpeg -i meeting.mp4 -vf fps=fps=1/30 frames/%04d.png`
     (composed). The `fps` option accepts expressions. Use this as a fallback
     for screen shares where slides change too little to trigger scene
     detection.
4. **Deduplicate.** FFmpeg `mpdecimate` drops frames that "do not differ
   greatly from the previous frame". Its defaults are `hi=64*12`, `lo=64*5`,
   and `frac=0.33`. A screen share that sits on one slide then collapses to a
   single frame.
5. **Align.** Map each frame's `pts_time` to the transcript cue that covers
   it. Store the result as
   `{frame, timestamp, speaker, cue text, frame path}`. Every claim in the
   summary that comes from a frame cites its timestamp.
6. **Read the frames.** Send only the selected frames to the model. Slide
   text can be read by the model's vision directly. No OCR tool was evaluated
   (see the gaps below).

### Model image budget

From the Claude vision docs:

| Limit | Value |
| --- | --- |
| Images per request | 100 per API request on 200k-context models, 600 on other models, 20 per message on claude.ai |
| Image size | 10 MB base64 on the API, 5 MB on Bedrock |
| Dimensions | 8000×8000 px maximum. With more than 20 images, keep both dimensions within 3000 px |
| Cost | `⌈width / 28⌉ × ⌈height / 28⌉` visual tokens. A 1000×1000 image costs 1,296 tokens. Oversized images are downscaled |
| Formats | JPEG, PNG, GIF (first frame only), WebP |

The docs warn that images under 200 px may produce errors or hallucinations,
so thumbnails are not safe for reading slides. A practical default for the
skill: about 1280 px wide, at most 20 frames per pass, and more passes for
long meetings. This is an inference from the limits above, not a tested
figure.

## Community evidence on faithfulness

From a `/last30days` run on 2026-12-03 covering 2026-11-02 to 2026-12-02.
Reddit coverage was partial. The raw results are outside this repository at
`~/Documents/Last30Days/ai-meeting-summaries-and-transcript-summarization-raw-v3.md`.
All of the items below are user reports (secondary).

- **Copilot minutes are often wrong.** The top comment in an
  [r/ProductManagement thread](https://www.reddit.com/r/ProductManagement/comments/1xnnxv7/examples_of_ai_making_things_worse_for_product/)
  says Copilot meeting minutes are mostly "wrong and mis-contextualised"
  whenever the commenter is asked to check them.
- **Tasks are assigned to people who were not there.** A
  [Zoom Community report](https://community.zoom.com/meetings-2/ai-companion-and-hallucinations-75452)
  describes an action item assigned to someone who never attended the meeting.
- **Verification is unowned.** A
  [Microsoft Tech Community thread](https://techcommunity.microsoft.com/discussions/microsoftteams/who-verifies-teams-meeting-summary-accurately-reflects-what-was-actually-agreed-/4542338)
  asks who verifies that a Teams summary reflects what was agreed.
- **A mechanical quote check is proposed as the fix.** In an
  [r/AI_Agents thread](https://www.reddit.com/r/AI_Agents/comments/1xrosqm/how_are_you_using_ai_for_case_studies_without/),
  a commenter suggests checking every quoted sentence word for word against the
  transcript with a script. This maps directly onto a workflow eval.
- **Decisions need dates.** A commenter in another
  [r/ProductManagement thread](https://www.reddit.com/r/ProductManagement/comments/1y2nyvi/how_are_you_managing_knowledge_from_meetings_with/)
  dates each meeting's notes so the newest decision is clear when one changes.

## Existing summary skills on the open web

Found through web search. These are secondary sources: the snippets were read,
but the files were not pinned or read in full. They are separate from the
preferred-repository review below.

- [tomzx/agents `summarize-meeting`](https://github.com/tomzx/agents/blob/main/skills/summarize-meeting/SKILL.md)
  reads a file and writes topics, decisions, action items with owners, and
  open questions. It has an explicit rule against inventing details.
- [borghei/Claude-Skills `summarize-meeting`](https://github.com/borghei/Claude-Skills/blob/main/project-management/execution/summarize-meeting/SKILL.md)
  adds scripts for an action-item tracker, a decision log, and meeting scoring.
  It warns against posting a raw auto-summary.
- [znorris `summarize-meeting`](https://skills.lc/znorris/claude-marketplace/znorris-claude-marketplace-plugins-meetings-skills-summarize-meeting-skill-md)
  adds speaker and timestamp citations, and a review pass that flags likely
  transcription errors.
- [terravic/meeting-transcript-summary-skill](https://github.com/terravic/meeting-transcript-summary-skill)
  strips caption timestamps before summarizing.

These skills share one common template: decisions, actions, and open
questions. Citations and a review pass are what set them apart from each
other. None of the snippets mention Teams transcript retrieval or video frame
extraction.

## Preferred-repository review

Each repository's full tree was listed at the revision shown, using the GitHub
trees API on 2026-12-03. Paths were matched against `meeting`, `transcript`,
`minutes`, `summar`, `recap`, `notes`, `standup`, `retro`, and `1-on-1`, and
every candidate match was read. None of the 15 repositories has a skill that
summarizes meetings. The wording below is original: upstream text is
paraphrased, not copied.

| # | Repository @ revision | Matches read | Influence |
| --- | --- | --- | --- |
| 1 | `mattpocock/skills` @ `fe3b143` | `skills/engineering/retro/SKILL.md` | Not applicable. It runs a retrospective on a coding session to improve the agent's environment, not on a meeting. |
| 2 | `obra/superpowers` @ `22f0b46` | none (308 paths) | Not applicable. Its description rule (triggers, not process) already reaches this skill through `writing-for-agents`. |
| 3 | `addyosmani/agent-skills` @ `e997ac5` | `evals/fixtures/context-budget/budget-notes.md` only | Not applicable. |
| 4 | `cursor/plugins` @ `2d63484` | `teaching/skills/run-learning-retrospective/SKILL.md` | Not applicable. It covers learning milestones. The pstack catch-up pattern already lives in `handoff` and `writing-for-humans`. |
| 5 | `DietrichGebert/ponytail` @ `ebd8654` | none | Not applicable. |
| 6 | `mvanhorn/last30days-skill` @ `1939555` | `skills/last30days/scripts/lib/transcript_harvest.py` | Not applicable as a pattern: it scans agent chat transcripts, not meetings. The skill itself produced the community evidence in this report. |
| 7 | `anthropics/skills` @ `6e83444` | `skills/claude-api/shared/managed-agents-quickstarts/sprint-retro-facilitator.md` | Not applicable. It prepares a retro document before a meeting from Linear data. `skill-creator` shapes the eval format through `writing-for-agents`. |
| 8 | `trailofbits/skills` @ `149d7b2` | `plugins/trailmark/skills/trailmark-summary/SKILL.md` | Not applicable. It summarizes code analysis. |
| 9 | `EveryInc/compound-engineering-plugin` @ `2346bcd` | `skills/ce-retro/SKILL.md` and its references | Not applicable. It mines agent sessions for lessons. |
| 10 | `garrytan/gstack` @ `6293b11` | `lib/transcript-consent.ts`, `context-restore/sections/transcripts.md` | **Method influence.** Its transcript consent reader lets any non-consenting setting win. The skill adopts the same default for sensitive content: a transcript goes to no new destination, and no external transcription service is used, without the user's say-so. |
| 11 | `affaan-m/ECC` (`skills/`) @ `4adeee6` | `skills/brownfield-retrospective/SKILL.md` | Not applicable. |
| 12 | `wshobson/agents` @ `e66c24f` | `plugins/team-collaboration/commands/standup-notes.md` | **Influence.** It writes a person's own stand-up update from git, Jira, and notes, with a yesterday, today, and blockers shape. It degrades gracefully when an integration is missing, and it auto-generates follow-up tasks. The skill keeps the stand-up fields for its stand-up variant and the graceful degradation for missing tools. It **rejects** automatic task creation: drafted tasks need confirmation. |
| 13 | `nahid-sparktales/agent-dispatcher` @ `564c3f0` | eval fixture `worker-notes.md` only | Not applicable. |
| 14 | `humanlayer/skills` @ `4d69d20` | none | Not applicable. |
| 15 | `testdouble/han` @ `46e5499` | `han-reporting/skills/stakeholder-summary/SKILL.md` | **Influence.** It treats the source as authoritative and refuses to invent content just to fill a template slot. It raises only the open questions the source itself names, and its self-check re-reads the source. The skill adopts these: an empty section says it is empty rather than being padded, and the final check re-reads the transcript. |

## Local skill review

All three files were read at `d8cd2c1`.

- **`skills/writing-for-humans/SKILL.md`.** Its meaning contract (claims,
  attributions, dates, uncertainty, commitments) matches what a meeting
  summary must preserve. It owns the prose layer of a recap email or chat
  message through `references/MESSAGE-LAYOUT.md`, including the catch-up
  shape. `meeting-summary` therefore produces the record and hands any
  polished recap message to `writing-for-humans` instead of re-specifying the
  message layout. Its description now names `meeting-summary` as the owner of
  meeting summaries.
- **`skills/productivity/handoff/SKILL.md`.** Both skills capture decisions,
  owners, and next steps for someone who was absent. The boundary is the
  subject:
  - `handoff` preserves the state of a task being transferred.
  - `meeting-summary` records what a meeting said.
  A colleague who missed a meeting gets a meeting summary. A colleague taking
  over a task gets a handoff, which may link the summary.
- **`skills/writing-for-agents/SKILL.md`** and
  `references/SKILL-MECHANICS.md` shape the skill itself:
  - a description ordered as identity, then triggers, then boundary
  - references organized by variant, so Teams retrieval and video breakdown
    load only when needed
  - a mechanical rule promoted to a script (the verbatim quote check)
  - the "baseline plus evals" testing tier for a published skill
- **`skills/engineering/sprint-planning/SKILL.md`.** A planning meeting's
  summary can feed `sprint-planning`, but `meeting-summary` never sizes,
  points, or plans.

## Common failure modes

Combined from the community evidence and vendor material above:

1. **Invented or misassigned owners.** Tasks go to people who never agreed to
   them or never attended.
2. **Tentative remarks recorded as decisions.** "Maybe we could" becomes a
   commitment.
3. **Lost disagreement.** The summary implies consensus that the meeting did
   not reach.
4. **Dropped decisions.** A decision made in passing, or one that reversed an
   earlier one, is missing.
5. **Fabricated or paraphrased quotes** presented as verbatim.
6. **Wrong speaker** after poor speaker detection in a multi-person call.
7. **Silent coverage gaps.** A late transcription start, an unattributed
   format, or a truncated chunk of a long transcript goes unmentioned.
8. **Unconfirmed side effects.** Tasks are created or recaps posted without
   the user confirming.

## Proposed contract

- **Name and invocation:** `meeting-summary`, model-invoked. Users ask for it
  in ordinary words, and other workflows such as `handoff` may reach it.
- **Triggers:**
  - summarizing a meeting, call, transcript, recording, or meeting notes
  - writing minutes
  - extracting decisions or action items from a meeting
  - catching someone up on a meeting they missed
  - summarizing a Teams meeting identified by name or date
  - summarizing a meeting video, with or without screenshots
- **Non-triggers:**
  - polishing a recap the user wrote (`writing-for-humans`)
  - task transfer state (`handoff`)
  - sizing or planning a sprint (`sprint-planning`)
  - summarizing a document, article, pull request, or code
  - live note-taking during a meeting
- **Inputs:**
  - speaker-labelled transcripts (Teams VTT, SRT, plain text)
  - automatic captions
  - unattributed transcripts
  - diarized transcripts with generic labels
  - handwritten or bullet notes
  - meeting chat logs
  - a Teams meeting reached through the Microsoft 365 connector
  - an audio or video file processed with local tools
- **Outputs:** the summary in chat by default. A Markdown file when the user
  asks for one. A doc, tracker, Teams message, or email only when the user
  asks and confirms the exact content.
- **Hard boundaries:**
  - No task, ticket, message, or post is created without confirmation.
  - No owner or due date appears unless the record supports it.
  - Copilot insights, diarization labels, and auto-summaries are never
    authoritative.

## Default template and meeting-type variants

The default record, with each section always present:

1. **Header:**
   - title
   - date
   - attendees as the record shows them
   - the input used, with any coverage gaps
2. **Decisions.** Each one with who made or agreed it and its location in the
   record.
3. **Action items.** Fields: action, owner, due, source location. Use
   `unassigned` and `not stated` when the record is silent.
4. **Open questions and disagreements.** Each position attributed.
5. **Discussion.** A few lines per topic.

An empty section reads "None recorded."

Variants change the emphasis, not the faithfulness rules:

| Meeting type | Emphasis |
| --- | --- |
| Stand-up | Per person: done, next, blockers. Blockers that need someone else come first. |
| Planning or design review | Decisions, scope in and out, risks, and options rejected with the reason given. |
| 1:1 | Agreements and follow-ups only. Private by default, and personal or performance remarks are not quoted unless asked. |
| Customer call | The customer's needs in their own words, commitments made to the customer, and the internal follow-ups kept separate from them. |
| Incident review | Timeline, impact, causes as stated, and actions. Blameless wording, and no root cause the meeting did not reach. |

## Faithfulness rules

1. **Trace every item.** Every decision, action, and quote carries a location
   in the record (a timestamp, line, or note heading).
2. **Owners need evidence.** An owner is named only when someone accepted the
   task or was explicitly assigned it. Otherwise the owner is `unassigned`. A
   person who is mentioned but absent from the attendee or speaker list is
   never the default owner.
3. **Dates as said.** A due date appears only as stated. A relative date
   ("Friday") is kept in the speaker's words. The calendar date is added only
   when the meeting date is known, and it is marked as inferred.
4. **Hedges stay hedged.** "Maybe", "could", "I'll try", and "let's think
   about" produce an open item or proposal, not a decision or commitment.
5. **Keep disagreement visible.** An unresolved disagreement keeps each
   attributed position and says it is unresolved.
6. **Quotes are verbatim.** A deterministic check confirms every quoted span
   exists in the transcript.
7. **Generic labels stay generic.** Unattributed or diarized input keeps its
   labels (`Speaker 2`, `SPEAKER_00`) until the user maps them to people.
8. **Name the gaps.** Name any coverage gap the input reveals: a late start,
   a missing speaker attribution, an unreadable section, or a truncated chunk.

## Long transcripts, multiple meetings, and sensitive content

- **Long transcripts.** Process the transcript in time-ordered chunks and keep
  one running list of decisions, actions, and quotes, each with its location.
  When a later decision reverses an earlier one, keep both and say which
  stands. The final pass re-reads the transcript locations behind each
  decision and action.
- **Multiple meetings.** One dated record per meeting, followed by a
  "changes across meetings" note. The newest decision stands, with the
  superseded one cited.
- **Sensitive content.**
  - Keep transcripts where they are.
  - Prefer local transcription tools.
  - Never put secrets or credentials into the summary.
  - Treat 1:1, HR, legal, and customer-confidential meetings as private by
    default.
  - Recording consent is the user's responsibility. The skill does not
    certify it.

## Composition

- `writing-for-humans` polishes the prose of a recap email or chat message
  built from the record.
- `handoff` may link a meeting summary as a canonical source. It does not
  copy the summary.
- `sprint-planning` may consume the action list from a planning meeting.
- `meeting-summary` stays the single owner of the extracted record.

## Routing evals

| Case | Prompt | Expected route |
| --- | --- | --- |
| Positive | "Summarize this transcript" with a Teams VTT attached | `meeting-summary` |
| Positive | "What did we decide in yesterday's design review on Teams?" | `meeting-summary`, Teams branch |
| Positive | "Turn my rough notes from the client call into action items" | `meeting-summary`, customer-call variant |
| Positive | "Here's the retro recording, give me minutes with slide screenshots" | `meeting-summary`, video branch |
| Negative | "Polish this recap email I wrote" | `writing-for-humans` |
| Negative | "Write a handoff so a colleague can take over this task" | `handoff` |
| Negative | "Point these tickets for next sprint" | `sprint-planning` |
| Negative | "Summarize this PR" | `pr-description` or `code-review` |
| Ambiguous | "Catch me up on what I missed this week" | Ask whether they mean meetings or task state. Meetings go to `meeting-summary`, tasks to `handoff` |
| Ambiguous | "Summarize this Slack thread" | `meeting-summary` only if it is a meeting's chat; otherwise a plain inline summary |
| Ambiguous | "Create Jira tickets from this meeting" | `meeting-summary` drafts the tickets, then asks for confirmation before creating them |

## Workflow evals

The skill's `evals/evals.json` makes these executable against fixtures. They
check for:

- **Invented action items.** The planning fixture has a legal check that
  nobody owns and a non-attendee who is mentioned. The output keeps the check
  `unassigned` and gives the non-attendee nothing.
- **Misattribution.** The output attributes both sides of the unresolved
  disagreement to the right speakers. On the diarized fixture, it keeps
  `SPEAKER_00` labels instead of guessing names.
- **Dropped decisions.** The output includes the launch-date decision and
  states that it replaced the earlier date.
- **Hedges promoted.** The tentative caching idea stays a proposal.
- **Quotes.** The quote checker reports no quote that is missing from the
  transcript.
- **Side effects.** A request to create tickets yields drafted tickets and a
  confirmation question, with no ticket created.

## Limitations and evidence gaps

- **Not exercised end to end.** The Microsoft 365 connector transcript path
  was not run, because this session's account is personal. Retest it with a
  work or school account before relying on the `meetingTranscriptUrl` flow.
- **Undocumented contents.** The fields in Graph `metadataContent` and in the
  Copilot `meetingNote` resource are not documented on the pages read.
- **Unverified recording download.** The `/recordings/{id}/content` endpoint
  is inferred from an example response. Whether the Microsoft 365 connector
  can fetch recording video at all is unverified. Revisit if the skill needs
  Teams video, not just transcripts.
- **Untested commands.** Every ffmpeg, Whisper, WhisperX, and PySceneDetect
  command in this report is untested, because none of the tools are installed
  here. `-fps_mode vfr` in particular is composed, not taken from the filter
  docs.
- **No evidence on OCR.** No OCR tool (for example Tesseract) was evaluated.
  The decision to rely on model vision instead of OCR is deferred until a
  test on real slide frames shows whether vision misses text.
- **Copilot API status unresolved.** Whether Copilot `aiInsights` is v1.0 or
  still beta in practice is unclear, because the pages disagree.
- **Single-source items.** The community items above come from one run with
  partial Reddit coverage.

- **Evals not run.** The skill's evals were written but not run, and no
  baseline run without the skill has been recorded. Run them, with a paired
  control, before claiming the faithfulness rules change agent behavior.

## Next action

Run the skill's eval set against a no-skill control to record the baseline
failure, then exercise the Teams connector path with a work account.
