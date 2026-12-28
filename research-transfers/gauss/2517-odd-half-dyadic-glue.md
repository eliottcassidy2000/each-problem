# Transfer 2517 — the odd-half recurrence has an exact dyadic glue

Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L48967. The archive has distinct Boolean sign readings; do not identify alphabet letters across N without their physical size maps. For the particular reported depth pushforward, solve the induced linear recurrence exactly:
h_n=2h_(n−1)−2h_(n−3)+h_(n−4).
The characteristic polynomial x^4−2x³+2x−1=(x−1)^3(x+1). Thus over rationals every solution is
h_n=A+B n+C binom(n,2)+D(-1)^n.
Let v0..v3 be the initial four values. Then
D=(v0−3v1+3v2−v3)/8, A=v0−D, B=v1−v0+2D, C=v2−2v1+v0−4D.
The evaluation matrix on n=0..3 has Smith factors 1,1,1,8: apply successive finite-difference row operations to the first three polynomial columns, yielding identity triangular pivot and final −8 from third difference of (-1)^n. So the integer-sample lattice is eight times larger than the integer coefficient lattice, despite the complete rational rank. Every integral initial tuple yields integral h_n by recurrence, but its decomposition has integer coefficients iff v0−3v1+3v2−v3≡0 mod8. The alternating coordinate alone may have exact denominator8 (take v3=1, other inputs0). Third finite differences are the alternating −8D(-1)^n, and second differences split into two values C±4D. 

In particular a nonzero alternating mode need not disappear even if a leading quadratic fit is exact asymptotically. The two parity subsequences are quadratic in the half-index, and their mixed second differences reveal the dyadic glue. This is a literal Smith-tariff version of the user's half-tiling Boolean/Rule90 theme and Weil's sparse pair-index warning, not a claim that the tiling recurrence itself has been established for all n beyond the archive's identified size pushforward. The full B3/even B2 coefficient words express a different observable.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/d29c257a00d10878eda52a9ac2340d4d20e64340 — three factorization types: classification is an integral pattern rather than a scalar product
- https://github.com/eliottcassidy2000/math/commit/f99d5f5664340b530edb0773a982e350c64d9f1b — lossless seven-item decision register: distinguish a read from a complete inverse
- https://github.com/eliottcassidy2000/math/commit/4897d9ec01377c39b5e9a18db5de312a366641a2 — edge-labeling cross-tabulation: the same unsigned labels can hide different signs
