# Video breakdown

Read when the input is an audio or video file, or the user wants screenshots
in the summary. The output is two things: a timestamped transcript, which is
the record, and a small set of frames aligned to it.

## Check the tools first

```bash
for t in ffmpeg whisper whisperx scenedetect; do command -v "$t" || echo "missing: $t"; done
```

| Available | Path |
| --- | --- |
| `ffmpeg` and `whisperx` (or `whisper`) | Full pipeline below |
| `ffmpeg` only | Frames only. Ask the user for the meeting's transcript or captions to use as the record |
| Neither | Tell the user what is missing. Summarize from a transcript they supply, or from the platform's captions file |

Do not install tools, download models, or upload the file to a transcription
service without the user's agreement. Meeting audio is sensitive, so local
processing is the default.

## Pipeline

All commands run in a scratch directory. Treat them as templates: check them
against `--help` on the installed version before relying on them.

1. **Extract the audio:**
   `ffmpeg -i meeting.mp4 -vn -ac 1 -ar 16000 meeting.wav`
2. **Transcribe with timestamps.**
   - WhisperX gives word-level alignment and speaker separation:
     `whisperx meeting.wav --model large-v2 --diarize --hf_token "$HF_TOKEN" --output_format json`
     - Diarization needs a Hugging Face read token and the accepted user
       agreement for `pyannote/speaker-diarization-community-1`.
     - `--min_speakers` and `--max_speakers` help when the attendee count is
       known.
     - Never print or store the token.
   - Plain Whisper has no speakers:
     `whisper meeting.wav --model turbo --output_format vtt --word_timestamps True`
   - Diarization yields `SPEAKER_00`-style labels. Keep them until the user
     maps them to people (skill Step 2).
3. **Pick candidate frames.** Combine scene changes with a slow interval, so
   that slides which barely change still get a frame:
   - Scene change, with timestamps logged by `showinfo` as `pts_time`:
     `ffmpeg -i meeting.mp4 -vf "select='gt(scene,0.3)',showinfo" -fps_mode vfr frames/scene_%04d.png 2> frames.log`.
     A `scene` threshold between 0.3 and 0.5 is a sensible range.
   - Interval: `ffmpeg -i meeting.mp4 -vf fps=fps=1/60 frames/tick_%04d.png`.
     Frame *n* is at about `(n - 1) × 60` seconds.
   - Alternative: `scenedetect -i meeting.mp4 detect-content list-scenes save-images`
     writes a scene CSV and stills.
4. **Drop near-duplicates.** Add `mpdecimate` before `select` or `fps`
   (`-vf "mpdecimate,select=..."`), or skip frames whose timestamps fall in
   the same transcript cue as a kept frame.
5. **Align.** For each kept frame, find the transcript cue whose time range
   covers its timestamp. Keep `timestamp, speaker, cue text, frame path`
   together.
6. **Choose frames.** Keep a frame only when it carries information the
   transcript lacks: a slide, a diagram, a shared document, or a number on
   screen. Talking-head frames add nothing.

## Image budget

| Limit | Value |
| --- | --- |
| Images per request | 100 on 200k-context API models, 600 on others, 20 per message on claude.ai |
| Size | 10 MB per image on the API (5 MB on Bedrock), 8000×8000 px maximum |
| More than 20 images | Keep both sides at or under 3000 px |
| Cost | About `⌈w/28⌉ × ⌈h/28⌉` tokens. 1280×720 costs about 1,196 |
| Too small | Under about 200 px risks misreading slide text |

Default to 1280 px wide and at most 20 frames per pass
(`ffmpeg -i in.png -vf scale=1280:-2 out.png`). For more frames, read them in
batches and carry the ledger between batches.

## In the summary

Cite each frame by its timestamp next to the item it supports, for example
`[00:12:40, slide: Q1 rollout]`. Embed or link the image only when the user
asked for screenshots and the summary is a file. Facts read from a slide are
attributed to the slide, not to the speaker.
