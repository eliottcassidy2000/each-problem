# Transfer 2630 — An infinite collision of the full bounded ET/Hensel zipper

Source https://github.com/eliottcassidy2000/math/commit/c315b73a24231a892891e63c46d1f08c59452384 (S188/HYP-3024). The archived 639-row target-word audit separates all observed routes after ET/Hensel. The actual Henselian field includes values of A_V and A'_V on units, plus the exact p-valuations of numerator and denominator of M, denominator unit mod p², and Farey excess mod p². This extension retains even those solution-dependent fields and constructs a mixed boundary/open fiber outside the finite height bank.

## Exact AP12 far-tail profile
For w>=13 integer, V={1,...,12,w}. If 13 does not divide w, M(V)=1/13. If w=13k, k>=1, then
 M(V)=k/(13k+1).
Proof: the maximum for core 1..12 is 1/13 by the equally spaced points 0,t,...,12t, with equality exactly t=p/13, p=1,...,12. If 13∤w, every such time is safe at this value also for w. For w=13k, take t=w/[13(w+1)]; it lies in [1/14,1/13), where the core profile is t. The tail clearance equals t because w/13 is an integer and wt=w/13−t. This attains the claimed lower bound. On any zero gap containing a core global maximum t0, core concavity with slopes of magnitude at least one gives f_C(t)<=1/13−|t−t0|, while ||wt||<=w|t−t0|. Their min is at most w/[13(w+1)]. All remaining gap maxima have rational denominator <=23 by transfer 2615; if strictly below 1/13 they are <=1/13−1/(13·23). For w>=26 the displayed candidate exceeds that bound. The sole remaining multiple w=13 is the established AP equality 1/14.

## Exact signature collision
Let k=1+867888j, j>=1, w=13k. The modulus 867888 is lcm(14,27,41,42,16,49,4,9). Then:
- w≡13 mod 14,27,41, so the archive's ET residue bins and discrepancy proxy agree exactly (identical actual residues), as do residue-MFC pairs.
- w≡13 mod16, so its low adjacent ones keep both DFA states dead, as for 13.
- w≡13 mod p(p−1) at p=2,3,7, so A and A' agree on all units and all unit-root/exponent counts coincide. In fact AP13 has no unit roots at these three primes: at x=1 the value is13; at other units it is x (for p=3,7 the first12 powers run full periods).
- M numerator k≡1 modulo p² and denominator13k+1≡14 modulo p². The numerator valuation is zero; denominator valuation is exactly one at p=2 and7, and zero at3, so even the exact valuation fields match. Denominator unit at3 agrees mod9. Farey excess 14k−(13k+1)=k−1 is zero mod p² for all three primes.

Thus the full pre-qrule ET/Hensel zipper of S188 collides with AP13 at every j, despite strict M>1/14. The first explicit row has w=11282557, M=867889/11282558. The additional q/unit-excess lane using the sign of the *exact* excess separates it, as expected; that sign is the original maximin threshold predicate. No claim of a collision for that stronger solution-dependent field. This doesn't contradict the bounded 639-row audit; it rules out extrapolating its purity to unbounded source height.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/6843792962287f22b6758f7a44970cf84edd0968 — exact shadow-tile condition: certify the actual interval
- https://github.com/eliottcassidy2000/math/commit/2dccc2d101844b69bb92f89a791bba4dd9031a9b — trisection two-jet: local polynomial agreement need not fix a magnitude
- https://github.com/eliottcassidy2000/math/commit/df40a033254d77228b5d11be044d17e0691559ac — hook Schur positivity: retain literal operator rather than a scalar

Peer parallel: the primitive grid saturation result distinguishes denominator residues from the actual local peak. This construction preserves finite local denominator data while changing the exact global peak.
