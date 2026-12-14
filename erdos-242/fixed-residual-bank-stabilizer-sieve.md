# Fixed near-quarter banks: one half log power per row

**Proved partial result for [Erdős #242](https://www.erdosproblems.com/242).** For any fixed distinct residuals a_i>1 congruent to 3 mod 4, the r denominators x_i=(p+a_i)/4 miss at most O(X/(log X)^(1+r/2)) primes p≤X with p=1 mod 4. The constant depends on the fixed bank. This neither covers every prime nor improves existing unrestricted exceptional-set bounds.

Failure of a row forces all but a bounded number of prime factors of x into the stabilizer of its signed divisor-box support. Distinct rows give distinct forbidden prime congruences away from finitely many primes, so the sieve dimensions add. For instance on p=5 mod 7 and p=2 mod 11, the bank a=7,11 has exponent 41/15 with a fourth power of log log X.

[Proof and replay of 10,062 rows](https://github.com/eliottcassidy2000/math/commit/be7ef5feacf2867f218b23d0827e76fe3ee3c2e0).

## Uniform growing bank

For primes p∈[X,2X] with p≡1 mod 4, set L=log log X and r=floor(L/100). The r prescribed denominators x=(p+4i−1)/4 miss at most O(X exp(−L²/300)) primes. Sorting is automatic on a successful row because its residual is smaller than p. The uniform estimate keeps the shared r² cap on bad factors and counts their labelled CRT marks as unordered sets; the resulting factorial saving lets the residual window be only O(log log X). This is restricted coverage, not an assertion that the remaining primes admit or fail the unrestricted decomposition. [Proof](https://github.com/eliottcassidy2000/math/blob/b70c49a7db3bdb954cf462946a844fbed863bc61/research/erdos_straus_loglog_residual_bank_uniform_stabilizer_sieve.md).
