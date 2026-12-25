# Exact individual padding clocks from factorial-weighted ordinary evaluations

Transfer 339/5415. Source [S139 all-modulus operational quotient](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session139_incidence_moduli_and_stability_20261102/all_moduli/PROOF.md). The source proves the universal eventual padding clock and an upper bound for an individual source, and leaves Paley11's exact content unspecified. The following gives the exact individual clock, including its transient and period, with a simpler evaluation basis.

Let F_T(x)=sum_{c>=1} p_T(c)(x)_c count ordered x-color slots holding disjoint directed paths (empty allowed). The inherited exact contextual equivalence modulo M is equality of q_c=c!(c-1)!p_T(c) for all c>=1. Define e_j(T)=(j-1)!F_T(j), j>=1.

## A diagonal evaluation-weight theorem
For every modulus M and all actual nonempty T,U,
```
T ~_M U iff e_j(T)=e_j(U) mod M for all j>=1.
```
Indeed q_c=(c-1)! Delta^c F_T(0); expand this finite difference using binomial coefficients. Since F_T(0)=0, it is an integer combination of e_j, j<=c, with coefficient (-1)^(c-j) binom(c,j) (c-1)!/(j-1)!. The diagonal coefficient is one. Conversely e_j is the integer combination of q_c, c<=j, with coefficient binom(j,c)(j-1)!/(c-1)!, again unit triangular. No nonunit division is needed. Both transforms are integral. In particular e_j vanishes automatically mod M for j>=J(M), the first j with M dividing (j-1)!. This does not replace factorial-weighted evaluations by bare evaluations at composite moduli.

Exact content is gcd_j e_j, and equals gcd_c q_c. For a polynomial of degree n the latter gcd uses only c<=n, so gcd of e_1..e_n suffices, as the transformations above are triangular.

## Exact clock of every individual source, modulo every modulus
For a prime-power p^a, for each j=1..J(p^a)-1 put
```
u_j=max(0,a-v_p(e_j(T)))
R_p=max_{p|j, u_j>0} ceil(u_j/v_p(j)),       empty max=0
L_p=lcm_{p∤j, u_j>0} ord_(p^u_j)(j),       empty lcm=1.
```
Padding by r singletons multiplies F by x^r and hence e_j by j^r. If r<s, then for p|j we have v_p(j^s-j^r)=r v_p(j). For p∤j equality in that coordinate is exactly the indicated order dividing s-r. Thus
```
P^r(T) ~_(p^a) P^s(T) iff r=s or (min(r,s)>=R_p and r≡s mod L_p).
```
CRT gives R=max_p R_p and L=lcm_p L_p at composite M. These are exact minimal transient and period of the actual source, not upper bounds. Number of distinct source-padding classes is R+L. A stationary zero is reached iff all effective unit coordinates are zero; in that case its first index is exactly R. This preserves the source's explicit prime-power transient distinction while adding a per-coordinate valuation budget. For M=1 take R=0,L=1.

## New exact content at Paley11; automorphism divisibility does not need a free vertex action
Every automorphism of T extends to a homogeneous one-port context by fixing the exterior. Its action on directed Hamilton paths is free: fixing the ordered word fixes every vertex individually. Likewise its action on any ordered x-tuple of paths covering T is free. Thus |Aut(T)| divides every e_j, not only in the case of free action on vertices. This gives a genuine divisibility lower bound on content.

For Paley11 the affine translations and quadratic-residue multipliers have order 55. Direct weighted evaluation:
```
e_1=95095, e_2=1776500, e_3=2*17282925=34565850.
gcd(e_1,e_2)=1045; gcd(e_1,e_2,e_3)=55.
```
The affine group lower bound proves **exact content 55**. No classification of its full automorphism group is required. The source's Paley11 comparison can therefore be sharpened from "55 divides" to equality. Likewise direct context gcds for cyclic interval orders 3,5,7,9,11,13 are 3,15,7,9,33,13, and Paley orders 3,7,11 are 3,63,55. The 7-case illustrates that automorphism divisibility need not determine the whole content.

## Exact replay
For each listed graph compute h(S) by endpoint subset DP; h(empty)=1. Starting g_0(empty)=1 and zero otherwise, compute g_j(S)=sum_{U subset S}h(U)g_{j-1}(S-U). Then g_j(V)=F_T(j). Integer factorial weights and gcds give the table. No enumeration of homogeneous contexts necessary. Paley11 literal F(j) for j=1..11 is
```
95095, 1776500, 17282925, 115916680, 601847675, 2578611420, 9494895025, 30904874000, 90774074655, 244418076100, 610815833045
```
Separate exact Newton-forward-difference replay: seven integral polynomials (six actual profile polynomials and one formal control), p=2,3,5,7 and all p^a<=256 with a<=4, 3846 padded signatures and 225056 pairwise equality checks. Both bases agree exactly with the predicted transient/period. A formal polynomial control tests the identity but makes no realizability claim. All-order theorem is the integral triangular transformation and valuation argument.

Archive extensions: [prime-function profile clocks](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session139_incidence_moduli_and_stability_20261102/all_moduli/PROOF.md), [primitive Frobenius checksum](https://github.com/eliottcassidy2000/math/commit/3c5ed5393612ee480efa34c406628b61abbe613b), [two-read Vandermonde extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95), [weighted Pruefer junctions](https://github.com/eliottcassidy2000/math/commit/2e7c1553246edbaff522e44f1d0e0a5098d04d58). The peer's [nine-clock marked Smith witness](https://github.com/eliottcassidy2000/each-problem/commit/a015a8c6116dfcdbc1fb835e13def61a2f63521e) also separates local nilpotent depth and periodic information; here valuation-weighted evaluation gives exact ordinary context transients, not path homology.

Source priority correction: S139 inherits and improves S138's all-graph stability threshold to n>=48, so the unresolved global interval is 10..47, not 10..1499 at the current archive checkpoint. This transfer does not close that interval, assert all-prime contextual realization, or prove Collatz.
