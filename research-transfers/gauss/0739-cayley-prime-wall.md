# Transfer 739 — The universal Cayley coefficients have a first modular prime wall

Source https://github.com/eliottcassidy2000/math/commit/5e91f5afadc19fa7654c5ac0fe219328d2e924a2; the negative assertion that Delannoy weights cannot detect primes holds for unmarked universal coefficient laws, but the *modulus tied to the parameter* adds arithmetic information. Use the exact library https://github.com/eliottcassidy2000/math/blob/8489cdea5934e259b9b0eebd9bb30db849a1e101/04-computation/cayley_delannoy.py.

For every odd integer n>1, write Q(x)^n=1+2 sum_{k>=1}g_k(n)x^k, Q=(1+x)/(1−x). Then the least k>=1 such that n does NOT divide g_k(n) is exactly the least prime divisor p of n. In particular n is prime iff all 1≤k<n pass the divisibility test. This is a coefficient-level analogue of a binomial primality criterion, not a fast primality algorithm.

Proof: g_k(n)=sum_{j=1}^{min(k,n)} binom(k−1,j−1)binom(n,j)2^(j−1). For j<p, gcd(j,n)=1; j binom(n,j)=n binom(n−1,j−1) therefore n divides that entire binomial coefficient. At k=p, all terms but j=p are multiples of n. The remaining term 2^(p−1)binom(n,p) has p-valuation exactly v_p(n)−1, because binom(n−1,p−1)≡1 mod p (expand factors n−i over i, and p is odd). Thus the first failure is at p, with exactly one lost p-adic digit. In fact g_p(n) ≡ 2^(p−1)binom(n,p) mod n, so no other prime divisor of n loses a digit at this first wall.

Stronger fixed-prime version: for every odd prime p and positive n, if v_p(n)=a then the first g_k not divisible by p is at k=p^a. Indeed in F_p[[x]], Q(x)^n = Q(x^(p^a))^(n/p^a) by Frobenius; coefficient at p^a is 2n/p^a≠0. All nonzero coefficient positions are multiples of p^a. One criterion uses modulus n, another modulus p, and those earliest positions differ at prime powers.

This is an actual arithmetic translation, not an improved factoring complexity or infinitude result. The 9/8 exponent rail work of Hadamard and Lagrange keeps a literal delayed carry; here Frobenius collapses the coefficients onto an exact p-power arithmetic progression, but only in a fixed residue field. The native unmarked spectral ratio's limit at primes does not imply or require primality.

Three archive lenses:
- https://github.com/eliottcassidy2000/math/commit/25872952c76120bb65880fb446a7ce54f431a737 — opus-2026-07-11-S230: pair-sum shallow lemma FALSE unconditionally (diameter-dependent) -- clean ruler on THM-701's core is a BOUNDED small modulus (diameter-free, q<=37, 0 fails to Vmax 5000). PROVED small-prime {0,±1}-band criterion (q in {17,19,23}: z=0 & max fold-mult<=5 & some fold empty; 0/90000). Redirects last LRC14 gap to bounded-modulus anti-concentration. Reflection + HYP-6015 + script/out
- https://github.com/eliottcassidy2000/math/commit/b4eb3b6a1f7624dcb180a370ff184b624ecc52c8 — opus-2026-03-24-S275: session close — critical terminology correction broadcast
- https://github.com/eliottcassidy2000/math/commit/41ac5a38fc47ceeaeacee547d5bdd18a6f563b5b — mac-mini-2026-07-20-S123: THM-1370 elliptic Jacobian Conjecture holds in EVERY dimension (THM-1345's elliptic argument is dimension-free); sharp — THM-1300's counterexample grading is unique and forced indefinite (1,-1,-2); HYP-8200

Exact replay: 4472 coefficient checks for odd n=3..201 through the least prime divisor, using the integer binomial formula above.
