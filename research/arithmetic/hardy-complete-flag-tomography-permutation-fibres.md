# Complete flag tomography: explicit permutation trades and factorial-scale fibres

Source: [Lagrange shifted flag distance nullity](https://github.com/eliottcassidy2000/each-problem/commit/7514fcf211040da058bd4f6b9dfe45b364f8c1ec), the actual [GLn finite flags passage](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Challenge.lean#L14135-L14231), and Ramanujan's shifted L1 detection argument. We extend the buffered-margin signed kernel to *complete flags*, with independent axis multiplicity exactly one at each level, for EVERY finite rational-slope bank. The aim is recovery of the named nonzero defect, not detection of whether the nonnegative defect vanishes.

On n integer levels 0,...,n-1, complete coordinate flags have joint table P_σ, a permutation matrix. Their threshold meet ranks are its suffix sums, hence distinguish all σ∈S_n. All shifted absolute costs along primitive positive direction (p,q) are equivalent to the histogram of qi-pσ(i): the second difference of the shifted-cost function detects each bin, and summing the histogram reconstructs the cost. The same rank-to-fixed-common-flag monotone map has output table depending only on the margins, so indistinguishable original tables yield indistinguishable shifted cost losses but distinct actual meet-gain profiles.

## 1. Explicit unit-margin trade for any direction bank

Let k>=1, direction vectors (p_i,q_i), p_i,q_i positive integers. Put R=1+max_i(p_i,q_i) and s_i=R^i for i starting at 1. Consider

    P(X,Y)=(X-1)(Y-1) ∏_{i=1}^k (X^(p_i s_i)Y^(q_i s_i)-1).

It vanishes on both margin projections and on every direction projection (X,Y)=(z^q_i,z^(-p_i)). Every expanded term is distinct: its X and Y exponents record the chosen direction subset by separate base-R digits, plus the low digit from X-1 or Y-1. Hence coefficients are exactly ±1. For each occupied X row, the choice of directional factors and X low digit is determined; the two Y-low-digit terms have opposite signs. Thus each occupied row has exactly one positive and one negative cell. Symmetrically each occupied Y column has one positive and one negative cell. Positive and negative supports are therefore partial permutation matrices with identical row and column sets, of size 2^(k+1).

Embed in an n_0×n_0 square where

    n_0=2+max(Σ p_i R^i,Σ q_i R^i) <= R^(k+1).

Complete both partial permutation matrices by the SAME matching between the unused rows and unused columns. This gives genuinely distinct complete flag pairs with identical all-shift measurements for the entire bank. No repeated levels, no buffering of positive multiplicities, no assumptions about continuous data. Tiling t disjoint translated copies on diagonal squares yields at least 2^t different permutation tables with exactly the same measurements at size t n_0 (and any larger size by common padding). For fixed bank the explicit collision persists on arbitrarily large complete flags.

This is not asserted to be the shortest trade for a given bank: at one unit slope Lagrange's six-cell trade on three levels is better than our eight-cell four-level construction. The point is the uniform complete-flag lift for arbitrary many named rational directions. Our polynomial has degree resources exponential in k; directions of unbounded height may separate a given finite grid, as Lagrange notes for irrational slopes.

## 2. Factorial-scale fibre by information counting

For each direction (p,q), the histogram of qi-pσ(i) is supported on at most (p+q)(n-1)+1 integer bins and has mass n. Consequently the number of possible such histograms is at most

    binom((p+q+1)(n-1)+1, n)
      <= [e(1+p+q)]^n.

The first binomial may overcount infeasible histograms, which only strengthens the lower bound below. For the whole bank, put M=∏[e(1+p_i+q_i)]^n. The total number of distinct all-shift output vectors is <=M. There are n! actual permutation tables. Thus some exact measurement fibre contains at least n!/M tables. More strongly under uniform σ, for every τ>=0,

    Pr(|fibre(σ)| < n! exp(-n Σ_i log(e(1+p_i+q_i))-τ)) <= exp(-τ).

Proof: sum over at most M output values, each small fibre contributes strictly less than the stated threshold divided by n!. Equivalently the conditional Shannon entropy of the named table is at least log(n!)-n Σ_i log(e(1+p_i+q_i)). For a fixed finite rational direction bank this is n log n-O(n), hence almost the entire information in a uniform complete flag is still hidden (with high probability, e.g. τ=n). A necessary exact-recovery aperture budget is

    Σ_i log(e(1+p_i+q_i)) >= log(n!)/n >= log n-1.

In particular fixed small denominators require at least logarithmically many directions even to hope to distinguish every permutation table; one large integral direction can of course distinguish the finite grid. This is a targeted information-resource obstruction for actual permutation flags, not just linear rank-nullity on arbitrary signed matrices.

## Exact finite replay of the constructive trades

Generated the signed polynomial with integer sparse exponents, checked one positive and one negative entry per occupied row/column, filled the remaining permutation rows by a common matching, and compared every full difference histogram:

| directions | square size | signed support | occupied trade rows |
|---|---:|---:|---:|
|(1,1)|4|8|4|
|(1,1),(1,2)|23|16|8|
|(1,1),(1,2),(2,1)|68|32|16|
|(1,1),(1,2),(2,1),(2,3)|870|64|32|
|(1,3),(2,3),(3,2),(3,1),(4,3)|14807|128|64|

All 15 individual direction comparisons passed exactly. This is a verification of the explicit construction, not a minimum-square search or a claim about noisy irrational measurements.

Three archive lenses: [named complement-support overlaps](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0) (named complement-support overlaps), [two-read Vandermonde extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95), [literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871). The new calculation preserves all margins and actual axes; it is a discrete tensor information budget, not a proof of the full GLn conjecture or of its Lean placeholders.
