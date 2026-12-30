# Uncapped cyclotomic wheel lift for the five Sierpiński candidates

The 78557 minimality problem remains open: [PrimeGrid's 2026 project statement](https://www.primegrid.com/forum_thread.php?id=13913&menu=left&nowrap=true) and [project discussion](https://primegrid.com/forum_thread.php?id=972&menu=top) identify the five remaining coefficients 21181, 22699, 24737, 55459, 67607. The following proves an uncapped sieve theorem, not that any of the five has a positive-exponent prime.

For comparison, verify Selfridge's covering certificate: 78557*2^n+1 is divisible by 3,5,7,13,19,37,73 on the respective classes 0 mod2, 1 mod4, 1 mod3, 11 mod12, 15 mod18, 27 mod36, 3 mod9. They cover residues modulo36 and all divisors are proper for positive n. This proves Sierpiński membership of 78557, not minimality.

For M>=1 let D_M=2^M−1 and let S_k(M)={0<=r<M: gcd(D_M,k2^r+1)=1}. This is the exact set surviving ALL odd prime guards whose order of 2 divides M, with NO prime-size cap and no factorization of D_M. Indeed such primes are exactly the prime factors of D_M, and the divisibility of a term depends only on r modulo M. When n>=M, every excluded exponent has a proper divisor. For smaller n the test excludes only noncoprimality: if the term equals a prime guard it needs a separate check; never declare such a term composite on the basis of the gcd alone.

**Prime lift theorem.** For odd prime p, C=2^M, Φ=1+C+...+C^(p−1)=D_(pM)/D_M. For each r in S_k(M) put G_r=gcd(Φ,1+(k2^r)^p). Then

    r+jM in S_k(pM) iff gcd(G_r, 1+k2^r C^j)=1, 0<=j<p.

Proof: in Z[C]/Φ_p(C), the polynomial identity prod_{j=0}^{p−1}(1+x C^j)=1+x^p holds (evaluate at a primitive pth root; divisibility by the monic cyclotomic polynomial is integral). It remains true after substituting integer C, modulo Φ. Therefore every prime factor of Φ hitting at least one lifted exponent divides G_r. The converse for each individual hit is exactly the stated gcd test since G_r divides Φ. Old D_M primes cannot hit any lift because C=1 modulo D_M. No assumption that D_M and Φ themselves are coprime is required. Thus a whole p-leaf fiber needs only one large gcd; if G_r=1 every leaf survives, and otherwise all subsequent modular operations use G_r, often much smaller. The same proof handles p dividing M and the p=2 variant with product 1−x². This is a literal cyclotomic carry mark, not independent prime filters. 

**Exact computed results** (named coefficient order as above). Direct full gcd wheel M=720 yields (24,8,18,28,8), M=5040 yields (162,56,126,164,40). For odd prime lift from M=5040:
| p | period | survivors by coefficient | active parent buckets | total |
|---|---:|---|---|---:|
| 11 | 55440 | 1296,560,1386,1790,400 | 162,56,0,14,40 | 5432 |
| 13 | 65520 | 1848,664,1536,2132,520 | 162,56,90,0,0 | 6700 |
| 17 | 85680 | 2730,874,2136,2552,650 | 24,56,6,164,24 | 8942 |
| 19 | 95760 | 3034,1042,2394,3099,715 | 44,20,0,17,40 | 10284 |
| 23 | 115920 | 3372,1232,2772,3608,910 | 162,56,126,164,10 | 11894 |

The direct uncapped gcd enumeration at 55440 independently agrees with the bucket method. The earlier [500000-cap 11-lift](https://github.com/eliottcassidy2000/each-problem/commit/7efa18cb63afbcd69c99f0314cec37bf4b29b55b) lists exactly the same five row counts; their arithmetic sum is 5432, not its reported 5485, and 6028−5432=596. The new stronger statement is that NO larger prime with order dividing 55440 can further strike any surviving residue. The cap was sufficient there, certified without factoring a 55,440-bit Mersenne integer. All ranks remain nonempty. This rules out a complete prime cover of any of the five by guards with orders dividing each tested period. It does not rule out covers involving other orders, or produce a prime term. In particular the previous negative-exponent mandatory-prime result for [67607](https://github.com/eliottcassidy2000/each-problem/commit/ce78dc40e69c7ecd0214a400bda6e4a09f227e8c) concerns a different, much larger period constraint.

Replay in Python (arbitrary precision integers; equivalent V8 BigInt computation used):
```python
from math import gcd
K=[21181,22699,24737,55459,67607]
def base(k,M):
    D=(1<<M)-1
    return [r for r in range(M) if gcd(D, (k<<r)+1 if 2*r<=M else k+(1<<(M-r)))==1]
def lift(k,M,S,p):
    F=((1<<(M*p))-1)//((1<<M)-1)
    kp=k**p
    out=[]; active=0
    for r in S:
        x=(kp<<(p*r))+1 if 2*r<=M else kp+(1<<(p*(M-r)))
        G=gcd(F,x)
        if G==1: out.extend(r+M*j for j in range(p)); continue
        active+=1
        t=k*pow(2,r,G)%G; step=pow(2,M,G)
        for j in range(p):
            if gcd(G,t+1)==1: out.append(r+M*j)
            t=t*step%G
    return sorted(out),active
for k in K:
    S=base(k,5040)
    assert lift(k,5040,S,11)[0]==base(k,55440)
    print(k,[(p,len(lift(k,5040,S,p)[0])) for p in [11,13,17,19,23]])
```
The reverse exponent formula for r>M/2 is valid because 2^M=1 modulo D_M for the base computation, and 2^(pM)=1 modulo Φ for the powered lift computation. Multiplying by the complementary power of 2 (a unit) swaps the exponent to its negative. This is the earlier signed-table reflection but on the actual divisibility modulus. The next useful step is a factored or batched half-gcd compiler on much larger periods, or a direct analytic prime existence argument. No prime witness in the five rows was found.
