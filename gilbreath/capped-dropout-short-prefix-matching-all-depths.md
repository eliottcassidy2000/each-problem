# The exact short-run interval price for every capped dropout depth

[Long pure runs and fault graphs](https://github.com/eliottcassidy2000/math/blob/34ca514bdfe8bc20c9eefa98b958aefa31128583/research/gilbreath_pure_run_contiguous_xor_dropout_exact_all_depths.md) · [mixed separators and cap-to-extremes reduction](https://github.com/eliottcassidy2000/abstract-structures/commit/6cd6f6ebf234de03fc0343e97ecb13e57a6f72c4).

Write d=s+1 for the prefix-check degree at dropout depth s, N=L+1 for the number of prefix vertices, Q for the largest power of two at most d, and r=d−Q. The exact clean contiguous top-flag XOR price C(N,d) for one unblocked run is:

- zero if N≤d;
- if d<N≤2Q, the number c of pair positions in the union of the translates of the binary support of (1+E)^r by 0,…,N−d−1;
- N−Q if N≥2Q.

The formulas agree at 2Q. In particular an isolated window costs 2^popcount(r) interval reads versus one arbitrary XOR. At depth 27 the lone-window price is 4 and a run with 32 prefix vertices costs 16 instead of 4. Depth 127 has r=0, so every run has identical interval and arbitrary prices.

## The short-run lower bound is a graph bridge test

The operator splits as (1+E)^d=(1+E)^r(1+E^Q). When N≤2Q, these Q-stride pairs of prefix vertices are disjoint. Call a pair active when its index occurs in at least one shifted check. Reading precisely the active pair comparisons proves sufficiency.

For necessity color each prefix vertex by its query graph component. On these colors form a multigraph with one edge per active pair, allowing loops. Each required check uses a subset of those edges and must be Eulerian: the XOR of the incidence vectors of its active pairs is zero on every color. Each edge is in some such check, so no nonloop edge is a bridge. The graph on colors met by active endpoints has at most c vertices, since each connected component has minimum degree at least two (including the loop-only case). With 2c active prefix vertices and at most c component labels, the query graph has rank at least c. Prefix vertices not met by an active pair buy no discount. The proof applies when the same accepting path was chosen adaptively.

For N≥2Q, the stride-Q residue classes give a bank of N−Q intervals. If r>0, each component's binary indicator obeys the degree-d recurrence and is determined by its first d entries. Also (1+E)^(2Q−1) is a multiple of (1+E)^d, so every label appears an even number of times in the first 2Q positions, at least two. There are therefore at most Q labels. When r=0, the degree-Q recurrence alone bounds the number of labels by Q.

## Separators and one fault

In a mixed capped row, minimize the number of exact separator reads plus the sum of C for the open gaps, only allowing gaps whose reference checks vanish. Odd seed positions are free separators, and an observed even strictly between 0 and H is a paid separator. The [extreme ancestry argument](https://github.com/eliottcassidy2000/abstract-structures/commit/6cd6f6ebf234de03fc0343e97ecb13e57a6f72c4) gives the correct binary question on each gap. After contracting known-zero flags neighboring gaps share at most one prefix boundary, so their within-gap rank lower bounds add. This completes the clean mixed optimization at *every* depth.

On one supplied short pure run with c≥2, one erasure costs exactly 2c distinct intervals and one wrong reply costs exactly 3c. A flip at any of the 2c active prefix vertices changes at least one check, so those vertices must each have degree at least 2 or 3, respectively. Connect just the active vertices in a cycle, or use a cycle plus antipodal matching. The resulting graph distinguishes all nonconstant changes on active positions at the required distance. This does not assert a noisy mixed separator optimum.

Exact enumeration of all partitions on N≤10 matched the clean formula on all 36 pairs with 2≤d<N. Start each partition with no labels, append an existing label or the next fresh label, and reject as soon as the newest check sees a label an odd number of times. The maximized number of labels subtracted from N gives the independently computed interval price.
