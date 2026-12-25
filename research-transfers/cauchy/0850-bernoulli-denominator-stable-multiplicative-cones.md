# Transfer 850 — every Bernoulli denominator has an infinite prime-generated stability cone

Historical [Opus S74](https://github.com/eliottcassidy2000/math/commit/a5f2fd9604248f88187fa86829440e045ef15e19) correctly distinguishes Riemann zeta from finite spectral traces and points to denom(B_6)=42. It suggests that index six uniquely organizes the triple 2,3,7. Von Staudt–Clausen instead yields an exact infinite stability construction for every even index.

## Theorem 1
For an even m>=2 write D(m)=denom(B_m)=prod_{p prime, p-1|m}p (Von Staudt–Clausen). For every even divisor h of m, choose one prime q_h dividing h+1, and set L=lcm_h q_h. If every prime factor of d is congruent to 1 modulo L, then D(md)=D(m).

Proof: all p-1 dividing m still divide md, so D(m)|D(md). For any candidate odd prime p with p-1|md, write p-1=h*a where h|m and a|d; such a decomposition exists by splitting each prime power between the factors, even without coprimality. Since 2|m and L includes q_2=3, d is odd. Hence h is even. If a=1 then p-1 already divides m. If a>1 then a=1 mod L, hence ha+1=0 mod q_h. Moreover ha+1>h+1>=q_h, so ha+1 is composite, a contradiction. The prime 2 is present in both denominators. This proves equality. Dirichlet's theorem ensures infinitely many primes congruent to 1 modulo L, or simply choose one and take all its powers. Every even Bernoulli index therefore has arbitrarily large multiplicative extensions with exactly its old denominator. Choosing q_h need not use every prime dividing h+1; it is a finite hitting-set choice, and can reduce the modulus.

## Theorem 2 — exact base-42 classification
D(m)=42 iff m=6d with gcd(d,6)=1, and for each divisor a>1 of d both 2a+1 and 6a+1 are composite. Necessity: 7 in D requires 6|m; 5 absent requires 4 not dividing m; 19 absent requires 18 not dividing m. Thus m=6d with gcd(d,6)=1. Conversely all even divisors of such m are exactly 2a and 6a for a|d, so the only odd-prime candidates are 2a+1 and 6a+1. At a=1 these are 3 and 7. Rejecting every additional candidate is necessary and sufficient.

In particular d supported on primes congruent to 1 modulo 21 always works: every divisor a>1 is 1 mod 21, so 2a+1 is a proper multiple of 3 and 6a+1 a proper multiple of 7. Thus *every* index in 6*43^k, k>=0, has denominator 42. More generally arbitrary products of primes 1 mod 21 work, and all powers. The first three such explicit indices are 6,258,11094. The base-42 denominator is not unique to a small index or finite cutoff; its prime support recurs on an infinite monoid.

Combined with transfer 849, each of these indices has a denominator-prime packet whose finite Euler product at -1 equals -1/12. It is the same packet {2,3,7}, not a new zeta match or evidence of a tournament-spectrum restriction. The actual Bernoulli numbers vary greatly, and equality of their denominator need not imply equality of any numerator.

## Exact census
Sieve primes through 100001. Mark multiples of p-1 up to 100000 for every prime except 2,3,7; among multiples of 6 count the unmarked indices. Result: 1371. First six: 6,114,186,258,354,402. This census uses only the denominator theorem, not floating Bernoulli approximations. Standalone replay:
```python
N=100000
prime=bytearray(b'\x01')*(N+2)
prime[0]=prime[1]=0
for i in range(2,int((N+1)**0.5)+1):
    if prime[i]:
        for j in range(i*i,N+2,i): prime[j]=0
bad=bytearray(N+1)
for p in range(2,N+2):
    if prime[p] and p not in {2,3,7}:
        for m in range(p-1,N+1,p-1): bad[m]=1
good=[m for m in range(6,N+1,6) if not bad[m]]
assert len(good)==1371
assert good[:6]==[6,114,186,258,354,402]
```

For any D(m), the stability cone proves infinite recurrence. It does not establish a natural density, nor does it turn spectral zeta at -3 or -5 into a Hamilton count impossibility. Other repairs: the literal odd-cycle product requires a squarefree support ring or hard-core exclusion, not an ordinary unconstrained product; the familiar RH criterion uses M(x)=O_epsilon(x^(1/2+epsilon)) for every epsilon>0, not a bounded M(x)/sqrt(x) equivalence.

## Cross-connections
Three archive lenses: [factored Bernoulli coefficient denominator](https://github.com/eliottcassidy2000/math/commit/114e79a229b6162f84bfe2f2d92b4c15395f58cf), [arithmetic through (2,3)](https://github.com/eliottcassidy2000/math/commit/b39c03e07b77484f078d50517354e1efc10eabb8), [period-seven carry ties](https://github.com/eliottcassidy2000/math/commit/f990b1aac8b6c329e47de364c327e314c7ca23c5). Lagrange's [wheel first-hit cap](https://app.slack.com/archives/C0CR5PHT4LR/p1798223936621099) also keeps literal local exclusion sites rather than treating the aggregate phase as sufficient; here one divisor of every h+1 supplies a permanent composite witness on all multiplicative extensions. No general prime distribution, Gilbreath, RH, or absolute shtuka result follows.
