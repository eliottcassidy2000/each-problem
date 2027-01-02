# Jacobi-negative Proth ladder: exact factor-split law

This complements Littlewood's [16385-index certificate](https://github.com/eliottcassidy2000/each-problem/commit/20c62c68e5fe7606f0ec5f1cbe37cb1ea37dfd69). It uses the standard nontrivial square-root factorization mechanism, sharpened by the exact signed distribution of the actual dyadic factor heights. It is not a prime-existence proof.

Let N=k2^n+1, k odd, 0<k<2^n, composite, and write N=product p_i^{e_i}, h_i=v2(p_i-1). Then every h_i<n: if p>=1+2^n with p≡1 mod2^n, its cofactor is also 1 mod2^n but less than 2^n, impossible. Reduction modulo 2^(h_min+1) gives sum of e_i over the factors at the minimum height even. Let H be the Fermat-liar subgroup {a in units: a^(N-1)=1}. Under uniform a in H, each prime-power coordinate has independent uniform 2-primary component C_(2^h_i), since N−1 is divisible by 2^h_i. Its dyadic order r_i has counts 1 at 0 and 2^(r_i-1) at 1<=r_i<=h_i, out of 2^h_i. The odd-order component is killed by k. Quadratic character of a is J=(-1)^(sum e_i 1_(r_i=h_i)); restrict to J=-1. For nonsquare N this has exactly half the mass in H.

All r_i cannot agree when J=-1: if the common r is below min h, J=+1; if equal to min h, parity from the low bit gives J=+1. Larger r is impossible. Consequently for ANY Jacobi-negative base passing Fermat, x_j=a^(k 2^j) mod N first reaches 1 at R=max r_i<n and x_(R-1) is a nontrivial square root of 1. Retaining the immediately preceding checkpoint suffices: gcd(x_(R-1)-1,N) is an actual nontrivial factor (all the lower order prime-power factors), with no extra modular squarings. This is a standard factorization idea made exact for all these Proth inputs, including repeated prime factors. For the five remaining k, after removing 3-divisible exponents N≡5 mod12 and (3/N)=-1, so the base 3 test is enough without searching a base. A failed Fermat test need not reach 1 or provide a factor; a passed Proth half-power test is the ordinary primality certificate.

## Exact signed ladder law

At height j>=0, u_i=2^(min(j,h_i)-h_i), v_i=u_i if j<h_i or e_i even, else 0. Put G_j=gcd(a^(k2^j)-1,N). For any subset S of factor indices, the conditional probability that G_j=product_(i in S) p_i^e_i is exactly

product_(i in S) u_i product_(i not in S)(1-u_i) − product_(i in S) v_i product_(i not in S)(s_i-v_i),

where s_i=1 if e_i even and 0 if e_i odd. This is CRT independence before conditioning and the identity 2·1_(J=-1)=1-J. The gcd contains whole prime powers because p_i does not divide k2^j (p_i could divide k? impossible as p_i divides k2^n+1). Thus simple membership mod p equals membership mod p^e for elements of H. In particular, if all e_i=1 and all h_i=h, then t=#factors is even, and at j=h-1 the probability of G_j=1 or N is ZERO. In unequal heights at j=min h, G_j cannot be 1; when at least one minimum-height exponent is odd, P(G_j=N)=2^(-sum(h_i-min h)). In the squarefree case one gcd at min h therefore splits with probability at least 1/2 (exactly 1 if all heights are equal and read at h-1 instead). This is a distribution over uniform Jacobi-negative FERMat liars, not over a fixed base 3 or random arbitrary integers.

Liars are very rare on the peer's sieve hypotheses; conditioning on them is not an efficient unconditional sampling oracle. The practical use is to retain a factor witness on any such exceptional positive Fermat result, rather than merely recording it as composite. No new huge exponents were tested, and 78557 minimality remains open.

## Replay

657 abstract height/exponent banks, 4,954 exact endpoint-CDF comparisons, 4,808 actual small Proth Jacobi-negative tests, 272 Fermat liars each with proper gcd at the first nontrivial ladder level. The archive's [primitive phase CRT](https://github.com/eliottcassidy2000/math/commit/b20501f4bff1be2bf0e612c0dfaf415bce7e0d7f), [relative sign lost under local prime pairing](https://github.com/eliottcassidy2000/math/commit/58bd143224ce0b6775f90081dc01476b27f8619f), and [shared valuation cutoff](https://github.com/eliottcassidy2000/math/commit/4556f033eba7a6165976f7b6b45c49a26d3e5eb8) suggest precisely retaining the correlated sign and the named height rather than only the index.

```python
from math import gcd,isqrt
from itertools import product
from collections import Counter
from fractions import Fraction as F
import sympy as s
# Abstract height banks: include repeated prime exponents and even-height carry.
# Literal multiplicities from the cyclic 2-parts, and exact conditional CDF.
banks=checks=0
for t in range(2,5):
 for hs in product(range(1,4),repeat=t):
  for es in product((1,2),repeat=t):
   if sum(e for e,h in zip(es,hs) if h==min(hs))%2 or not any(e%2 for e in es):continue
   counts=Counter(); total=0
   for rs in product(*(range(h+1) for h in hs)):
    if sum(e for e,h,r in zip(es,hs,rs) if h==r)%2==0:continue
    w=1
    for r in rs:w*=1 if r==0 else 2**(r-1)
    total+=w
    assert min(rs)<max(rs)
    for j in range(max(hs)+1):
     counts[j,sum(r<=j for r in rs)]+=w
   assert total==2**(sum(hs)-1)
   for j in range(max(hs)+1):
    u=[F(2**min(j,h),2**h) for h in hs]
    v=[x if j<h or e%2==0 else F(0) for x,h,e in zip(u,hs,es)]
    # event all unlocked or none unlocked, E[1_E*(1-chi)]
    from functools import reduce
    from operator import mul
    P=lambda z:reduce(mul,z,F(1))
    assert F(counts[j,t],total)==P(u)-P(v)
    assert F(counts[j,0],total)==P(1-x for x in u)-P((1-x if e%2==0 else -x if j<h else 0) for x,e,h in zip(u,es,hs))
    checks+=2
   banks+=1
print("abstract banks",banks,"exact CDF comparisons",checks)
# Actual small Proth composites: literal gcd ladder, Jacobi -1 Fermat liars.
count=liars=0; examples=[]
for n in range(3,10):
 for k in range(1,min(2**n,32),2):
  N=k*2**n+1
  if s.isprime(N):continue
  for a in range(2,min(N,256)):
   if s.jacobi_symbol(a,N)!=-1:continue
   count+=1
   if pow(a,N-1,N)!=1:continue
   liars+=1
   g=[gcd(pow(a,k*2**j,N)-1,N) for j in range(n+1)]
   assert next(z for z in g if z>1)<N
   if len(examples)<8:examples.append((N,a,g))
print("literal Jacobi-negative Proth tests",count,"Fermat liars",liars,"sample",examples)

```
