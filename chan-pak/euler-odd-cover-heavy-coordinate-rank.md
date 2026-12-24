# The partition rank bound survives for heavy coordinates of an odd cover

This extends [the S235 partition argument](https://github.com/eliottcassidy2000/each-problem/commit/b838a5169a049ddd77d86589250125c93bd5d0ee) for new Hamilton paths. The statement is about abstract coordinate subcubes, so also applies to their completion cubes.

Suppose g proper subcubes, with repetitions counted, cover every point an odd number f(X) of times. Let δ=E(f−1) be the overlap excess and let p_i be the sum of the masses of the cubes fixing coordinate i. Then at most g−1 coordinates have p_i>δ. In particular for δ=0 this is the full active-coordinate partition bound.

**Proof.** Take the weighted Gram matrix of the g rows (1,z_1,...,z_a), where a is the number of heavy coordinates, z_i is the forced sign if present and otherwise 0, and the weight is the cube mass. For distinct coordinates, conditional independence in a coordinate subcube identifies the Gram entry with E[f X_i X_j]; the off-diagonal entries involving the constant are E[f X_i]. Its diagonal is (1+δ,p_i). Thus, for V=(1,X_1,...,X_a), the whole Gram matrix is exactly

    diag(1,p_1−δ,...,p_a−δ) + E[(f−1) VVᵀ].

The second term is positive semidefinite because f≥1. The first is positive definite by the selection threshold, so a+1≤g. This certificate uses two moments and works for any everywhere-positive cover, not just odd covers. A simple consequence for unit-coverage failures: since an odd cover has f≥3 wherever it is not one, P(f≠1)≤δ/2.

**Why the threshold cannot be dropped just from oddness, even for conflicting coordinates.** Use the two halves x=+ and x=−, plus two copies each of the opposite singleton corners Y=(+,...,+) and Y=(−,...,−) on k extra coordinates, leaving x free in the corners. This gives six proper cubes, coverage 1 or 3, and k+1 conflicting coordinates for arbitrary k. Here p_x=1 and every corner coordinate has p_i=δ=4·2^(−k). This hits the exact threshold and remains an obstruction if the allowed overlap tends to zero. It does not claim these six cubes are realizable by actual Hamilton paths. A physical improvement must control the low-mass coordinates or forbid such doubled caps.

Archive lenses: [support-six coimage](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L54346-L54355) motivates retaining signed incidence; [finite value gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151) motivates distinguishing positive gap from equality; [Smith determinant factors](https://github.com/eliottcassidy2000/math/blob/6e3ac8f6630914846d468973a347fc09cbb6993c/01-canon/theorems/THM-1320-trap-stratum-druzkowski-det-factorization.md) is a contrast: here the positive residual and diagonal form an actual Gram decomposition.
