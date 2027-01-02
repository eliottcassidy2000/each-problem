# 24737 signed dyadic slice: factor search through 90,000,000

On the signed center -2, let A=24737, B=4, C_j=A^(2^(j-1))+B^(2^(j-1)). A prime that guards an odd relative exponent on the isolated dyadic axis at depth j must divide C_j and have v_2(ord_p(2))=j. This is the peer team's signed ratio method; its complete existing exclusion is through j=6, not through all j.

Every odd prime divisor of C_j has exact order 2^j for A/B (p cannot divide A or B), so p≡1 mod 2^j. I expanded the peer's <=2,000,000 trial factor screen to 90,000,000 for j=7,...,12. Generate an odd Eratosthenes sieve through 90,000,000; inspect all 79,207 primes p>2,000,000 with p≡1 mod128. Compute the successive squared residues A^(2^i), B^(2^i) by integer modular arithmetic and only test j=i+1 when 2^j divides p−1. The products fit exactly below 2^53 in the JS replay. The sole new divisor found is p=6301697 at j=10. Trial division to sqrt(p) confirms primality. Exact BigInt checks:
- p−1=2^11·3077.
- 24737^512 mod p=280094, 4^512 mod p=6021603, summing to p.
- 2^(3077·64) mod p=p−1, 2^(3077·128) mod p=1. Thus v_2(ord_p(2))=7, NOT 10, and this new factor cannot be a depth-10 guard.
The previously reported smaller prime factors were 13441 (depth7, order depth4), 257 (depth8, order depth4), 45569 (depth9, order depth8). Removing those or the new factor and testing uniform negative/positive half-returns based on the odd part of the cofactor minus one does not certify any of the remaining cofactors at j=7,...,12. Their full order structure is unresolved.

An additional necessary filter for a genuine depth j≥3 guard is p≡1 mod 2^(j+1) (since (2/p)=1 from p≡1 mod8 and ord_p2 divides (p−1)/2); and because A/B has order 2^j it is then a quadratic residue mod p, hence (A/p)=1. The filter is valid on the isolated slice, though the completed scan did not assume it. It can accelerate higher finite cutoff searches; it is not sufficient for a guard.

This is an exact bounded factor result, not a proof of depth7+ exclusion, no finite-cover nonexistence, and no positive prime witness for 24737 or the other remaining coefficients.
