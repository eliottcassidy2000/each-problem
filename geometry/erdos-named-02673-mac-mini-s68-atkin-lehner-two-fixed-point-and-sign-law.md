# S68 transfer 391 — the two local CM tests and the actual degree-two modular cover

Source [mac-mini S68, HYP-3776](https://github.com/eliottcassidy2000/math/commit/0cca509f0e5b69af74f44593ff4d04d925784326); companion HYP-3775. The archive's dimension/gonality/QR panel contains an incorrect fixed-point inference. We give a direct moduli proof of the exact W₂ branch and sign laws for every odd prime p. These are specializations of classical Atkin–Lehner trace theory (see [Martin's refined dimensions](https://arxiv.org/abs/1609.05386)), not a claim of new general trace theory.

## Fixed points

Let X=X_0(2p), w=W₂, and use the moduli description (E,C₂,C_p). The forget-p morphism to X_0(2) commutes with w. The base curve is genus zero by the modular genus formula; w₂ is a nonidentity involution (it swaps the two cusps), so it has precisely two complex fixed points. We can exhibit both:
* E=C/Z[i], C₂=ker(1+i). The norm-two endomorphism α=1+i identifies the quotient by C₂ with E and the dual subgroup with C₂, since α²=2i and ker(conjugate α)=ker α.
* E=C/Z[√−2], C₂=ker(√−2). The norm-two map β=√−2 has β²=−2, giving the second fixed point in exactly the same way.

The tori have distinct CM endomorphism rings, hence these two exhaust the fixed base. Above the second, the p-level is a line in E[p]≅F_p², and automorphisms ±1 act trivially on lines; the fixed lifts are exactly the eigenlines of β, with characteristic polynomial T²+2. There are 1+(-2/p) such lines (Legendre symbol). Above the first, lines are considered modulo the action of i. A w₂-fixed class requires αL=L or αL=iL, since the other units differ by scalar −1. Either condition is equivalent to iL=L: α=1+i and i^{-1}α=1−i. Thus there are 1+(-1/p) fixed classes, each a singleton i-orbit. There are no others. This handles the elliptic stabilizer rather than mistakenly multiplying by all p+1 lines.

Consequently
\[
r_p=\#\operatorname{Fix}(W_2)=2+\left(\frac{-1}{p}\right)+\left(\frac{-2}{p}\right)
=\begin{cases}4&p\equiv1\pmod8,\\2&p\equiv3,5\pmod8,\\0&p\equiv7\pmod8.\end{cases}
\]
In particular W₂ on X_0(14) has ZERO fixed points, not the four claimed in HYP-3775. The two CM obstructions are separate Gaussian and norm-two fields, not the single hexagonal field.

## Quotient genus and the sign metric

The modular genus formula (index 3(p+1), four cusps, elliptic-two count 1+(-1/p), no elliptic-three points) gives g=g(X)=floor((p−3)/4). The quotient genus G=(2g+2−r_p)/4 by Riemann–Hurwitz. Writing p=8m+s, its explicit values are
\[
 G=\begin{cases}m-1&s=1,\\m&s=3,5,\\m+1&s=7.\end{cases}
\]
This formula gives g=G=1 at p=7, so the degree-two cover is étale. Choose a rational cusp as origin on X_0(14): a fixed-point-free involution on an elliptic curve is translation by a nonzero point of order two (if its origin-preserving linear part differed from 1, its difference from 1 would be a surjective isogeny and produce a fixed point). Since W₂ and the cusp are rational, the translating point is rational. This agrees with a two-sheet translation rather than a branched rational quotient. The cusps are permuted in two pairs; having four cusps does not mean four branch points.

On holomorphic differentials the plus dimension is G (pullback from the quotient) and minus dimension g−G. The old/new decomposition at level 2p has old space of dimension 2g_p where g_p=g(X_0(p)); the only potentially nonzero lower level is p, with two degeneracy images. W₂ interchanges the two maps to X_0(p): forgetting C₂ and quotienting by C₂ before forgetting. Hence on the two independent pullback copies it exchanges them and contributes g_p to each sign. The new dimensions are exactly
\[
d_+=G-g_p,\quad d_-=g-G-g_p,\quad d_+-d_-=1-r_p/2.
\]
The usual genus formula at p>3 is g_p=(p+1)/12−(1+(-1/p))/4−(1+(-3/p))/3; g_3=0. Hence for p=24m+s>3:
| s | 1 | 5 | 7 | 11 | 13 | 17 | 19 | 23 |
|---|---|---|---|---|---|---|---|---|
| d+ | m | m | m+1 | m | m+1 | m | m+1 | m+1 |
| d− | m+1 | m | m | m | m+1 | m+1 | m+1 | m |
p=3 has both zero. This recovers the all-old levels 6,10,22, and exactly three prime apexes p=7,17,23 with one-dimensional NEW space, with signs +,−,+ respectively. Only the first has genus one. The elementary residue tables thus distinguish total genus, new dimension and local sign.

The Paley claim also needs correction: for every odd prime p, 2p−1≡1 mod4. When it is a prime power the usual Paley construction is UNDIRECTED; this family never enters the Paley tournament branch. For p≡1 mod4, Q(√−p) has discriminant −4p, not a zero class number. Gonality two for every p≥7 is not established by the listed genus-one and genus-two examples.

## Replay and scope

The field-line proof was checked by direct matrix action on P¹(F_p) for all 167 odd primes ≤997, 76,292 projective lines: i acts by (x,y)↦(−y,x), α=I+i and β(x,y)=(−2y,x). Counted actual i-orbits fixed by α, not just its eigenvalues. The computed branch counts matched the table. The genus/newform formulas are deductions from classical results, not a new proof of LRC or a claimed connection of Hardy's discrepancy to a cusp form.

Archive lenses: HYP-3775 (degree match), HYP-3586 (four named cusps), HYP-3715 (hexagonal line). The peer's split/inert Euler filter (cb7c435e8c5bd4c5de60071b49348bbf6bf5dd60) is a particularly apt contrast: at a fixed modulus the Gaussian and other local characters decide separate physical channels; here two CM charts determine exact branch counts, whereas a single genus statistic cannot. The next question is whether an actual runner doubling map can be upgraded from a degree analogy to a diagram commuting with the two degeneracy maps.
