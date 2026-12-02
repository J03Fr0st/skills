# Teams transcripts

Read when the meeting lives in Microsoft Teams and the user names it rather
than supplying a file. The transcript, not a Copilot recap, is the record.
Sources and retrieval dates are in
`docs/research/meeting-summary-skill-research.md`.

## Through the Claude Microsoft 365 connector

Use this when the session has the Microsoft 365 connector (tools such as
`outlook_calendar_search` and `read_resource`).

1. **Find the meeting.** Search the calendar with `outlook_calendar_search`,
   using one distinctive word from the title plus a date range. With several
   matches, confirm which one with the user.
2. **Read the event.** Call `read_resource` on its `calendar:///events/{id}`
   URI. A Teams meeting event carries a `meetingTranscriptUrl`.
3. **Read the transcript.** Call `read_resource` on that
   `meeting-transcript:///events/{token}` URI, passing it exactly as given.
   For one occurrence of a recurring series, add `?start={iso}&end={iso}`.
   Without that range, the most recent transcripts of the series come back.

If a step fails, report the specific cause instead of summarizing from
memory or from the event description:

| Symptom | Meaning |
| --- | --- |
| No `meetingTranscriptUrl` on the event | Not a Teams meeting, or no transcript exists |
| Transcript URIs not accepted | Personal Microsoft account. Transcripts need a work or school account |
| `GraphAccessToTranscriptsDisabled` | The Teams admin has not enabled Graph access to transcripts |
| `SpeakerAttributionNotAllowed` | Speaker attribution is off. Request the unattributed form, and treat owners as unknown |
| Empty or expired | The meeting has expired, or transcription was never started |

Connector write tools (send mail, post in Teams, write files) fall under
Step 5 of the skill: draft first, and act only after confirmation.

## Through Microsoft Graph directly

Use this for scripts or apps with their own credentials.

- **Find the meeting from its join link:**
  `GET /me/onlineMeetings?$filter=JoinWebUrl eq '{url-encoded joinWebUrl}'`.
  App-only callers use `/users/{userId}/onlineMeetings?...`.
- **List and read transcripts:**
  - `GET .../onlineMeetings/{meetingId}/transcripts`
  - `GET .../transcripts/{transcriptId}/content`
  - Ad hoc calls use `/adhocCalls/{callId}/transcripts/...`.
- **Formats:** `text/vtt` is the default and carries speaker attribution.
  `application/vnd.microsoft.graph.transcript+text` has no speakers and must be
  requested through the `Accept` header. DOCX is no longer offered.
- **Permissions:**
  - `OnlineMeetingTranscript.Read.All`, or `CallTranscripts.Read.All` for ad
    hoc calls.
  - Application permissions on `/users/{id}` paths also need a tenant
    application access policy.
  - Personal accounts are not supported.
- **Not supported:** live events, and meetings created through the API without
  a calendar event.

## Reading Teams VTT

```text
WEBVTT
00:00:16.246 --> 00:00:17.726
<v Priya Shah>Let's move the launch to the 21st.</v>
```

- The `<v Name>` tag is the speaker. Use the cue start time as the location.
- A negative or mid-sentence first cue means transcription started late. Say
  so in the summary header.

## Copilot meeting insights

`GET /copilot/users/{userId}/onlineMeetings/{meetingId}/aiInsights` returns
Copilot's notes and action items. These require a Microsoft 365 Copilot
license. Each action item has only `ownerDisplayName`, `title`, and `text`:
no owner ID and no due date. Use them only to find items you may have missed,
and confirm each one in the transcript before it enters the ledger.
