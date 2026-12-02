from __future__ import annotations

import unittest

from check_quotes import check, quotes, record_text

VTT = """WEBVTT

1
00:00:16.246 --> 00:00:17.726
<v Priya Shah>Let's move the launch to the 21st.</v>

2
00:00:18.000 --> 00:00:21.500
<v Tom Becker>Fine, but I'd still cut CSV export
to protect the date.</v>
"""


class CheckQuotesTest(unittest.TestCase):
    def test_strips_cue_furniture(self) -> None:
        text = record_text(VTT)
        self.assertNotIn("-->", text)
        self.assertNotIn("<v", text)
        self.assertIn("Let's move the launch", text)

    def test_exact_quote_across_cue_lines_passes(self) -> None:
        summary = 'Tom said "I\'d still cut CSV export to protect the date."'
        self.assertEqual(check(VTT, summary), [])

    def test_case_and_punctuation_are_ignored(self) -> None:
        self.assertEqual(check(VTT, "“let’s move the LAUNCH to the 21st”"), [])

    def test_changed_word_is_reported(self) -> None:
        missing = check(VTT, '"Let\'s move the launch to the 28th."')
        self.assertEqual(len(missing), 1)
        self.assertIn("28th", missing[0]["missing_parts"][0])

    def test_ellipsis_parts_checked_separately(self) -> None:
        self.assertEqual(check(VTT, '"Fine, but ... protect the date"'), [])
        self.assertEqual(len(check(VTT, '"Fine, but ... protect the budget"')), 1)

    def test_short_quotes_and_code_are_skipped(self) -> None:
        summary = 'Owner is "unassigned". Run `grep "not in record at all" x`.\n```\n"also not real text here"\n```\n'
        self.assertEqual(quotes(summary), ["unassigned"])
        self.assertEqual(check(VTT, summary), [])


if __name__ == "__main__":
    unittest.main()
