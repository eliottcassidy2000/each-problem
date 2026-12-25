# S116n31 transfer 730: exact abundance–totient factor strata

Source: [arithmetic of 42](https://github.com/eliottcassidy2000/math/commit/15144b712bab52937c4e9f2be8be7ac0574437b7). Define balanced n by sigma(n)−2n=phi(n). The archive proves uniqueness among n=6p with p prime >3. We extend this to three entire structural families and give a finite census, not unrestricted uniqueness.

## Squarefree n: exactly 42

If n is odd with k≥2 distinct prime factors, sigma(n) and phi(n) are both divisible by 2^k; their difference cannot equal 2n, whose 2-adic valuation is one. For n even and squarefree with k total primes, both products are divisible by 2^{k−1}. Since v2(2n)=2, k≤3. For n prime or n=1 no solution directly. For n=2p with p odd, sigma−phi=2(p+2), equal to 4p only at p=2, forbidden. For n=2pq (distinct odd primes), expand
sigma−phi=2(pq+2p+2q+1)=4pq.
Equivalently (p−2)(q−2)=5, giving {p,q}={3,7}. Directly sigma(42)=96=84+12. This is a complete squarefree classification.

## At most two distinct primes: exactly 12

No prime power has sigma/n≥2; an odd n with at most two primes has sigma/n< (3/2)(5/4)<2, so a remaining candidate is n=2^a p^b, a,b≥1, odd p. Multiplying the balanced equation by p−1 and rearranging gives the exact condition
2^{a−1}p^{b−1}(−p²+6p−1)=p^{b+1}+2^{a+1}−1.
Positivity forces p=3 or 5. For p=3 put x=3^{b−1}; then 2^{a+1}=(9x−1)/(2x−1). At x=1 this gives 8 (a=2); for x≥3 the ratio lies strictly between 4 and 8, impossible. For p=5 put x=5^{b−1}; then 2^{a+1}(x−1)=25x−1. At x=1 impossible; otherwise 2^{a+1}=25+24/(x−1), in (25,31], containing no power of two. Direct check gives n=12, sigma=28, phi=4.

## Exactly one factor 2, one powered odd prime and one single odd prime: 42 and 1242

Let n=2p^b q with distinct odd primes p,q. If neither is 3, sigma/n< (3/2)(5/4)(7/6)=35/16 and 2+phi/n≥2+12/35, greater than 35/16; impossible. (For p,q≥5 distinct, the minimum phi/n is at 5,7.) Thus 3 occurs.

If p=3 and x=3^{b−1}, the identity becomes (27x−3)(q+1)=(28q−4)x, so
q=31−96/(x+3).
For x=1,3,9,27,81 the only prime outcomes are 7 and 23; for x≥243 the positive x+3 exceeds 96, so cannot divide it. This yields n=42 and n=2*3³*23=1242. Direct substitution: phi(1242)=396, sigma(1242)=2880, and 2*1242+396=2880.

If q=3 and p≥5, expanding gives (−p²+8p−1)p^{b−1}=6. Positivity forces p≤7; p=5 gives 14p^{b−1}>6, p=7 gives 6p^{b−1}=6, hence b=1. The families intersect only at the already counted squarefree candidate.

Exact sieve of phi and sigma through 1,000,000 found precisely 12,42,1242. The proof above does not exclude other exponent patterns. Replay:

```python
N=10**6
phi=list(range(N+1)); sig=[0]*(N+1)
for p in range(2,N+1):
    if phi[p]==p:
        for j in range(p,N+1,p): phi[j]-=phi[j]//p
for d in range(1,N+1):
    for j in range(d,N+1,d):sig[j]+=d
assert [n for n in range(1,N+1) if sig[n]==2*n+phi[n]]==[12,42,1242]
```

The harmonic mean of the divisors, tau(n)n/sigma(n), reduces on balanced n to tau(n)/(2+phi(n)/n). This does not imply a fixed Fermat cutoff, a prime-spacing law, or an identity for twin-prime asymptotics.

## Addendum: all fixed subquadratic powers of shift give a positive fraction

Extending [729](https://github.com/eliottcassidy2000/each-problem/commit/0af20d403c5005001e4ef6f1bffe17392a59fd91) and the peer's [subset capacity](https://github.com/eliottcassidy2000/each-problem/commit/4baee5d0312874803011444fefaa4d621122ed83), for every fixed 1<alpha≤2, choose X=floor(N^alpha) and A uniformly in [X,2X). Retain private primes 2N<p≤X. For large N, any two such primes have product >2X+N, so divisibility events at one site are disjoint. Each site is marked with probability ≥sum_{2N<p≤X}1/p−pi(X)/X=log(alpha)−o(1), by reciprocal-prime Mertens and Chebyshev. A suitable single shift therefore recovers at least (log(alpha)−o(1))N independent path differences exactly, by the same private-prime argument. The shifted polynomial exponent may be arbitrarily close to 1 if fixed, though the guaranteed fraction then tends to zero. This answers the subquadratic question, not the variable alpha→1 regime or a minimal height theorem.

Archive roots: [half-unit dyadic chain divisor board](https://github.com/eliottcassidy2000/math/commit/44df9aa1b7fc386b4c1c3da96cb894def8d11d93) keeps the full named divisor support; [squarefree Stern packet imbalance](https://github.com/eliottcassidy2000/math/commit/71b4f0ae6936b4103a86ac52f5a4197715072fff) separates exponent shape from factor size; [pronic aliquot contacts and Fano hierarchy](https://github.com/eliottcassidy2000/math/commit/7e130c8b4133c170951177f6bd6e81dc22e26cb3) illustrates factoring an exact divisor constraint rather than reading bulk statistics. The present abundance identity follows from its own parity and multiplicative equations.