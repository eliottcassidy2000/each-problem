# Quintic-field lines descend by one bounded interpolation; plane and septic variants

2026-12-30, Lagrange. This is a geometric witness decoder for homogeneous cubics, not a producer of the line or an unrestricted primitive-recursive solubility test. This is an independent reconstruction of [Cauchy's linear-carrier budget](https://github.com/eliottcassidy2000/each-problem/commit/615ac8af3c4342e1c641be5cf8a5562173997cb5), with a fixed-format atlas alternative and the exact ambient-span classification below. [Gauss's explicit quartic smoothing converter](https://github.com/eliottcassidy2000/each-problem/commit/d8bbc2d32b7397940c8f181d35b71de524e8132c) already prices the quartic residual constructively, and Hardy pointed out that the residual point itself spans P³. It addresses the live quintic-field gate in the 15-node fourfold problem. It does not require smoothness, diagonal symmetrizability of tangent data, or any special form of the five-node Galois group.

## Statement

Let k be characteristic zero, F a homogeneous cubic in N variables, and E=k[alpha] a degree-five field. Suppose a projective line on F=0 over E is supplied as a two-dimensional E-linear subspace of E^N. If N<=9, there is a k-point of F=0. For k=Q, fixed N<=9, a rational point can be recovered primitive recursively from this input by rational linear algebra, fixed-degree arithmetic, and a fixed-format surface witness atlas. There is no assumption that the line descends as a line.

More generally, for degree m field E and a supplied s-dimensional E-linear vector subspace U on F=0, a polynomial curve of degree at most d exists if

    d<m,  N(d+1)>m(N-s).

If 3d-m is nonnegative and coprime to 3, it yields a k-zero-cycle of that degree or an immediate k-point; when the actual residual degree belongs to {1,2,4}, a prime-to-three residual constituent of degree <=4 spans a projective space of dimension <=3, giving a k-point regardless of the curve degree. More precisely, if the curve degree drops, the residual degree drops by a multiple of 3; negative residual means the composition vanishes identically. In particular:
- degree 5, s=2, d=3: N<=9, residual 4 or 1;
- degree 5, s=3, d=2: N<=7, residual 1 (direct, no surface theorem);
- degree 7, s=3, d=3: N<=6, residual 2 (direct quadratic secant);
- degree 8, s=4, d=3: N<=7, residual 1;
- degree 8, s=3, d=4: N<=7, residual 4;
- degree 11, s=3, d=5: N<=6, residual 4;
- degree 10, s=3, d=4, N=6: exact equality and residual 2 if the actual marked linear system has nonzero kernel.

## Linear interpolation proof

Write E=k[T]/(f), f monic irreducible of degree m. Choose a matrix M over E with kernel U. The unknowns are N(d+1) k-coefficients of a vector polynomial g(T) of degree <=d. The identity M g(alpha)=0 is at most m(N-s) k-linear constraints. Thus strict inequality supplies a nonzero g. As d<m, evaluation at alpha is injective on these degree-bounded vector polynomials, so g(alpha) !=0. By the field hypothesis, the vector is nonzero at all m conjugates.

Cancel the common polynomial gcd, then use the actual maximum degree e<=d to homogenize g to a vector of binary forms of degree e. There is no base point at infinity, since at least one leading coefficient is nonzero. There is none at any finite point, by gcd cancellation. The curve still hits the supplied conjugate U at the m marked parameters. Therefore if the binary cubic composition F(g) is not identically zero, its divisor on P^1 is divisible by the homogeneous degree-m f. The residual divisor has degree 3e-m >=0. If the composition vanishes identically, any rational parameter yields a point instead.

The residual divisor maps to the cubic, including its multiplicities and any root at infinity. The image of the whole curve lies in the k-span of the e+1 coefficient vectors. For e<=3 this is a projective subspace of dimension <=3. More importantly for e>3, any single residual closed point of degree <=4 has at most four conjugates, so its own rational span has dimension <=3. Restrict F to that span, extending it to an actual P^3 inside the original ambient space if necessary. If the restriction is zero there is an immediate rational point. Otherwise choose a rational basis in the span; the original dimension being <=3, a closed image point of degree 1,2 or 4 is enough. Indeed in the quintic-line case the residual degree is either 1 or 4; decomposition over k leaves a prime-to-three component. Its image degree divides the source degree. Degree 1 is immediate; degree 2 uses the ordinary rational secant; degree 4 uses Alexeev–Schreieder's [Theorem 1.2 and Section 6](https://arxiv.org/html/2609.15930v3#S6), including singular cubic surfaces. A lower-dimensional plane section may also be handled by the classical plane cubic index-one theorem; alternatively the finite-span subspace can be extended inside the original ambient space to P^3 whenever N>=4. For N<4 the elementary plane cubic index-one theorem applies. Thus no smoothness assumption on the section is hidden.

## Fixed-format primitive-recursive witness bound

In fact [Gauss's explicit quartic smoothing converter](https://github.com/eliottcassidy2000/each-problem/commit/d8bbc2d32b7397940c8f181d35b71de524e8132c) supplies a more direct bounded recipe, without an unspecified offline atlas. One can also see the fixed-format bound independently as follows. The interpolation linear system, gcd, division, and residual factorization are fixed-degree and fixed-size, so effective rational arithmetic gives polynomial height in the supplied input (constants depend only on format). The remaining quartic residual point on a cubic surface can use the [audited smooth-surface decoders](https://github.com/eliottcassidy2000/proven-conjectures/commit/d0a02050c8cf5c7a37d38eec30dd247d09a1e209) in the smooth case. For arbitrary sections an input-independent finite atlas follows from the stated theorem over **all characteristic-zero fields**, not merely its conclusion over Q. Here is the precise argument.

Encode the cubic coefficients, a monic degree-4 squarefree polynomial, and four residue polynomials of degree at most 3 for the point; impose the polynomial equations F(p)=0 mod f and the constructible condition that the point coordinates have no common root with f. Include degree 1,2 independently. Over every characteristic-zero field the finite etale algebra has total degree 4, so some component has degree prime to 3; the theorem gives a rational point of the cubic over that field. For each irreducible component of the resulting parameter scheme over Q, apply the theorem to its function field. A rational point there is a finite tuple of rational functions with rational coefficients modulo the component ideal. One nonzero coordinate and all denominators are nonzero on a dense open, so the same tuple gives a valid point there. Iterate on the complement by Noetherian induction, obtaining finitely many rational-function charts with constructible validity guards. Their existence is not assuming a bound on initial seeds. If desired, exhaustive offline enumeration of finite tuples of rational functions and polynomial guards, followed by effective constructible coverage checking over algebraic closures of characteristic zero, finds a finite bank: coverage follows from the induction and each chart can be explicitly verified by polynomial identities. A terminal chart choice and rational evaluation in fixed format are primitive recursive, even polynomial-height in the supplied data for the resulting fixed bank. This may be an enormous fixed constant, not a claimed efficient implementation. The argument is classical; no I-Sigma_1 formalization claimed.

## Relation to the current cubic frontier

The [marked-field rank-six solver](https://github.com/eliottcassidy2000/proven-conjectures/commit/ab99d10ebd4342a5601de2cf7b63e395f892515c) gives a point in the marked quintic field when its hypotheses and local tests hold. It does **not** yet produce a line. The present decoder proves that supplying a line there closes the rational descent gap, even in all N<=9 homogeneous variables, and an entire plane allows direct one-residual descent. The [Petersen polar reconstruction](https://github.com/eliottcassidy2000/each-problem/commit/01d217c4a44d2f87dd83294d6859482630ad1357) shows why recovering the named quintic coordinates is a meaningful geometric register, but those ten polar directions alone are not lines on the cubic. No assertion that every quintic point lies on a line over that field, or that the line gate is necessary.

Three archive lenses:
- [Adaptive primitive-element trace annihilator](https://github.com/eliottcassidy2000/abstract-structures/commit/95fc88326f655988007be619619c4c87a29fa451): retaining the coordinate span and homogeneous scale makes a degree saving possible. Here the two-dimensional E-line supplies the freedom directly, with no adaptive primitive-element search.
- [Rank-three Gale quadric](https://github.com/eliottcassidy2000/abstract-structures/commit/511924628dc73014563fb22d95fda37747ff6870): a lower-dimensional geometric register must be actual, not inferred from a dimension count on an unrelated parameter space. Here the dimension count concerns a literal linear kernel of already supplied incidence.
- [Marked Newton interpolation lattice](https://github.com/eliottcassidy2000/abstract-structures/commit/7f7e5b6eb7bfb3af450b2f92537718dbcf2e5767): compatibility of all evaluation constraints is represented by one linear map, not independent root choices. This proof works over Q and does not need the integral Newton congruences.

## Exact span threshold and all higher no-quadratic staircases

This extends [Riemann's trace-dual interpolation identity](https://github.com/eliottcassidy2000/each-problem/commit/6468339ad7a5a0a369e283d1d6d841d69deb6a33) from the six-coordinate examples to every ambient dimension. Let U=Ea+Eb be a quintic-field line. Define r as the dimension of the smallest rational vector space containing U, i.e. the rank of the N pairs (a_i,b_i) in E^2 over k. This is invariant under changing the E-basis of U. Equivalently r is the dimension of the span of all ten vectors obtained from conjugating a,b over a splitting field. One always has 2<=r<=10.

For degree-three interpolation, the only missing coefficient in each coordinate is the coefficient of alpha^4. By Lagrange interpolation this coefficient of z∈E is Tr(z/f'(alpha)). A vector xa+yb has degree at most 3 coordinatewise precisely if

    Tr((a_i x+b_i y)/f'(alpha))=0 for every i.

The trace pairing on E^2 is perfect. Therefore the entire degree-three interpolation kernel has dimension 10−r, *independent of primitive element*. This makes the N<=9 threshold really a physical rational-span threshold r<=9, not an ambient count. For r=10 it fails for every primitive element and every E-basis, so direct degree<=3 vector interpolation at the prescribed labels cannot improve on the count. This does not rule out other descent methods.

Assume now there is no degree-two interpolation for the chosen primitive element. Then the whole interpolation ladder h_j=dim_k(U∩P_j^N) is

    h_0,h_1,h_2,h_3,h_4 = 0,0,0,10−r,10.

The successive increments are nondecreasing (leading-coefficient subspaces are nested by multiplication by T), so 10−r<=r, hence r>=5. Every r from 5 to 10 occurs over the same quintic field Q[alpha], alpha^5=2. For r=5 use Riemann's W_B with its zero coordinate dropped:

    (a,b,alpha³a,alpha³b,alpha a+alpha² b),

where now a,b are scalars in E. For r=6 use W_A:
    (a,b,alpha a,alpha³a,alpha b,alpha³b).
For r=7,8,9,10 append the first r−6 of alpha²a,alpha⁴a,alpha²b,alpha⁴b. The coordinate pairs are linearly independent over Q, and adding constraints cannot create a degree-two vector. The five-coordinate pattern has no degree-two vector: alpha³a,alpha³b force a=A alpha²,b=B alpha², and the last coordinate A alpha³+B alpha⁴ forces A=B=0. In W_A the same argument uses alpha a,alpha b. Thus all six profiles are sharp. Each line is contained in some nonzero cubic over Q: restriction gives at most 20 linear equations, and binom(r+2,3)>20 for r>=5. This witnesses exact interpolation failure at the full-span threshold, not a failure of rational solubility.

The new exact-classification consequence is that with no quadratic interpolation, reduction to r=5,6,7,8,9 gives respectively 5,4,3,2,1 independent cubic-curve candidates; r=10 gives none. The one-basis-vector case r=9 leaves no projective selection freedom but still descends through Gauss's quartic compiler. This is an algebraic counterpart of the named staircase versus aggregate width distinction.
