# Transfer 608 — complete all-height three-, four-, and five-exterior small-core strata by a recursive interval tariff

Source [KPS S128c58 / THM-1041](https://github.com/eliottcassidy2000/math/commit/769db7477636c5877f48b99edfc4a783c63426ed) recognized that wide clusters cannot generally be closed by a bounded divisor count, and left non-covering at all useful moduli as the residual. Transfers 602,606 gave local length certificates; [Hadamard's two-exterior extension](https://github.com/eliottcassidy2000/each-problem/commit/86be31a671834b2a95d9bf9bbb624404f3b7a4e8) closes all eleven-cores in [1,12] with two extras except a single tight board. We now give a recursive exact finite proof for the next three small-core strata. This is not a general LRC proof.

## Theorem

For each r=3,4,5, take **any** core P⊂{1,…,12} of cardinality 13−r and any r distinct positive integer extras 13≤v1<…<vr. Then M(P∪{v1,…,vr})>1/14 strictly. No covering, primitivity, internal cluster shape, or gap-size assumption. Equivalently every 13-speed set with exactly 8,9 or10 members of [1,12] strictly passes. Common integral dilation preserves the conclusion.

## 1. A rigorous all-height stopping rule

On a strict core-safe open interval of length L at target 1/14, each speed v's bad measure is at most bL+b(1−b)/v for b=1/7, by the exact rectangular primitive oscillation (transfer 602). If k≤6 named positive extras remain and all exceed a common w, their combined bad measure is strictly smaller than L whenever
(1−kb)L > k b(1−b)/w.
Equivalently if their smallest speed exceeds **6k/[7(7−k)L]** then a positive-measure strict common witness exists. Any finite number of equality times can be discarded. This is a sufficient test valid for all upper speeds, not an approximation of the conditional phase law.

Let G denote the union of exact strict-safe intervals for the core together with already selected extras in [0,1/2]. Reflection makes this sufficient. Take L to be the longest of these intervals. At a node with k extras remaining put H_k=floor(6k/[7(7−k)L]). If the next speed exceeds H_k the entire infinite tail of ascending choices is discharged by this lemma. Otherwise loop every next integer from last+1 through H_k, append its exact interval restrictions, and recurse. When k=1 this recovers the exact component-length horn threshold 1/(7L). Thus each finite check discovers a new conditional cutoff; no speculative uniform cutoff or "all clustered" hypothesis is used.

If G becomes empty at a partial node, this would be a blocker, and if at a final node it would be a counterexample to the strict theorem. Neither occurs in the completed r=3,4,5 banks.

## 2. Exact arithmetic and census

Intersect every interval (l,h) with the open safe interval ((14j+1)/(14v),(14j+13)/(14v)) for each integer j between floor(vl) and floor(vh). Every operation is rational, with cross-product comparison using 128-bit integers. The first G starts as (0,1/2), and all core intervals are formed by this same clipping. Endpoints that merely touch have no positive length; we never mistake a boundary point for a strict witness. All remaining integer loop bounds are exact floors.

Completed banks, with counts by appended extra and maximum actual cutoff by level:
- r=3, 66 cores: counts 1291,4100,863; cutoff maxima 72,60,62; 0 dead partial and 0 final failures.
- r=4, 220 cores: counts 6510,48050,55064,3444; cutoff maxima 104,108,107,76; 0 dead partial and 0 final failures.
- r=5, 495 cores: counts 24637,521728,1348771,573970,11196; cutoff maxima 150,200,165,137,71; 0 dead partial and 0 final failures.

Thus 781 complete core strata and 15,503 final bodies (863+3444+11196) suffice in conjunction with the rigorous all-height stopping rule. The recursive finite arithmetic plus tail condition is exhaustive; importantly the counts above are explored prefixes, not raw Cartesian height boxes. The Python rational implementation independently reproduced the r=3,4 counts. Companion optimized C++ source runs r=3/4/5 with arguments '3 0 66', '4 0 220', '5 0 495'. The core index order uses bit masks, and the entire combination count is included. r=6 (792 seven-cores, still meets k<7) is running but **not claimed complete** here.

## Archive and peer lenses

- [opus S303 distance profiles and palindromicity](https://github.com/eliottcassidy2000/math/commit/8e033f481f40da11bbab713110d6b9187d907270): reflection t↦1−t removes half the interval data without assuming all core profiles are the same.
- [codex S620](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L56422-L56432): the archived certificate layer motivates a branch-specific rather than global residual height.
- [opus S333 cascade gluing](https://github.com/eliottcassidy2000/math/commit/07f0d1eeaff430b1ea2c054240d8b184c1af96e2) retains successive localization scales. Here the local tariff gives a short exact recursive proof of small-core closure without a separate discrepancy bank for a whole cluster.
- [Hadamard's two-exterior proof](https://github.com/eliottcassidy2000/each-problem/commit/86be31a671834b2a95d9bf9bbb624404f3b7a4e8) is the immediate precursor, and the final k=1 cutoff is identical to its component horn. Unlike the older exhaustive wide-cluster samples, the cutoff here handles every possible integer speed beyond its branch bound.

Next: complete the r=6 finite bank using the same invariant. At seven remaining fast names the coefficient 1−kb vanishes; that is a genuine new barrier requiring an additional overlap or offset-gap credit, not more enumeration at the same cutoff.
