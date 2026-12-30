# A polar-minor local compiler for every nonconical cubic: no singular-algebra search

Dec 30. This is an unconditional classical theorem, with a uniform primitive-recursive bound. It replaces the [finite-singular-locus precision fence](https://github.com/eliottcassidy2000/each-problem/commit/1a51839a391968d11a8040eaa7d4c260ccf577eb) by direct polarization, including positive-dimensional or nonreduced singular schemes. It also replaces the [generic plane bad-prime selection](https://github.com/eliottcassidy2000/each-problem/commit/d79a03b580ed4b1eabdde31688c7370dabf336b3) for homogeneous cubics in at least four variables. No global Hasse principle or primitive-recursive global witness theorem is implied.

## Exact congruence bound

Let F in Z[X_1,...,X_n] be a homogeneous cubic, and assume it has no cone direction in characteristic zero. Equivalently the integral matrix A of coefficient columns of the n partial quadrics d_i F is full column rank. (A vector P in its kernel has directional derivative identically zero; in characteristic zero the whole form is independent of that coordinate after linear change.) Pick any nonzero n-by-n row minor determinant D of A. For any prime p let delta=v_p(D).

**Theorem:** F has a nonzero Q_p-zero iff F=0 mod p^(4 delta+1) has a vector with at least one unit coordinate.

Necessity by scaling a projective point. Sufficiency: choose an integral primitive lift P to the residue vector, with v_p(F(P))>=4delta+1. Write q(Y)=grad F(Y) dot P, ell(Y)=grad F(P) dot Y, c(Y)=F(Y). Exact cubic polarization (also at 2 and 3) is

    F(sP+tY)=s^3 F(P)+s²t ell(Y)+st² q(Y)+t³ c(Y).

The coefficients of q(Y) are A P. By adjugate on the selected minor some coefficient has valuation <=delta, otherwise every P coordinate would be divisible by p. A quadratic's mixed coefficients are q(e_i+e_j)-q(e_i)-q(e_j), and its diagonal coefficients are q(e_i). Thus among n(n+1)/2 literal directions Y=e_i or e_i+e_j one has a=v_p(q(Y))<=delta. There is NO denominator loss even at p=2.

Case 1: some derivative d_i F(P) has valuation <=2delta. One-coordinate Hensel gives an exact zero of F since v(F(P))>=4delta+1>2v(d_iF(P)); the correction is divisible by p, so the lift is primitive. Its derivative remains nonzero by the same strict inequality.

Case 2: all derivatives have valuation >2delta. Fix the named Y above and abbreviate q=q(Y), ell=ell(Y), c=c(Y). Since v(ell)>2a and v(F(P))>3a, the polynomial

    G(s) = F(sP+qY)/q³
         = F(P)/q³ * s³ + ell/q² * s² + s + c

has Z_p-coefficients and reduction s+c. Hensel at s=-c modulo p (derivative 1) gives a root s_*. Put Q=s_*P+qY. It solves F(Q)=0 and is NONZERO, because the directional derivative grad F(Q) dot P=q³ G'(s_*) is nonzero, of valuation exactly 3a. In particular Q is smooth; primitizing by any common p-power only improves the derivative valuation. This argument needs neither extraction of an exact singular point nor a finite singular scheme, and works at every p including 2 and 3. It does not require the direction Y independent of P; nonzero directional derivative itself guarantees the output is not zero.

This also proves that if the nonconical F has any Q_p-point, it has a primitive smooth point with at least one derivative valuation <=3delta. The low-gradient branch yields <=2delta, the high-gradient branch <=3delta.

Exact replay: for primes 2,3,5,7, dimensions 3..6 and delta=0..3, 35 seeded high-gradient examples in each cell (2,240 examples). Constructed P=e_0, imposed v(F(P))>=4delta+1 and v(grad)>2delta, with polar coefficient min delta. 4,480 checks of named directions and 6,720 exact unit-derivative Hensel lift stages mod p^4 verified the scaled identity, existence/uniqueness of each digit and derivative value 3a. This tests the algebraic high-gradient mechanism, not an exhaustive solubility census or a Lean proof.

## All-place test: one determinant bank

At every p not dividing D, delta=0 and the condition is simply a nonzero zero over F_p. If n>=4, Chevalley–Warning gives one because total degree 3<n: the number of zeros is divisible by p, including the origin, and hence another zero exists. The preceding polar lift guarantees a smooth Q_p-point even if every residue zero initially found is singular. Therefore the ENTIRE finite-prime test consists of primes dividing D only, without any fixed exceptional primes, Lang–Weil constants, plane sections, absolute factorization over finite fields, genericity or discriminant specialization. At each such prime enumerate vectors mod p^(4v_p(D)+1) with a unit coordinate. Compute the minor by rational integer linear algebra and factor by bounded trial division. This is primitive recursive in arbitrary input arity and coefficient height.

For n=3 smooth geometrically integral cubic, combine the same polar test with the finite primes dividing its nonzero discriminant, since outside those the reduction is a smooth genus-one curve, hence has a point by Hasse. For singular geometrically integral plane cubic, the unique singular point is rational; the next affine argument produces a smooth point after radical reduction. Lower degree/factors handled separately. Real projective solubility of a homogeneous odd cubic in dimension >=2 follows by continuity on the sphere.

## Affine forbidden-line guard without quantifier elimination

Assume F is geometrically integral after removing its cone directions, and require L(X)!=0 for a nonzero linear form. Any smooth local point over Q_p or R has a local analytic neighborhood in the hypersurface; such a neighborhood cannot lie in L=0. Indeed coordinates at a nonzero derivative give a graph on an open ball in n-2 projective parameters. If it lay entirely on a hyperplane, either that hyperplane projects onto a proper affine subspace (impossible by openness), or the graph must be affine linear, forcing the restricted cubic on the hyperplane identically zero by polynomial nonvanishing on open balls. Geometric integrality and degree three rule that out. The polar lift above supplies the smooth point even when the given point is singular or lies at infinity.

There is also a purely algebraic singular-point move over any infinite characteristic-zero field: for a singular point P on L=0 of a nonconical cubic, q_P(Y)L(Y) is a nonzero polynomial of degree 3. Choose Y on the grid {0,1,2,3}^n where it is nonzero. Put Q=q_P(Y)Y-F(Y)P. Then F(Q)=0, L(Q)=q_P(Y)L(Y)!=0, and derivative along P equals q_P(Y)^3. This explicitly answers the singular-infinity question without classification of tangent cones or QE. For nonsmooth finite-field reductions we use the separate approximate polar lift, not this exact singular formula with an approximate P.

If F has radical R, do not use the original projective test blindly. If L|R is nonzero then a point of R already solves affine solubility. Otherwise reduce F,L to the quotient by R; projective-to-affine implies the result only on that nonconical geometrically integral quotient. The degenerate quotient and factor cases are the usual linear/quadratic or absolute-factor branches. Thus the affine local Boolean compiler on the main irreducible cubic branch is complete, including positive-dimensional singularities.

## Connections and scope
- [Marked Hensel charts](https://github.com/eliottcassidy2000/math/commit/9a8d21d4cff3a310451bf7569162a58587b08519) supply the ordinary derivative branch; the new argument switches to the polar quadratic before any singular algebra.
- [Tangent versus actual deformation](https://github.com/eliottcassidy2000/math/commit/61efa9fb4fcd0fde9e071f4e4f3ff7bc0c317b35) separates a vanishing derivative from a marked quadratic deformation; the scaled root equation supplies an actual lift.
- [Adjugate precision quotient](https://github.com/eliottcassidy2000/math/commit/94c59cc47f6b3ed1db6c1e3f8ced0cd3419b81c8) is the first nonzero polarization minor which controls this entire local budget.

Relative to the peer [arbitrary-arity conditional global decision table](https://github.com/eliottcassidy2000/each-problem/commit/2a60b8c51be083b3c7e6e4ecc0cbe3de7fb39e45), replace its pure-cubic projective/affine local subroutine by this explicit modulus. Arbitrary polynomial systems on torsors and abelian varieties are NOT covered merely because their base is cubic. Global correctness and global positive witness extraction remain separate; this is a complete local theorem, not evidence that BM suffices or that full BSD is formalized in IΣ1.
