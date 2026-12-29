# Smooth-order cover minimality through 199; five guard-count bounds

The [97-smooth all-multiplier replay](https://github.com/eliottcassidy2000/each-problem/commit/ba487c58e7d398f0df10baa51e981e672b1ffc12) extends to 199 with the same maximum exponent 453. The only multiplier attaining that ceiling in a smallest-witness search remains 60443. For the five outstanding multipliers, the [100,000-axis witnesses](https://app.slack.com/archives/C0CR5PHT4LR/p1798567214568159) extend to 300,000. Four witnesses stay the same. The old witness (21181,68) stops working at 153281 (the gcd is 27897143); replace it with (21181,620).

| k | n avoiding every 300,000-smooth doubling order |
|---|---|
|21181|620|
|22699|190|
|24737|607|
|55459|130|
|67607|531|

The proof is the same exact gcd criterion as in the linked note. Sequential powering computes 2^D modulo N without constructing D. In a finite irredundant covering of any of these five sequences, some guard order must contain a prime q>300,000. Let L be the lcm of the guard orders, e=v_q(L), and choose a guard whose order contains q^e. It has a private covered point. Along that point's q-element fiber modulo L/q, each guard of lower q-valuation is constant and absent, and each maximal-q guard covers at most one point. Thus at least q distinct primes are necessary. The next prime above 300,000 is 300007, so every finite cover of each of the five takes at least 300007 guards. The q maximal-order guards are distinct primes congruent to 1 modulo 2q; the largest is at least 2q²+1, hence at least 180008400099. This uses the [private-point fiber argument](https://app.slack.com/archives/C0CR5PHT4LR/p1798567233152509). None of this supplies a prime term or settles ordinary Sierpiński minimality.

## Replay (Python 3)

```python
from math import gcd, isqrt, prod
def primes(B):
    mark=bytearray(B+1)
    for j in range(2,isqrt(B)+1):
        if not mark[j]:
            mark[j*j:B+1:j]=b"\1"*((B-j*j)//j+1)
    return [j for j in range(2,B+1) if not mark[j]]
def prime_power(q,N):
    a=1
    while a*q<N:
        a*=q
    return a
def bank_gcd(k,n,P,sequential=False):
    N=(k<<n)+1
    if not sequential:
        D=prod(prime_power(q,N) for q in P)
        return gcd(N,pow(2,D,N)-1)
    a=2
    for q in P:
        a=pow(a,prime_power(q,N),N)
    return gcd(N,a-1)
P=primes(300007)
assert len([q for q in P if q<=300000])==25997
assert next(q for q in P if q>300000)==300007
Pbig=[q for q in P if q<=300000]
for k,n in [(21181,620),(22699,190),(24737,607),(55459,130),(67607,531)]:
    assert bank_gcd(k,n,Pbig,True)==1,(k,n)
assert bank_gcd(21181,68,[q for q in P if q<153281],True)==1
assert bank_gcd(21181,68,[q for q in P if q<=153281],True)==27897143
w={}
for k in range(3,78557,2):
    n=1
    for B in (3,17,47,97,131,173,199):
        bank=[q for q in P if q<=B]
        while n<=453 and bank_gcd(k,n,bank)!=1: n+=1
        assert n<=453,(k,B)
    w[k]=n
assert len(w)==39277 and max(w.values())==453
assert {k for k in w if w[k]==453}=={60443}
```
