#!/usr/bin/env python3
"""Report quoted spans in a meeting summary whose words are absent from the record.

Usage: check_quotes.py RECORD SUMMARY [--min-words N] [--json]

RECORD is the transcript or notes (VTT, SRT, or plain text). SUMMARY is the
Markdown summary. Quotes are text inside straight or curly double quotes.
Comparison ignores case, punctuation, and line breaks, and strips VTT/SRT cue
numbers, timestamps, and speaker tags from the record. An ellipsis inside a
quote splits it into parts that must each appear. Code spans and fenced code
blocks in the summary are ignored.

Exit status: 0 when every quote is found, 1 when any is missing, 2 on usage
errors.
"""

from __future__ import annotations

import argparse
import json
import re
import sys
from pathlib import Path

TIMESTAMP_LINE_RE = re.compile(
    r"^\s*-?\d{1,2}:\d{2}(?::\d{2})?[.,]\d{1,3}\s*-->\s*-?\d{1,2}:\d{2}(?::\d{2})?[.,]\d{1,3}.*$"
)
CUE_INDEX_RE = re.compile(r"^\s*\d+\s*$")
VOICE_TAG_RE = re.compile(r"</?v(?:\.[^\s>]*)?(?:\s[^>]*)?>")
OTHER_TAG_RE = re.compile(r"</?(?:c|i|b|u|lang|ruby|rt)(?:\.[^>]*)?(?:\s[^>]*)?>|<\d{2}:\d{2}[^>]*>")
FENCE_RE = re.compile(r"^(`{3,}|~{3,})[^\n]*\n.*?^\1[ \t]*$", re.MULTILINE | re.DOTALL)
INLINE_CODE_RE = re.compile(r"(`+)[^\n]*?\1")
QUOTE_RE = re.compile(r"\"([^\"\n]+)\"|“([^”\n]+)”")
ELLIPSIS_RE = re.compile(r"\.\.\.|…|\[[^\]]*\]")
WORD_RE = re.compile(r"[0-9a-z]+(?:'[0-9a-z]+)*")


def words(text: str) -> list[str]:
    text = text.casefold().replace("’", "'").replace("‘", "'")
    return WORD_RE.findall(text)


def record_text(raw: str) -> str:
    lines = []
    for line in raw.splitlines():
        stripped = line.strip()
        if not stripped or stripped == "WEBVTT" or stripped.startswith("NOTE"):
            continue
        if TIMESTAMP_LINE_RE.match(stripped) or CUE_INDEX_RE.match(stripped):
            continue
        lines.append(OTHER_TAG_RE.sub(" ", VOICE_TAG_RE.sub(" ", stripped)))
    return " ".join(lines)


def quotes(summary: str) -> list[str]:
    prose = INLINE_CODE_RE.sub(" ", FENCE_RE.sub(" ", summary))
    return [a or b for a, b in QUOTE_RE.findall(prose)]


def check(record: str, summary: str, min_words: int = 3) -> list[dict[str, object]]:
    # Space-padded word sequences, so substring search matches whole words only.
    haystack = f" {' '.join(words(record_text(record)))} "
    missing = []
    for quote in quotes(summary):
        parts = [words(part) for part in ELLIPSIS_RE.split(quote)]
        parts = [part for part in parts if part]
        if sum(len(part) for part in parts) < min_words:
            continue
        phrases = [" ".join(part) for part in parts]
        absent = [phrase for phrase in phrases if f" {phrase} " not in haystack]
        if absent:
            missing.append({"quote": quote, "missing_parts": absent})
    return missing


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    parser.add_argument("record", type=Path)
    parser.add_argument("summary", type=Path)
    parser.add_argument("--min-words", type=int, default=3,
                        help="ignore quoted spans shorter than this many words (default 3)")
    parser.add_argument("--json", action="store_true", help="print findings as JSON")
    args = parser.parse_args(argv)
    try:
        record = args.record.read_text(encoding="utf-8-sig")
        summary = args.summary.read_text(encoding="utf-8-sig")
    except OSError as error:
        print(f"error: {error}", file=sys.stderr)
        return 2
    missing = check(record, summary, args.min_words)
    if args.json:
        print(json.dumps({"missing": missing}, indent=2))
    elif missing:
        for item in missing:
            print(f"NOT IN RECORD: \"{item['quote']}\"")
            for part in item["missing_parts"]:
                print(f"  missing words: {part}")
    else:
        print("All quotes found in the record.")
    return 1 if missing else 0


if __name__ == "__main__":
    sys.exit(main())
