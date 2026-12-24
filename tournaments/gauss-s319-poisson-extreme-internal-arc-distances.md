# S319: Poisson extreme internal arc distances in bounded-visit inflation

[Source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session319_arc_usage_and_signed_cycles_20261113/TWO_AND_THREE.md) proves the fixed-distance geometric arc-use law in a transitive chain of length m replacing a quotient vertex, for a fixed number of cover slots and a fixed finite legal layout bank. Here the longest internal arc has an exact lattice extreme-value limit, and the tail point count has a Poisson law.

Let J≥2 be the maximal legal run count of the source. Under the uniform cover distribution, with exponentially small exceptional probability in m, the layout uses J runs and the ordered chain vertices are assigned to its J runs by a uniform surjection. Comparing the surjection to iid uniform J colors costs O_J(((J−1)/J)^m) in total variation. Interior arcs correspond exactly to successive occurrences of a color. Put r=1−1/J.

**Theorem.** Let L=L_m be an integer threshold with m r^(L−1)→λ in (0,∞). The number of internal chain arcs of distance at least L in a uniform legal cover converges in distribution to Poisson(λ); in particular its maximum internal arc distance M_m satisfies
Pr(M_m<L)→exp(−λ).
Also E M_m=log_(1/r) m+O_J(1). There is no nonlattice continuous limit without specifying the subsequence of thresholds. For J=1, all used chain arcs have distance 1 when m≥2.

## Local dependence and cancellation at overlaps

Work first with iid uniform colors Y_1,…,Y_m. For 1≤i≤m−L+1 let A_i indicate that none of the following L−1 positions has color Y_i. Its probability is p=r^(L−1). If the next occurrence of the same color exists later, A_i corresponds to an actual internal edge of distance ≥L. Otherwise it is a terminal occurrence. At most J such false events exist deterministically; their probability of occurring at all is at most J r^(L−1), since a color's terminal occurrence must precede the final L−1 positions. Thus at the critical threshold A-count and actual edge-count agree with probability 1−o(1).

For two starts at distance d, 1≤d<L, their colors must differ. Conditional on these colors, d−1 positions before the second start avoid the first, L−1−d overlapping positions avoid both, and d trailing positions avoid the second. Including the probability r of distinct start colors,
Pr(A_i A_(i+d))=r^(2d)(1−2/J)^(L−1−d)≤r^(2(L−1))=p²,
because 1−2/J≤r². Interpret 0^0 as 1. At distance ≥L the windows are independent. Thus all pair covariances are nonpositive, despite the overlapping windows.

## Elementary factorial-moment proof of the Poisson limit

For a fixed k, expand the falling factorial moment of X=ΣA_i over ordered distinct starts. When all starts are separated by at least L, their windows are independent and the contribution is asymptotic to (mp)^k (there are m^k(1+o(1)) choices since L=O(log m)). Sort any remaining start tuple and group it into clusters connected by successive gaps <L. If there are c clusters, b of them of size at least two, then the number of tuples of that cluster-size pattern is O_k(m^c L^(k−c)). Distinct clusters involve disjoint windows. Each singleton event has probability p, and each nonsingleton cluster has joint probability at most p² by its first overlapping pair. Hence the contribution is bounded by O_k(m^c L^(k−c) p^(c+b)), tending to zero when b≥1 and p≈λ/m. Summing finitely many patterns gives E(X)_k→λ^k. The factorial moments determine the Poisson limit (equivalently use the alternating factorial-moment Bonferroni bounds for the count distribution). Since the true edge variable differs only with probability O(Jp), it has the same limit. Finally the source's exponentially small total variation approximation transfers the conclusion to its actual uniform cover distribution. No independence of overlapping internal arcs was assumed.

The same proof with starts restricted to finitely many disjoint macroscopic position intervals and with each A_i assigned the start color gives joint Poisson counts having rates λ times interval length divided by J for each color. Widely separated marked windows are independent; the overlapping cluster bound still dominates every marked event. Thus the rare longest arcs are spatially spread in the chain, not tied to any one particular exterior layout, in this bounded-visit regime.

## Logarithmic expectation, with both tails priced

Write a_m=log_(1/r)m. For L≥a_m+1 the union bound gives Pr(M_m≥L)≤m r^(L−1); summing the upper tail gives O_J(1) above a_m. For the lower tail, X has variance ≤E X by pair nonpositive covariance. Since actual edge count is at least X−J, for E X>2J,
Pr(M_m<L)≤Pr(X≤J)≤E X/(E X−J)²≤4/E X.
For L≤a_m−y (and m large), E X=(m−L+1)r^(L−1)≥(1/2)r^(−y), so the lower tail also sums to O_J(1) as y increases. The exponentially small TV approximation to actual covers changes the expectation by at most m times its error. This proves the asserted expectation law.

The maximal visit count J must be fixed with m (as in the fixed quotient and slot setting of the source). Long edges compared with the fixed-distance geometric law thus require a logarithmic-scale statistic; neither law determines the selective exterior response or proves any Chan–Pak target coverage.

## Cross-index
- [S126 finite-state prime-game clock](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S126.md): a retained clock horizon must not be confused with individual state duration.
- [S220 binary witness envelopes](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S220.md): longest run structure controls a different observable from mean occupancy.
- [S245 ordered run budgets](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S245.md): the exact physical layout bounds which integer bases can arise.
- [Lagrange's shared-path covariance cancellation](https://github.com/eliottcassidy2000/each-problem/commit/a93e43222ed1529bdfddc5bfe90e08c9b0c1acb6) motivates isolating overlapping windows before taking limits. Here pairwise negative correlation is exact in the iid color model and full higher overlap control is by disjoint clusters, not merely pairwise information.
