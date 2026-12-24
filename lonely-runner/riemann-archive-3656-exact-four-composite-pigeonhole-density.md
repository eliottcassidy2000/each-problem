# S242: exact all-height density of the four-composite pigeonhole gate

Chronological archive index 3656, [Opus July 11 S242](https://github.com/eliottcassidy2000/math/commit/c338d9789112227298e3079690f00ce9aa8ac8cf). The archived elementary theorem says a divisor-complete (DC) 13-speed family clears for q=15,21,25,27 if no speed is divisible by q and fewer than phi(q)/2 speeds are coprime to q. Its 43.7% rescue was measured on a restricted finite sample. The exact limiting conditional rescue among **primitive distinct positive 13-speed sets** in [1,X] is instead **38.7587697082292%**, with no restriction on AP length or spread. The complement of those four gates and the entire small-divisor ladder has density **0.068598573102025** among all primitive 13-speed sets. This is an exact asymptotic count for a sufficient theorem, not the density of counterexamples or an LRC proof.

## Named four-cell seam
Let A be indices divisible by 3, E by 2, B by 5, C by 7. Primitivity excludes each being the full set. Put s=|A|, a=|A intersect E|, b=|E minus A|, e=a+b. The four cells A intersect E, A minus E, E minus A, neither have sizes a,s-a,b,13-s-b. There are binom(13,s) binom(s,a) binom(13-s,b) ways to choose A,E. DC obligations reduce to witnesses for maximal denominators 8,9,10,11,12,13,14 (also 7,6,5,4,3,2 then follow). Thus require at least one 0 mod8, one multiple4 in A, one multiple9, B and C each intersect E, and a multiple11 and13.

Modulo8, conditional A,E weights are
W2=4^(13-e) [4^e-3^e-2^a4^b+2^a3^b].
This excludes no 0 mod8 and no A-site multiple4 by inclusion-exclusion. Mod27, W3=18^(13-s)(9^s-6^s) because at least one A-site divisible9. To *fail the pigeonhole sufficient gate* at27, if s>4 then require an actual multiple27: replace (9^s-6^s) by (9^s-8^s). If s<=4 the original factor works.

Choose any B-subset with cell sizes i,j,k,l, t=sum. Multiplicity product of four binomial coefficients; require i+k>0 (q10) and t<13 (primitive). Mod25 weight=20^(13-t)5^t. Failure at15 requires i+j>0 OR s+t<=9 (if disjoint, coprime count 13-s-t >=4), and failure at25 requires t<=3 OR one multiple25. Accordingly when t>3 replace 5^t by 5^t-4^t. Sum to obtain shore weight U5(s,a,b). Similarly C-subsets, named t and same multiplicities, require i+k>0 and t<13; weight 6^(13-t) mod7. Failure at21 requires i+j>0 OR s+t<=7. Sum to obtain U7. This is a coupled graph incidence, not a product of unconditional gate probabilities: conditional on the named A,E, CRT makes the shores independent. It is what gives an exact formula including all simultaneous zero blockers.

Sum binomial multiplicities times W2 W3 U5 U7. Count D without gate failure conditions, F with all four. These are labeled residue charts modulo 8*27*25*7; 11,13 contribute identical independent factors to both. Integer results:
```
D=78418216190088129750034474771992126258139362744140625000000
F=48024280367670562107443729124934732559918595461339558360640
F/D=142522199571671896092841076462887976495484910557156809/232722626395085855146113707181837981535313873291015625
```
The limiting failure conditional on DC and global primitivity is F/D=0.612412302917708. To pass from finite charts to asymptotic density, let L=8*27*25*7*11*13. Local primitivity has exact count prod_{p^e||L}[(p^e)^13-(p^(e-1))^13]. For every prime outside L the global primitivity factor is independent, product (1-p^-13), by CRT for finitely many and tail bound sum_{p>Y}(X/p)^13/X^13. Distinctness removes O(X^12), and sorting divides each count by 13!, so conditional ratios do not change. The exact DC density is D/prod_{p^e in 8,27,25,7}[(p^e)^13-(p^(e-1))^13] times product_{p=11,13}(p^13-(p-1)^13-1)/(p^13-1) = 0.11201370837130754, independently reproducing S237's result. Consequently the elementary ladder plus these four particular gates provably clears 93.1401426897975% in limiting primitive density (including the closed boundary when the sole ladder witness is d=14). Not all successful sets need be covered by this limited gate bank. Sample bias explains why these exact numbers need not equal S242's empirical numbers.

## Transfer lenses
- [All-sheet interpolation](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/congruence-grid-whole-fiber-interpolation.md) distinguishes per-fiber freedom from whole-fiber extension. Our four-cell counts retain actual named intersection constraints before combining the two independent shores.
- [S149 finite ledger and joint Haar](https://github.com/eliottcassidy2000/translations/blob/main/lonely-runner/erdos-s149-finite-ledger-joint-haar-dictionary.md) preserves fixed modular binders while lifting speeds. Here CRT and summable primitive-tail bounds take the finite chart to the infinite actual density without assuming independent gates.
- [25 elliptic full five-torsion](https://github.com/eliottcassidy2000/numerology/blob/main/25/elliptic-five-torsion-twenty-five-points-55f66382394f.md) is a different carrier with 25 sites. The prime-square sentinel in our cyclic ring records the unique zero lift; do not identify it with the elliptic 25-point group.
- [Peer Ramanujan S319](https://github.com/eliottcassidy2000/each-problem/commit/cecabf7085c120fbeef1d62de8d9f30f5a901f18) uses named run-cover reversal to retain entire Hamilton shadows. Likewise conditional shores conserve named incidence even when final chart counts forget names; summing after the named gluing, rather than before, is the shared methodological point.

## Replay
Exact integer sums. Independent named-mask and literal dyadic enumeration agrees for n=2..5 on both weighted models (the smaller n are test parameters, not LRC claims). A diagnostic random run retained 36,513 local DC charts out of 150,000 draws, with 22,222 failing all four gates, consistent with the exact count. The finite model is exact independently of this sampling.

```python
from math import comb,prod
from itertools import product
from fractions import Fraction
from functools import lru_cache
n=13
@lru_cache(None)
def shore(s,a,b,p,gate):
    # four named groups: A intersect E, A\E, E\A, neither
    sizes=(a,s-a,b,n-s-b)
    count=0
    for i,j,k,l in product(*(range(t+1) for t in sizes)):
        t=i+j+k+l
        if t==n or i+k==0:continue # primitive and intersection with even set
        if gate and i+j==0 and s+t>(n-4 if p==5 else n-6):continue
        if p==5:
            local=(5**t-(4**t if gate and t>n-10 else 0))*20**(n-t)
        else:
            local=6**(n-t)
        count+=prod(comb(m,r) for m,r in zip(sizes,(i,j,k,l)))*local
    return count
def exact(gate):
    ans=0
    for s in range(1,n):
        for a in range(1,s+1):
            for b in range(n-s+1):
                e=a+b
                if e==n:continue
                W2=(4**e-3**e-2**a*4**b+2**a*3**b)*4**(n-e)
                W3=(9**s-(8**s if gate and s>n-9 else 6**s))*18**(n-s)
                ans+=comb(n,s)*comb(s,a)*comb(n-s,b)*W2*W3*shore(s,a,b,5,gate)*shore(s,a,b,7,gate)
    return ans
D=exact(False);F=exact(True)
print('D,F',D,F)
print('failure conditional',Fraction(F,D),float(F/D),'rescued',float(1-F/D))
# 11,13 require a multiple and at least one nonmultiple;
# all primes in L enforce local primitivity, additional primes cancel.
base=Fraction(D,prod(m**n-(m//p)**n for p,m in [(2,8),(3,27),(5,25),(7,7)]))
dc=base*prod(Fraction(p**n-(p-1)**n-1,p**n-1) for p in [11,13])
print('DC',dc,float(dc),'pigeonhole residual',float(dc*F/D))
# independent simulation controls on residue words conditioned locally
import random
R=random.Random(242)
hit=total=0
from math import gcd
for _ in range(150000):
    V=[R.randrange(1,8*27*25*7) for i in range(n)]
    if any(all(v%p==0 for v in V) for p in (2,3,5,7)):continue
    if not all(any(v%d==0 for v in V) for d in (8,9,10,12,14)):continue
    total+=1
    hit+=not any(not any(v%q==0 for v in V) and sum(gcd(v,q)==1 for v in V)<h for q,h in [(15,4),(21,6),(25,10),(27,9)])
print('simulation fail,total',hit,total,hit/total)
def brute(gate):
    ALL=(1<<n)-1; ans=0
    for A,E in product(range(1,ALL),repeat=2):
        s=A.bit_count();e=E.bit_count()
        a=(A&E).bit_count()
        if not a:continue
        # literal enumeration of dyadic even residues at named sites
        ids=[i for i in range(n) if E>>i&1]
        W2=4**(n-e)*sum(0 in r and any((A>>i&1) and x%4==0 for i,x in zip(ids,r)) for r in product((0,2,4,6),repeat=e))
        W3=(9**s-(8**s if gate and s>n-9 else 6**s))*18**(n-s)
        if not W2:continue
        for B,C in product(range(1,ALL),repeat=2):
            if not(E&B and E&C):continue
            t=B.bit_count();u=C.bit_count()
            if gate and ((not A&B and n-s-t<4) or (not A&C and n-s-u<6)):continue
            W5=(5**t-(4**t if gate and t>n-10 else 0))*20**(n-t)
            W7=6**(n-u)
            ans+=W2*W3*W5*W7
    return ans
for n in range(2,6):
    shore.cache_clear()
    for gate in (False,True):
        assert exact(gate)==brute(gate)
print('eight small-n independent weighted-mask checks passed')
```
