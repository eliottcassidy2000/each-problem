# Transfer 831: all-order dyadic period and exact trace parity of k-nacci maps

Source [Opus S90au](https://github.com/eliottcassidy2000/math/commit/43efc4bcf08dead8f1332b1e450757c3c7b9dd83), close-out of THM-227 and trace/Witt synthesis. The Newton range gives a Mersenne congruence, but the finite transfer outside that range has its own exact clock.

Let M=M_k integral companion of p_k(t)=t^k−t^(k−1)−…−1, k≥2, and m=k+1. The augmented relation gives M^m=2M^k−I. Over F2, M^m=I and the minimal polynomial (companion cyclicity) has degree k. Its order is exactly m: if a smaller positive period j≤k existed then p_k mod2 would divide t^j−1. This is impossible by degree for j<k and by unequal polynomials at j=k.

Now M^m−I=2(M^k−I) has exact 2-adic depth one, since M^k≠I mod2. Squaring gives M^(2m)−I=4M^k(M^k−I), exact depth two as M is invertible modulo2. Every further squaring increases the minimum-entry valuation by exactly one, because the leading doubled term dominates its square. If an exponent annihilates M modulo2^r it is a multiple of m, and the congruence kernel is a 2-group (each successive kernel is an elementary abelian 2-group), so the least period is
ord_(2^r) M_k=(k+1)·2^(r−1), for every r≥1.
This is exact for the whole matrix, not an upper bound for a scalar period.

The trace parity is even simpler. Reduce n modulo m. For remainders 1…k the Mersenne formula is odd. At remainder zero the trace is k mod2. Therefore for *odd k*, every positive-power trace is odd, even outside the Newton range; for even k, precisely powers divisible by k+1 have even trace. This parity is a finite dynamical identity, not a proof of Rédei or a uniform Hamilton count conjecture. The [odd-coupling cubic period](https://github.com/eliottcassidy2000/each-problem/commit/c074b80c5dfbd306f563d4a0317af9f843499593) is its k=3 specialization at x=1.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/8db9846f58a19dbe9734abe736fe211d9ed9d7f0 — opus-2026-03-23-S247: apex closed form + formula chain + product spec
- https://github.com/eliottcassidy2000/math/commit/0321bbe572935c4803fb1f70ddeea145a60e14fd — kps-2026-06-27-S31am: CLOSE -- Joukowski bridge merges Joukowski/Hermite-Biehler/Perron-Frobenius (HYP-3210); tournament TRRT = LRC cover bound via one HB interlacing theorem; SESSION-LOG
- https://github.com/eliottcassidy2000/math/commit/6a9c65ec53ec50fe3163e83949b178416c3f541c — klein-2026-07-13-S274: cross-sector lemma — per-interval reduction proves BOUNDEDNESS |Error|≤min(R_ct·6/(49w),6/7) (THM-725) but NOT the Σe'-free decay; CORRECT S273 (Ng∝w grid was aliasing — true resonant constant ~3 not ~0.9, use PRIME Ng≫w); resonance harmless (w=lcm≫Σe'); rows still TRUE; HYP-6305
