# The first C2'b failure: exact all-exponent closure through depth eight

This strengthens our [unmarked C2'b disproof](https://github.com/eliottcassidy2000/each-problem/commit/6e87ac736cffda8c61995a80a1fd9084a9a59d86). Every minus-source class at r<=8 satisfies the proposed equality, for **all** E. At r=9 exactly one class fails, E=19, and both minima are exact. This is a statement about the signed INTO-1 conjecture in Plasma L213/L216, not ordinary Collatz.

### Finite bank that closes the infinite E range

Write M=3^r and P=2*3^(r-1)=ord_M(2). For a prefix of r-1 positive letters with sum S, margin rho is independent of the last letter. The class is realized for precisely E>S and 2^E == c rho mod M. Indeed reduce that congruence modulo 3 to realize the last predecessor, divide the congruence by 3, and iterate. Positive odd predecessors follow from (2^e v-c)/3, with e>=1, v>=1 and divisibility. Thus completion alone suffices here; every residue target is a unit since rho is prime to 3.

For each residue e of E mod P, retain its least minus margin among prefixes with sum <=C. If all P buckets are nonempty and their maximum B<=2^(C+2), every E>=C+1 has a realized minus margin <=2^(E+1), simply appending E-S. By L216's blocked plus bound, no strict undercut can occur there. For E<=C the same list recovers exact minima because every possible prefix has sum <=E-1. At a remaining high class check only odd rho in (2^(E+1),mu_-) with rho == -2^E mod M. The 2-adic peel uniquely determines its prefix, if any, and the last exponent is E+P/2-S; verify positivity, blockedness and actual realization.

r=1,2 close immediately by the source universal margin bound 2^(E-r)(3^r-2^r) <=2^(E+1).

|r|C|prefixes|B|very-high E|strict undercut E|
|---:|---:|---:|---:|---|---|
|3|8|28|329|3|none|
|4|10|120|2011|4,6,8|none|
|5|13|715|8807|5,7,9,10,11|none|
|6|15|3003|35957|6,8,10,11,12,13|none|
|7|17|12376|169357|7,9,11,12,13,14,15|none|
|8|19|50388|831911|8,10,12,13,14,15,16,17|none|
|9|21|203490|3321083|9,11,13,14,15,16,17,18,19|19|

Total 270,120 prefix records. Every bucket fills. At E=19,r=9 the only valid strict undercut margin is 1,148,767, so mu_+(9,6580)=1,148,767 exactly; difference is 196,830. The unblocked plus set is exactly the minus set via L213, hence cannot improve this. This gives the first failure in depth and its unique exponent at that depth, without assuming a bound on larger r.

### Reproducible exhaustive Python
```python
from itertools import *
def prefixes(k,C):
    if k==0:
        yield ()
        return
    for e in range(1,C-k+2):
        for w in prefixes(k-1,C-e):
            yield (e,)+w

def margin(r,w):
    rho=3**(r-1)
    S=0
    for i,e in enumerate(w,1):
        S+=e
        rho+=3**(r-1-i)*2**S
    return rho

def realize(w,c):
    n=1
    for e in reversed(w):
        if e<1: return False
        a=(n<<e)-c
        if a<=0 or a%3: return False
        n=a//3
        if n%2==0: return False
    return True

def peel(r,h):
    R=h-3**(r-1); S=0; w=[]
    for i in range(1,r):
        if R<=0: return None
        s=(R & -R).bit_length()-1
        if s<=S: return None
        w.append(s-S); S=s
        R-=3**(r-1-i)*2**S
    return w if R==0 else None

expected={3:329,4:2011,5:8807,6:35957,7:169357,8:831911,9:3321083}
fails=[]
for r,C in [(3,8),(4,10),(5,13),(6,15),(7,17),(8,19),(9,21)]:
    M=3**r; P=2*M//3
    log2={pow(2,e,M):e for e in range(P)}
    big=[None]*P; small=[None]*(C+1)
    def upd(a,i,h):
        if a[i] is None or h<a[i]: a[i]=h
    for w in prefixes(r-1,C):
        S=sum(w); h=margin(r,w)
        e=log2[(-h)%M]
        upd(big,e,h)
        E=S+1+(e-S-1)%P
        for j in range(E,C+1,P): upd(small,j,h)
    assert None not in big and max(big)==expected[r]
    assert max(big)<=2**(C+2)
    for E in range(r,C+1):
        h=small[E]
        if h is None or h<=2**(E+1): continue
        for x in range(2**(E+1)+1,h,2):
            if (x+2**E)%M: continue
            w=peel(r,x)
            if w is None: continue
            last=E+P//2-sum(w)
            if 1<=last<=P//2 and realize(w+[last],+1):
                fails.append((r,E,h,x))
assert fails==[(9,19,1345597,1148767)]
```

For arbitrary r there is always a finite universal bank: pick all prefixes (a,1,...,1), a=1..P. Their margins 3^(r-1)+2^a(3^(r-1)-2^(r-1)) cover all required unit targets after the affine shift, since both target difference and multiplier are units modulo 3^r. Thus every fixed r can be completely decided by a finite certificate, although the compact observed caps are much smaller than this general bound. The failed extrapolation was in r, not an unbounded exponent within a fixed r.
