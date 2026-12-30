# A primitive-recursive symmetric canonical-height comparison from an abelian group graph

This supplies the symmetric projective height chart missing from the [rank-two BSD seed reduction](https://github.com/eliottcassidy2000/each-problem/commit/87b60e4aa5f599e6df9d1c0478032b5ec714c82c) and the [local saturation cap](https://github.com/eliottcassidy2000/each-problem/commit/f4750953d7e2bd1185cef659b6e223004e59559e). Input is an actual abelian variety A over a number field K with a projective embedding and actual morphism graphs for inversion and doubling. The target is an explicit bound between a naive projective height and the canonical height of a symmetric ample line bundle, not a bound on the leading L-coefficient.

## 1. Make the polarization symmetric by literal graph coordinates

For the supplied projective embedding with L=O(1), take the graph of x↦(x,−x) and its Segre embedding. Its pullback line bundle M=L⊗[-1]^*L is ample and symmetric, with known projective equations obtained by elimination of the supplied inversion graph and Segre relations. Symmetry holds as a line-bundle isomorphism over K. The theorem of the square/cube gives [2]^*M≅M^4 over K. Compute a primitive-recursive projective regularity bound G using a homogeneous Gröbner degree bound and the Taylor-resolution bound for the initial monomial ideal, as in the [bounded common-residual compiler](https://github.com/eliottcassidy2000/each-problem/commit/009c6919a21c1a0040478195d6e5aa0658615638). Choose m sufficiently large for all degrees m and 4m sections to be restrictions of ambient homogeneous forms; the regularity bound suffices.

Let y_I be all degree-m monomials in the target Segre coordinates. They are the full Veronese coordinate bank (use all monomials, including dependencies, so its naive projective height is exactly m times the original). Pulling them back through [2] gives nonzero global sections of M^(4m) with no common zero, represented by ambient degree-4m forms P_I over K.

## 2. Recover the actual multiplication tuple by bounded linear equations

Use unknown degree-4m tuples Q_I in the homogeneous coordinate ring of the symmetric embedding. On the supplied graph of doubling impose Q_I(x)y_J([2]x)−Q_J(x)y_I([2]x)=0 for all I,J. The graph ideal is reduced (indeed the graph of a morphism of a smooth integral variety); membership in its fixed bidegree is finite linear algebra or effective Gröbner reduction. Solve the homogeneous linear system. It has a nonzero solution modulo the source ideal because the actual pulled-back tuple P_I exists. Any nonzero solution is a common scalar multiple of that tuple: locally choose a nonvanishing P_I and use Q_I/P_I, which is regular because the tuples are sections of the same line bundle. The cross-equations glue these functions, and a global regular function on a projective geometrically integral variety is constant. Hence a nonzero computed tuple has no common zero on A; no search for a good representative or extra saturation is needed. The construction is finite primitive-recursive arithmetic in the supplied field and graph presentation.

## 3. Explicit height comparison by a homogeneous unit ideal certificate

Write X_0,…,X_N for coordinates on the symmetric embedding and F_l for its homogeneous ideal generators. Since the tuple Q_I has no common projective zero on A, the affine cone ideal (Q_I,F_l) vanishes only at the origin over the algebraic closure. For each j an effective homogeneous Nullstellensatz/Hermann bound supplies D_j and a linear solvable coefficient bank for

X_j^(D_j)=Σ_I A_{jI}(X) Q_I(X)+Σ_l B_{jl}(X) F_l(X).

Choose homogeneous coefficient forms of degree D_j−4m in the first term. Everything is computed by bounded linear algebra over K. For each place v choose a norm of coefficient vectors using the maximum at nonarchimedean places, the absolute sum at archimedean places (a harmless combinatorial factor accounts for the number of summands). Set U_v≥1 to bound the Q_I coefficient norms, and V_v≥1 to bound every row sum of the A_{jI} coefficient norms in the above identities. These are 1 outside a finite support of denominators, and explicit sums of local logs are bounded by elementary algebraic coefficient-height bounds.

For a K-point x, choose j maximizing |X_j(x)|_v. The identities give

max_I |Q_I(x)|_v ≤ U_v max_j |X_j(x)|_v^(4m)
and
max_I |Q_I(x)|_v ≥ max_j |X_j(x)|_v^(4m)/V_v.

The second uses the chosen maximal coordinate j and homogeneity to cancel max |X|^(D_j−4m); the F_l terms vanish. Summing normalized log absolute values over places gives a computed primitive-recursive constant C satisfying

| h_sym([2]x)−4h_sym(x) | ≤ C/m.

Indeed the tuple Q represents the m-Veronese of [2]x; its common scalar normalization disappears from height by the product formula.

The canonical height associated to M, in this absolute logarithmic normalization, is lim_k 4^(−k)h_sym([2]^k x). Telescoping the inequality yields

|hat h_M(x)−h_sym(x)| ≤ C/(3m).

If the BSD regulator uses the Poincare pairing without dividing by [K:Q], convert using the explicit standard polarization factor and degree, not by silently equating height conventions. Thus any bound on the corresponding symmetric canonical norm immediately yields a naive-coordinate height bound with primitive-recursive overhead.

## Consequences and remaining gap

For a rank-two Eisenstein moving abelian variety, the [hexagonal lattice metric](https://github.com/eliottcassidy2000/each-problem/commit/d1c14026e718bb49d6bbdc69955cf06d3cec50d3) reduces the first seed to a regulator bound. The current higher BSD analytic approach lacks a verified quantitative central-coefficient upper bound. This height compiler would make the resulting finite point search explicit if actual abelian group charts, polarization and that analytic bound were supplied. It does not deduce the missing bound from mere analytic continuation. Nor does it construct global curve Jacobian/Prym projective equations from arbitrary curve data; our [local comparison test](https://github.com/eliottcassidy2000/each-problem/commit/009c6919a21c1a0040478195d6e5aa0658615638) avoided those equations for local purposes only.

The marked graph equations and homogeneous unit-ideal identities are analogous to the actual [tritangent comparison-function lattice](https://github.com/eliottcassidy2000/each-problem/commit/7a4e6cc6d993054dbfa36118cebef1bda88a708d): compare known sections by literal finite linear algebra, preserve the global divisor class, then certify no hidden denominator. The structural links to the symmetric regulator and the arithmetic input are explicit; no global PR witness algorithm or IΣ₁ theorem is claimed.
