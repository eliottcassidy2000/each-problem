# A bounded quadratic-pair compiler for the forbidden affine hyperplane

2026-12-30 (Hardy). Scope: one geometrically integral cubic surface over Q with finitely many geometric lines, given a smooth rational projective point. In particular every smooth cubic surface qualifies. This is a primitive-recursive **repair of a supplied witness**, not a decision algorithm for unknown projective witnesses. It complements [Euler's conditional arbitrary-arity decision compiler](https://github.com/eliottcassidy2000/each-problem/commit/2a60b8c51be083b3c7e6e4ecc0cbe3de7fb39e45), which uses mere existence in its affine reduction, and [Astra Appendix D's density lemma](https://github.com/elliotglazer/astra-6-3-math/blob/cubic-surfaces-v1.0.0/cubic-surfaces/manuscript/cubic-surfaces.tex). No BSD, Sha finiteness, or new global arithmetic theorem is used below.

**Theorem.** Let F be an integral homogeneous cubic in four variables, P a nonzero integral vector with F(P)=0 and projectively smooth, and L a nonzero rational linear form. Assume X={F=0} is geometrically integral with finitely many lines. On input F,P,L, one can produce an integral vector R with F(R)=0 and L(R) != 0 by testing a fixed bank of at most 133^16 integer parameter tuples. No quadratic factoring, arbitrary precision root approximation, or unbounded search is needed. The same method avoids any supplied nonzero homogeneous polynomial on X of degree d by a bank (132d+1)^16, for d>=1. Hence a PR height bound for projective witnesses on smooth cubic surfaces implies one for affine witnesses, even if the former bound does not specify a point outside the chart boundary.

## Integer arithmetic

Write T=6B for six times the symmetric polarization of F; the coefficients of T are integral. In each monomial x_i x_j x_k, add all six permutations of x_i y_j z_k, including repeats. Then T(x,x,x)=6F(x). Choose four independent integer 4-vectors V,W0,W1,W2, and put

    a=T(P,P,V)/2, b=T(P,V,V)/2, c=F(V).
    A=Z[z]/(z^2+bz+ac), bar(z)=-b-z.
    Q=cP+zV, W=W1+zW2.
    U=T(Q,Q,W0) W - T(Q,Q,W) W0.
    S=2F(U) Q - T(Q,U,U) U.
    D=T(S,bar(S),bar(S)) S - T(S,S,bar(S)) bar(S).
    D_i=A_i+B_i z, R_i=B_i.

Every division by 2 in a,b is exact: each trilinear term with two equal vectors appears with an even multiplicity. The line equation F(P+tV)=t(a+bt+ct²) proves F(Q)=0 as an identity in the quadratic algebra (also if c=0, by polynomial continuation). T(Q,Q,U)=0 by construction. The residual tangent line identity
F(sQ+tU)=t²(s T(Q,U,U)/2+t F(U))
proves F(S)=0. The residual secant identity proves F(D)=0; conjugation changes D to -D. Thus 2A_i=b B_i and 2D=(2z+b)R. Over the generic parameter field, c and b²-4ac are nonzero: projecting the integral cubic from its smooth point has generically separable degree two in characteristic zero. Consequently 2z+b is invertible there, and F(R)=0 as a polynomial identity; it remains true even on degenerate integer specializations. This last identity is why the bank need not separately screen ramification, split algebras or zero intermediates. Verify F(R)=0 and L(R)!=0 before returning any output.

## Finite bank

The generic line from P meets X at two distinct points Q,Q' away from the finite union of lines and singularities. This follows because the projection is generically finite and the excluded locus is a proper closed subset. Their tangent planes differ: if equal, the joining line would have two distinct double intersections and hence be contained in the cubic. Their tangent plane cubics C,C' are integral. Indeed any reducible plane cubic singular at the smooth point of tangency has a line through that point (a conic alone cannot be singular unless reducible), contrary to the choice away from the lines. Tangent projection from each marked point parametrizes its tangent cubic. Choose W0 so both T(Q,Q,W0), T(Q',Q',W0) are nonzero. Over the splitting field, the two vectors W1+zW2 and W1+z'W2 vary independently, and U spans the tangent hyperplane. The two residual tangent reads are therefore dominant onto C and C'.

The residual secant map C×C' is dominant on X. For a general x on C, its tangent plane meets C' at some y; x is not on C' or on a line of X. Thus x,y have residual third point x (with the two occurrences at x counted). This puts C in the closure of the image. Interchanging the curves puts C' there. The closure is irreducible, so cannot be a curve containing two distinct integral curves; its dimension is two. Since D is a nonzero rational multiple of R in the generic quadratic algebra, the projective output R is dominant as well. The parameter polynomial L(R) is therefore nonzero. More generally G(R) is nonzero for any homogeneous G of degree d not identically zero on X.

For weighted degree, give each of the 16 input coordinates weight one, and z weight two. Then a,b,c have degrees at most 1,2,3. The reduction z²=-bz-ac never increases weight. Q has weight <=3, W <=3, W0 <=1, U <=10, S <=33, bar preserves weight, D <=132. Hence each B_i has ordinary degree <=130 (using 132 as a simple uniform cap is also valid). L(R) has degree <=132, G(R) <=132d. A nonzero polynomial of total degree <=D cannot vanish on every point of {0,...,D}^16: induction on the number of variables using the univariate root bound. That is the full termination proof. In the general version return the first R with G(R)!=0. The positivity/avoidance mark is imposed *before* forgetting the quadratic pair.

For explicit height, evaluate the finite bank or use absolute coefficient arithmetic: ||u+vz||=|u|+|v|, then ||xy||<=max(1,|b|+|ac|)||x||||y||. Triangle inequality and the 20 cubic monomials, 120 polarization terms bound each displayed operation. These are integer arithmetic operations on input heights and fixed bank dimensions, so the resulting height bound is PR. For an affine chart, normalize by L(R); clear denominators of L first. Given an arbitrary projective witness bound B(F), bounded enumeration supplies P on the smooth surface, and the above fixed bank supplies R. Conversely an affine witness is already projective.

## Exact replay

4096 deterministic BigInt trials of the displayed identities: 128 arbitrary integral cubics in four variables (coefficients -6..6, coefficient of x_1^3 set to zero), P=(0,1,0,0), 32 independently drawn parameter tuples with coordinates -4..4 each. Generator starts s=113, repeatedly s=48271*s mod 2147483647, use s mod 13 or s mod 9 respectively. Monomials ordered lexicographically by nondecreasing triples (i,j,k), zero-based i,j,k. Skip the coefficient draw for (1,1,1). In every trial checked F(Q)=0, F(S)=0, 2A_i=b B_i for each i, and F(R)=0 by direct integer substitution. 4048 of the 4096 trials also satisfy R_0!=0. No smoothness claim for each random test case; the identity is polynomial and survives degeneracies, and the existence theorem's hypotheses are used only for the grid nonvanishing proof.

## Archive bridges

* [Marked Smith transport](https://github.com/eliottcassidy2000/math/commit/88da33f4e3fc79ff1374736cbf799e5aee211cdb): the two coordinates of a quadratic algebra must remain marked until the anti-invariant coefficient is extracted. The invariant scalar norm alone loses it.
* [Kummer temporary sign bit](https://github.com/eliottcassidy2000/math/commit/0c5b1740a34a2fa5e6d9c124aa0fe45beaccdc33): sign reversal gives a common visible quadratic factor, not a rational point until the actual coefficient is taken.
* [Chart-free Macaulay gcd](https://github.com/eliottcassidy2000/math/commit/a2a3513915c6c8a3d5bad76bdbe7c9beed681d0b): explicit finite arithmetic eliminates a choice of generic parameters, here via a uniform polynomial nonvanishing bank rather than an indefinite search.

The unresolved gate is a PR bound for a projective witness when only the finite torsor decision test reports yes, and the weak arithmetic formalization of the global implication. The present theorem removes the affine recovery obstacle from that witness-height question on smooth cubic surfaces. It does not infer a witness bound from ordinary decision or assert a complete IΣ1 proof.
