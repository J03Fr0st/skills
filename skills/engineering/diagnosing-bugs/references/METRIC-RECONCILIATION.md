# Metric reconciliation

Use this when two reports disagree on the same metric. The cause is usually a
difference in definition, such as a date boundary, a filter, or gross against
net, so find what differs before deciding that a system is broken.

## 1. Define both sides

Write the same six fields for each report before comparing totals:

| Field | Record |
| --- | --- |
| Metric | The exact label the tool shows |
| Entity | Account, order, line item, user, or campaign |
| Period | Start and end, inclusive or exclusive, and the time zone |
| Population | Filters and segments applied, including test-data exclusions |
| Unit | Currency and rate date, gross or net, tax and fee treatment, or count unit |
| Snapshot | When it was read; the latest period may still be loading |

A field that differs is a candidate cause. A field that cannot be filled in is an
evidence gap to name.

Then name the system that creates the record and the ones that copy or derive
from it. The creating system is authoritative on what happened. Which definition
the business should use is a decision for the metric's owner, not a finding.

**Complete when:** both sides have all six fields or a named gap, and the
creating system is identified.

## 2. Bridge the gap

Compute the gap as B minus A, then explain it one signed item at a time:

| Item | Amount | Evidence |
| --- | ---: | --- |
| System A total | 48,210.00 | Export, 1,284 rows |
| Refunds that only B subtracts | -1,105.00 | A's filter includes refunded orders |
| Payment fees that only B subtracts | -200.00 | B stores net of fees |
| System B total | 46,905.00 | Export, 1,261 rows |

- Each amount comes from its own query, filter, or record. An amount derived by
  subtraction from the remaining gap is not evidence.
- Apply items in a fixed order, and count a record affected by two rules once.
- Compare counts and totals before rates; a rate can hide the size of the gap.
- Put any remainder on a line named **Unexplained** with what would settle it.
  Never label it "other" or "rounding".
- Offsetting errors can make totals agree. When the totals match but the row
  counts do not, keep going.

**Complete when:** the items sum exactly to the gap, or the unexplained amount is
stated.

## 3. Return the result

Report the bridge, the definition each system uses, and which consumers inherit
it. Map it to the skill's terminal states: a bridge with no material remainder is
`ROOT CAUSE CONFIRMED`, and a material unexplained amount is `INCONCLUSIVE`.

Propose a recurring check only when the metric will be compared again. It must
fetch both current reports and rebuild the bridge; rechecking a saved bridge only
proves its arithmetic.
