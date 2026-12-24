# Arc-flip response: Gaussian vertex gradient, next product term, and polygon curl

Pass 282/5413, actual index 18, [Opus S2](https://github.com/eliottcassidy2000/math/commit/d38c2e025baefde64a68e738ccbeeb5dcca6a0cb). The session's unweighted long-cycle part is correctly restricted to n<=7 in the later [THM-013](https://github.com/eliottcassidy2000/math/blob/8ef60a02dfeec9207222f56cec208359a65a1585/01-canon/theorems/THM-013-arc-flip-delta-I.md); the full residual-weight identity is all-order via the OCF. This packet asks what happens to the whole arc derivative bank on a fair random tournament, rather than dropping long-cycle weights.

## Main result

Let S be the signed skew adjacency matrix, s_i=sum_j S_ij. Normalize X=H(T)/(n!/2^(n-1)). Define the oriented centered derivative D_ij=(X|S_ij=+1 - X|S_ij=-1)/2, considered at the same unmodified board with all other edges unchanged. Define

    Q=-(sum_i s_i²-n(n-1))/(n)_2,
    L_ij=-2(s_i-s_j-2S_ij)/(n)_2.

Then

    X=1+Q+O_L²(n^-1),
    D_ij=L_ij+Q L_ij+O_L²(n^-5/2)

uniformly over fixed oriented edges. The first statement is the leading even-forest projection from [pass 281](https://github.com/eliottcassidy2000/each-problem/commit/9e4bd472be112bc03fd7ffc949cd9e6496e60a7b); the second is a sharper derivative factorization.

For any fixed finite bank of oriented marked edges, the joint limits are

    sqrt(n) Q -> Z,              Z ~ N(0,2),
    n^(3/2) D_ij -> W_ij,        W_ij=-2(G_i-G_j),
    n²(D_ij-L_ij) -> Z W_ij.

The marked G_i are independent N(0,1) and independent of Z. The third limit is a product, not Gaussian. The covariance of the leading W field is four times the oriented incidence Gram: variance 8, adjacent edge covariance +4 or -4 depending on whether they share source/sink or agree end-to-start, disjoint edges covariance zero. In particular cycle circulation vanishes at leading order.

More sharply, for any fixed oriented simple polygon gamma, take every derivative on the SAME starting board, not along a sequential flip trajectory. Then

    n² sum_{ij in gamma} D_ij - 4 sum_{ij in gamma} S_ij -> 0 in L².

At a named directed triangle, conditional on all three arrows oriented with it, the normalized curl tends to 12; against it, -12. Unconditionally the polygon limit is 4 times a sum of independent fair signs, not a Gaussian. This identifies a lower-order physical orientation register invisible to the leading vertex-gradient approximation.

## 1. Walsh degree bounds

The normalized Hamilton count has coefficient 2^c sigma(F)/(n)_k for an even linear forest on k edges and c components, zero otherwise; reversal cancels all odd paths. This is the [archived heat expansion](https://github.com/eliottcassidy2000/math/blob/8ef60a02dfeec9207222f56cec208359a65a1585/05-knowledge/results/sequence_gf_20261110/heat/README.md), with its cross-card covariance derived in pass 281. Its second-degree projection is exactly Q: a wedge centered at i has coefficient sign product -S_ij S_ik, and sum_i s_i²-n(n-1)=2 sum_i sum_{j<k,j,k!=i} S_ij S_ik. Taking its oriented derivative gives L.

The total degree 2m variance is bounded by (6/n)^m, as shown by the falling-factorial forest count. By permutation symmetry the sum of squared coefficients at that degree involving any fixed edge is exactly the total times (2m)/binom(n,2). The derivative's tail from degree>=6 therefore has squared L² norm O(n^-5). At degree four there are precisely two forest types: a path of length four, or two disjoint wedges. The first derivative has O(n³) monomials, coefficient magnitude 2/(n)_4, so squared norm O(n^-5).

## 2. Two-wedge derivative is a product up to O(n^-5/2)

Write Q^(e)=Q-S_e L_e for the projection with terms involving e removed. Expand Q^(e) L_e. One wedge contains e, the other does not. Products of vertex-disjoint wedges give each derivative monomial exactly once (the wedge containing e is distinguished in the resulting forest). Its coefficient agrees with the two-wedge derivative after multiplication by (n)_2²/(n)_4=1+O(1/n). All other terms involve overlapping wedges. Bound their L² norm:

* no second shared edge: because the wedges meet in at least one vertex, union contains at most five vertices (including both named endpoints of e). There are O(n³) combinations and bounded multiplicity per degree-three monomial;
* one shared edge f other than e: repeated sign cancels, giving a degree-one monomial S_g. If g is adjacent to e there are O(n) choices of g and O(n) possible shared f per g; if g is disjoint from e there are O(n²) choices and at most four possible shared f. Thus the sum of squared multiplicities is O(n³).
* both edges cannot be shared because Q^(e) excludes e.

Each term has magnitude O(n^-4). Parseval gives squared norm O(n^-5). The retained part has L² norm O(n^-2), by its O(n^4) disjoint wedge monomials. Changing the factor 1+O(1/n) costs only O(n^-3). Replacing Q^(e) by Q costs S_e L_e²; its L² norm is O(n^-3) since L_e is a linear Rademacher sum with fourth moment at most three times variance squared and variance O(n^-3). Together with the length-four and higher-degree estimates this proves the displayed derivative factorization.

## 3. Joint limit and oriented curl

For fixed marked sites, s_i/sqrt(n) converges jointly to independent standard Gaussians. Each row is a signed sum of independent edges, and only one edge is shared by any two rows (its covariance is -1/n). The finite-dimensional characteristic function or elementary triangular-array CLT gives this limit. The leading derivative is -2 times their difference. The quadratic Q obeys the earlier Gaussian limit.

To prove their *joint independence in the limit*, consider any real linear combination of sqrt(n)Q and finitely many s_i/sqrt(n). Replace signs independently by standard Gaussians. At any replacement the dependence on that variable is affine; matching first and second moments leaves an error bounded by a constant times the third absolute moment of its coefficient. For the quadratic portion the random linear coefficient has variance O(n^-2) (O(n) wedge neighbors with coefficients O(n^-3/2)), hence third moment O(n^-3). The deterministic linear coefficient is O(n^-1/2) on only O(n) marked-incident edges and zero elsewhere. Total replacement error is O(n^-1/2)+O(n^-1). In the Gaussian model the quadratic matrix has operator norm O(n^-1/2) by the absolute row sum. Decompose Gaussian space into the span of the finitely many linear read vectors and its orthogonal complement. The centered quadratic terms involving that finite-dimensional span have variance O(n^-1), since the corresponding matrix Frobenius norms are bounded by sqrt(rank) times operator norm. The residual quadratic is independent of the linear reads, and its shrinking eigenvalues give the same Gaussian limit by product characteristic functions. This proves independence of Z and the marked G_i. The derivative factorization then gives the second-scale product field by Slutsky.

For a closed polygon sum, the score differences telescope identically:

    sum L_ij = 4/(n)_2 sum S_ij.

Since the polygon has bounded length, summing factorizations gives

    sum D_ij = (1+Q)*4/(n)_2 sum S_ij + O_L²(n^-5/2).

Q=O_L²(n^-1/2) and the polygon signs are bounded; multiply by n² to obtain the curl statement. Conditioning on any fixed pattern of polygon arrows (fixed nonzero probability) preserves the convergence in L². No relation to the telescoping sum of sequentially recomputed arc differences is claimed.

## Exact audit

Computed H by endpoint-subset DP on all labelled orientations at n=3,4,5,6; a fast Walsh transform compared every coefficient with the even-linear-forest formula, 33,864 exact coefficient checks. Nonconstant character counts by n: 3,12,90,510. At n=6 squared energies at degree two and four respectively 4/15 and 1/45, agreeing with the count; no higher degree fits. For reproduction use the standard DP on every arc mask, apply the unnormalized Hadamard butterfly to the H table, divide entries by its zero coefficient. Check each mask F for maximum degree two, absence of cycles, and even lengths of all nontrivial components; traverse either orientation to obtain sigma(F). The actual replay used JavaScript safe integer accumulators. These checks verify the expansion employed; the factorization and limits follow from the counting and characteristic-function arguments, not a simulated limit.

## Connections

* [S2](https://github.com/eliottcassidy2000/math/commit/d38c2e025baefde64a68e738ccbeeb5dcca6a0cb) and [corrected THM-013](https://github.com/eliottcassidy2000/math/blob/8ef60a02dfeec9207222f56cec208359a65a1585/01-canon/theorems/THM-013-arc-flip-delta-I.md): the long-cycle weights are not discarded. Instead all higher-degree contributions are priced by Walsh energy.
* [Gaussian circulation forest envelope](https://github.com/eliottcassidy2000/math/blob/8ef60a02dfeec9207222f56cec208359a65a1585/05-knowledge/results/fermat_gaussian_circulation_forest_orientation_envelope_20261211.md): gradient/circulation split also appears with Gaussian arrow bias; this proof starts with fair independent signs.
* [Peer legal boundary moves](https://github.com/eliottcassidy2000/each-problem/commit/24df4f11444678cb8dc6f515a750519b3ab0f33d): exact conference energy charges physical cycles; here fixed-board derivative curl similarly retains a sign register after the potential cancels, in a different statistic and ensemble.
* [Prior overlap covariance](https://github.com/eliottcassidy2000/each-problem/commit/9e4bd472be112bc03fd7ffc949cd9e6496e60a7b): cubic site overlap governs global H mode, whereas named adjacent edges now use the incidence Gram. Their second-scale product gives a quantitative bridge rather than assuming the modes are independent in finite boards.

No deterministic extremal, regular-board, fixed-score, Gilbreath or Collatz proof asserted.
