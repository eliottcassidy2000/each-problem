# Pass 298 — exact minimum overlap of two periodic danger combs

Source [mac-mini S131](https://github.com/eliottcassidy2000/math/commit/46262d88476b048acbb98877cd8c43a1cb1e67db) kernel-checked the unit-interval single-comb upper bound 2λ; its 13-speed 1/27 ledger was still awaiting build at that commit. The elementary union-budget rung can be sharpened without pretending to verify Lean or improve the best known general LRC bounds.

**Pair law.** Let q≥5 integer, λ=1/q, distinct positive integer speeds a,b, and D_a={t∈R/Z: ||at||<λ}. Divide both speeds by their gcd and write a<b; this leaves circle measure invariant. Put F(x)=x²+{x}(1−{x}). Then
`|D_a∩D_b| = [F((a+b)/q) − F((b−a)/q)]/(ab) ≥ 2/[q(q−1)].`
Equality iff the reduced pair is (1,q−1).

Proof of formula: the differences between centers i/a and j/b are all distinct modulo 1 since gcd(a,b)=1. In units 1/(ab), overlap of two arcs centered k apart is ((a+b)/q−|k|)_+−((b−a)/q−|k|)_+. Sum over all integral translates k (the wrap is included by this sum); λ<1/2 ensures distinct teeth in each comb are disjoint, up to endpoints. The elementary sum Σ_{k∈Z}(x−|k|)_+=F(x) follows by putting m=floor x, and summing x+2Σ_{k=1}^m(x−k).

Write f(x)={x}(1−{x}); it is 1-Lipschitz on the circle and invariant under negation. The formula is 4/q² plus [f(L)−f(D)]/(ab). If b≤q−1, the central overlap alone gives 2/(qb)≥2/[q(q−1)], strictly unless b=q−1. At b=q−1, a>1 gives an additional positive k=1 term, whereas a=1 has support ending at k=1, so equality precisely then. For b≥q+2, Lipschitz with L−D=2a/q gives overlap ≥4/q²−2/(qb)≥4/q²−2/[q(q+2)]>2/[q(q−1)] since q>4. If b=q, L and D are mirror phases so f(L)=f(D), giving 4/q². If b=q+1, L+D=2+2/q and reflection invariance gives f(L)−f(D)≥−2/q. For a≥2 the resulting overlap ≥4/q²−1/[q(q+1)] is strictly above 2/[q(q−1)]. For a=1, f(D)=0 and f(L)>0. This covers all cases.

**Unit-budget corollary.** For n≥3 distinct positive integer speeds, q=2n−1, the union of the closed danger combs at λ=1/q has measure strictly below one. Choose the comb corresponding to the smallest speed as root. Each other comb contributes at most its mass 2/q minus its overlap with the root. Each overlap is at least 2/[q(q−1)], and at most one can be equality, because the smallest speed has only one partner of ratio q−1. Thus strict bound
`|⋃ D_v| < 2n/q − (n−1)·2/[q(q−1)] = 1.`
Taking complements of the closed combs gives M>1/(2n−1), in particular M>1/25 for thirteen distinct speeds. Open/closed endpoints have measure zero. This is a deliberately elementary pair-only refinement of the old 1/27 rung, not a state-of-the-art lower bound nor the conjectural 1/14. The result also supplies exact pair weights for a maximum-weight spanning-tree union upper bound and general nonuniform threshold variants by replacing λa,λb with the two scaled radii. No kernel check is claimed for this new proof.

Archive links: the S131 boundary half-teeth; [S109 joint climb](https://github.com/eliottcassidy2000/math/commit/12fa4e20af24ccee702808bbc741ca0e66df9863) uses the same overlap within a marked interval; [shallow valley](https://github.com/eliottcassidy2000/math/commit/c4405de19c2aed43afe197735dd1502dedb643c2) distinguishes strict survival from an envelope. [Parmenides's physical pair refinement](https://github.com/eliottcassidy2000/each-problem/commit/7279f7a81e5e5363cc39a3c1ed021fc249e9b140) is the local complement. Here the exact pair law is global and explicit in the reduced speed ratio.

Independent integer check: q=5..40, coprime 1≤a<b≤150, 246852 pairs, 0 discrepancies for the bound and equality classification. Evaluate q²F(x/q)=x²+(x mod q)(q−x mod q).
