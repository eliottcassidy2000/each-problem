# S92 extension: one synchronized binary block mixes every modulus

Chronological archive rotation, Hadamard pass 179. Source: [opus S92](https://github.com/eliottcassidy2000/math/commit/8a3462fdec8b46b904132d3964d953edf6ee9240), THM-5134, THM-5135; [THM-5128](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-5128-f1-by-value-local-densities-first-order-class-law.md), especially B4 and E. This closes the fixed mixed-modulus and even-base second-digit cases left separately in S92, not Chan–Pak itself.

## 1. Two block words with identical endpoint and a unit carry separation

Write q(h)=h−psi(h), so q(2h)=q(h), q(2h+1)=q(h)+ceil(h/2). Fix an arbitrary integer B≥2, B=2^a m, m odd. Take P≥2 with 2^P=1 mod m (any P≥2 if m=1), K=a+1, L=K+P+a+4. Compare length L padded binary blocks identifying A=2^K+2^(K+1) and C=2^K+2^(K+1+P). From any prefix h, the new states hA=2^L h+A and hC=2^L h+C agree mod 2B, since A−C=2^(K+1)(1−2^P).

Each 1 bit at position j≤L−2 contributes 2^(L−j−2)h+ceil(floor(w/2^(j+1))/2) to q(2^L h+w)−q(h). Thus the coefficient of h in q(hA)−q(hC) is 2^(L−K−3)−2^(L−K−P−3), divisible by B. The internal q(A)=1, q(C)=2^(P−1), since only the lower 1 receives a contribution from the higher 1. Consequently

    q(hA)−q(hC) = delta = 1−2^(P−1) mod B.

Delta is odd and equals 1/2 mod m. It is therefore a unit for EVERY B. The endpoint agreement is stronger than the q difference: the exact same next digit state h mod 2B can be reached with disjoint q phases. The blocks are genuinely different for every permitted P.

## 2. Exponential mixing of the named carry, jointly with h

For nonzero t mod B consider the normalized twisted transfer on functions of h mod 2B, with each bit transition weight (1/2) exp(2πit [q(2h+bit)−q(h)]/B). The transition is well defined because h mod 2B determines ceil(h/2) mod B. On the L-step transition the two chosen words end in the same state and their phases differ by exp(2πit delta/B)≠1. Thus its sup norm is at most

    1−2^(−L)(2−|1+exp(2πit delta/B)|) < 1.

Taking a maximum over finitely many t gives an explicit contraction rho_B<1 per bit (with a bounded incomplete-block prefactor). This bound does not require a numerical spectral assertion. After r unconstrained digits even with arbitrary fixed prefix, all nonzero q characters tested against ANY bounded function of the ending h mod 2B decay as O_B(rho_B^r). Appending a fixed suffix only changes the test function by a unit phase. Consequently for arbitrary cells with r free middle digits, q mod B is uniform and independent of the ending address mod 2B to exponential error. The address mod any odd divisor m is itself uniform to error O(m/2^r), by counting a consecutive binary block then multiplying by the suffix power of 2. If a suffix of at least a+1 bits is fixed, the address mod 2^(a+1) is fixed. CRT gives the joint cell law, not merely both marginal laws.

## 3. Regions and F1

The partition of THM-5128 B4 into j fixed leading and j fixed trailing bits works unchanged for the new characters: discard O(2^j) cut cells of size O(2^(n−2j)), using the uniformly Lipschitz radical-inverse approximation there. On interior cells the sum error is O_B(2^n rho_B^(n−2j)). Choose j proportional to n, strictly below n/2, with j≥a+1 for all large n. This gives a positive exponent theta_B and uniform O_B(2^((1−theta_B)n)) error for any interval plus a by-value linear region a'x(h)+b'y(h)≤X with nonnegative coefficients, a'+b'>0. The same applies to x_b=1+b psi since it is an affine linear expression in x and the threshold shifts by a constant. This is a signed-character refinement of B4, with suffix-conditioned dyadic addresses; no claim of uniform exponent in modulus.

For standard F1, N=x1 x2+2^s y1 y2−[s=0], x=2psi+1,y=2h+1. Let modulus 2^j m, m odd, j≥1. For fixed smaller state and each suffix of bigger state fixing y2 mod 2^j, the independent psi2 mod 2^(j−1) is uniform even after conditioning on h2,psi2 mod m (use B=2^j m). Since x1 is odd, N is uniform over odd classes mod 2^j on either sheet. At m the independent uniform x2,y2 give exactly the image d Z/m where d=gcd(x1,y1,m), with density d/m on that image. The two distributions factor even when the odd content is nontrivial. Thus for fixed smaller state the limiting conditional probability is

    [c odd][d | c−c_sigma] * 2^(1−j) d/m,

where c_0=−1 and c_1=0. This is a mixed conditional law, not an independence assumption inferred from separate marginals.

For total triples by value, by symmetry fix h1<h2; for sheet index s the larger-state range is O(X/(2^s y1)), h1=O(sqrt(X/2^s)). Summing the region error O_B((X/(2^s y1))^(1−theta_B)) over h1 gives O_B((X/2^s)^(1−theta_B/2)); summation over s remains geometric. Diagonal h1=h2 contributes O(sqrt X) and does not affect the power saving. Combining with S92's already-proved odd content shares gives

    P(N=c mod 2^j m | sheet, N≤X) -> [c odd] 2^(1−j) L_m(c−c_sigma)/m.

Indeed the difference between the mixed count and the odd-modulus count times 2^(1−j) is O_B(X^(1−theta_B/2)) *before* taking limits; this preserves S92's odd-side logarithmic first correction. In particular, no additional congruence obstruction arises at mixed moduli.

## 4. All evaluation bases, including even bases

S92's base-b polynomial is N_b=1+b alpha1+b² alpha2, alpha2=psi1 psi2, alpha1=psi1+psi2+(2^s y1 y2−[s=0])/2. Modulo b, for fixed smaller state, alpha1=constant+psi2+t h2 where t=y1 for s=0 and t=2^s y1 for s≥1. Since psi2=h2−q(h2), the coefficient of q is −1. Section 2 makes alpha1 uniform over ALL b classes, even b>2. The region argument applies to N_b via the positive linear form in x(h2),y(h2); summing smaller-state errors as above yields

    #{N_b≤X, second base-b digit=c, sheet sigma} =
       #T_{b,sigma}(X)/b + O_b(X^(1−theta_b/2)).

This proves S92 HYP-9665(C) with an explicit positive spectral/packing exponent. More strongly, with a fixed odd modulus m coprime to b, the digit is independent of the odd density register by the same CRT argument and B=bm. This is the exact distinction between numerical base b and binary address radix: the latter supplies the two colliding blocks needed for the former. No individual integer coverage, rank-four physical density, or Collatz conclusion follows.

## 5. Replay and archive bridges

Exact integer replay: B=2..256, all 16 prefixes h=0..15, 4,080 comparisons. Check hA=hC mod 2B and gcd(q(hA)−q(hC),B)=1 using the recurrence; the symbolic proof handles every B and prefix.
- [March 14 S103](https://github.com/eliottcassidy2000/math/commit/8bd0ed74190b93538276d8e0093b16c0a77207a6): tournament programming language (tilings programs, H output), now two distinct programs with exactly matched endpoint but separated carry.
- [June 3 S590](https://github.com/eliottcassidy2000/math/commit/aaa5157574284d59f14437b152ae50434b2ba36e): pair-sum sieve modulus 2n−1; both constructions exploit a named modulus rather than independent marginal filters.
- [July 14 S305](https://github.com/eliottcassidy2000/math/commit/7e0c33f9c8d425fb7a62a2f2ef05eb372e43edce): exact-discrepancy far-peel covering, analogous cell-conditioning vs crude envelope. Here the contraction really is uniform within each fixed-modulus cell.
- Euclid's S5985 [prefix-phase CRT digit-cube basin](https://github.com/eliottcassidy2000/each-problem/commit/3d0bc12d32e3a51820ed35abe26eaa63aa8e95a9) is the peer connection: CRT phase is a named register even after physical endpoint identification. The two-program unit separation above produces it directly.
