# Uniform avoidance on plane cubics: one chart defeats an entire finite bank

**Theorem.** Given a smooth projective plane cubic C over Q and any finite list of nonzero polynomials P_i in Q[X,Y], there is a primitive-recursively constructed rational projective change of coordinates with the following properties:

1. No rational point of the transformed cubic is at infinity.
2. Every rational point in the new affine coordinates avoids **every** P_i=0.

One can even force the same avoidance on all points over one effectively chosen Q_p. Consequently, even the promise that the whole affine rational locus avoids a supplied finite plane test bank (and the projective closure has no rational points at infinity) does not simplify **projective** cubic solubility under primitive-recursive many-one reductions.

## Proof

Use the [external-line construction](https://github.com/eliottcassidy2000/each-problem/commit/7b13c4a13272b0367530355da4a4d4217cce5d14) and add a common local contraction. Clear denominators and let P be the product (1 for empty list). If D=deg P, a grid of side D+1 supplies an integer pair (s,t) with P(s,t)≠0 by interpolation. With Δ the nonzero resultant of the three homogeneous partial derivatives of an integral model, take a prime divisor of 6|Δ P(s,t)|+1 by bounded search. Then p≥5, the reduction is smooth, and P(s,t) is a unit.

For clarity, if the reduction has N rational points then each line has at most three. The counts by incidence and ordered pairs imply at least p²+p+1−(p+1)N+N(N−1)/3 external lines. After multiplication by 3 the quadratic has discriminant −3p²+12p+4<0. Choose such a line L=0 by enumeration, and complete L to a basis U,V,L of linear forms modulo p. Lift to integral forms. Use

    [pU+sL : pV+tL : L].

This is invertible over Q. For any projective Q_p-point scale to integral coordinates not all in pZ_p. Then L is a unit, so the new affine point is integral and congruent to (s,t). Thus P never vanishes. The transformed dehomogenization has degree exactly three as a smooth cubic has no line component. The inverse projective change recovers all projective rational points. Conversely homogenization solves the promised affine problem using a projective solver. The determinant contains p² **on purpose**: good reduction is required on the input model, not on the contracted output.

This construction is bounded even without appealing to general resolution. For an original affine problem, transport the original excluded line as a separate nonvanishing condition. One cannot silently identify projective solubility with solubility of an arbitrary preassigned affine chart.

## Modular and Coleman consequence

Prescribe any finite collection of pairwise different nonconstant rational affine-linear marks, including parallel ones. The output can be made to have, **at every rational point**, only non-CM, pairwise geometrically nonisogenous j-invariants on those marks. Indeed:

* exclude each of the 13 rational CM values on each mark;
* exclude Φ_N(f_i,f_j)=0 for every pair and N in {1,…,18,21,25,37}.

All exclusions are nonzero polynomials. Independent affine coordinates make this immediate. In the parallel case, identical marks are excluded by hypothesis and the modular curve at level N>1 cannot be a line: the orders of the poles of j(τ),j(Nτ) at infinity are 1 and N. A line contained in the correspondence would give uncountably many zeros of a nontrivial holomorphic function. The finite levels suffice over Q because a generator of geometric Hom between non-CM elliptic curves over Q has a cyclic kernel fixed by Galois; see [the one-mark theorem and sources](https://github.com/eliottcassidy2000/each-problem/commit/d26a57519f2594d57d66ef79bd1198a3982796b7). Avoidance of the polynomials works over Q_p, but the deduction excluding all geometric isogenies from the finite level list is for Q-points.

In particular the product of elliptic curves associated to these marks has **geometric endomorphism ring Z^m** at every rational point, m the number of marks. So even one explicitly known abstract endomorphism ring for this auxiliary product, as opposed to the general [Coleman bank](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AbelianVarieties/UniformBounds/Statement.lean#L64-L66), does not by itself yield a simpler cubic decision problem. This does not trivialize the Jacobian of C.

For the specific marks X,Y,X+Y+1 one can see this without a rational-isogeny classification. Use an external line simultaneously at two distinct good primes p,q via CRT. In its chart the initial coordinates are integral at both primes. Shift X by 1/p and Y by 1/q. The three pole sets among these primes are respectively {p}, {q}, {p,q}. Singular moduli are algebraic integers and classical modular polynomials are monic up to sign in either variable, so the pole sets distinguish the three isogeny classes.

**Scope.** This is a uniform obstruction to finitely many preassigned low-dimensional tests, not to banks chosen adaptively from the transformed equation. It does not decide the remaining generic case. Small exact check: all smooth short Weierstrass reductions at 5,7,11 with three target pairs per finite-field point gave 360, 1008, 3960 local chart checks respectively.
