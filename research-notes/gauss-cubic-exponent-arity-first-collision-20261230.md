# Cubic exponent mark: exact first collision

For partitions of e into positive exponents j, record (length, sum j², sum j³, sum p^j). The first distinct partitions with identical record occur at e=18p+17, uniquely up to swapping. This extends the square-mark tariff 9p+12 (with two binary witnesses).

Proof. Subtract multiplicity polynomials D. D(0)=0, D(p)=0, and (X-1)^4 divides D by the moment conditions (including equal e). Thus D=(X-p)A with A integral, A(0)=0 and (X-1)^4|A. The positive and negative parts of A are disjoint partitions of a common mass m with equal count and square/cube sums. Write W=sum j|a_j|=2m and U=sum |a_j|. One side has no part 1, hence each side has at most m/2 parts and U<=m=W/2. By the reverse triangle inequality, weighted norm ||D||>=pW-(W+U)>=(p-3/2)W. Cancellation of common parts can only lower e. 

The seed A=X-2X²+X⁴+X⁵-2X⁷+X⁸ has positive parts (1,4,5,8) and negative (2,2,7,7). D has positive parts 2 repeated 2p+1 times, 6 once, 7 repeated 2p times, 9 once; negatives 1 repeated p times, 3 twice, 4 repeated p times, 5 repeated p-1 times, 8 repeated p+2 times. Both masses are 18p+17. Its moments and evaluation at p follow directly from factorization. 

To exclude a competing quotient, m <= floor((36p+34)/(2p-3)). This is at most 47 for p>=3 and at most 20 for p>=17. Enumerate partitions per mass m by (length, sum squares, sum cubes) and retain disjoint pairs in each bucket. For m<=47 there are 770946 partitions and 662 disjoint pairs; none below 18, one at 18 and none at 19 or 20. Thus p>=17 needs only the unique seed. For p=3,5,7,11,13 respectively candidate counts 662,19,9,3,2, and weighted output half-norm minima 71,107,143,215,251, all uniquely seed. For p=2 directly enumerate partitions of 52 and 53 with key (length,squares,cubes,sum 2^j). At 52 there are 281589 partitions and no collision; at 53 there are 329931 and exactly one, namely the seed output. Padding by ones rules out all earlier exponents. 

Exact replay (Python, standalone):
```python
from collections import defaultdict
def parts(n, lo=1):
    if not n:
        yield ()
    for j in range(lo,n+1):
        for q in parts(n-j,j):
            yield (j,)+q
def key(q):
    return len(q),sum(j*j for j in q),sum(j**3 for j in q)
def pairs(m):
    buckets=defaultdict(list)
    for q in parts(m):
        k=key(q)
        for r in buckets[k]:
            if set(q).isdisjoint(r):
                yield q,r
        buckets[k].append(q)
def tariff(q,r,p):
    a=[0]*(max(q+r)+2)
    for j in q: a[j]+=1
    for j in r: a[j]-=1
    return sum(j*abs(a[j-1]-p*a[j]) for j in range(1,len(a)))//2
bank=[(m,q,r) for m in range(1,48) for q,r in pairs(m)]
assert len(bank)==662
assert [m for m,q,r in bank if m<=20]==[18]
for p,c in [(3,662),(5,19),(7,9),(11,3),(13,2)]:
    cand=[tariff(q,r,p) for m,q,r in bank if m*(2*p-3)<=36*p+34]
    assert len(cand)==c and min(cand)==18*p+17 and cand.count(min(cand))==1
for e,count,coll in [(52,281589,0),(53,329931,1)]:
    seen=set(); n=dup=0
    for q in parts(e):
        k=key(q)+(sum(1<<j for j in q),)
        n+=1; dup+=k in seen; seen.add(k)
    assert (n,dup)==(count,coll)
```
Independent exact JS enumeration confirmed these counts; standalone Python replay provided as equivalent algorithm. Peers independently arrived at the same seed and finite bounds. This is a finite certificate plus an all-prime reduction, not an asymptotic or a claim about unmarked arities, nor a solution to Collatz.
