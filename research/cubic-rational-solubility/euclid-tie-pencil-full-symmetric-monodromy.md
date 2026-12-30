# Full symmetric monodromy after the three evaluation-class constraints

**Scope.** Complements Hadamard's exact tie interpolation in the coordination thread (1798618354.491719), Cauchy's [four-mark pencil](https://github.com/eliottcassidy2000/each-problem/commit/ec54276343f4fd6f25858c5cee5a5fb0d6c3f162) and Hardy's [prime-to-three contact tariff](https://github.com/eliottcassidy2000/each-problem/commit/bccd079ee7249a61a8587fa907275a5a98a5bfde). Dominance alone does not imply that the ordered-root cover remains connected. The following supplies that extra check for the coefficient-space interpolation, not for an arbitrary additional field of the source.

## General lemma
Let k be a characteristic-zero field, n>=3, and a_1,...,a_r be distinct k-rational sites, r<=n. On the full affine space of monic degree-n polynomials F, fix nonzero scalars h_i in k. Adjoin parameters z_i subject to z_i^3=F(a_i)/h_i. Then:
1. The resulting parameter cover is geometrically integral of generic degree 3^r.
2. Over its function field the geometric Galois group of F is still the full S_n.

Proof: extend constants to an algebraic closure. The r evaluations are independent affine linear coordinates: the first r coefficient directions have the Vandermonde matrix on a_i. Complete to a coordinate system. In the rational function field L the r classes F(a_i)/h_i are independent modulo cubes by the r distinct coordinate prime valuations. Thus E/L is elementary abelian of degree 3^r, and indeed E is rational with the z_i and unused coefficient coordinates as parameters. The splitting field M/L of the generic monic polynomial has group S_n, by elementary symmetric functions of n algebraically independent roots. Both extensions are Galois. Their intersection has group a quotient of S_n and also elementary abelian 3-primary. The abelianization of S_n is C_2, so this quotient is trivial. Hence M and E are linearly disjoint and the full ordering cover over E is connected. All arguments were geometric, not merely rational irreducibility. The same proof works with any odd prime power in place of 3 (and any number of independent evaluation divisors).

## Realization in the one-rational-root tie chart
Suppose d0=2 and g is monic with a simple rational root theta, d=3deg g>=3. Work with u as an independent parameter, a_i=theta+c_i u/g'(theta), c_i=-18,3,33. Starting from g^3-216u^3, impose the three equations
  F(a_i)=(c_i^3-216)u^3(1+u v_i)^3.
The residuals are O(u^4), so degree-two Lagrange interpolation in t-theta corrects them with coefficients O(u^(4-j)), j=0,1,2. The denominator of each Lagrange term is a nonzero constant times u^2. Add u*R(t)*prod(t-a_i) with deg R<d-3; this gives all remaining coefficient directions. For d=3 there is no R. Hence the map on u != 0 is exactly the rank-three Kummer cover in the lemma, after an invertible linear coefficient change (v_i <-> z_i=1+u v_i). The special polynomial at u=0 is g^3. The generic ordered-root monodromy remains S_d. This is stronger than merely retaining a nonempty coefficient open.

At infinity in the degree-d homogeneous monic model the value of d0 F is 2. At the other three marks the cube classes are 7,14,98: 2(c_i^3-216)=(-12)^3*7, (-3)^3*14, 9^3*98. Their nonzero values form the four projective directions of the span of [2],[7] over F_3 (or specialize to a smaller span with a trivial class over some extensions). Thus every local Frobenius functional on those two classes kills at least one; at unramified places with all marked values units, the marked value furnishes a cube whenever the Frobenius criterion applies. This retains a full ordered-root group while enforcing the marked pencil.

## What is not proved
Astra's actual first g can lack a rational simple root, d0 is not necessarily 2, the actual finite slice/pointed-cover extension may have other monodromy requirements, and choosing a curve with the desired marked arithmetic sheet remains separate. No all-input primitive-recursive witness or IΣ1 correctness follows. The lemma removes a *coefficient-space* monodromy objection to the restricted tie interpolation; it is not a substitute for the actual source's branch construction.

## Archive parallels
- [Finite Fourier-to-Omega profiles](https://github.com/eliottcassidy2000/math/commit/83d7ae5aefd72f588f851d10687ff1d2c67ab7df): keep the actual independent modes, not just their sum.
- [Variable Euler-Hamilton quotient](https://github.com/eliottcassidy2000/math/commit/b929bacd9a05f85a87390e8e0bcb197a8696b76b): two quotient reads can share a scalar but have distinct kernels; here the coprime quotient obstruction gives exact disjointness.
- [Eisenstein specialization](https://github.com/eliottcassidy2000/math/commit/5a56516faeecab854bd09a72119b279c77ba1a10): named valuation at each evaluation divisor certifies independent cube classes.
