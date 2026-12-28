# Passage 61 — exact odd-root Möbius correction for square shells

Full conversation lines 30,827–31,402 read. The passage combines Gaussian primitive/full circle orbits, normalized tournament Burnside parity, the first 100 census, square-shell Legendre and the pentagon–pentagram 32×32 address space. The following removes the prime-power contamination without examining every proper power in the large shell.

For odd m>1, let J(m)=[r2*(m)=8]+[U_(2m) odd], with the two tests as defined in the source. The Gaussian summand detects all split prime powers (not only primes), by the primitive packet theorem: a primitive Gaussian orbit has eight orientations, and the primitive representation count is 4·2^s when all s distinct prime factors split, zero otherwise. The tournament summand detects all inert prime powers according to the source's parity theorem. Their supports are disjoint, so J is exactly the prime-power indicator. This deduction uses the archived Burnside parity law, and the preceding passage's norm proof independently provides J through three primitive norm charts if desired.

For the square shell let A_d(n)=sum of J(a) over odd integers a>1 with n²<a^d<(n+1)². Write L=floor(2log(n+1)/log 3). All even d have A_d=0 (even powers are square boundaries or outside). For odd d≥3 there is at most one integer a in the interval, because successive values a^(d/2) differ by more than one for a≥1. Then the exact prime count is
pi((n+1)²)−pi(n²)=sum_{odd d≤L} mu(d) A_d(n), n≥2.
Proof: in a shell prime power m=p^k, it is counted in A_d precisely when d divides k; the sum of Möbius values over divisors is 1 at k=1, zero otherwise. No even k is in the shell, and the prime contributions have p≥3. This is a finite exact inverse of the coarsened prime-power tally.

There is a cheaper sufficient criterion using only odd prime root exponents:
A_1(n) > sum_{3≤q≤L, q prime} A_q(n).
Every proper power has an odd prime divisor of its exponent, so the right side covers every nonprime prime-power address, possibly with multiplicity. This requires O(pi(L)) individual root reads beyond the main shell tally; each A_q is determined by integer root bounds, testing at most one odd a. It does not need to decide whether every a on the original shell is a perfect power.

For weighted von Mangoldt mass, each candidate m=a^q=p^k has log p≤log a<2log(n+1)/q. Consequently all proper prime-power contamination in the shell is at most
2 log(n+1) · sum_{3≤q≤L, q prime} A_q(n)/q
≤2 log(n+1) · sum_{3≤q≤L, q prime} 1/q.
In particular this is O(log n log log log n) by the standard reciprocal-prime sum estimate; even the elementary bound summing over all integers gives O(log n log log n), improving the source's O(log² n) estimate. The actual certificate uses the named root hits, not an asymptotic estimate.

An exact finite replay through n=1000: compute J by trial factorization once for odd m≤1001²; evaluate the Möbius root formula, the prime-exponent cover and the direct prime count by integer powers. All 999 shells agree; maximum prime-exponent cover 2; 0 shells have overcount from overlapping prime exponent reads. The shell (25,36) has A_1=3, A_3=1 so prime count 2, matching 29 and 31; the proper inert power is 27. The cover is not asserted always exact when the same exponent has two distinct prime divisors; the signed Möbius formula removes such overcount precisely.

## Connections and limitation
[Three norm orbit detector](https://github.com/eliottcassidy2000/each-problem/commit/b8e898957603d27726e38e3b8fc7a952b729b7ee) supplies a literal substitute for the two-channel tape. [Fermat packet cube](https://github.com/eliottcassidy2000/each-problem/commit/6b6142ecc86f8fa6b3a2e3261fd2b754bc6ac20e) demonstrates why full orbit count and primitive count differ even at the same nominal height. [Prime-power fruit rigidity](https://github.com/eliottcassidy2000/each-problem/commit/6c68f52232c47588e53fb4c68baa47229b501e72) prices denominator height, while this correction prices numerator power height. The source's pentagon–pentagram address square preserves 10 binary bits but arbitrary address grouping cannot give the missing main shell tally A_1. Legendre is still open.
