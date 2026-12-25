# Exact two-multiplier decoder criterion for the fifteen torsion labels

Source: https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/septic_double_prime_seams_20261203/README.md

For positive integers u,v, observe |[u]T| and |[v]T|, for the fifteen Mazur labels C_1,...,C_10,C_12,C_2×C_2,C_2×C_4,C_2×C_6,C_2×C_8. This pair distinguishes every label if and only if:
(i) one multiplier is odd and the other has exact 2-adic valuation 1;
(ii) gcd(u,v,105)=1.

Necessity: C1 versus C2 requires an odd read. C4 versus C2² requires at least one exactly once divisible by 2 (odd multipliers are injective on both, and multiples of 4 kill both). For each q=3,5,7, C1 versus C_q requires one multiplier prime to q. For sufficiency, each odd prime q component of the group order is recovered from whichever read is a q-unit. The odd multiplier gives the entire 2-part order, while the exact-valuation-one multiplier removes a factor 2^rank from that part, so recovers the number of 2-primary cyclic factors. Within this fifteen-label set these values determine the label (the only noncyclic groups have a C2 factor and the other factor determined by the order). One multiplier cannot suffice by (i). This classifies every pair of multiplicative-order observers, not just (2p,7p) for p≥11, and gives the exact reason the two threshold-nine labels are separated. It is a finite group reconstruction theorem, not a theorem regarding ranks or point counts of a varying elliptic curve.
