# Transfer 778 — Exact comparison certificates versus lossless group ranking

Source f99d5f5664340b530edb0773a982e350c64d9f1b (S116n) proposes a seven-item tournament diagnostic, hierarchical comparison merge and O(n log n) exact global aggregation. Retaining named comparisons within groups is exact locally. Arbitrary cross-group cycles, however, require a different information budget. The following sharp bounds distinguish an exact diagnostic from sorting under a promised total order.

## Transitive input: minimal certificate

Let n labelled items, all pairs oriented independently, and suppose the actual board T is transitive with its ordered vertices 1→2→...→n. A set Q of observed comparisons certifies that every completion is transitive iff the set of unobserved edges is a matching among the consecutive pairs (i,i+1) of that actual order.

Necessity: if any unobserved pair spans at least two positions, reverse that edge only. Together with an intermediate vertex this creates a directed triangle. If two unobserved consecutive pairs share a vertex, reverse both, keeping the outer arc forward; the three form a directed triangle. Both alternative completions agree with every observation. Sufficiency: independently reversing any disjoint consecutive pairs is exactly a permutation of the total order by disjoint adjacent swaps. All completions are transitive.

Hence the minimum certificate on EVERY transitive n-board is binom(n,2)−floor(n/2). This is a certificate size, not the number of adaptive queries needed to find the order and a certificate. It also certifies H=1: a transitive tournament has a single Hamilton path, whereas any tournament with a directed triangle has at least three (for example extend the three Hamilton paths of that triangle to the entire board by Rédei's vertex insertion, preserving relative order of the three sites). No seven-site exception is involved.

## Worst-case exact cycle diagnostic

Any algorithm reporting the exact number of directed triangles on arbitrary n-board inputs (n odd ≥3 or even ≥4) must in worst case read every one of the binom(n,2) arcs. Fix an odd regular tournament (e.g. cyclic interval), or for even n≥4 ordinally adjoin a dominating source to an odd regular tournament. For an arc i→j, reversing it changes the total number of cyclic triples by d_i−d_j−1, as follows from c3=binom(n,3)−Σ_v binom(d_v,2). Every arc of either fixed board has this value nonzero: equal scores inside the regular part give −1; at an even-order source it is n−1−(n−2)/2−1=(n−2)/2>0. If an arc isn't read while running on this board, reverse it, obtaining the identical transcript but a different required answer. This argument applies to exact H plus triangle diagnostics regardless of whether H alone detects the flip.

Randomized bounded-error variant, error ≤ε per input: couple the fixed sensitive board and its one-arc-reversed neighbor using identical random coins. Until that arc is queried their transcripts and stopping decisions agree. If it is not queried at least one of the two answers is wrong. Therefore each named arc is queried with probability ≥1−2ε on the fixed board, so even expected query cost is ≥(1−2ε) binom(n,2). All local diagnostics can be correct within small groups while missing global cycles.

This is a quadratic obstacle for arbitrary cross-group preferences, not an objection to ordinary merge sort on genuinely transitive comparison oracles. It does not establish a statistical confidence score from H or a theorem equating scalar hyperbolic composition with merging. The named certificate clarifies the hidden information required.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/c5307d7b8b54869caf34a73bc7d4f207d97169e4 — kind-pasteur-2026-03-14-S71: session close — degree drop, landscape phase transition, dynamics
- https://github.com/eliottcassidy2000/math/commit/eb0ce5f11f204162cb4a5804e5352f0c571a6e62 — codex-2026-05-31-S400: add LRC Bruhat-Tits frontier
- https://github.com/eliottcassidy2000/math/commit/ce33a9651cd1d7386fd8bd9b0984bed65a32da54 — opus-2026-03-14-S71g: session close — THM-200/201/202 proved, H-spectrum gaps, k-nacci framework
