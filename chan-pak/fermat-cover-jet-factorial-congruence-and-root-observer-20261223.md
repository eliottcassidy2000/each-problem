# Universal cover-jet congruence and shortest rooted observer

Archive rotation index 1235; source [klein-2026-11-16-compose](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/compose_alphabet_twocover_20261116), TWOCOVER.md and COMPOSE.md. Read README, preregistration and both mathematical notes. THM-5269 (check slug) identifies P_q(T)=G_T(2q,q). Source finite census: one (H,P2) fibre split by P3 through order8; 338 at order9. Counts 1040 invisible rooted flips, six first-wrap, 216 second-wrap are finite archive results, not all-order conclusions.

## PROVED: cover-jet difference lattice

Let two tournaments have the same positive order n. P_q counts ordered q-slot covers weighted by Hamilton counts. Write b=1 for odd n, b=2 for even n. From the spanning odd-cycle packing identity, P_q is an integral polynomial supported in exponents congruent to n modulo2, no constant term, leading q^n coefficient1. All other coefficients are even: every nontrivial packing has at least one cycle, with factor2. Therefore if P_i agree for i=1..k, their difference has the form
```
Delta P(q) = 2 q^b product_{i=1}^k (q^2-i^2) R(q^2), R in Z[X].
```
Proof: divide by 2q^b, apply monic root-factor theorem at distinct integer squares i^2. The degree gives exact sufficient reconstruction count k >= (n-b)/2 among same-order polynomials. No physical realization of every R is assumed.

For every integer q, q*product(q^2-i^2)=(2k+1)! binom(q+k,2k+1). Thus odd-order differences are multiples of 2(2k+1)!, even-order differences multiples of 2(k+1)(2k+1)!: use q binom(q+k,2k+1)=(k+1)[binom(q+k+1,2k+2)+binom(q+k,2k+2)]. These universal moduli are exact gcds in the formal coefficient lattice (set R=1 and q=k+1); no assertion of sharp physical realization. At k=2 the moduli are **240 and 720**, explaining the source's observed order-8 gap720 and order-9 gaps240,2160,2400,2640 without a separate finite lattice computation. The earlier 120/360 formal bounds missed the factor2 from the odd-cycle weights.

## PROVED in the formal rooted alphabet: shortest full state observer

Source S sink and N one-port letter act on (H,g,E,O):
S:(H,g,B,B); N:(H+2E,g,B-g,B), B=E+O.
A single continuation NSNN, reading H at start and after each N, determines the complete formal integral state. If the four reads are h0,h1,h3,h4, let e=(h1-h0)/2, b1=(h3-h1)/2. Then g=2b1-(h4-h3)/2, B=(b1+g)/2, O=B-e. The original H is h0. Exact reconstruction uses the same retained root throughout. Three N steps are necessary to produce three independent increments in addition to H; N-only trajectories see only E and B-g, hence one S is necessary; length4 is minimal for the four-dimensional formal system. This does not assert that all four parameters are independent on every physical rooted family.

## Cross-index and next test

- [Cyclic wrap pays one Newton zero](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/cyclic-wrap-pays-one-newton-zero.md): exactly retaining vanishing factors, here at distinct slot values.
- [Terminal register and secant budget](https://github.com/eliottcassidy2000/translations/blob/main/chan-pak/balanced-terminal-register-to-secant-collision-budget.md): four named coordinates versus report budget, not geometric realization.
- [Balanced-clock signed continuation](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/balanced-clock-signed-gram-positive-continuation.md): shares the discipline of preserving marked continuation rather than counts alone.
- [240 independent occurrences](https://github.com/eliottcassidy2000/numerology/blob/main/240/erdos600-and-e8-roots.md): E8 roots and book insertions have different meanings from the new factorial lattice.

Next falsifiable test: find the first realized pair attaining the k=3 lattice gap, or prove an extra physical divisor. Chan–Pak remains open.
