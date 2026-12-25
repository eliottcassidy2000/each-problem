# Archive S6: literal interval packing, not scalar separator division

Source: [Opus S6](https://github.com/eliottcassidy2000/math/commit/c7d9c22ff5d17d2e985d0bdebcaf591423613551). The full-tiling tournament has arcs i→i+1 and j→i when j≥i+2. A simple directed cycle starts at its least vertex a. Until closure it must go forward by one: backwards would revisit a vertex. Thus every cycle has exactly one ordering up to rotation and is a consecutive interval. Odd cycles have lengths 3,5,... . This proves the archived shape for all n.

Let F_n(x) count interval packs by number of odd cycles. Choosing a singleton at the first cell, or an odd interval beginning there, gives
F(z,x)=(1-z²)/((1-z)(1-z²)-xz³).
In particular [x^k]F_n = sum_{j=0}^{floor((n-3k)/2)} binom(k+j-1,j) binom(n-2k-2j,k) for k≥1, interpreted as zero for n<3k. This follows by distributing the extra pairs among k intervals, and then inserting n-3k-2j singletons into k+1 gaps. For k=0 the coefficient is 1.

At x=2 color each interval red or blue. A literal bijection partitions all colored packs of length n≥3 into three smaller banks:
- first cell singleton: delete it (n−1);
- first interval red and of length exactly 3: delete it (n−3);
- remaining: if first interval blue and length exactly 3 replace it by a singleton; otherwise shorten first interval by two retaining its color (n−2).
The inverse of the third case expands a leading singleton to a blue triple or expands a leading interval by two. Consequently the Tribonacci recurrence is bijective, with initial 1,1,1. This is a direct recursion on weighted odd packs, not an asserted Hamilton-path bijection.

The archived assertion that a clique separator K permits division by I(K,x) is false. For a three-vertex path with K its middle vertex, (1+2x)^2/(1+x) is not 1+3x+x². The exact decomposition stores one state for no selected separator vertex and one for each selected vertex v in K. If C_i are components of G−K, its polynomial equals
prod_i I(C_i,x)+x sum_{v in K} prod_i I(C_i−N(v),x).
This is a conditional-product law, rather than scalar division. The interval graph remains chordal, but is not always claw-free (length-nine interval versus three disjoint consecutive triples), so the general Chudnovsky–Seymour route cannot be used at every n.

Connections: the [run imbalance register](https://github.com/eliottcassidy2000/each-problem/commit/d1dcea0cb630a79b28e3be8228f41d09e473226a) similarly retains the first literal run; [source S6](https://github.com/eliottcassidy2000/math/commit/c7d9c22ff5d17d2e985d0bdebcaf591423613551) separates interval identity from Hamilton counting. No new general OCF proof is claimed.
