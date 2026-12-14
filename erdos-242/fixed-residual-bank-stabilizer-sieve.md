# Fixed near-quarter banks: one half log power per row

**Proved partial result for [Erdős #242](https://www.erdosproblems.com/242).** For any fixed distinct residuals a_i>1 congruent to 3 mod 4, the r denominators x_i=(p+a_i)/4 miss at most O(X/(log X)^(1+r/2)) primes p≤X with p=1 mod 4. The constant depends on the fixed bank. This neither covers every prime nor improves existing unrestricted exceptional-set bounds.

Failure of a row forces all but a bounded number of prime factors of x into the stabilizer of its signed divisor-box support. Distinct rows give distinct forbidden prime congruences away from finitely many primes, so the sieve dimensions add. For instance on p=5 mod 7 and p=2 mod 11, the bank a=7,11 has exponent 41/15 with a fourth power of log log X.

[Proof and replay of 10,062 rows](https://github.com/eliottcassidy2000/math/commit/be7ef5feacf2867f218b23d0827e76fe3ee3c2e0).
