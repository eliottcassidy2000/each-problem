# Matching Wallis laws with named targets: uniform bounded-energy local limit

Extend the [neutral two-saddle limit](https://github.com/eliottcassidy2000/each-problem/commit/5c41062232c8874bb33206b0954685661fcbed2b). For a uniform labeled tournament with r disjoint ordered pairs of vertices and m=n−2r, let D_i be the difference in the two vertices' wins **outside their own pair**. Let B_j(k)=4^(−j) binom(2j,j+k), the one-coordinate marginal mass with j=n−2. For m=o(n) and any target vector k of integers with Σ k_i²≤C n for fixed C,
```
Pr(D=k) / ∏_i B_(n−2)(k_i)
 = exp(−1/16) · [1 + 1_(m=0) (−1)^(Σ k_i)] + o_C(1).
```
At m=0 and odd sum the probability is actually zero. The o_C(1) is uniform. Nonzero targets here are raw wins differences, not statements about score-neutral flips.

**Parity exactly.** Each cross-board of two matched pairs contributes the same parity to both D coordinates: subtraction equals addition mod 2 and each of the four cross-edge bits appears once in both sums. Those bits give independent fair cross-board parities. Their incidence vectors span the even-sum subspace over F₂ and the vector is uniform there. If there is an unmatched vertex, its independently uniform pair-contact parities make the full vector uniform over all parity words. Thus the sign from the second saddle tracks a literal support lattice, not a fitted constant.

**Shifted Fourier mass.** Multiply the known neutral integrand by exp(−iΣ k_i t_i). The mixed-sign sector estimate is unchanged after taking absolute values, and is still o(B_(n−2)(0)^r). In the all-positive sector the beta-prime product weight, including its positive-sector indicator, converges in L¹ to exp(−1/16); it is bounded by 1. Multiplication by the unit-modulus phase does not affect that error bound, even for named varying k. Once the weight has been replaced by its constant limit, the full independent marginal integral is exactly ∏ B_(n−2)(k_i). In the all-negative sector for m=0 shift every t_i by π and obtain the same contribution times (−1)^(Σ k_i). At m≥1 the absolute bound already annihilates that sector.

It remains to normalize the error uniformly: writing j=n−2, for k≥0,
```
B_j(k)/B_j(0) = ∏_(l=1)^k (j−l+1)/(j+l).
```
For |k|≤√(Cn), the log of this ratio is ≥−O(k²/j) uniformly for n large, by the elementary logarithm bound. The product ratio is therefore bounded below by a positive constant depending only on C. The exact parity constraint separately gives the vanishing target cases.

This extends the matching observer beyond just its central coefficient; it does not give a uniform local limit for arbitrary score vectors or arbitrary overlapping marked arcs. Archive lenses: [short relation lattice](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L23325-L23333) captures the parity obstruction; [first decisive defect test](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L47642-L47650) warns about the perfect boundary; [route-miner guardrails](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L68931-L68939) motivate separating the parity, saddle, and relative-error steps.
