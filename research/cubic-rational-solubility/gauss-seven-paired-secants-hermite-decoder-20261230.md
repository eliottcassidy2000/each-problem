# The seven paired singular secants have a primitive-recursive Hermite decoder

**Theorem.** Let F be a homogeneous cubic in six variables over Q. Suppose a degree-seven field E carries a line L in P5_E with two distinct geometric singular points of F on L. Then F has a rational point, obtained by bounded linear arithmetic. In particular a transitive degree-fourteen ordinary-node orbit with its canonical Galois-invariant pairing is a positive primitive-recursive witness branch. There is no small-swap-kernel, rank-six, Fano incidence, transversality, or independent-pair-line hypothesis.

## The extra derivative is one linear receipt

A line containing two distinct singular points is contained in the cubic (the restricted binary cubic has two distinct double roots). For each coordinate partial derivative of F, its restriction to L is a binary quadratic vanishing at those same two points. Thus all six restrictions are multiples of a single binary quadratic q over E (if all vanish, use the zero covector). In intrinsic notation there is an E-covector h, determined up to nonzero scalar, with grad F|L=q*h. It can be found by evaluation of the six restricted quadratics on an E-basis of the two-dimensional vector space W for L. This is the constant tangent hyperplane of the secant; we do NOT need either singular endpoint individually over E.

## Hermite interpolation by dimensions

Choose a primitive element alpha of E, minimal polynomial m of degree 7. Search for a nonzero six-component vector polynomial U(t) in Q[t]^6 of degree at most 5 with
1. U(alpha) in W;
2. h(U'(alpha))=0.
These are **linear** constraints in its 36 rational coefficients. Membership in W costs at most 4 equations over E, the derivative condition at most one. Hence there are at most 35 rational scalar constraints. Gaussian elimination returns a nonzero U. This dimension count is the decisive extra receipt: compared to ordinary secant interpolation, the derivative is only one additional equation per conjugate, not six.

By conjugation, F(U(t)) vanishes at all roots of m, and its first derivative vanishes there too:
d/dt F(U(t)) at alpha = grad F(U(alpha))·U'(alpha)=q(U(alpha))*h(U'(alpha))=0.
This remains true if U(alpha)=0. Thus m(t)^2 divides F(U(t)). The degree of F(U) is at most 15, so the residual quotient has degree at most one.

## Explicit decoder and all degeneracies

First divide U by the monic gcd of its six coordinate polynomials, obtaining a primitive tuple V. Because deg U<7, no coordinate gcd contains m, so m² still divides F(V). Equivalently use the homogeneous tuple, removing common roots including infinity before evaluating.

* If F(V) is identically zero, choose a rational t at which V(t) is nonzero (indeed coprimality ensures every finite t works).
* Otherwise deg V must be 5, since deg F(V)≥14. If quotient F(V)/m² is linear, its rational root t0 supplies V(t0)≠0. If quotient is constant, F(V) has degree 14 while deg V=5; the leading coefficient vector V_5≠0 satisfies F(V_5)=0, the residual root at infinity.

Every operation uses a bounded number of field operations, rational linear solves over Q, and univariate polynomial identities of bounded degrees. Given the pair-line field, this is primitive recursive in integer encodings. In the finite isolated singularity problem the pair field and line are extractable from the algebraic coordinates by bounded-degree splitting, finite Galois-action enumeration and rational linear algebra. If not supplied, one can enumerate the finitely many pairings of the fourteen sites and test their Galois stability, using the known canonical pairing theorem. Such bounded-degree algebraic-number procedures are primitive recursive; no unbounded rational-point search occurs.

## Scope and provenance

The line-field input exists in the paired fourteen-node sector by the [canonical K3 pairing](https://github.com/eliottcassidy2000/each-problem/commit/19db0126767f8792ae34aac659f3684c41d6b00c). The name-pair tangent covector was isolated in the [polar graph](https://github.com/eliottcassidy2000/each-problem/commit/3a4bc36c77f955dca2c1cf89aab54b8ae1ec3646); the [full swap example](https://github.com/eliottcassidy2000/each-problem/commit/1276f752a30da97c353695369cc4e37fb3f92642) is handled unchanged. The method works even when there is no rank-six Fano chart. It does not cover smooth cubics or the unrestricted primitive-recursive decision theorem.

The dimension argument generalizes: for a degree-d orbit of lines with constant tangent covector on a cubic in N coordinates, choose degree k with N(k+1)>(N-1)d and 3k−2d≤1; the same Hermite receipt suffices. For N=6,d=7,k=5, the exact slack is one. For line contained entirely in the singular locus the derivative receipt is free.

Cross-lenses: [first-return isolation](https://github.com/eliottcassidy2000/math/blob/ea527990b8322a229b4172e00a4cfc023ce7ab9f/01-canon/theorems/THM-1770-the-localisation-lemma-as-first-return-renewal-and-the-pair-only-closure.md) separates returned state from derivative; [named Plücker ports](https://github.com/eliottcassidy2000/math/commit/f4ea8c70ff2e62d637aa3d130c6ef7267026e09e) keeps the actual line field; [three-band Pascal Fano obstruction](https://github.com/eliottcassidy2000/math/commit/e2fb9fb3eb0810da715cd677c682559b5f413a70) distinguishes rank from incidence. Here retaining the tangent covector lowers the residual by an entire degree-seven factor.