# KPS S24: punctured Gaussian special centre, one-sided charge Mathieu criterion

Source [KPS S24](https://github.com/eliottcassidy2000/math/commit/3ceb4dd7a973846c5575613cdac216848c823461), THM-5138(G), leaves the Mathieu-Zhao property at the special (0,0) centre of X=C^2 minus {1+xy=0} open. Here settle the radical and multiplier implication for all functions with one-sided charge support, including arbitrary complex coefficients and arbitrary pole order. The full mixed-charge case remains open; no Keller pair on C^2 is excluded.

Put t=xy and B=C[x,y,(1+xy)^-1], M=(partial_x-y)B+(partial_y-x)B. Grade by charge deg x-deg y. The zero component is R=C[t,(1+t)^-1]. The weight-zero part of M is exactly L(R), L(h)=t h'+(1-t)h, since weight 1 is xR, weight -1 is yR, and each of the two operators sends the indicated component to this same L. The source proves all nonzero charge is in M. Two explicit functionals vanishing on L(R) are
```
I(h)=integral_0^infty e^-t h(t) dt,
J(h)=Res_(t=-1) e^-t h(t) dt.
```
Because e^-t L(h)=(t e^-t h)' both vanish by the endpoint/residue rule. They are independent (I(1)=1,J(1)=0,J(1/(1+t))=e). In particular we need neither a truncation nor the dimension comparison theorem.

## Theorem 1: no nonzero pure charge-zero function has eventual powers in M
If h(t) has a pole at t=-1 of order d>=1, set z=t+1, w=h(z-1)^(-1/d), choosing a local branch with w(0)=0, nonzero derivative. Its local inverse z=phi(w) is algebraic, phi(0)=0, phi'(0)!=0. The residue change of variables gives
```
J(h^m) = -e * dm * [w^(dm)] exp(-phi(w)).
```
If J(h^m)=0 for all sufficiently large m, averaging exp(-phi(zeta w)) over the d-th roots of unity zeta gives a polynomial in w^d. But the functions phi(zeta w) are distinct algebraic germs whose pairwise differences are nonconstant (they vanish at0 and have distinct linear coefficients), and each is nonconstant.

Elementary exponential-independence lemma: for algebraic germs f_i over C(w) with all pairwise differences nonconstant, exp(f_i) are linearly independent over the algebraic function field (choose a common finite extension). Otherwise choose a minimal relation and normalize its first coefficient to 1. Differentiate and subtract f_1' times that relation; its first term is eliminated, so minimality forces a_i'/a_i=(f_1-f_i)' for all surviving nonzero coefficients. On the compact algebraic curve of the function field, the left logarithmic differential has only simple poles and the right exact differential of a nonconstant meromorphic function has a pole of order >=2. Contradiction. The same reasoning includes f=0 for the polynomial on the right of the averaged relation. Thus eventual vanishing of the residues is impossible for every rational h with a pole, without an asymptotic saddle assumption.

If h has no pole it is a polynomial. A nonzero constant has I(h^m)!=0. For positive degree d, write h(t)=a t^d(1+b/t+O(t^-2)), a!=0. Then
```
I(h^m)/(a^m (dm)!) -> exp(b/d) !=0.
```
Proof: normalize e^-t t^(dm) by (dm)! to the Gamma(dm+1,1) density. On any fixed relative central band about dm, t/(dm) tends to1 in probability and (1+b/t+O(t^-2))^m tends to exp(b/d), uniformly bounded there. Globally choose C>0 so |h(t)/a| <= (t+C)^d for t>=0 by the polynomial coefficients. The absolute mass of the complementary band divided by (dm)! is bounded by e^C times Gamma tail probabilities after translating t->t+C, which tend exponentially to0. This justifies the complex-valued limit. Hence h^m not in M for all large m. Together these prove the theorem (the pole case gives infinitely many nonzero moments, enough for the radical).

## Theorem 2: full implication on one-sided charge support
Let f in B have every charge >=0, or every charge <=0. If f^m is in M for all large m, its zero-charge term is exactly f_0^m: there can be no cancellation involving positive and negative charges in a one-sided product. The preceding theorem forces f_0=0. Thus either f=0 or its charges are strictly of the corresponding sign. For every fixed g in B all products g f^m have nonzero charge only once m exceeds the finite opposite-charge bound of g. By the source grading, g f^m lies in M for all such m. This proves the Mathieu-Zhao implication for this entire one-sided subcone (with arbitrary g, not only multipliers of that sign).

The mixed-sign case is not reduced to this one: constant charge of f^m then involves sums of products of opposite weights, and neither of the two residue/integral tests above acts on a fixed scalar h^m. An existence or nonexistence proof of an eventually vanishing mixed-charge family is still required for the full MZ property at this centre. This is a surface with a removed divisor, not a Keller counterexample on affine plane.

## Exact small controls
For h=(1+t)^-d, J(h^m)=e*(-1)^(dm-1)/(dm-1)! directly; residue check after w=z agrees for all positive d,m. For h=(t+1)^-1+b, w=z/(1+bz), inverse phi=w/(1-bw), and the residue coefficient gives the same binomial expansion as direct multiplication by e^-z. These are analytic identities rather than claims from finite truncated quotient computations.

## Dictionary
S249's Mahler language isolates absolute support from congruence tests; S247 integral gauge reconstructs a complete receiver only after preserving each charge. S250 switching CLT uses the Gaussian measure on *finite* labels, here exponential periods on a complex localized ring, not an equivalence. Weil's S426 Gaussian saddle and S419 isolated coefficients provide two related mechanisms (large-m moment and first nonzero charge); the pole's algebraic inverse exposes why removing a divisor is a different problem than polynomial GMC2. Open JC(2) untouched.
