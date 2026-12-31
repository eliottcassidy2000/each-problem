# Euler square-plus-twice-prime: a fourfold hostile-prefix construction

Status: unconditional obstruction to a *small square-root* bound, not to Euler's conjecture (positive n). N=3 is excluded. This extends the peer's primorial zero-residue prefix [proof](https://github.com/eliottcassidy2000/each-problem/commit/16615811121fdb6d44dd7c7dce1779a0bc9d5ade).

## Theorem
There are arbitrarily large integers N≡3 mod 8 for which every positive odd a≤(4−o(1))log N has (N−a²)/2 composite. If a prime representation exists, its smallest positive root therefore exceeds that threshold. This does not contradict any almost-all polynomial small-root estimate.

Proof. For integer y→∞ let P_y be the product of odd primes ≤y. Impose N≡1 mod P_y and N≡3 mod8. Every positive odd a≤4y−1 has a−1 or a+1 divisible by 4; put that (nonnegative) integer equal to 4b, b≤y. If b has an odd prime factor ℓ, then ℓ divides a²−1, so ℓ divides (N−a²)/2. The exceptional roots have b=0 or a power of two; there are O(log y) of these, since a=4·2^j±1 or a=1. Some are already covered by the other neighbor. For each remaining root a choose a distinct odd prime q_a>y and impose N≡a² mod q_a. These primes can be chosen successively using Bertrand's postulate, so Σ log q_a=O((log y)²). CRT gives one class modulo M=8P_y∏q_a. Its representative N in [M,2M) has log N=θ(y)+O((log y)²)=(1+o(1))y by the prime number theorem. M grows exponentially, so for all large y, N>(4y−1)²+2 max(y,q_a). Every candidate is a positive integer strictly larger than its prime guard. Hence no prime candidate occurs in the entire prefix. ∎

This is the shifted-square rather than zero-residue guard: a²−1=(a−1)(a+1). The 2-adic split forces one neighbor into a quarter-scale bank, while 3 and 11 are among the actual prime guards. The extra exceptional labels must be handled literally, not by density.

## Exact instance
y=31, odd primes ≤31, additional q=37 for a=3, N=50741804002891, M=29682952539240. N≡3 mod8, N≡1 mod every odd prime ≤31, N≡9 mod37. For each of 62 positive odd a≤123, the candidate exceeds its divisor. Ordered least-guard certificate (a=1,3,...,123):
3,37,3,3,5,3,3,7,3,3,5,3,3,7,3,3,17,3,3,5,3,3,11,3,3,5,3,3,7,3,3,31,3,3,5,3,3,19,3,3,5,3,3,11,3,3,23,3,3,5,3,3,13,3,3,5,3,3,29,3,3,31.
Reproduce using integer modular division, no primality assumptions about the candidates.

## Archive bridges
- [Odd-square brackets](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/05-knowledge/results/procgen_numerology_20260923_odd_square_brackets.md)
- [Marked 11-factor bridge](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/research/square-sum-345-prime-square-scaled-bridge-2311.md)
- [CRT physical height](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/research/square-sum-odd-scale-lift-crt-first-false-edge.md)

The actual unresolved step is uniform positivity *outside* the hostile prefix. Unlike a fixed finite sieve certificate, the root interval grows with log N; the argument cannot reach the full interval of length sqrt(N). The screenshot's conditional variance, class-number proportions, and claimed computational check are not pointwise proofs. Historical source: https://bpb-us-e1.wpmucdn.com/sites.harvard.edu/dist/a/189/files/2023/01/Is-it-plausible.pdf .
