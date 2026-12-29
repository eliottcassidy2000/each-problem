# Two–five near miss: exact double-adic fence

Source: [S90eg](https://github.com/eliottcassidy2000/math/commit/fa7cc69e0be7a523cae1a29f17380d44592e94e7), whose available commit metadata records 2^7−5^3=3 and the forbidden near-miss 2^5−5²=7. No substantive source-file diff is exposed; the following is a new derivation from those identities, not a recovered historical theorem.

## Exact local compiler
For integers a,b≥1 ask 2^a−5^b=3. For a≥3, b is odd; a≡3 mod4 from reduction modulo 5. For a≥4, b≡3 mod4 from mod16. For every A≥2, 5 has order 2^{A−2} modulo 2^A and generates the units congruent to 1 mod4 (by LTE, v2(5^j−1)=2+v2(j)). Hence there is a unique residue β_A modulo 2^{A−2} with 5^β_A≡−3 mod2^A. The lifts β_{A+1}=β_A or β_A+2^{A−2} are selected by one bit. Exactly half the lifts have valuation precisely A. Thus the density of b≥0 with v2(5^b+3)=A equals 2^{1−A} for A≥2. This is a genuine binary carry law, not an asymptotic heuristic.

Similarly 2 generates the units modulo 5^B (order 4 at 5, and 2^4−1=15 has valuation 1). The unique α_B modulo 4·5^{B−1} with 2^α_B≡3 mod5^B lifts by one of five digits, one continuing and four terminating. For any A,B≥1 there are arbitrarily large independent exponents a,b satisfying 2^a−5^b−3≡0 mod 2^A5^B: choose a≥A in the α_B class, b≥B in the β_A class (A=1 automatic). So no finite collection of these two prime-power tests can certify nonexistence. The missing information is the real height coupling, exactly b=log_5(2^a−3).

The β_A for A=2..21 are 0,1,3,3,3,3,35,35,163,163,675,1699,1699,1699,9891,9891,42659,42659,42659,304803. Testing b≤a log_5 2 leaves only (a,b)=(3,1),(7,3) for positive exponents a≤21 (and (2,0) if zero allowed). Beyond that range no claim of complete solution is made.

This is a concrete instance of the archive's prime-local Smith/height distinction: each local coordinate is completely determined, yet their real sizes must agree. The one-bit/five-digit lifts are directly parallel to dyadic/ternary Collatz carries, and NOT a proof of Collatz.
