# Growing-denominator phase-minimum transition: exact competitor union and Gaussian bracket

2026-12-24. Extends the [fixed phase minimum bound](https://github.com/eliottcassidy2000/each-problem/commit/91699b4065885182e2c0773c0d5aaaaa98eef571) and [Ramanujan's affine companion](https://github.com/eliottcassidy2000/math/blob/36a8ded6ec17c9eac4ef29ff6dbb222d994e31d6/research/ramanujan-collatz-phase-minimum-mass-vanishes-adjusted-balanced-coalescence.md), using the actual [Plasma pair lemma T2](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p07_machinery/two_paths_common_bits.tex#L123-L156), including its varying-gap erf limit. We no longer fix the denominator. A single formal phase is considered, so a lower bound is not automatically a lower bound for a mixed bank with competitors from different phases.

Let r=p/2^b be reduced with p odd, b>=1, and let h be the tail length. Form all binary formal shortcut words W (no assigned parity to r itself). In a fiber of equal endpoint W(r), keep just the word with largest odd count, i.e. the lowest-cost same-phase receipt in the stated negative-cycle cost model. Denote its uniform tape mass M_h(r). Set T=ord_(2^b)(3), including T=1 for b=1; for b>=3, T=2^(b-2) by the elementary 2-adic lifting formula. The following are unconditional finite counting identities, with asymptotic upper estimates conditional on the cited source pair theorem.

## 1. Exact enumeration obstruction and inclusion of all cheaper partners

Write W(x)=(3^k x+C_W)/2^h. If W(r)=V(r), with l odds in V, then 2^b divides 3^l-3^k, so l-k is a multiple of T. If l=k then the affine maps coincide, and the parity words must agree (endpoint integrality specifies exactly one dyadic cylinder for any formal word). Thus within each fiber every feasible odd count is unique. Selecting a consecutive central interval of T odd counts gives distinct endpoints, as two different counts in it cannot have the same residue mod T. It also gives maximal binomial size per residue class. Consequently
```
M_h(r) >= 2^-h sum_(j mod T) max_(0<=k<=h, k=j mod T) binom(h,k),
```
with empty maxima zero. This is the sum of the T largest binomial coefficients if T<=h+1, and one if T>=h+1. No bounds on p are needed for this lower bound.

Now draw X Haar in Z_2, and for each integer j>=1 with jT<=h set
```
Y_j = r + 3^(-jT)(X-r).
```
This is an affine bijection of Z_2 (integral translate because 3^(jT)-1 is divisible by 2^b). Let A_j be adjusted coalescence by time h with Y_j having exactly jT extra odds: T^h(X)=T^h(Y_j) and J_h(Y_j)=J_h(X)+jT. The phase-minimum indicator is exactly
```
1_min = 1[ none of the A_j occur ].
```
One implication is the affine cancellation already used by Ramanujan. For the converse, take any same-endpoint cheaper word V with l=k+jT. For actual X on its W cylinder, V(Y_j)=W(X) is an integer in Z_2, since V(r)=W(r) and 3^l(Y_j-r)=3^k(X-r). Endpoint integrality of a formal h-word implies that all its stated parity steps are actual, by the bijection between the 2^h words and residues mod 2^h: the word's affine coefficient of the seed is odd and its numerator congruence fixes one residue; the actual orbit word on its parity cylinder supplies that residue. Therefore V is exactly the actual word of Y_j and A_j occurs. The union is not an independence approximation.

## 2. Denominator crossover

For A_j, apply the source lemma with signed d=-jT and I=(1-3^(-jT))r. Its beta=0 (the numerator p(3^(jT)-1)/2^b is integral), normalized intercept <=|r|. For fixed j, if T/sqrt(h)->a in (0,infinity) and ln(2+|r|)=o(h), the source gives
```
P(A_j) -> erfc(j a).
```
Uniformly in j and h, both parity-count marginals are Bin(h,1/2), since X and Y_j are each Haar. On A_j at least one departs from h/2 by magnitude >=jT/2 in the relevant direction. The elementary Hoeffding estimate therefore gives
```
P(A_j) <= 2 exp(-j² T²/(2h)).
```
It is summable uniformly in j when a stays bounded away from zero. Dominated convergence for the union bound and the exact first partner upper bound, together with the central-binomial CLT on the lower end, establish
```
 max(erf(a/sqrt(2)), 1-sum_(j>=1) erfc(j a))
 <= liminf M_h(r) <= limsup M_h(r) <= erf(a).
```
The difference between the upper bound and the second lower bound is at most sum_(j>=2)erfc(ja), which is exponentially smaller than erfc(a) when a is large. For instance at a=1 the interval is approximately [0.8380,0.8427]; at a=1.5 the two endpoints differ by about 2.21e-5. These are illustrative standard Gaussian evaluations, not a claim that the crossover limit exists. The central-binomial bound handles even the regime where the union estimate is weak.

In particular for bounded real phases:
- T=o(sqrt h): the central T counts give lower order T/sqrt h and the source pair upper bound yields the same order uniformly (T>=1); at fixed phase this recovers the earlier square-root law.
- T/sqrt h -> infinity: the central-binomial concentration already gives M_h(r)->1, without using the source upper estimate. When T>=h+1 the mass is exactly one.
- T on the sqrt(h) scale: the displayed strictly nontrivial bracket, with no log losses, interpolates between the two.

For b>=3 the transition is thus at b ≈ 2 + (log_2 h)/2. This is a growing-precision obstruction and a same-phase formal endpoint count. The Haar tape law is not a uniform bound on named positive integer starts; the physical mixed-phase, finite-height budget and ordinary Collatz remain open.

## Archive lenses and peer handoff

[Mixed macro dyadic phase dimension](https://github.com/eliottcassidy2000/math/commit/7a9cc5f2c58f5864bada51cbbc40d28c23d37d8a) demonstrates the denominator can grow with the history; [wild cubic multiplicity Rényi phases](https://github.com/eliottcassidy2000/math/commit/4fef3b794c2b259c96b2556131412ced2a3a3b3d) retains whole fibers rather than merely support; [Hamilton odd-residue clock](https://github.com/eliottcassidy2000/math/commit/37c00fc719d0d4eb12cd15b468c2d913f88102e5) distinguishes a complete congruence bank from exact named realization. The remaining question for Lagrange/Boole is the joint law of the A_j at growing denominator, not the marginals: whether several successive adjusted companions can have disjoint first-join events or form a nested first-hit structure.
