# All nearest pairs of the two-endpoint Hamilton integer code

Extend [Parmenides's sharp distance result](https://github.com/eliottcassidy2000/each-problem/commit/7be20ede76c4481956ba8280f510a5b3ad112961) and [the integer Smith inverse](https://github.com/eliottcassidy2000/each-problem/commit/d3d7b25769e06274917cc004274b8f8b1a677d65). Independently of the concurrent [quadratic-time decoder of Heraclitus](https://app.slack.com/archives/C0CR5PHT4LR/p1798736117249969), classify the remaining small orders and count **all** labeled nearest pairs.

Let M=binom(n,2), X,Y sign boards, x=(X−Y)/2 ∈ {−1,0,1}^M, s=Dx, b=Lx. Thus b_uv=s_u−s_v−2x_uv and Db=(n−2)s. Treat x as a skew array with signed upper entries. An oriented x of support k corresponds to exactly 2^(M−k) ordered board pairs (the unaffected signs are freely chosen).

## n=3,4,5: minimum report support 1
If b is supported on u,v alone, its divergence forces s_u=t/(n−2), s_v=−t/(n−2), all other scores0. Every edge to an outsider must then have x_uw=s_u/2 (and x_vw=−s_u/2). Nonzero ternary x requires s_u=±2 and t=±2(n−2). This forces x_uv=±(4−n), all other coordinates outside the two stars zero. Exactly 2M oriented differences, support sizes 3,4,7 respectively. The unordered nearest board-pair counts are 3,24,80. All these differences exist by the same sign choices.

## n>=6: minimum report support 3
The source proves no smaller support and that if an output support of three edges misses a vertex, it has no leaves and is necessarily a triangle. Scores lie in {−2,0,2} because zero-report edges to an outsider identify each score. If scores vanish, x is exactly a directed triangle circulation, support3, with 2 binom(n,3) oriented possibilities.

When scores do not vanish on a report triangle write its vertices u,v,w with scores +2,−2,0. Let A=x_uv, B=x_uw, C=x_vw. All outsiders a necessarily have x_ua=1, x_va=−1, x_wa=0; outsider-outside entries are zero. Divergence yields

    A+B=5−n,  C−A=n−5.

For n>=8 these are impossible with ternary A,B,C. For n=7 the only solution is (−1,−1,1), giving x support 11. For n=6 exactly (−1,0,0) or (0,−1,1), giving support 7 or 8. Each has all three report edges nonzero. There are n(n−1)(n−2) oriented differences of each allowed type, because the three score labels are individually determined and remaining entries forced.

The only case where a three-edge output support can touch every vertex is n=6 and a perfect matching (three disjoint edges). Its endpoints have scores opposite within each pair, by Db; each is nonzero. Between pairs b=0 forces s_i−s_j∈{−2,0,2}. Choosing opposite signs in two pairs shows the sum of their absolute scores is at most2. Thus each score has abs1, and each matching edge joins one + and one −. On that edge x points from − to + (x_(+,-)=−1), while between pairs x_(+,-)=1 and all same-score coordinates x=0. This uniquely gives support9 and the required divergence, one sign choice per pair. There are 15 perfect matchings times 2³ choices =120 oriented differences of this type.

## Exact labeled enumerator at the nearest distance
- n=3,4,5: unordered nearest pairs 3,24,80 respectively.
- n=6: oriented differences by support x=3,7,8,9: 40,120,120,120; multiply each by 2^(15−support), divide sum by2. Unordered nearest pairs **108,800**.
- n=7: oriented differences support3 and11: 70 and210. Unordered nearest pairs **9,282,560**.
- n>=8: only the directed triangle reversal, giving exactly binom(n,3) 2^(M−3) unordered nearest pairs.

Replay was independent of the case proof: enumerate every three-edge report support and for missed-vertex cases every literal b-value ∈{−6,−4,−2,2,4,6}; for full-support perfect matchings use all nonzero multiples of n−2 with score magnitude ≤n−1. Compute s=Db/(n−2), require integral, check all x=(Dᵀs−b)/2 in {−1,0,1}. 110,040 reports at n6 and 287,280 at n7, total 397,320; recovered exactly the above histograms and ordered counts 217,600 and 18,565,120.

## Scope and older lenses
The distance and classification concern the named first skew coefficient after common factorial stripping, not relabel-invariant or unmarked comparisons. The two-star sparse inverse also underlies Heraclitus's separate O(n²) error decoder. The [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943) keep both physical marks, [score-class orbit covering](https://github.com/eliottcassidy2000/math/commit/41e5f8f818c11b768be7b38b8f44444c1b06fef6) distinguishes actual score-changing operations, and [relative good-vertex architecture](https://github.com/eliottcassidy2000/math/commit/f22f76c31092bfbf790d177a1c96917ef4ba75c6) separates a named deleted card from its ambient support. No arbitrary high-error correction follows.
