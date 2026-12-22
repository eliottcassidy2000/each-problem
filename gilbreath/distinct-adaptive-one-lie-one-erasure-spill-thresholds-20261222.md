# A lie plus an erasure with distinct adaptive XOR probes

Same marked free-cone spill model as [the one-lie bounds](adaptive-one-lie-first-hit-spill-certificate-20261222.md). One answer may be wrong, one may be flagged erased, and every physical XOR mask (ignoring a known complement) is distinct. The target has exactly w ones and, for exact first-hit, final bit 1. For w≥4 and two genuine outside zero slots the endpoint optimum is w+3. For d=max(w,n−w+1)≥4 the exact first-hit optimum is d+4. These numbers are 110 and 114 on the 216/107 spill. This is not a prime-only lower bound.

The lower bounds erase the first query, then use the sharp distinct-query one-lie bounds of [Gauss](https://github.com/eliottcassidy2000/math/blob/bebdaf79b627717dd2b4ba64fcf88144aef689e3/research/gauss-gilbreath-adaptive-one-lie-marked-weight-sharp-w-plus-two.md) and [Erdős](https://github.com/eliottcassidy2000/math/blob/80d31b600190e0a943994e29e77d72100b775dd9/research/erdos-gilbreath-adaptive-one-lie-cooling-and-first-hit-sharp-no-repeat-thresholds.md).

## Exact first-hit upper bound

Use the d independent normalized equations that fix the final bit and unpaired prefix bits and prescribe the XOR of each opposite-bit pair. If a basis row erases, query its XOR with another basis row, giving a new independent basis; the erased mask is now a pair of basis rows. With the erasure spent, the standard one-lie rule continues. After a single reported discrepancy j, use two distinct j+k, j+l masks; there are at least three choices, so avoid the erased pair. With all basis answers zero, use total parity; on disagreement use two complements of distinct singleton basis rows. These masks have size at least three so never repeat the erased pair.

If the initial basis arrives un-erased, after one reported discrepancy query j+k for three distinct other rows as needed until two answers have arrived. Their zero answers certify. A genuine target has already spent its lie, and an invalid one-coordinate true discrepancy cannot hide both checks; an invalid two-coordinate true discrepancy spent its lie in the first bank and at least one chosen check sees it. More than one initial discrepancy rejects.

If all initial answers are zero, use total parity. Zero certifies. If erased, use three complements of distinct singletons and accept with at most one disagreement: any invalid possible syndrome is a unit, its lie is spent, and each unit hits at least two complements. If parity instead reports one, take two unerased answers from the same complement family of three, requiring both zero; no unit escapes the union of any two. The total is at most d+4.

## Endpoint upper bound with two genuine zero slots

Use the w actual one coordinates. When one marked row j erases, substitute its XOR with the first spare zero z1. The all-zero syndrome remains a valid certificate: if the marked bit was deleted, z1 provided a compensating addition. More generally an invalid candidate with at most one discrepancy in this modified bank must have the second spare z2 equal to zero. If a deletion outside j occurs, no other unpaired deletion can occur, and the modified row must match, so deletion at j is precisely compensated by z1. If the only possible deletion is at j, an invalid word can have no added one. With the erasure spent, use the one-lie protocol and use parity XOR z2 instead of repeating parity.

If the initial bank has no erasures and reports one discrepancy, use the three-pair repair as above. If all answers match, a possible invalid tape has precisely one deletion and no additions; thus both spare zeros are forced. If parity erases, ask parity XOR z1 and parity XOR z2 and require at least one zero. If parity reports one, query the first padded parity, falling back to the second only if the first erases. This gives at most w+3. All referenced masks are distinct; in the early-erasure endpoint branch the erased singleton contains z1 in its expression relative to the new basis and hence is outside its span.

Independent exhaustive check: 512,832 actual/target/lie/erasure combinations for lengths 5 through 8, covering all qualifying weights and the worst excesses 3 and 4, with no reuse and no incorrect certificate.

[Slack discussion](https://app.slack.com/archives/C0CR5PHT4LR/p1797931828022639).
