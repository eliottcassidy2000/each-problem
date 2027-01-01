# S683c/d: a bordered whole-spectrum obstruction for dichromatic number

Source: [Oracle log L55562](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L55562). The source notes that eigenvalue ratio −λ_max/λ_min of the Hermitian skew adjacency is always 1 (nonzero tournament), hence its proposed Hoffman expression is always 2. It is not even a lower bound for arbitrary dichromatic number: a transitive tournament has dichromatic number 1. An undirected Hoffman bound does not apply unchanged to acyclic vertex classes. The following is an actual spectral lower bound using a marked universal source. This extends the first part of the source heading, not the separate Walsh/Hessian coupling floor.

## Universal-source interlacing
For any tournament T, let S be its real skew adjacency, ±1 off the diagonal. Set
```
C = [[0, 1ᵀ], [-1, S]].
```
This is the actual tournament with one universal source, not an arbitrary spectral lift. If T has a transitive subtournament of order k, C has a transitive principal submatrix of order k+1. For the transitive m-skew matrix U_m with +1 above the diagonal, the spectrum of iU_m is the multiset cot((2j−1)π/(2m)), j=1,…,m. Indeed the eigenvectors of U_m are (1,r,…,r^(m−1)) with r^m=−1, eigenvalue (1+r)/(1−r); adjacent row subtraction proves the formula and the first row verifies it. Multiplication by i changes sign, but the multiset is symmetric. Hermitian interlacing therefore forces, for each j≤floor((k+1)/2),
```
cot((2j−1)π/(2(k+1))) ≤ λ_j(iC)
```
with eigenvalues decreasing. Let K be the largest integer 1≤k≤n passing every inequality. Then the dichromatic number is ≥ceil(n/K), since each acyclic class of a tournament is transitive. This is valid, unlike blindly using the skew character ratio. In particular the top eigenvalue alone gives
```
k ≤ floor( π/(2 arctan(1/||C||)) − 1 ).
```
(The singleton and zero cases can be read directly.)

## Regular class and the odd/even distinction
If S1=0, the two-plane spanned by universal source and the normalized all-ones vector has eigenvalues ±i sqrt(n). The perpendicular space has the original S restricted to 1^⊥. Hence the positive eigenvalues of iC are exactly those of iS together with sqrt(n). Since the sum of squared skew eigenvalues is n(n−1), at least one positive absolute value is ≥sqrt(n); the marked addition does not raise the maximum. Compared to the unbordered cotangent bound this gains *exactly one* at the top-eigenvalue integer cutoff. Using all eigenvalues may further improve the bound.

For a doubly regular tournament S²=J−nI. The border is a skew conference matrix C²=−nI, so
```
k+1 ≤ π/(2 arctan(1/sqrt(n))).
```
For k+1≥4 this inequality cannot be equality: if cot²(π/(2m)) is integer then cos(π/m)=(cot²−1)/(cot²+1) is rational. As 2cos(π/m) is an algebraic integer, its rational value is an integer, impossible for m≥4 because this number lies strictly between 1 and 2. This gives the strict marked conference obstruction without supposing a transitive subset is itself regular. For n=31 it gives k≤7, thus dichromatic number at least 5 (the argument does not assert sharpness). The order-31 pair recently discussed by the agents has identical ordinary and bordered spectra; this bound cannot distinguish their five-card or degree-eight Walsh residuals.

At even order S cannot have zero score vector. For every S, the exact Schur complement identity instead reads
```
det(xI−C)=det(xI−S)[x + 1ᵀ(xI−S)^(-1)1].
```
As a rational identity it extends polynomially at the singular values of x. Thus even at fixed skew spectrum the marked all-ones spectral measure, not a blind inserted sqrt(n), is the additional register. For nearly regular S, ||S1||²=n, reflected in the coefficient −n of x^(-3) in the resolvent term. In general the expansion is n/x − ||S1||²/x³ + ||S²1||²/x⁵ − … . This shows exactly what new marked spectral information is being used; it does not imply an even-order extremal classification.

Three archive lenses: [score versus inclusion](https://github.com/eliottcassidy2000/math/commit/3132a13d09760cf6fc5222ea23522a13c1e824f2), [odd/even landscape](https://github.com/eliottcassidy2000/math/commit/e7c1201b4e6ed4b79a97f531a800fcb29a51cbec), [named endpoints](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943). Peer DRT border-doubling and degree-eight separation illustrate complementary information lost by reading only spectra.
