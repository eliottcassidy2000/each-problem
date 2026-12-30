# Exact escaping pinch times for a finite representative-denominator bank

This sharpens the [CRT blocker](https://github.com/eliottcassidy2000/proven-conjectures/commit/8f5026769aa88d07d3c0da12cf919f078cf200a6) from a near-half lower bound to the exact optimum and the full maximizing-time set.

Let L be the least common multiple of 2 and the forbidden denominators, each coprime to the prescribed odd prime p. Choose an index of nonzero residue other than the blocker index. Choose all nonblocker speeds odd, distinct and in their prescribed residue classes, taking the designated unit speed B last so it is the largest and satisfies B≡1 mod L. The even blocker E=LM has its prescribed residue modulo p and is coprime to B by imposing M≡1 mod B. The two congruences on M are compatible by CRT because B is a unit modulo p; take E>B and arbitrarily large. Every forbidden denominator divides E, so its entire rational grid fails.

Put S=E+B (odd). The exact loneliness radius is

    M(v) = 1/2 − 1/(2S).

The only maximizing times mod 1 are 1/2 ± 1/(2S), both of reduced denominator S.

For any time t, take errors δ_E=Et−(a+1/2) and δ_B=Bt−(b+1/2) with nearest half-integers. Then Bδ_E−Eδ_B is an odd half-integer, since E is even and B odd. Hence max(|δ_E|,|δ_B|)≥1/(2S). Since distance to the nearest integer is 1/2 minus distance to the nearest half-integer, this bounds the objective above. At the two proposed times the E and B errors are opposite and of exactly that magnitude. All other odd speeds V≤B have half-integer error V/(2S), so both times attain the bound.

Equality forces δ_E=−δ_B=±1/(2S) by equality in the triangle inequality. For each sign, E and B times the difference from the matching proposed time must be integers; gcd(E,B)=1 gives equality mod 1. Finally (S±1)/2 is coprime to S, proving the two denominator claims.

Thus even the actual unique pair of reflected pinch times can have arbitrarily large denominator inside every prescribed nonzero residue tuple. This does not restrict the legitimate common-modulus lifting test.
