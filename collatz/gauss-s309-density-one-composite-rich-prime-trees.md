# S309: bounded mixed-sign prime trees are almost always composite-rich

[Source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session309_changing_module_returns_20261113/PRIME_COLLISION.md) proves infinitely many prime starts whose every descendant in a fixed finite sign tree has arbitrarily many distinct prime factors. Upgrade this to **relative density one among primes**, including in any prescribed reduced progression.

## Theorem

Fix positive integers L,J, a bound B, a finite nonempty set C of positive odd start multipliers, and a reduced progression p≡r mod m. For relative density one of primes p in that progression, every endpoint at positive depth at most L of every mixed-sign odd Collatz tree from cp, c∈C, has at least J distinct prime divisors greater than B. The valuations are the actual unrestricted ones. In particular any readiness bank limited to at most J−1 distinct prime factors rejects essentially all prime targets after any bounded-depth route. No ordinary Collatz convergence follows.

## 1. Truncating the valuation tree with a uniform error

On Haar-distributed odd 2-adic values, for a fixed sign s, v₂(3x+s)=a≥1 has probability 2^(−a); conditional on the exact a, the odd output (3x+s)/2^a is uniform on the odd 2-adics. This is a direct coset bijection, since 3 is a unit. Induction gives iid such valuations along any fixed prescribed sign word (not along an adaptive word). Multiplication by any c∈C is also a Haar-preserving odd-unit bijection.

Therefore the Haar probability some edge in the full depth-L tree has valuation greater than R is at most |C|(2^(L+1)−2)2^(−R) by union over nonempty sign prefixes. Conditional on the fixed progression's dyadic part mod 2^e, this upper bound increases by at most 2^max(e−1,0), since the conditioning event has that reciprocal Haar mass. The odd part of m is irrelevant to the dyadic distribution. For each fixed R, whether an edge first exceeds R is determined modulo 2^(LR+1): at an edge the preceding total valuation is ≤(L−1)R, and checking divisibility through its next R+1 bits suffices. The prime number theorem in arithmetic progressions transfers the finite dyadic distribution to the limiting relative frequency among primes in p≡r mod m. This uses fixed moduli only, no uniform estimate in growing moduli.

## 2. On any safe cylinder, prime factors concentrate without independence assumptions about primes

Partition the remaining starts among those finitely many dyadic cylinders. Each endpoint on a fixed cylinder is (a p+b)/2^A, a=c3^k>0, b odd and hence nonzero (the source's affine word law). For a prime ℓ>B not dividing 2mab, the event ℓ|a p+b selects exactly one nonzero residue mod ℓ. Select finitely many such primes ℓ up to Z. By the Chinese remainder theorem and the prime number theorem in arithmetic progressions, conditional on the chosen cylinder and progression, the limiting joint distribution of these events for p→∞ is the independent Bernoulli product with probabilities 1/(ℓ−1). No growing modulus limit or equidistribution of actual consecutive primes is invoked.

Write X_Z for their sum, with limiting mean μ_Z=Σ1/(ℓ−1)→∞ by divergence of the prime reciprocal sum, and variance ≤μ_Z. Chebyshev bounds the limiting proportion X_Z<J by μ_Z/(μ_Z−J)² for μ_Z>J. Given any η>0 choose a finite Z large enough for this bound to be <η; then let p tend to infinity, keeping Z fixed. This proves density one in each cylinder for a single endpoint, then by a finite union for all endpoints on all safe cylinders.

Allowing arbitrarily large R removes the discarded upper relative density, proving the theorem. The same method gives a nonexplicit slowly growing function L(p), J(p), B(p) tending to infinity for which the property still has relative density one: for each integer j fix parameters (j,j,j), select thresholds X_j increasing so the exceptional relative proportion beyond X_j is <1/j, and use the smallest index whose cutoff has not yet been reached. More carefully, choose the thresholds also so the total exceptional count up to X_j for stage j is at most π_progression(X_j)/j; summing errors over many stages can be avoided by monotonicity. For p≤x with parameter j(x), every failing prime also fails the larger fixed-parameter event with j(x); its proportion is ≤1/j(x) if x≥X_j(x). Ignore finitely many initial values. No effective growth rate is asserted.

## 3. Distinct numerator forms have disjoint fresh prime factors

In each fixed cylinder, partition the finite affine numerators a_i p+b_i up to rational proportionality. For distinct classes, Δ_ij=a_i b_j−a_j b_i is a nonzero integer. A prime dividing two numerators divides Δ_ij. Delete the finitely many prime factors of all such determinants as well as all bad primes from step 2. The same concentration proof supplies arbitrarily many high distinct primes for each numerator class, and these primes cannot occur in another class. For a single multiplier c, distinct depths cannot be proportional, since the 3-adic exponent of a grows with depth while b is a 3-adic unit (last signed term). Proportionality at the same depth forces identical numerator, and exact valuation then also forces identical endpoint. Thus for a single source, all *distinct affine endpoints* in one cylinder have disjoint fresh-factor banks, even though the actual values may share small primes.

No inference is made about factoring efficiently, every prime target, or unrestricted depth. This strengthens the arithmetic obstruction to a bounded prime-only compiler; composite readiness or a different strategy remains necessary.

## Cross-check and connections

Classical analytic input: prime number theorem in fixed reduced arithmetic progressions and divergence of prime reciprocal sum; see [MIT 18.785 number theory lectures](https://math.mit.edu/classes/18.785/2025/lectures.html) on the prime number theorem and Dirichlet L-functions. Only fixed-modulus natural density is needed.

- [S112 prime-bank counting](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S112.md) emphasizes a separate source sample.
- [S160 ordered FRACTRAN priority](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S160.md) distinguishes arbitrary sign words from selected paths. Union over the complete finite bank removes the need to analyze the selected policy.
- [S259 weak versus strict divisor topology](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S259.md) separates divisibility labels from reachability: the new theorem supplies many unavoidable large prime factors, not a new reachability proof.
- [Lagrange's finite conductor budget](https://github.com/eliottcassidy2000/each-problem/commit/3c128d895f34b247ac00bc7fafd603261a3866ad) uses marked parity fibers rather than a global independence assumption; here the fixed dyadic cylinders separate the 2-adic valuations before the odd-prime sieve.
