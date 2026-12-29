# Sharp spectral escape rank at every even order

Extend [S46 skew Krylov spectral escape and near-regular Perron equality](https://github.com/eliottcassidy2000/each-problem/commit/e4696d8fcfb8400ab8a1936dc883c15cd071731c).

**Theorem.** Among near-regular tournaments of even order n≥4, the minimum possible number of adjacency eigenvalues off the line Reλ=−1/2 (algebraic multiplicity) is exactly 2 for n≡2 mod4, and exactly 4 for n≡0 mod4. An explicit four-cell construction works for *every* n divisible by4, with a closed polynomial for the four escaping eigenvalues.

The first case is the established regular-score-shore equality, attained iff both intrinsic score shores are regular. For n≡0 mod4 this is impossible, so the named skew Krylov space V=span{1,S1,...} has dimension≥3. But S is nonsingular: modulo2 it equals I+J, and at even n its square is I. Thus S|V is an invertible real skew matrix, so dim V is even and at least4.

For construction write n=2+2k with k odd. Use singleton sites a,b and two regular k-site tournaments X,Y. Direct a→b, a→X→b→Y→a. Make the X→Y cross matrix have all row and column sums (k+1)/2; e.g. a cyclic pattern. Then scores of a and every X site are +1, while scores of b and every Y site are −1. The four-cell constant subspace is invariant under S, since all cross cell row sums are constant and each internal cell is regular. It contains 1, hence dim V≤4; the lower bound forces equality. This includes k=1,n=4.

**Escaping spectral polynomial.** In the orthonormal constant directions of a,b,X,Y the skew block is
```
[   0      1      √k    −√k
   −1      0     −√k     √k
   −√k     √k     0       1
    √k    −√k    −1       0 ]
```
and the all-ones coordinates are (1,1,√k,√k). Equivalently using the symmetric and antisymmetric directions within a,b and X,Y, the skew block is a path with three edge weights 1,2√k,1. Its characteristic polynomial is z^4+(4k+2)z²+1. The polynomial u^T adj(zI−S)u equals n z³+n(4k+1)z (expand at infinity, using ||Su||²=n and parity). The rank-one determinant identity for zI−S−uu^T therefore gives the exact quartic
```
z^4 − n z^3 + (2n−2) z² − n(2n−3) z + 1 = 0,
z=2λ+1.
```
These are the four escaping adjacency eigenvalues; all remaining ones have Reλ=−1/2 by the exact Krylov theorem. No claim that this four-cell family globally minimizes or maximizes Perron radius beyond its sharp escape-rank count. In particular the even-half case is not an impossible rank constraint. Compare the older [regular critical-line dictionary](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/05-knowledge/results/session139_incidence_moduli_and_stability_20261102/regular_spectral/REGULAR_CRITICAL_LINE.md) and the [named score resolvent](https://github.com/eliottcassidy2000/each-problem/commit/a6a140a0959295cff8db6d818f65649bbf50527c). The two/four transition is a parity obstruction on the true spectral escape carrier, not an assertion about classical RH or ordinary Hamilton extremality.
