# Independent audit and general paired-line Hermite interpolation

2026-12-30. The new paired degree-14 branch of https://github.com/eliottcassidy2000/each-problem/commit/ebb37f8d7903351d89b7ae2c468868576a1b74ae is correct. No Fano rank assumption, quadratic swap-kernel bound, or rational transversal is needed for it. This independently proves the dimension ledger and gives the general version.

Let F be a cubic form in N variables over Q. Suppose a line W over a degree-d number field E is spanned geometrically by two distinct singular points of the cubic. It is a 2-dimensional vector subspace over E. Polarizing F shows that F is identically zero on W: all degree-three terms in the two vector parameters repeat at least one singular vector. The restriction of its gradient to W is a scalar binary quadratic times a single covector h over E. Indeed over the splitting field, writing W=span(P,Q),

 grad F(uP+vQ)=6uv T(P,Q,-).

Thus the gradient image over E has dimension at most one (the formula descends by linear algebra on Sym² W), including the zero case. One can compute a spanning covector h using the coefficients of the restricted gradient over E; if zero, use h=0.

Choose a primitive element alpha with minimal polynomial m_alpha of degree d. For an N-vector of polynomials U_i(t) of degree at most m, impose

 U(alpha) in W,
 h(U'(alpha))=0.

The first costs at most (N-2)d rational linear equations (choose a basis of W's annihilator), the second at most d equations. So total at most (N-1)d. Set

 m=floor((N-1)d/N)=d-ceil(d/N).

Then N(m+1)>(N-1)d guarantees a nonzero rational coefficient vector by homogeneous linear algebra. Since m<d, its evaluation U(alpha) is not identically zero (otherwise all U_i=0). The actual cubic polynomial F(U(t)) vanishes at alpha, and its derivative is grad F(U(alpha))·U'(alpha)=0, so it is divisible by m_alpha². This works at every conjugate point, with no hidden real/complex choice.

Homogenize U and divide its homogeneous coordinate gcd before evaluation. The gcd is not divisible by the homogeneous minimal polynomial (degree d>m), and the derivative condition is unchanged as h annihilates W: differentiating a scalar multiple adds a multiple of U. Thus the resulting rational curve map has no basepoints on P¹ and its cubic pullback is either zero or a homogeneous residual after m_alpha² of degree at most

 3m-2d = d-3 ceil(d/N).

If the pullback is zero, evaluate at any rational point where the map is nonzero (after gcd removal there is no basepoint). If it is nonzero, the residual has degree congruent to d mod 3 using the actual post-gcd homogeneous degree; it may have a root at infinity and that root must not be discarded. If d is coprime to 3 and the upper bound is <=2, a residual factor gives a point of degree 1 or 2. Quadratic secant descent is elementary: a conjugate pair on a rational line either gives the residual rational third point of the cubic intersection or the line is contained. Coincident/rational cases are even easier. All operations use bounded polynomial/field arithmetic, no witness search.

## Application to fourteen paired nodes in P⁵

Here N=6, d=7 (the paired-line orbit), m=5; 36 unknown coefficients against at most 35 rational equations. The residual degree is at most 1. In the nonzero case the post-gcd degree cannot drop below 5 by the m_alpha² divisibility, so the homogeneous residual is exactly linear. The root is rational even if it is at infinity. No quartic or quintic terminal, and indeed no quadratic descent is needed in this paired sector.

## Bounded extraction of the line field without computing K3 Picard groups

Given the algebraic singular orbit of size fourteen, first compute the field of definition of its finite splitting data by ordinary fixed-degree number-field algorithms. The known exact-14-node K3 even-set theorem supplies the Galois-equivariant pairing, unless its canonical permutation has order 7/14 giving the previously priced quadratic subfield branch. In the actual pairing branch one need not algorithmically reconstruct the even-set code: enumerate all matchings of fourteen marks (13*11*9*7*5*3*1, a fixed finite number) and test Galois invariance. At least one succeeds. The seven resulting secant lines have distinct Plücker coordinates because no isolated singular line contains three singular nodes; the line orbit is transitive of size seven. Their projective Plücker-coordinate ratios generate the line field E of degree seven. Normalize a nonzero coordinate, and choose any nonrational ratio as primitive element (prime degree). Recover the E-linear subspace W by Plücker row reduction, find h by the gradient restriction, and run the 36x35 linear system.

All splitting degrees are bounded by 14!, matchings by a fixed constant, and the field/polynomial operations and linear systems are primitive recursive in the given orbit data. If the orbit must first be extracted from the defining cubic, a fixed-dimensional zero-dimensional singular scheme has bounded degree and Gröbner/elimination, factorization, and rational algebraic arithmetic have primitive-recursive bounds. No need to compute any conjectural motivic or K3 period data in the algorithm.

The degree-14 positive singular orbit is thereby priced once the stated canonical pairing or quadratic-subfield existence theorem is used. The method does not supply a rational point on an arbitrary smooth cubic, and it does not settle ordinary all-arity rational decision or its IΣ₁ proof. It gives a useful reason to keep a *line with its single tangent covector*, rather than interpolating each of the fourteen endpoints separately.
