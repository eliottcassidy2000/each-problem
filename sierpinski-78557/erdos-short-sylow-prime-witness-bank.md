# A deterministic short Sylow witness bank for Proth terms

This is a prime-search *certificate* consequence of a height fence, not a proof of existence of a prime term. It gives a bounded, elementary alternative to finding a quadratic nonresidue. Let N=k·2^n+1 with k odd, and let 0≤H<n be an integer. Assume the following implication for this particular N:

    N composite ⇒ v₂(p−1)≤H for every prime p|N.

For example use the [explicit 6/23 fence](https://github.com/eliottcassidy2000/each-problem/commit/a001f0e55645c06be66a3319f67d17d78c869849), H=floor((6n+120L)/23), n≥10000L, L=ceil(log₂(2k)), fixed odd noncube k. The subsequently reported 21/83 asymptotic fence would sharpen the exponent below, subject to its own proof.

## Exact one-base test and finite bank

For every prime q<N put r=q^(k·2^H) mod N. If r≠1, square r exactly n−H times. Then

    result=1  ⇔  N is prime.

For a prime this is Fermat. For a composite, result=1 implies q is a unit and the order modulo every prime power p^e||N divides k·2^n and φ(p^e). Since p is odd, v₂(φ(p^e))≤H. Thus each such order divides k·2^H, giving r=1 by CRT, contradiction. This applies also to non-squarefree N. If gcd(q,N)>1, q is a factor and the test can stop sooner. The r=1 case alone is inconclusive.

Choose B<N and a positive integer m with B^m<N and binom(π(B),m)>k·2^H. Test only the primes q≤B. If ALL r=1, N must be composite: otherwise the cyclic multiplicative group of F_N has precisely k·2^H solutions of x^(k·2^H)=1. The binomial many distinct products of m different primes ≤B are positive integers <N and hence distinct roots, impossible. If any r≠1, the one-base test decides immediately. No unverified heuristic or random-base assumption is involved.

## Polylogarithmic bank

For fixed k and a valid H≤θn+O_k(1) with θ<1, put B=ceil(n^A), A>1/(1−θ), m=floor(log(N−1)/log B). The elementary Chebyshev prime-count lower bound π(B)≫B/log B gives π(B)/m≫n^(A−1). Hence

    log binom(π(B),m) ≥ m log(π(B)/m)
                     ≥ (1−1/A+o(1)) log N.

As 1−1/A>θ, this exceeds log(k·2^H) for all sufficiently large n. For an actual implementation always check the finite binomial inequality, enlarging B when needed. The cutoff is not inferred from the asymptotic alone. For the explicit 6/23 fence take any A>23/17≈1.352941; if the reported 21/83 fence is verified take A>83/62≈1.338710. With naive multiplication, each modular exponent costs O(n) modular squarings, and the bank has O(n^A/log n) prime bases; a prime or composite decision takes at most one full-length continuation. Primes have only the fraction 2^(H−n) of unit bases in the inconclusive early subgroup. This explains why randomly chosen units almost always work on primes but is not a model of primality across exponents.

Even without the full factor fence, a variant with gcd(r−1,N)=1 and Fermat success rules out any small-height prime divisor. The new all-factor result makes the weaker r≠1 sufficient. This is a Pocklington-like certificate in a special family, not an improvement over all existing deterministic primality algorithms, and not a proof that any of the five unresolved multipliers has a new prime term. A conventional Proth test using a known Jacobi −1 base can still be faster in practice.

## Integer replay

Independent exact trial factorization for k=1,3,…,101 and n=2,…,16 (765 terms: 173 prime, 592 composite). For composites use H=min(n,max v₂(p−1)) from the actual factorization; for primes H=floor(6n/23). For every prime base≤97 and <N, modular exponentiation and repeated squaring verifies the rule (18,873 base tests: 508 early roots, 3,955 late prime certificates, 14,410 late non-Fermat composite certificates; no false classifications). The largest first successful prime base among the prime terms was 5. These small tests validate the implication, not the asymptotic factor bound nor the minimality conjecture.
