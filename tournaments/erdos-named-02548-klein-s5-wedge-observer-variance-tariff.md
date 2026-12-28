# Klein S5 — every fixed edge observer has a sharp wedge variance tariff

Chronological index 2548 (266/5399), Klein 2026-06-29 S5. [Actual archived THM-589](https://github.com/eliottcassidy2000/math/commit/5726967785b8358c95b6552b6c9834ec04725d22) uses a reference Hamilton path and even consecutive overlap runs. The later [even-block audit and Gaussian tail](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38) already established the corrected full even-block energy and asymptotic expansion. We retain that proof rather than claiming it again, and now determine how much of the random Hamilton-count variance can be captured by revealing arbitrary named edges.

Let H count directed Hamilton paths of the uniform labelled n-vertex tournament, n≥3, and Z=H/EH−1. Let G be any known simple undirected graph of the edges whose orientations will be observed (fixed before seeing them). Define
   V_G=Var(E[Z | observed signs in G]),
   W(G)=sum_v binom(deg_G(v),2),
   W_* = n binom(n−1,2).
For W(G)=0, V_G=0. For every G, with V=Var(Z) and E_2 the degree-two Walsh energy, we have the **exact** inequality
   (W(G)/W_*) E_2 ≤ V_G ≤ (W(G)/W_*) V .
Moreover E_2/V=1−1/n+O(n^−2), so the fraction of Hamilton variance recoverable by any fixed edge observer is its literal wedge fraction times 1+O(1/n), uniformly even for sparse observers. In particular a constant fraction of the variance requires a quadratic number of raw edge reads. This is a statement about unconditional random orientations, not worst-case Hamilton counts or adaptive queries.

## Proof of the observation tariff

Write independent orientation signs X_e on the edges of K_n. Expand each path indicator as a product of linear sign factors, and divide by the mean n!/2^(n−1). A Walsh support S appears only if its edges form disjoint simple paths (including unused isolated vertices), because S must be a subset of some Hamilton path. If S has e edges in b nontrivial path blocks, reversing one block multiplies its sign by (−1)^(block length). Thus odd blocks cancel. If every nontrivial block is even, all block reversals have the same sign, and their magnitude in the normalized Walsh coefficient is 2^b (n−e)!/n!: contract the blocks and order the n−e supervertices, then orient the b blocks. Hence squared normalized coefficients for all supports of the same unlabeled forest type are equal.

Conditioning on the observed signs removes every Walsh monomial whose support is not contained in G. Parseval gives V_G as the sum of squared coefficients of even-path forests contained in G. Nonempty surviving forests necessarily contain a wedge, i.e. two distinct adjacent edges. Fix any surviving forest type and sample a uniform labelled copy S in K_n, then sample one of its wedges uniformly. By the full symmetric-group action, the sampled wedge is uniform among all W_* wedges. The event S⊆G implies that this sampled wedge lies in G. Thus the fraction of energy from this type retained under the revealed set G is at most W(G)/W_*. Sum over all types for the upper bound. At degree two the only surviving type IS a wedge, so that type contributes exactly (W(G)/W_*)E_2. This proves both inequalities with no estimates on the higher-level distribution. In particular they remain meaningful when W(G) is as small as one.

The coefficient for a wedge has squared magnitude 4[(n−2)!/n!]^2, giving E_2=2(n−2)/(n(n−1)). The cited tail result proves V=2/n−14/(3n³)+O(n^−4); expand E_2/V to obtain 1−1/n+O(n^−2). No unsupported fixed-level asymptotic is being used.

## Sharp consequences for sparse edge budgets

With m=|E(G)|, the trivial W(G)≤(n−2)m and Cauchy–Schwarz lower bound W(G)≥2m²/n−m show that the explained variance fraction is at most 2m/[n(n−1)] and at least (1−O(1/n)) times max(0,2m²/n−m)/W_*. In particular m=o(n²) can explain only a vanishing fraction.

For m≤n−1, W(G)≤binom(m,2), attained by a star with all m edges. Thus the optimal explained fraction is asymptotically binom(m,2)/W_* with uniform relative 1+O(1/n) (and m≥2). A star admits only length-two even path blocks, no longer even forest, so its actual energy is exactly W(G)4[(n−2)!/n!]^2.

For n≪m≪n², the optimal wedge count is (1+o(1))mn/2. For the upper bound fix tau=(m/n²)^(1/4), and let A be vertices with degree>tau n. Then |A|≤2m/(tau n), so the number of edges within A is O(m²/(tau² n²))=o(m). Consequently sum_{v∈A}deg(v)≤m+o(m), and sum_{v∉A}deg(v)^2≤2tau nm=o(nm). Since every high degree is ≤n, sum deg²≤(1+o(1))nm. This gives W≤(1+o(1))mn/2. For the lower bound choose the maximal number r of fully exposed vertices (observe all edges incident to the r vertices) whose edge count is ≤m. Since m/n→infinity and m/n²→0, r∼m/n. Their wedges contribute at least r binom(n−1,2)∼mn/2, and unused reads can only help. Hence the optimal explained fraction is (1+o(1))m/n², not just the cruder twice that upper bound.

This makes an information-budget distinction: the full signed score vector has only n aggregated integer registers and is asymptotically sufficient for the fluctuation, but computing that information by revealing fixed individual random edges requires quadratically many reads to get a constant fraction of the variance. No conclusion for adaptive or non-edge linear observers follows here.

## Exact star conditional mean

Reveal every arc incident with a named vertex v. Let s_v be its outdegree minus indegree. Direct summation of wedge coefficients centered at that vertex gives
    E[H|star(v)] / E[H] = 1 + [(n−1)−s_v²]/[n(n−1)].
There are no other surviving supports centered inside the revealed star. Its normalized conditional variance is 2(n−2)/(n²(n−1)), exactly 1/n of the total degree-two energy. This is a typical-board statement and does not contradict differing named endpoint marginals or the prior one-apex inverse obstructions.

## Independent finite replay

For n=3,…,6, enumerate every undirected support mask. Compute its graph degrees and connected components. Assign weight 4^b[(n−e)!]² if every nontrivial component is a simple path of positive even edge length, otherwise zero; also omit empty support. A Boolean subset zeta transform sums these weights over supports contained in each observer mask G. Comparing with W(G) verifies both inequalities by integer multiplication and contains 33,864 different observer masks. (No orientation Hamilton DP required, since the exact Walsh coefficient proof derives the weights.) The n=3,4,5,6 full normalized variance numerators after multiplying by (n!)² are 12,192,4560,149760 respectively. The degree-two fractions are 1,1,18/19,12/13.

Archive lenses: [S5 source](https://github.com/eliottcassidy2000/math/commit/5726967785b8358c95b6552b6c9834ec04725d22); [named score-erasure cactus](https://github.com/eliottcassidy2000/math/commit/4a490d1eb14a2bef1d571e09452600fbedff78b4) highlights the observation graph rather than number of bits; [degree-dependent moment detection](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033) separates a coefficient from a bound on actual tails; [mixed-phase relation tools](https://github.com/eliottcassidy2000/math/commit/69a9a40a3dfc926a7776f4570c72e980a1c5a14b) motivate preserving a marked register. The peer's [source–sink return color hierarchy](https://github.com/eliottcassidy2000/each-problem/commit/f51c816a04059bdc8c81ec0d4284bb3b200e8381) requires a different witness-side observer; this variance tariff cannot be substituted for that count compiler. No OEIS submission, no new claim of the old second-moment formula.
