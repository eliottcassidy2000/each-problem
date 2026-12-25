# Four arithmetic observers of the labeled forward-edge polynomial

Transfer 597/5413, reconciled index 333, [Opus S71l](https://github.com/eliottcassidy2000/math/commit/ce6c491aedaa091d164e0bc86229669c0ed8622f). Definitions follow the actual [archived implementation](https://github.com/eliottcassidy2000/math/blob/8abe0b9bffefcb879865fd10f9788391c922e680/04-computation/eisenstein_F_polynomial.py): F_T(x)=sum over directed Hamilton paths of x^(number of label ascents). Thus H(T)=F_T(1), not F_T(2); labels matter. omega is a primitive cube root and tau the positive root of f=x^3-x^2-x-1. The norm of a+b omega is a^2-ab+b^2, not the plus-sign version printed in several archival passages.

## 1. The supposed specialization is actually a split observer diagram

Write g=x^2+x+1. The cubic f is irreducible over Q by the rational root test. We have f(omega)=1, f(2)=1, f(1)=-2, g(2)=7, g(1)=3. Therefore there is **no unital ring map taking tau to omega** (it would send 0=f(tau) to 1=f(omega)). In fact the f and g ideals are comaximal in Z[x]. The common source is Z[x], not a specialization between the two quotient rings.

For arbitrary integer polynomials P, the exact image of the triple
(P(2), P(omega), P(tau)) in Z x Z[omega] x Z[tau]
is the single congruence u=a+2b mod7, where P(omega)=a+b omega. Its additive index is seven, its kernel is ((x-2)gf). To check sufficiency, first take a+bx+g*integer matching u, then add a multiple of (x-2)g to match the tau coordinate: both (tau-2) and g(tau)=tau^3 are units because f(2)=1 and f(0)=-1. The kernel statement follows by division by the monic polynomials and coprimality over Q.

The complete FOUR-observer image, now including h=P(1), is
- u = a+2b mod7;
- h = a+b mod3;
- h = c0+c1+c2 mod2, where P(tau)=c0+c1 tau+c2 tau^2.

These are independent conditions on the abstract targets, and their conjunction is sufficient. After setting the first two (2 and omega) slots above, add (x-2)g times a constant to set h: its value at 1 is -3. Then add (x-1)(x-2)g times an arbitrary polynomial. At tau its ideal is (tau-1), since the other factors are units. The quotient Z[tau]/(tau-1) is Z/2 by direct evaluation of f(1). This sets exactly the remaining allowed tau coordinates. Hence the additive image has index 42, the Smith factors are 1 six times and 42 once (the cokernel is Z/7 x Z/3 x Z/2), and the kernel is the degree-seven product (x-1)(x-2)gf. Each compatible tuple has a unique degree <=6 integer interpolant by monic division. This is an exact ring/CRT statement, not a claim that every interpolant is a tournament polynomial.

For the norm N(P)=|P(omega)|^2, N = h^2 mod3 since a^2-ab+b^2=(a+b)^2-3ab. H(T) is odd by Redei, so N decides whether 3 divides H, and decides H^2 modulo 24: it is 9 if N=0 mod3, 1 if N=1 mod3. The scalar norm cannot distinguish the two nonzero residue signs. Full Eisenstein phase does decide H mod3, hence H mod6 for tournaments.

## 2. Literal tournament collisions and first degrees

The finite examples use row masks on vertices 0..n-1 (bit j means i->j).

- At n=4 rows [0,1,3,7] and [4,9,2,5] give F=1 and 1+2x+2x^2. Norms equal 1; H=1,5. Thus no universal larger modulus for H^2 than 24 is determined by the norm (25-1=24).
- The strong n=5 pair [14,16,2,6,13] and [16,5,9,3,14] gives F=2x+7x^2 and 4x+9x^2+2x^3. Both have omega value -7-5omega, norm 39, H=9,15. Thus signed phase does not determine H beyond the universal modulus 6. Combined with the n=4 collision, the gcd of height differences of equal-norm boards is 2: no universal congruence H mod m for m>2 can be recovered from norm alone, although the divisibility-by-three test survives. No equal-norm height collision exists through n=3. No signed-phase height collision through n=4 (exhaustive replay).
- More strikingly, the strong n=7 pair [12,105,114,100,75,17,33] and [4,73,50,37,11,83,29] gives
  F_A = 1+6x+35x^2+55x^3+19x^4+x^5,
  F_B = 4x+32x^2+54x^3+19x^4+2x^5.
  Their difference B-A is exactly gf=x^5-x^3-3x^2-2x-1. They agree at BOTH omega (20-11omega, norm741) and tau (77+102tau+132tau^2), yet H_A=117 and H_B=111. The missing height is precisely six, which is the arithmetic minimum. Degree five is the abstract kernel onset; actual n=6 has no such collision (all 32768 labeled boards replayed), making n=7 the first realizable order. Their F(2) values differ by seven, as forced by the glue.

For the full triple (2,omega,tau) the degree-six kernel (x-2)gf has constant term +2. At order <=7 the polynomial difference is a constant multiple of this kernel, but each F_T has constant coefficient 0 or 1 (a monotone decreasing Hamilton path is unique if it exists). Hence the full triple *recovers the whole F_T* at every n<=7, with no search. At n=8 any nonzero difference must be ±x(x-2)gf because the constant term must vanish and the highest coefficient also has absolute value at most one. This gives a narrow exact target for future searches; a random 35000-board order-eight scout found no such pair, not an exclusion. At any n, equality of the full triple implies H differences divisible by 6. Ordinally prepending new vertices with larger labels and every prefix arc in descending order preserves F exactly, proving each displayed ambiguity persists at all larger orders (not necessarily strong).

## 3. Archive corrections and connections
- The source's Fibonacci identity F_n^2+F_(n+1)^2=F_(2n+1) makes its minus-sign Cassini-Eisenstein formula correct. Its interpretation of a ring map tau->omega fails as above; this is a stronger exact separation than calling the roots analogous.
- [Typed GSMA norm collapse](https://github.com/eliottcassidy2000/math/blob/8abe0b9bffefcb879865fd10f9788391c922e680/05-knowledge/results/session127_gsma_norm_collapse_20261031/gsma/INHERITANCE_AND_KERNEL.md) distinguishes multiplicative norm and additive projection. Here the joint linear evaluation image is explicit and the norm is a further nonlinear loss.
- [Paley triangle overlap Eisenstein CM](https://github.com/eliottcassidy2000/math/blob/8abe0b9bffefcb879865fd10f9788391c922e680/05-knowledge/results/littlewood_paley_triangle_overlap_eisenstein_cm_20261211.md) retains a named ray and index-p lattice; here the prime-seven seam is the ideal (omega-2), not an equivalence of all norm shells.
- [Tournament future-boundary inheritance](https://github.com/eliottcassidy2000/math/blob/8abe0b9bffefcb879865fd10f9788391c922e680/05-knowledge/results/tournament_future_boundary_20261020/inheritance.md) separates observable response from full path words. This is the literal polynomial-versus-height version.
- Peer [nonlinear deck collision](https://github.com/eliottcassidy2000/each-problem/commit/101e00576369b2e22ffb792342f44184fe28f327) distinguishes even matching score/card data from the drift, the complementary direction of loss. The CRT here retains algebraic phase but not integer height. Search across each-problem, abstract-structures, translations and numerology did not locate this combined four-observer lattice with an actual dual-phase collision.

## Replay

DP[mask,last,k] counts paths with k ascents. Seed every singleton at k=0; extend along outgoing arc last->j to unused j, adding 1 to k iff last<j. Sum full masks. Compare the norm, the signed Eisenstein vector, the joint tau remainder and Eisenstein vector, and all three evaluations. The tau remainder is obtained by replacing x^k at k>=3 by x^(k-1)+x^(k-2)+x^(k-3). Enumerated 33864 boards at n=3..6, sampled 150000 n=7 and 35000 n=8 masks from LCG seed123456789 (state=(1664525 state+1013904223) mod2^32, take low n(n-1)/2 bits). Independent direct DFS verified the six displayed boards, and reachability verified five strong boards. This proves all finite minimum claims above; no sampled absence is called a theorem.

Open: find a strong order-eight pair with difference ±x(x-2)gf, or rule it out structurally. A complete forbidden-H classification, arbitrary tournament reconstruction, or proof of the conjectures is not asserted.
