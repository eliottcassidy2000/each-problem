# Transfer 379 — Mac-mini S115: low binary digits of A000568 from bounded cycle types

The frozen manifest names [S115 session closure](https://github.com/eliottcassidy2000/math/commit/8957be7fe0bf394d28a97e596d64e158c8bc3038), which changes only status flags. Its substantive [checkpoint](https://github.com/eliottcassidy2000/math/commit/b73a42117779e0694ac493c858af7a0ae890714b) and [session letter](https://github.com/eliottcassidy2000/math/commit/ef5f028e1bafc024850aad0b4a5e8dcbfea741bb) contain THM-895's gradient/cycle energy identity, the Perron census, and the proposed odd-order binary valuation of A000568. An earlier [April 5 result](https://github.com/eliottcassidy2000/math/commit/e31ea7020fbe90f7a741fb0024e5bf3922f19552) already proves the odd valuation and proposes an even-order formula based on coprime two-cycle types, verified through 24. We credit the former, correct the latter, and extend to all fixed low-bit windows with a short cycle-type budget. No novelty is claimed for the classical enumeration or odd valuation itself. No unrestricted tournament, LRC, or Paley conjecture is settled.

## 1. Orbit count and a cycle-length wall

Let A(n) count tournament isomorphism classes. A permutation with an even cycle cannot fix a tournament because a power swaps the endpoints of an antipodal pair. Conversely an odd-order permutation has no pair swap within one orbit and each unordered-pair orbit supplies an independent orientation bit. Thus Burnside gives

> A(n) = Σ_{λ odd partition of n} 2^{O(λ)}/z_λ,

where λ=(l_1,...,l_r), z_λ=∏_j j^{m_j}m_j!, and O=(n−r)/2+Σ_{i<j}gcd(l_i,l_j). The first term counts internal cyclic pairs; the gcd counts bipartite pair orbits.

Write k=floor(n/2). Normalize each rational summand by 2^k. Its 2-adic valuation is exactly

> E(λ)=Σ_{i<j}gcd(l_i,l_j)−floor(r/2)−Σ_j v₂(m_j!).

The odd length factors of z are units. Legendre's formula and the integer multinomial inequality give Σ v₂(m_j!)≤v₂(r!)=r−s₂(r), where s₂ is binary digit sum. Consequently E≥L(r)=binom(r,2)−floor(r/2)−r+s₂(r).

For odd n, r is odd. The single cycle has E=0; r=3 has L=1 and r≥5 has L≥5. This proves the known odd valuation exactly, including n=1. For even n≥4, the r=2 unequal types have E=gcd(l_1,l_2)−1≥0. Equal odd halves k≥3 instead have E=k−2≥1. All r≥4 have L≥1. Thus A(n)/2^k is an integer for every n≥3. The n=2 exception is A(2)=1.

## 2. Exact even valuation at its first rung

For even n≥4, only distinct coprime odd two-part types contribute to the normalized parity. Their number is φ(n)/2, hence

> A(n)/2^(n/2) ≡ φ(n)/2 mod 2.

Equivalent: v₂(A(n))=n/2 iff n=4 or n=2p^a with p≡3 mod4 prime and a≥1. This repairs the older prime-only reading: odd prime powers such as 3² and 3³ contribute too. It follows directly from φ's factorization; no Paley existence condition enters.

## 3. Three normalized bits, for all n

For odd n≥5 let T(n) be the number of distinct odd positive triples a<b<c with sum n and pairwise gcd 1. Above the single-cycle term, only r=3 needs consideration modulo 8: r≥5 has E≥5. In r=3 the type (1,1,n−2) contributes 2/(n−2). Any repeated length >1 has E≥3; all-equal triples other than n=3 have E>3. Distinct pairwise coprime triples contribute 4/(abc)≡4 mod8, while the first nontrivial gcd increases the exponent by ≥2. As odd inverses modulo 8 equal the odd residues themselves,

> A(n)/2^k ≡ 3n−4+4T(n) mod8 (odd n≥5).

In particular A(n)/2^k ≡ n+2 mod4, also at n=3 by direct count. This supplies the two lowest normalized bits without any triple enumeration.

For even n≥8 put S=φ(n)/2. Every r≥4 term is zero modulo 8 after normalization. To see the only subtle case r=4: distinct or one double or a triple has factorial valuation ≤1; two doubles must repeat a length ≥3, adding ≥2 in the gcd exponent, and four equal lengths have gcd≥3 unless n=4. r≥6 already has L≥8. Among r=2 terms the coprime pair contributes 1/[a(n−a)]≡an−1 mod8; gcd=3 contributes 4 and larger gcd contributes zero. Equal odd halves k≥5 also vanish mod8. Hence there is a direct formula

> A(n)/2^k ≡ V(n) + 4[3|n]φ(n/3)/2 mod8,

where V(n) = (n−1)S if 4|n and V(n)=(2n−1)S−nD if n≡2 mod4, with
```
D = (1/2)∏_{p|n/2}(1−χ₄(p)),
χ₄(p)=+1 if p≡1 mod4, −1 if p≡3 mod4.
```
Explanation: if 4|n then an≡n mod8 for odd a. Otherwise n−a≡a mod4 and the coprime pair representatives fall into R1,R3 according to a mod4. R1+R3=S; R1−R3=D because each pair contributes twice its χ₄ sign. To compute the latter, inclusion-exclusion over divisors of n/2 gives Σ_{a∈U(n)}χ₄(a)=Σ_{d|n/2}μ(d)χ₄(d) = ∏(1−χ₄(p)); the inner alternating sum across n/(2d) odd terms equals 1. Then Σ an−1 = n(R1+3R3)−S=(2n−1)S−nD. The gcd=3 count is φ(n/3)/2 when allowed; for n≥8 divisible by 3 the quotient is at least 4 and there is no equal coprime pair. This gives exact normalized bits 0,1,2 using prime factorization alone at even orders.

## 4. The old pair-only valuation fails: first observed at n=40

The earlier April message claimed v₂(A(2m))=m+v₂(S_m), where S_m is the sum of coprime distinct pair reciprocals on the first level. It is a correct first-parity test, not a general valuation identity. Direct full Burnside summation gives:
| n | Full v₂(A(n)) | Old coprime-pair prediction | A(n)/2^(n/2) mod128 |
|---:|---:|---:|---:|
| 40 | 26 | 23 | 64 |
| 48 | 30 | 27 | 64 |
| 64 | 35 | 36 | 72 |

The exact integer test multiplies every term by n!, sums, then divides by n! with zero remainder. At n=40 and 48 the complete two-cycle contribution and four-cycle contribution each have normalized valuation 3; they cancel at that rung. At n=64 they have valuations 4 and 3 respectively, so the four-cycle contribution dominates. This is the arithmetic reason the earlier approximation ceases to determine the valuation. The first failure in the independent scan through n=75 is 40. At n=128,256,512,1024 the excess valuations beyond n/2 are respectively 6,3,5,4; a simple rule based only on the power of 2 in n also fails.

## 5. A bounded-order low-bit compiler (all fixed precisions)

For any b≥1 discard all cycle counts r with L(r)≥b. L(r) increases along each parity from r≥3 (the binary digit sum changes by at most O(log r), while the quadratic term rises by Θ(r); alternatively use the explicit weaker increasing bound binom(r,2)−floor(r/2)−r+1). Hence one need enumerate odd partitions only through O(sqrt(b)+1) parts to compute A(n)/2^k modulo 2^b. One can also prune any individual tuple by its exact gcd and factorial valuation E. Reduce the unit denominator modulo 2^b and invert, multiplying by 2^E. This does not approximate huge counts or use floating-point arithmetic. For fixed b it is polynomial in n, with exponent O(sqrt b), in contrast to a complete partition enumeration. It is not asserted to produce the high bits with the same complexity. The direct Python replay below uses the sharper L; monotonicity for fixed parity follows from s₂(r+2)−s₂(r)≥−(r−1) for r≥3 (the bound s₂(r)≤r and s₂(r+2)≥1 suffices) and the quadratic increase 2r−2, positive after that possible loss.

## 6. Three fresh archive lenses

- [Rooted four-cycle comparison](https://github.com/eliottcassidy2000/math/commit/4a4913a5531c24b8aa9029a97034142a98e39cfb), via [abstract-structures root perspective](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/rooted-cycle-observations/README.md): actual named pair orbits retain what the scalar class total loses. Here the gcd counts are precisely the physical orbit structure driving the bit budget.
- [24-port erasure palette](https://github.com/eliottcassidy2000/math/blob/d900faa7985ed788f442234a3a1856f9f466788d/research/two_bank_frobenius_palettes_one_erasure_walsh_bounds_20261214.md), via [numerology 24](https://github.com/eliottcassidy2000/numerology/blob/main/24/README.md): distinguish the surviving Walsh information from a redundant full bank. Here the exact valuation wall gives the small bank for each requested binary precision, rather than a coverage claim based only on sample terms.
- [S₃ proper Frobenius orbit register](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/dedekind-positive-small-orbit-register.md): the two small permutation characters recover the specified regular-character expression, not arbitrary labeled action data. Likewise the short Burnside bank computes only the low-bit functional; it cannot reconstruct individual tournament classes.

Peer comparison: [Paley cyclotomic paired Smith law](https://github.com/eliottcassidy2000/each-problem/commit/428cf3956d6d2a0ac5a6380f53e87fceb0b033d7) keeps additive prime-power and multiplicative clock sectors distinct. Our even parity criterion also sees p≡3 mod4, but the extra prime powers and four-cycle carries demonstrate that a Paley-only interpretation of A000568 is false. The [marked self-converse rooted role](https://github.com/eliottcassidy2000/each-problem/commit/ef932ed02b029cbf74080a1ae775b76328e63734) suggests asking whether a twisted converse-Burnside sum admits a comparably short 2-adic panel. That is a separate calculation.

## Replay

568 exact comparisons: normalized truncated versus full partition sums for every n=3..75; the odd and even closed three-bit formulas through n=500; additional larger normalized values through n=1024. Exact integer Burnside test separately confirms all three pair-only failures listed above. No new Lean kernel check.

```python
from math import gcd, factorial, prod
from collections import Counter
from functools import lru_cache
def v2(n):return (n&-n).bit_length()-1
@lru_cache(None)
def fs(n):
    r=[];p=2
    while p*p<=n:
        if n%p==0:
            e=0
            while n%p==0:n//=p;e+=1
            r.append((p,e))
        p+=1
    if n>1:r.append((n,1))
    return r
def phi(n):return prod(p**(e-1)*(p-1) for p,e in fs(n))
def parts(n,r,lo=1):
    if not r:
        if n==0:yield ()
        return
    if r==1:
        if n>=lo and n%2:yield (n,)
        return
    for a in range(lo,n//r+1,2):
        for t in parts(n-a,r-1,a):yield (a,)+t
def normalized(n,b,short=True):
    k=n//2;M=1<<b;s=0;terms=0
    for r in range(1+(n%2==0),n+1,2):
        L=r*(r-1)//2-r//2-r+r.bit_count()
        if short and r>=3 and L>=b:break
        for t in parts(n,r):
            z=prod(p**e*factorial(e) for p,e in Counter(t).items())
            O=(n-r)//2+sum(gcd(t[i],t[j]) for i in range(r) for j in range(i))
            h=O-k-v2(z)
            assert h>=0
            if h<b:s+=pow(2,h,M)*pow(z>>v2(z),-1,M)
            terms+=1
        s%=M
    return s,terms
def old(n,b):
    M=1<<b
    return sum(pow(a*(n-a),-1,M) for a in range(1,n//2,2) if gcd(a,n)==1)%M
def even8(n):
    assert n>=8 and n%2==0
    s=phi(n)//2
    if n%4==0:
        z=(n-1)*s
    else:
        ps=fs(n//2);D=0 if any(p%4==1 for p,e in ps) else 2**(len(ps)-1)
        z=(2*n-1)*s-n*D
    if n%3==0:z+=4*(phi(n//3)//2)
    return z%8
def odd8(n):
    assert n>=5 and n%2
    T=sum(all(gcd(a,b)==1 for a,b in [(x,y),(x,z),(y,z)]) for x,y,z in parts(n,3) if x<y<z)
    return (3*n-4+4*T)%8
bad=[];checks=0
for n in range(3,76):
    x,k=normalized(n,16);y,l=normalized(n,16,False)
    assert x==y;checks+=1
    if n%2:
        assert x%2==1
        if n>=5:assert x%8==odd8(n);checks+=1
    elif n>=8:assert x%8==even8(n);checks+=1
    if n%2==0:
        a=old(n,16)
        if a and x and v2(a)!=v2(x):bad.append((n,v2(x)+n//2,v2(a)+n//2,x,a))
print('full partition checks',checks,'first old valuation failures',bad[:12])
for n in range(76,501):
    x,k=normalized(n,3)
    assert x==(even8(n) if n%2==0 else odd8(n));checks+=1
print('total checks',checks)
for n in [4,6,8,10,12,14,16,18,20,22,24,26,28,30,32,54,64,80,96,100,128,256,512,1024]:
    x,k=normalized(n,8)
    print(n,x,'val beyond',v2(x) if x else '>=8','terms',k)
```
