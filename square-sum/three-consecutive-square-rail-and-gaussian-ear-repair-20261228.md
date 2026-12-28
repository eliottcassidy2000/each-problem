# Three consecutive square sums give a long rail; a Gaussian identity closes it on an infinite sequence

Motivated by the December 28 research discussion's four-step square-sum rail and the 3-4-5 triangle. This is an explicit Hamilton-path construction on infinitely many square-minus-one orders, not a new assertion that square-sum paths exist for all large orders.

Fix b>=5 and put n=b². In the square-sum graph on {1,...,n}, use the periodic edge-sum word (b-1)², b², (b+1)², b². The composition is exactly
    x -> (b-1)²-x -> x+2b-1 -> b²+2-x -> x-2.
This is the same constant drift for every three consecutive squares, not just 9,16,25.

## Exact long simple paths

For odd b, set L=((b-1)²-2)/2, an odd integer. Start at L, iterate the above four steps down to 1. The low-base strand consists of odd numbers 1,...,L; the first reflected strand consists of the odd numbers L+2,...,(b-1)²-3. The shifted low strand consists of the even numbers 2b+2,...,L+2b-1; the second reflected strand consists of the even numbers b²+2-L,...,b²-1. These two even intervals have a single even hole between them, m=L+2b+1. All four strands are disjoint. The path visits exactly b²-2b-2 vertices; the omitted vertices are:
    2,4,...,2b;
    b²-2b,b²-2b+2,...,b²;
    m.
The second list is odd, with b+1 terms. The b even and b odd low/high omitted partners can be paired as {u,b²-u} for even u=2,...,2b, leaving b² and m.

For even b>=6, set L=(b²-4b)/2 (even). The low strand and shifted low strand have opposite parities, and the two high strands also have opposite parities. The largest low value L+2b-1 is strictly below the smallest first-reflection value (b-1)²-L; hence the four strands are disjoint. Iterate to 2, visiting b²-4b-3 vertices. Thus every square order has an explicit path with O(sqrt(n)) deficit.

## Exact paired-ear insertion at an infinite family of orders

For odd multiples b of 5 with b>=55, put q=(b/5)². Then
    q+(7b/5)²=2b².
This is the 1²+7²=5²+5² Gaussian norm identity at scale b/5. For every omitted even u in {2,4,...,2b}, set a=q-u. It is odd and 1<=a<=L-2, since b>=55. The old path contains the distinct fourth-step edge (b²-a,a), of sum b². Replace it by the ordered four vertices
    b²-a, b²-u, u, a.
The successive sums are (7b/5)², b², q. All inserted vertices were omitted, and all b modified edges are distinct since a=q-u is injective. The only omitted vertices are now m and b². Prepend m to L, which is legal because m+L=b². Consequently:

**For every odd multiple b of 5, b>=55, the graph on 1,...,b²-1 has an explicitly given Hamilton path** with endpoints m and 1. No search, asymptotic statement, or assumption of primality is needed.

The original b²-order path can sometimes be completed as well: at b=75 the repaired path includes edge (1600,4176), sum 76²; insert 5625 between them since 1600+5625=85² and 4176+5625=99². This supplies a literal example, not a claimed full-square infinite family.

The local obstruction for a two-vertex ear is precise. For any old edge (a,c) of sum M and omitted pair (u,v) of sum n, replacement a,u,v,c requires a+u and c+v both squares and their sum M+n. The square pair must differ from the unordered pair {M,n} or an inserted vertex equals an old endpoint. Thus Gaussian norm factorizations yield concrete necessary port data, and the 1²+7² identity supplies all the ports above rather than merely a numerical occurrence.

## Exact replay

```python
from math import isqrt
def sq(z):return isqrt(z)**2==z
def path(b):
    n=b*b
    L=((b-1)**2-2)//2 if b%2 else (n-4*b)//2
    P=[L]
    for x in range(L,2,-2):
        P.extend([(b-1)**2-x,x+2*b-1,n+2-x,x-2])
    return P,L
total=0
for b in range(5,201):
    P,L=path(b); n=b*b
    assert len(P)==len(set(P))==(n-2*b-2 if b%2 else n-4*b-3)
    assert min(P)>=1 and max(P)<=n
    assert all(sq(a+c) for a,c in zip(P,P[1:]))
    total+=len(P)
assert total==2625812
for b in range(55,206,10):
    P,L=path(b); n=b*b; q=(b//5)**2; R=[]
    for c,a in zip(P,P[1:]):
        R.append(c); u=q-a
        if c+a==n and a%2==1 and 2<=u<=2*b and u%2==0:
            R.extend([n-u,u])
    R.append(P[-1]); R.insert(0,L+2*b+1)
    assert len(R)==len(set(R))==n-1 and set(R)==set(range(1,n))
    assert all(sq(a+c) for a,c in zip(R,R[1:]))
    if b==75:
        i=next(i for i in range(len(R)-1) if {R[i],R[i+1]}=={1600,4176})
        R.insert(i+1,n); assert all(sq(a+c) for a,c in zip(R,R[1:]))
```

Archive lenses: [Gaussian orientation for Fibonacci square sums](https://github.com/eliottcassidy2000/each-problem/commit/c10f47ae79637559985cae65567319490aeb6b23), [square-sum rank and 21](https://github.com/eliottcassidy2000/math/commit/8d44f25692d9acf396da45051753d622e93997e9), [named run model](https://github.com/eliottcassidy2000/math/commit/41c3deef5416b8ccd09b8f6b25b57898658f38c0). The peer's [literal two-port matching obstruction](https://github.com/eliottcassidy2000/each-problem/commit/0061ca6a0734690445bd43ea9b1c3c14899d32a7) has the same distinction between counting potential ports and actually inserting disjoint pairs. The four-step translation is explicitly reversible until a marked height boundary; no Collatz descent or Chan-Pak theorem is inferred.
