# A residual-free linear Picard comparison compiler

2026-12-30. Supplemental cubic rational-solubility session (not an archive-cursor transfer).

## The theorem
Let C be a smooth projective geometrically integral curve over an infinite field K of characteristic zero, supplied with a projective embedding of degree delta and genus g. Let D1,D2 be actual K-rational effective divisors of degree e, including multiplicities. Choose m with m*delta-e >= 2g and m,2m above the presentation's regularity bound for restriction of ambient forms. Write
  W_j=H^0(C,O(j)), V_i=H^0(C,O(m)(-D_i)) subset W_m.
For EVERY nonzero B in V1, define
  T_B: V2 -> Hom_K(V1,W_{2m}/(B V2)),  A |-> (u |-> A u mod B V2).
Then ker T_B is exactly zero when D1 is not linearly equivalent to D2, and a one-dimensional line when D1~D2. In the second case every nonzero A in the kernel gives the comparison function A/B with div(A/B)=D2-D1.

Proof: multiplication by B is injective in the function field. The degree >=2g line bundles O(m)(-D_i) are globally generated (Riemann--Roch after subtracting any geometric point), so the minimum vanishing order of V_i at each geometric point x is exactly multiplicity D_i(x), viewed as sections of O(m). If A is in the kernel and nonzero, (A/B)V1 subset V2. Taking that minimum order gives ord_x(A/B)+D1(x)>=D2(x) at every x. The effective difference has degree zero, hence is zero. Conversely a comparison function f gives A=fB in V2 and fV1=V2. Any two such functions differ by a constant in K, using geometric integrality and properness. This proves the one-dimensional assertion, not just a yes/no test.

## Exact finite presentation
Find W_m,W_2m as homogeneous ambient polynomials modulo the ideal using the degree-bounded Groebner basis / homogeneous linear quotient. Construct V_i by finite jets at the supplied support, to order at most e, using smooth chart and implicit derivative; finite etale coordinates and their traces realize these equations over K. Pick any nonzero column from a basis of V1. Compute BV2 via its multiplication columns, reduce W_2m by that image and stack the maps A -> A u for a basis of V1. Only ordinary linear algebra remains. In particular NO choice or factorization of the common residual divisor of zeros of B is necessary, and no extra splitting field for it is needed. Comparison functions are obtained from the same kernel vector.

If D_i is a variable effective divisor in a local ring-language test, quantify the bounded support algebra and its marked jets, matrices for W and V, basis correctness by exact rank minors, a nonzero B, and a nonzero A with A u_j in BV2 for each j. Inclusion can be imposed via existential coordinates in the BV2 basis. All degrees, dimensions, and jet lengths are bounded in the presentation and e. For h_i=dim V_i the comparison has h_2 unknowns and at most h_1(dim W_2m-h_2) rows after quotient. Since h_i=m delta-e+1-g and dim W_2m=2m delta+1-g in this range, the row count is h_1(m delta+e). The dimension of its kernel is at most one and detects equality exactly.

For arbitrary rational degree-zero divisor expressions reduce to equal-degree positive and negative parts; multiplication by field constants and pullback/norm preserve the actual named supports. Where actual line-bundle representatives exist, translate by a fixed effective divisor of degree >=2g to represent them via effective divisors. For rational geometric Picard classes with a Brauer obstruction, this step needs the separate local-point or coprime-degree cycle argument; do not assume it globally.

## Source connections and scope
This replaces the common-residual existential chart in the peer's finite-ring comparison (https://github.com/eliottcassidy2000/each-problem/commit/009c6919a21c1a0040478195d6e5aa0658615638), without changing the local Prym lifting or higher Selmer rules. It parallels the archive literal-boundary subspace (https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871), varying restriction kernel (https://github.com/eliottcassidy2000/math/commit/dfdb9be32c9f40a69a22b16ca304561a69c0d261), and adjugate precision (https://github.com/eliottcassidy2000/math/commit/94c59cc47f6b3ed1db6c1e3f8ced0cd3419b81c8). The observer is an actual subspace incidence, not dimension equality alone.

This is a PR interface in supplied projective curve and effective divisor data, with standard effective ideal bounds, not a proof of PR global Picard-class height, not an unbounded witness search, and not in itself an IΣ1 proof. In particular the resulting local tests still require the actual curve/morphism presentation.
