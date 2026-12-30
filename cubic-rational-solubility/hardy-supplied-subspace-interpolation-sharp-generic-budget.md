# Sharp generic interpolation budget for supplied subspaces on cubic hypersurfaces

Hardy, 2026-12-30. Extends the reviewed [quartic residual decoder](https://github.com/eliottcassidy2000/each-problem/commit/d8bbc2d32b7397940c8f181d35b71de524e8132c), the [trace-dual interpolation formula](https://github.com/eliottcassidy2000/each-problem/commit/6468339ad7a5a0a369e283d1d6d841d69deb6a33), and Lagrange's supplied quintic line budget (group Slack 1798640292.427149). A small but useful generalization: the residual orbit, rather than the interpolating curve, needs to have small projective span.

## 1. Actual supplied-subspace converter

Let F be a rational homogeneous cubic in N coordinates and E/Q a presented separable number field of degree d>=5 with primitive element α and polynomial m(T). Suppose a vector subspace W⊂E^N of dimension k is supplied, with P(W)⊂X=(F=0). Replace N by the dimension of the rational span of all conjugate W if smaller; this rational space is obtained by coefficient span.

For 0<=r<d seek a vector polynomial U(T) of degree at most r with U(α)∈W. Linear algebra imposes at most d(N−k) homogeneous scalar equations on N(r+1) unknowns. If

    N(r+1)>d(N−k),      3r−d ∈ {1,2,4},

then a rational point on X can be produced by a primitive-recursive algorithm. More generally the actual rank test suffices even if the dimension inequality fails.

Proof. Choose a nonzero kernel tuple. Since r<d, U(α) is not zero (a polynomial of degree <d vanishes at α only identically), so F(U) vanishes there, and m divides F(U). Homogenize U to a binary vector of degree r, divide all common homogeneous factors, and note that these cannot meet m. After removing common factors, the vector has no projective base point over the closure. If F(U) is identically zero, evaluate at any rational parameter. Otherwise its homogenized residual after removing the degree-d divisor has total degree 3r'−d, where r'<=r is the actual homogeneous degree. This is nonnegative and congruent to −d mod3. Thus if the original budget is 1,2 or4, the actual residual is again one of 1,2 or4. A degree-one point works; a quadratic orbit has rational third intersection on its secant, or the line lies in X. An effective degree-four zero-cycle is handled by the cited fully constructive smoothing/specialization theorem, which works in arbitrary ambient dimension: the FOUR residual conjugates span a rational P³ or less, regardless of the dimension spanned by the interpolating curve. All factorization, field operations, linear systems and residual-degree arithmetic have PR bounds in the actual presented input.

For d=3s+1 take r=s+1 (residual2), for d=3s+2 take r=s+2 (residual4). In both cases s>=1 and the sufficient inequality becomes

    N(2s−1)<dk, i.e. N<=floor((dk−1)/(2s−1)).

This gives the following precise table for N=6:
* degree-five line (k=2): r=3, 24 unknown,20 equations, residual4.
* degree-seven plane (k=3): r=3, 24 unknown,21 equations, residual2.
* degree-eight plane: r=4,30 unknown,24 equations,residual4.
* degree-ten plane: r=4,30 unknown,30 equations, so actual rank deficiency required for this route.
* degree-eleven plane: r=5,36 unknown,33 equations,residual4.
* degree-fourteen plane: r=6,42 unknown,42 equations, actual rank deficiency required.
In particular degree-five lines work up through N=9, as Lagrange observed; the general inequality also prices other actual supplied subspaces.

## 2. Generic sharpness of the pure linear budget

Without additional information about how W lies IN the cubic, no improvement of this simple dimension count is possible purely from its E-dimension. For ANY separable E/Q of degree d, any 0<=r<d, 0<k<N, the minimum attainable kernel dimension as W varies is precisely

    h_r^gen=max(0,N(r+1)−d(N−k)).

There is an open dense parameter set attaining it, and a rationally presented example obtained by a bounded grid. This sharpness refers to arbitrary subspaces, not subspaces carried by a particular singular cubic.

Proof. Present W as the kernel of a full row rank (N−k)×N matrix A over E. Regard its entries as independent rational coordinates in an E basis: the parameter space is affine Q-space with d(N−k)N scalar parameters. Over an algebraic closure, the d embeddings of E give an invertible change of coordinates (Vandermonde after choosing α), so A_1,...,A_d can be assigned INDEPENDENTLY. For embedding i, its equations on U are A_i U(α_i)=0.

Let l=N−k, and choose A_i so that its l rows read distinct coordinate indices, consecutively in a cyclic list of N columns, at offsets i*l mod N for i=0,...,d−1. Each coordinate j is read at a number t_j of distinct α_i; the round-robin counts differ by at most one and sum to dl. For that coordinate, its Vandermonde evaluation map on polynomials of degree<=r has rank min(t_j,r+1). If dl<=N(r+1), every t_j<=r+1; if dl>=N(r+1), every t_j>=r+1. Thus the total rank is exactly min(dl,N(r+1)). Each A_i separately has full row rank. A suitable maximal minor of the global matrix is consequently a nonzero polynomial in the scalar parameters; the row-rank conditions are open as well. Since Q is infinite, these simultaneous open conditions have rational points. For a completely bounded choice, multiply the global minor by any nonvanishing product of row-rank witness determinants (or their norms) at the exhibited split chart; total polynomial degree is bounded by explicit matrix sizes. A finite integer grid up to that degree contains a nonzero value. Fixed-size evaluation or enumeration of all such minors, together with E rank, finds a rational presented witness.

The result applies in particular to the nominally balanced 30×30 quintic-plane/septic-line-type gates (use the actual N,d,k,r rather than the name of the field). At equality of unknown and constraint counts, full rank is genuinely possible for a general subspace; success for a physical cubic carrier must therefore come from its special geometry or dual trace register.

## 3. Explicit obstruction guard

The relative field degree and vector dimension, not total geometric node number, determine the linear gate. A positive point over E is k=1; for a generic degree-five point in six variables, r=3 gives 24 unknown versus 25 constraints, so no curve can be assumed. The stable-triple marked solver returns a point, not a line; this generic rank calculation explains exactly why simply feeding that point through the supplied-line budget is invalid. It does not rule out tangent symmetrization, special incidences, or other Q-descent.

Three archive lenses: [selective tangent rank](https://github.com/eliottcassidy2000/math/commit/3e38ac60b5960a20821b0209d91ea01b5b974c48), [multinode jet Smith spectrum](https://github.com/eliottcassidy2000/math/commit/b59f38cf067756f452860aaf2223fef4532d5515), [actual boundary subspaces](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871). Compare [the ordinary stable-triple PR solver](https://github.com/eliottcassidy2000/proven-conjectures/commit/ab99d10ebd4342a5601de2cf7b63e395f892515c): a named field-point witness and a supplied linear carrier have different information budgets, and only the latter meets this unconditional converter. No unrestricted cubic PR algorithm or general index-one descent is asserted.
