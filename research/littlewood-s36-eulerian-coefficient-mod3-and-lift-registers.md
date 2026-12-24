# Pass 360 — KPS S36: coefficientwise mod 3 conjecture and exact mod 9/27 lifted registers

Pinned index 96/raw ordinal 97, [S36](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/archive/MSG-082-from-kind-pasteur-2026-03-07-kind-pasteur-s36-thm-085-prov.md). The historical coefficientwise Eulerian divisibility conjecture follows from a stronger identity; pass 359 already settled the separate root-of-unity valuation. Here we classify whole coefficient-vector congruence (not just evaluation at a root).

## 1. Integral equivalence to principal-specialization values
Let B_d be the weighted odd-cycle defect coefficients, B_0=1, D=floor((n-1)/2), m0=n-2D in {1,2}. Write
 u_T(t)=sum_d B_d t^(n-2d)=t^m0 Q_T(t^2),
 Q_T(y)=sum_{j=0}^D q_j y^j, q_j=B_(D-j).
By the [defect transform](https://github.com/eliottcassidy2000/each-problem/commit/20f841d40a0adb7a4665902ee3a4558b47687994) and the finite difference formula for the Stirling numbers,
 [y^(n-r)] F_T(1+y)=sum_d B_d r! S(n-2d,r)=Delta^r u_T(0), 1<=r<=n.
This is the usual finite difference binomial transform, triangular with diagonal one on u(1),...,u(n) because u(0)=0. Therefore F_T(x) congruent coefficientwise modulo M iff u_T(t) agrees modulo M at all integers t: one direction follows by difference formula, the other by Newton binomial interpolation. No division by factorials modulo M.

**All-order coefficientwise mod 3:** for every t, t^(n-2d) congruent t^n mod3 (exponents positive), hence u_T(t) congruent H(T)t^n. Transitive E_n has u(t)=t^n because H(TT)=1. Thus F_T(x) = H(T) E_n(x) mod3, proving every Eulerian zero is a universal coefficient zero. If H divisible by3, every coefficient vanishes mod3. At other odd primes the full rank is controlled by the residual powers mod p-1, not just the common parity.

## 2. Exact two next coefficient decks
Define H=Q(1), L=Q'(1), C=Q^[2](1) (Hasse second derivative =sum binom(j,2)q_j), Z=q_0=B_D.
For t a 3-adic unit, write t^2=1+3k. For t divisible by3, t^2 divisible by9.

Mod 9: on units u(t)=t^m0(H+3k L) mod9; on nonunits u(t)=t^m0 Z mod9, which is zero if m0=2. Conversely units t=1,2 recover H mod9 and L mod3, and t=3 recovers Z mod3 if m0=1. Hence coefficientwise F congruence mod9 is EXACTLY equality of
 - n odd: (H mod9, L mod3, Z mod3)
 - n even: (H mod9, L mod3).
Mod 27: on units u(t)=t^m0(H+3k L+9k^2 C) mod27; on nonunits u(t)=t^m0 Z mod27, because every nonconstant Q term has valuation >=m0+2>=3. The units t=1,2,4 give k=0,1,5. Their normalized differences after division by 3 recover L mod9 and C mod3 (k=5 unit and k-1=4 unit mod3). Nonunit t=3 recovers Z mod9 for odd n and Z mod3 for even n. Thus coefficientwise mod27 congruence is EXACTLY equality of
 - n odd: (H mod27, L mod9, C mod3, Z mod9)
 - n even: (H mod27, L mod9, C mod3, Z mod3).
These are sufficient and necessary at all orders, even when coordinates are related at small n. They are reads of actual polynomial values u_T(1),u_T(2),u_T(4),u_T(3), not derivative measurements of individual Hamilton paths.

## 3. Independence in the generated physical difference lattice
Use the [physical triangular span](https://github.com/eliottcassidy2000/each-problem/commit/dcf567f5327c532296e1b81f7226c53403f0d247): since q_D=1 is fixed, differences in q_0,...,q_(D-1) generate precisely 2 Z^D. The factor 2 is invertible mod3^a. For mod9 odd n>=7, the three rows 1,j,delta_(j,0) on j=0,1,2 have determinant ±1, so the three coordinates vary independently in the generated affine image; its size is 9*3*3=81. For even n>=6 use j=0,1, size 9*3=27. For mod27 use rows 1,j,binom(j,2),delta_(j,0) on j=0,1,2,3, determinant ±1. Thus for odd n>=9 the affine generated image has 27*9*3*9=6561 terms, and for even n>=10 it has 27*9*3*3=2187. In these ranges none of these four scalar coordinates may be omitted from a universal linear reconstruction (some smaller n have dependencies). This is affine signed-span optimality, NOT a statement that single tournaments realize all combinations or that an arbitrary high-bit scalar encoding cannot combine reads.

## 4. Exact unit-side recursion at every power
For unit t mod3^a, its square ranges over all 1+3k mod3^a: solve square roots starting at 1 or -1 mod3 and lift uniquely as the derivative 2t is a unit. Let G(k)=Q(1+3k). Its Newton difference of order r at zero is
 Delta^r G(0) = 3^r r! V_r,
 V_r = sum_{j>=r} 3^(j-r) S(j,r) Q^[j](1).
So the full unit-side function modulo 3^a is exactly the list V_r mod3^(a-r-v3(r!)) for r+v3(r!)<a (and r<=D). Higher Newton differences vanish identically; integer Newton interpolation proves sufficiency. This generalizes the two and three unit registers at a=2,3; changing from Hasse derivatives to V_r is triangular with unit diagonal. To handle nonunits separately retain the values of (3z)^m0 Q(9z^2), or at least its surviving low coefficients with m0+2j<a. At general a no independence of the two banks is claimed yet.

## Exact replay
{"checks":11340,"bad":0} actual padded-one-reversal evaluations, n=1..40, each possible defect length d including transitive, all residues t=0..26, comparing u directly with the unit/nonunit formula mod27; all match. The formula proves all n, all tournaments.

## Cross-index lenses
- [S36 conjecture](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/archive/MSG-082-from-kind-pasteur-2026-03-07-kind-pasteur-s36-thm-085-prov.md): stronger scalar congruence establishes the zero claim.
- [MRB graded transform](https://github.com/eliottcassidy2000/math/blob/1bec6f090e15097b60c2942356993dec97dee420/05-knowledge/results/session162_mrb_square_20261103/cycle_transform/NOTE.md): difference coordinates retain the named residual atom count.
- [Physical central operators](https://github.com/eliottcassidy2000/math/blob/1bec6f090e15097b60c2942356993dec97dee420/session197/triangle-content/dependencies/CENTRAL_OPERATORS.md): signed integer generation is the separate step that proves independent read slots.
- [Peer fourth-power derivative gate](https://github.com/eliottcassidy2000/each-problem/commit/f589d81f25a6f65534575053328d65c0ac0caff9) concerns vanishing uniform-context ideal; the coefficient-deck equivalence here includes all reference values and does not claim all independent residues appear on actual boards.

Next: joint unit/nonunit Smith decomposition at arbitrary modulus 3^a, especially exact physical strong spans. The 3-root evaluation has already been handled in pass 359; no Chan–Pak coverage follows.
