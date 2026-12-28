# Transfer 890 — the denominator first-arrival test detects prime powers, not primes

Historical source [S92l](https://github.com/eliottcassidy2000/math/commit/a1be8b68eeffd3cb42426e698eb180575cfc1836). It conjectures that n divides the odd part of binom(n,2), but no earlier such denominator, exactly at primes. Its mod-p tournament census is a separate experiment.

## Exact theorem

For odd n>1, write D(k)=oddpart(binomial(k,2)) for k≥2 and let omega(n) count distinct prime divisors. Then
    # { k : 2≤k<n, n|D(k) } = 2^{omega(n)}−2.
Indeed n is odd, so n|D(k) iff n|k(k−1). Since consecutive integers are coprime, each full prime-power factor p^a||n divides either k or k−1, not both. The independent binary choices give exactly 2^{omega(n)} distinct CRT solutions modulo n. The residues zero and one correspond to endpoints n and 1, both excluded. All other representatives lie in [2,n−1].

Therefore the first-arrival test identifies **all odd prime powers**, including all composite powers. It misses even n by definition of odd part; p=2 could be handled separately. At n=9 the test falsely declares primality: no earlier D(k) is divisible by 9. An independent distinction between primes and their powers is necessary. In contrast the appearance of a *new prime factor* really does occur at its first prime index, but reading that event already presumes prime support. No new factoring or primality algorithm follows merely from this reformulation.

The earlier denominator occurrences give an exact Boolean cube: k mod n corresponds to a subset of the prime-power factors, complement is k↦1−k mod n, and gcd(k,n) reads the product on the zero side. Thus the census retains independent prime-power slots, not just the value of n. For odd n with omega(n)≥2, computing any nontrivial idempotent gives an immediate nontrivial factor by gcd.

## Exact modular Burnside evaluation at prime order

A000568 is T(p)=sum_{odd partitions lambda of p} 2^{c(lambda)}/z_lambda,
where z_lambda=product s^{m_s}m_s!, c is the number of unordered pair orbits. Only lambda=(1^p) and (p) have denominators divisible by p. Their combined term is
    [2^{p(p−1)/2}+(p−1)!2^{(p−1)/2}]/[p(p−1)!].
The numerator divisible by p follows from Fermat and Wilson: 2^{p(p−1)/2}≡2^{(p−1)/2} mod p, while (p−1)!≡−1. Thus the combined term mod p is obtained from the numerator mod p², dividing its residue by p, then multiplying by the inverse of (p−1)! mod p. All remaining partitions have a p-unit denominator and can be summed directly mod p. The special condition (p−1)!≡−1 mod p² is the Wilson-prime condition, not the Wolstenholme-prime condition.

I independently evaluated the residues for every odd prime through 101 (no full enormous tournament integer needed):
```
p, T(p) mod p, remaining partitions
3, 2, 0
5, 2, 1
7, 1, 3
11, 2, 10
13, 2, 16
17, 2, 36
19, 3, 52
23, 15, 102
29, 24, 254
31, 8, 338
37, 33, 758
41, 24, 1258
43, 11, 1608
47, 4, 2588
53, 52, 5118
59, 8, 9790
61, 16, 12074
67, 27, 22248
71, 18, 32990
73, 5, 40024
79, 52, 70486
83, 63, 101696
89, 24, 173680
97, 77, 345854
101, 44, 483328
```
The archive's nonvanishing persists through this larger bank. This finite result does not prove nonvanishing at every prime, and many composites have nonzero residues too.

Reproduction of modular Burnside pass:
```python
from math import gcd, factorial
def Tmod(p):
    N=p*(p-1)//2; F=factorial(p-1)
    B=(pow(2,N,p*p)+F*pow(2,(p-1)//2,p*p))%(p*p)
    assert B%p==0
    total=(B//p)*pow(F,-1,p)%p
    def part(rem,hi,prior,c,z):
        nonlocal total
        if rem==0:
            total=(total+pow(2,c,p)*pow(z,-1,p))%p
            return
        for s in range(min(hi,rem),0,-1):
            if s%2==0 or s==p:continue
            zz=1
            for m in range(1,rem//s+1):
                if m==p:continue
                zz=(zz*s*m)%p
                if not zz:raise ArithmeticError
                C=c+m*(s-1)//2+m*(m-1)//2*s+sum(m*k*gcd(s,t) for t,k in prior)
                part(rem-m*s,s-2,prior+[(s,m)],C,z*zz%p)
    part(p,p,[],0,1)
    return total
```

Three historical mechanisms: [CRT idempotent signed-rail packet](https://github.com/eliottcassidy2000/math/commit/b48e379758bbd68cdba69ea1e968953f7f101e3e), [spectral conductors versus projector denominators](https://github.com/eliottcassidy2000/math/commit/5edc5b3fcaa0156e44f7ba638c295361b2921d7b), and [Camion pseudoprime congruence audit](https://github.com/eliottcassidy2000/math/commit/f002fc425336929fc598f6d304ae4a067d651f6c). The peer's [prime-versus-prime-square Delannoy ambiguity](https://github.com/eliottcassidy2000/each-problem/commit/0a00cc7099d52d9de2631582911448639d2003e6) is another exact warning that a polynomial-looking divisibility test can identify prime powers rather than primes. Unlike that criterion, this one allows every exponent and retains complete CRT idempotent counts. No prime-distribution, Fermat-prime or Gilbreath conclusion.
