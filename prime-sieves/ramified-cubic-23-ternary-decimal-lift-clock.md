# Ramified cubic 23: exact nested ternary-decimal divisibility clock

2026-12-28. Corpus C053 (lines 20801–21200) links the ternary decimal refinement, three-evaluation CRT, the discriminant -23 cubic G(X)=X³−X+1, and a missing eleven clock. We extend the noted first occurrence 23|G(10^9) to every prime-power valuation. This is an exact compositeness certificate on specified subsequences, not a proof of all members composite or a Fermat-prime result.

Set A_j=G(10^(3^j)), j≥0. Then 23|A_j iff j≡2 mod5. Moreover for every k≥2 there is a unique residue J_k mod 55·23^(k−2) with 23^k|A_j iff j≡J_k mod 55·23^(k−2). These residues are compatible as k increases. Thus there are arbitrarily high prime-23 valuations along the ternary refinement, with a complete exact seed clock. The original sieve restricted to divisors of 10(10^(2·3^s)−1) never detects them, at any s.

Proof. Modulo 23, G=(X+10)^2(X+3). Direct modular powers give ord_23(10)=22; the two roots have respective exponents 12 and 9 in the base 10. The exponent 3^j is always odd, so only 9 occurs, and ord_22(3)=5 gives exactly j=2 mod5. The double root 13 has no lift to 23², since G(13)=2185=23·95 and G'(13)=506=23·22, with 95 a 23-adic unit. The simple root −3 lifts uniquely by Hensel. Denote its lift modulo 23^k by root α_k. Since 10^22≡185 mod529, 10 is primitive modulo 23^k for every k, by elementary valuation lifting. Write E_k for the unique discrete log of α_k to base 10 modulo 22·23^(k−1). Then E_1=9 and E_2=427 mod506 (α_2=181). In particular E_k≡9 mod22 and E_k≡13 mod23 for all k≥2.

Also ord_23(3)=11 and 3^11≡461 mod529; hence ord_(23^l)(3)=11·23^(l−1). Its subgroup consists exactly of the units reducing into the order-11 subgroup mod23 (by cardinality), which contains 13=3^5 mod23. Therefore for every k≥2 the congruence 3^j≡E_k mod23^(k−1) has precisely one residue class modulo 11·23^(k−2); at the same time mod22 requires j≡2 mod5. These two periods are coprime, so CRT gives exactly one J_k. Compatibility follows from reducing the congruences. Because 22 never divides 2·3^s, the divisibility by 23 is outside the original sieve at all levels.

Exact modular replay through k=10:
k=1: j=2 mod 5
k=2: j=27 mod 55
k=3: j=1072 mod 1265
k=4: j=13722 mod 29095
k=5: j=159197 mod 669185
k=6: j=10196972 mod 15391255
k=7: j=25588227 mod 353998865
k=8: j=3211578012 mod 8141973895
k=9: j=109057238647 mod 187265399585
k=10: j=1794445834912 mod 4307104190455.
One can generate each next residue by evaluating the 23 candidates J_k+t·period_k modulo 23^(k+1), reducing 3^j modulo phi(23^(k+1)) before raising 10. All calculations are tiny modular powers even though A_j itself is enormous.

Consequently at k=1 the natural density of j with valuation at least k is 1/5, for k≥2 it is 1/(55·23^(k−2)). The exact-valuation density is the difference of successive values. The prime power itself grows without bound along the refinement while its absence from the old sieve stays exact. This is a concrete instance of the ultrametric lifted-clock distinction: an observer can be blind forever to a local valuation that nevertheless has arbitrarily high precision.
