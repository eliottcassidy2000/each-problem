# Nearest-denominator Erdős–Straus density-one theorem

Archive: [S90cr](https://github.com/eliottcassidy2000/math/commit/38853da6ebc723146174b8b8e33ae59b893c0653). The archive used a capped search and compared split/inert counts. Here is a literal divisor criterion and a density statement, not a solution for every prime.

For prime p≥5 let a=⌊p/4⌋+1, r=4a−p∈{1,3}, N=pa. The number of positive sorted solutions with this smallest denominator is the number of divisors d≤N of N² with d≡−N (mod r): b=(N+d)/r,c=(N+N²/d)/r. Both exceed a since p>r. The second congruence follows from the first when r=3 since N≡1 mod3 (4a≡p mod3). This is a bijection by multiplying (rb−N)(rc−N)=N².

Write D=τ(N²), D₊=∏_{q|N,q≡1 mod3}(2v_q(N)+1). For r=1 the count is (D+1)/2. For r=3 it is (D−D₊)/4: the sum of χ₃(d) over divisors is D₊ because at inert primes the alternating sum over 0..2v is 1, and half of the negative-character divisors lie below N (N has positive character). In particular the r=3 solution fails exactly when every prime of N is 1 mod3. Failure requires p≡1 mod24: p≡1 mod4 and p≡1 mod3, and a odd, whence p≡1 mod8. Conversely p≡1 mod24 alone does not force failure.

**The nearest denominator succeeds for a relative density-one set of primes.** For any fixed finite bank Q of primes q≥5 with q≡2 mod3, any failed p must avoid p≡−3 mod q for each q, because q|p+3 implies q|a. Ignoring the finite p=q exceptions, the prime number theorem in arithmetic progressions and CRT bound the upper relative density of failure by ∏_{q∈Q}(q−2)/(q−1). This tends to zero, by the divergence of ∑_{q≡2 mod3}1/q (also follows from the prime number theorem in progressions by partial summation). The finite bank is fixed before the prime-count limit; no growing-modulus uniformity is required. This gives the actual nearest-denominator result, not merely density-one solvability by some denominator. It leaves potentially infinitely many exceptions, e.g. p=73, for which a=19 and both prime factors of N are 1 mod3.

Replay: independently enumerated d≤N for all 237 primes 5≤p<1500 and matched the exact divisor formula. Fifteen failures: 73,193,241,313,409,433,601,673,769,1033,1129,1201,1249,1321,1489. Standard PNT in AP is the sole analytic input, not an assumed pseudorandom independence of growing prime windows.

Connection: the named finite prime support test parallels the peer's wheel CRT certificate in Chan–Pak; the density-one implication here uses prime distribution in *fixed* residue classes, and cannot by itself supply infinitely many prime-valued sevenfold counts.
