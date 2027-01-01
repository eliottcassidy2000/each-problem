# Sharp random repeated-path chain-rank correction in tournaments (S48)

**Complete random-chain theorem, not a Betti bound.** Source [S48](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/archive/MSG-117-from-kind-pasteur-2026-03-09-kind-pasteur-s48-session-clos.md) reported rank-two H3 boards in the distinct convention. [The integral audit](https://github.com/eliottcassidy2000/each-problem/commit/4e31f28502a5125c8d7826e0b40bc8962b057c94) shows all five have regular H3=Z. The existing [repeat quotient formula](https://github.com/eliottcassidy2000/each-problem/commit/08f9f7a8e6bfaa5378050a2c4b2cd52e5d90a400) identifies the *chain* difference in degree3 exactly. We now determine its sharp random defect distribution.

For a uniform labeled tournament T_n, let Q3=Omega3_reg/Omega3_dist, c3 the directed triangle count, and B_v the undirected bipartite graph from outshore O_v to inshore I_v using actual arrows o->i. Each newly permitted repeated path v,o,i,v has precisely the incidence forbidden rows of this bipartite graph. Hence independent cycle lattices give
    rank Q3 = 3c3 - n(n−2) + X,
    X = sum_v (components(B_v)−1).
All ranks are integral graph cycle ranks. In particular the correction X is nonnegative and typically exactly zero.

## 1. Isolate rate and the exact leading defect

Any unordered pair uv is uncovered if its oriented arc lies in no directed triangle. For each of n−2 outside vertices, the necessary 2-edge return has probability 1/4 independently conditional on the arc orientation. Hence
    Pr(uv uncovered)=(3/4)^(n−2).
Each uncovered pair contributes exactly TWO isolated-root vertices across all B_v, namely u in B_v and v in B_u. Conversely every isolate is such an uncovered pair.

Distinct uncovered pairs have exponentially small joint mass. For disjoint pairs, conditional on their orientations, at each of the n−4 outside vertices the two return tests use disjoint arcs, so joint survival <=(9/16)^(n−4). For pairs sharing one vertex, a single outside witness hits each return pattern with probability1/4; the intersection is at most1/8 (or zero for inconsistent required orientation of the shared arc). Thus the joint absence probability is <=(5/8)^(n−3). Summing over at most n^4 and n^3 pairs respectively is little-o of binom(n,2)(3/4)^(n−2). Bonferroni gives
    Pr(at least one uncovered arc) ~ binom(n,2)(3/4)^(n−2),
and conditional on this event its pair is unique with probability tending to one.

## 2. Nontrivial separated components are strictly cheaper

Fix v, put N=n−1 and expose the independent fair shore bits of its N sites. Within the random shores all cross edges are independent fair. Let S be any potential nontrivial component of size 2<=s<=N/2; it must contain a,b>=1 vertices in the two shores, a+b=s. Conditional on those bits, each outside vertex avoids every boundary edge independently with probability (2^(−a)+2^(−b))/2. The entire no-cross probability is this to power N−s.

For s<=9 use <=1/2 and sum at most N^9 subsets. For s>=10 with min(a,b)>=4, it is <=1/16; using s<=N/2 and all subsets gives <=2^(−N). For the remaining s>=10, one shore in S has <=3 sites, so the probability of its shore choice is O(s³)2^(−s). The other shore has at least7 sites, hence the outside per-site bound is q=65/256. Sum over s<=N/2 and at most 2^N subsets: 2^(−s) q^(N−s) increases up to s=N/2 and the resulting base is sqrt(2q)<0.72. Thus the EXPECTED number of nontrivial components of size at most N/2 is O(N^9*0.72^N). Every extra nontrivial component beyond the first contributes to this small-component count. If there are no nontrivial components, all N vertices are isolated; its probability is at most 2^(1−N)+2^(−N+1), by conditioning on the shore size and using a(N−a)>=N−1 for every nonempty proper split.

It follows that E[components(B_v)−1] = N(3/4)^(N−1)+O(N^9*0.72^N). Union bound over v shows that all problems other than isolates are o(n²(3/4)^n).

## 3. Consequences

Exactly:
    E rank Q3 = n(n−1)(n−2)/8 − n(n−2)
               + n(n−1)(3/4)^(n−2) + O(n^10*0.72^n).

And sharply:
    Pr(X>0) ~ C(n,2)(3/4)^(n−2),
    Pr(X=2 | X>0) -> 1.

Indeed an uncovered pair forces a disconnected root graph for n>=3. Outside the negligible exceptional population there is exactly one such pair and each of its two isolates belongs to a graph having exactly one nontrivial component, with no other extra components. Thus the typical rare correction is two, not one. In particular with probability 1−O(n²(3/4)^n), the giant chain-rank difference is the deterministic polynomial in the actual triangle count exactly. Since directed triangle indicators are pairwise independent (conditional on a shared arc gives probability1/4 for each), Var(c3)=3 C(n,3)/16. The bounded correction X<=n(n−2) has exponentially small second moment; Cauchy–Schwarz gives Var(rank Q3)=(27/16) C(n,3)+o(1). This does not constrain how many of those new chains survive d4, and says nothing about beta3<=1 in regular GLMY.

## Exact finite replay
All 33,864 n=3..6 labeled boards were enumerated, using Boolean shore partitions, union-find for each bipartite component count, and isolate incidence. Counts of boards, sum of Q3 ranks, and sum of rooted isolates:
- n=3: 8, 0, 36
- n=4: 64, 0, 432
- n=5: 1024, 120, 8640
- n=6: 32768, 21120, 311040
The isolate totals equal board count times n(n−1)(3/4)^(n−2). Small n does not satisfy the asymptotic dichotomy; e.g. n6 has 1,440 boards with X=1, all finite exceptional regimes as permitted by the proof.

## Archive connections 
- [Bipartite conflict components](https://github.com/eliottcassidy2000/math/commit/202603d0e8f57c2f196ceb36dabb41d5fef77cad) retain component-level dependence rather than merely counts.
- [Quantized Moore shores](https://github.com/eliottcassidy2000/math/commit/cfc92a157ee690ec1938f8b62cd099aa4290ecd0) keep actual small shore components. The present random cut argument uses no regularity or degree-57 assumptions.
- [Directed cut variance](https://github.com/eliottcassidy2000/math/commit/adc82c2e9330379ecdd35e9f90bf94ba53551be4) motivates separating a scalar triangular fluctuation from the exceptional local defects.
- The peer's Pell-content box problem separates rare large content from typical conductors; here the analogous exceptional event is exactly a missed triangle-return arc. The actual proof is purely a named bipartite cut bound.
