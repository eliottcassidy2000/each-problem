# Transfer 1193 — Exact king-defect distribution and its unique rare-pair cause

Source https://github.com/eliottcassidy2000/math/commit/fe5975daa9ff67d765f8249d640211144597dec6 (KPS S20w). The archived creative-metrics table is a five-site correlation, not a structural law. Here the king statistic has a simple conditional distribution and an asymptotic rare-event description for uniform labeled tournaments.

A king v can reach every other vertex in at most two directed arcs. Let d=outdegree(v). Conditional on its actual out-neighbor set, a vertex u in the complementary in-neighbor set is unreachable within two steps exactly when u beats every one of those d vertices. These tests use disjoint cross stars for different u, so the number of unreachable vertices is Bin(n−1−d,2^(−d)). In particular
E K(T)= n·2^(−(n−1)) Σ_{d=0}^{n−1} binom(n−1,d)(1−2^(−d))^(n−1−d)
(with 0^0=1). This is exact. Conditional degree alone suffices because all named sets have equal distribution.

For the rare-event description let A_uv be the event that u beats v and u beats every out-neighbor of v. Then v is not a king iff some A_uv occurs, and Pr(A_uv)=(1/2)(3/4)^(n−2). Write λ=n(n−1)(3/4)^(n−2)/2. The probability of at least one nonking is λ[1+O(n²(5/6)^n)]; with conditional probability 1−O(n²(5/6)^n) there is exactly one ordered covering pair, hence exactly one nonking. Proof: two different covering pairs on four names impose independent three-of-four tests on each external vertex, so each external vertex costs 9/16. On three names the two constraints share one orientation bit. Of its eight assignments at most five survive (same covering head or tail admits five, a chain admits four); reversed pair impossible. Therefore the sum of pairwise intersection probabilities is O(n^4(5/8)^(n−4)), exponentially smaller than λ. Bonferroni yields the statements. The expected number of nonkings likewise equals λ+O(n^4(5/8)^(n−4)).

Conditioning on nonking somewhere is asymptotically equivalent in TV to choosing a uniform named pair (u,v) and conditioning on A_uv, by the same pair intersection bound. For fixed u,v under this condition the outside orientation patterns at each w are independently uniform on (u→w,v→w), (u→w,w→v), (w→u,w→v), with all other edges fair. Thus the one nonking has outdegree Bin(n−2,1/3) and its coverer has outdegree 1+Bin(n−2,2/3), jointly given by a three-category multinomial, up to the exponentially small conditioning error. The rare deficit is a named relational event rather than a typical low score alone.

Replay: full labeled n=3..6 enumeration. Columns n, total nonking count, total covering-pair count, number of boards with ≥1 pair:
3, 12, 18, 6
4, 128, 216, 64
5, 2440, 4320, 960
6, 86784, 155520, 31088
All 33,864 boards agree with the exact conditional expectation. Compare the peer's named sparse phase locator: a single candidate event does not equal its overlapping witness count; the overlap probabilities are what make uniqueness valid here.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/3a1bd8bbbc7ee06dcf32259d100ee00eda2049fe — opus-2026-06-03-S596: Collatz = LRC residual's two-block question (2^E-3^k <-> S595 rank-1 two-block); shared Baker/linear-forms + Vitali wall (HYP-2143)
- https://github.com/eliottcassidy2000/math/commit/a8aad070a318cb7f0dc1e6c3186e5c9b93d4e4d0 — klein-2026-07-07-S158: CHERRY-TREE FLOOR (HYP-4821) -- tight at AP (0.3347 = true W), adv min 0.1969 ~ R-route bar; lemma stack = BP + THM-638 + 5 adaptive triples + R; generic triple-conditioning REFUTED (C~6.9 non-decaying); mixed lifts 0/30597 below record; hard-core dossier P8/P9 = 6.9x/8.3x bar, R >= 0.93; 2 scripts + outs + reflection + INDEX + log
- https://github.com/eliottcassidy2000/math/commit/1d0aa9cc319043377013ea2536896c34c9d3e234 — opus-2026-06-01-S520: explore 10 creative LRC reframes
The two-block relation motivates retaining two named witnesses; cherry-tree conditioning warns against assuming physical independence absent disjoint edge sets; the creative LRC reframes motivate locating the first obstruction rather than counting arbitrary low scores.