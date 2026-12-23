# S131 — exact K3,3 destruction tariff and the actual Farey unit-excess realizations

Source: [codex:2026-06-23:S131, pinned log lines 48198–48204](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L48198-L48204), [original scout](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc14_farey_bipartite_obstruction_codex_s131.py). The product pq is the edge count of K(p,q); for the unit-excess chain q=14p−1, p=3 is the first K3,3. Here quantify the cost of eliminating every literal K3,3, distinguish from planarization, and connect to actual AP replacement rows.

## Exact edge deletion capacity
Let Z(p,q) be the largest edge count in a K3,3-subgraph-free spanning subgraph of K(p,q), and B=2*C(p,3). Encode each of q right vertices by its named neighborhood on the p left vertices. Every left triple can occur in at most two neighborhoods. Conversely this is the only K3,3 restriction. Thus sum_i C(d_i,3)≤B.

For all p≥3 and q≥B, exactly Z=2q+B. Upper bound follows from d≤2+C(d,3) for every nonnegative integer d. For equality, take each left triple as a right neighborhood twice, with all remaining right vertices of degree two. The threshold q≥B is also necessary for that upper bound to be attained: equality in the scalar inequality occurs only at d=2,3, so exactly B vertices must have degree 3.

For B/4≤q<B, d≤3+(C(d,3)−1)/3 implies Z≤3q+floor((B−q)/3). Put t=floor((B−q)/3). If a multiset of t quadruples exists with every triple occurring at most twice, equality is constructive: use those as degree-four right neighborhoods, then choose q−t degree-three neighborhoods from the remaining triple capacity B−4t. This is enough because B−q≥3t. In particular any verified quadruple bank of L blocks proves equality for every integer q≥max(ceil(B/4), B−3L) in this range, by truncating the bank. General all-degree upper bound: if q*C(k,3)≤B<q*C(k+1,3) with k≥3, convexity gives Z≤kq+floor((B−q*C(k,3))/C(k,2)); attainment requires a mixed uniform block packing and is not assumed.

Six explicit cyclic quadruple banks (left vertices Z/pZ; take distinct translates of each orbit once, or twice as marked) give L=36,60,77,108,143,182 at p=9..14. The replay below verifies every bank, constructs every needed graph, and checks 1,914 additional fixed-shore cases. At p=8, q=111, B=112, t=0, so select 111 degree-three neighborhoods from the 112 double triple copies. At p=3..7, q≥B. Thus **the exact deletion tariff for the S131 Farey chain is known through all p≤14**.

| p | q=14p−1 | Z | edges to destroy K3,3 | edges to attain planarity |
|--:|--:|--:|--:|--:|
|1|13|13|0|0|
|2|27|54|0|0|
|3|41|84|39|39|
|4|55|118|102|106|
|5|69|158|187|201|
|6|83|206|292|324|
|7|97|264|415|475|
|8|111|333|555|654|
|9|125|389|736|861|
|10|139|450|940|1096|
|11|153|518|1165|1359|
|12|167|592|1412|1650|
|13|181|673|1680|1969|
|14|195|762|1968|2316|

For all p,q≥2, minimum deletions to a planar graph are exactly (p−2)(q−2), from the bipartite planar bound E≤2(p+q)−4 (Euler), attained by K(2,q) plus p−2 vertices each adjacent to the same two right vertices on a common face. Thus at p=4 and beyond the literal-subgraph tariff understates geometric planarity. For q≥B the exact shortfall is B−2p+4. This is an incidence budget, not a planar realization certificate. No general claim beyond the verified quadruple regime.

## Actual unit-excess AP replacement arithmetic
Use the [previous S128 positive-excess divisor fiber](https://github.com/eliottcassidy2000/each-problem/commit/77d2499ce6c90660866b59f8bd9bcab3bb1a7242) and [all-height S55](https://github.com/eliottcassidy2000/each-problem/commit/47ebed7ac501b52bc526d026dc36f6ba4164981f). Write n=r+s, r≥s, J the least j≥s coprime to r, and w=kr. For strict M=k/(kr+J), reduced numerator p=k/d, d=gcd(k,J); reduced excess e=(ks−J)/d. At e=1, J/d=sp−1.

**New uniqueness:** whenever p≥2, d=1. Indeed if d>1, the proper divisor J/d=sp−1≥s is coprime to r and smaller than J, contradictory. Consequently any fixed (r,s) supports at most one nonstar unit-excess multiplier, namely k=p=(J+1)/s, if integral, and q=pr+J=np−1.

**Exact all-order existence criterion on a prescribed (s,p), s,p≥2.** Put J=sp−1. Such a tail exists for some n=r+s iff every x in [s,J−1] has a prime factor not dividing J. Necessity: r coprime J, x nonunit mod r. Sufficiency: take r a sufficiently large multiple of the product of all primes <J not dividing J and coprime to J (infinitely many such r). This forces exactly the stated J. In particular for every p≥2 one may choose s≥2 with J=sp−1 prime (Dirichlet in the −1 residue class mod p), then the condition is automatic; hence every p≥2 appears on infinitely many actual n-AP single-replacement rails. Composite J can also work: s=10,p=5,J=49, because the only positive 7-smooth integers below49 are1,7. Thus a K3,3 in the abstract ledger is no impossibility of the physical strict row. It is a mark of a strict branch, and to transfer its obstruction to an alleged counterexample one must prove a separate state-lift. At n14 the previous S128 census remains the exact local result.

## Three historical joins, peer and scope
- [Steiner quadruple conductor extremizer](https://github.com/eliottcassidy2000/math/commit/ae884bd3973a8b679e1d4121edd76c494089e9eb): its unit triple-facet budget is replaced here by capacity two. At p=10,13,14 the explicit cyclic banks saturate all triple capacity; the same four-overlap mechanism generates extremizers in a different objective.
- [Petersen nine-cycle balanced bond charge](https://github.com/eliottcassidy2000/math/commit/a47839f738519dd33c9729d4ba67f3bc251e9f36): graph structure can be nonplanar/charged for reasons invisible to a literal K3,3 scan; distinct graph predicates must not be scalarized.
- [Pollock disjoint Schur-triple menu](https://github.com/eliottcassidy2000/math/commit/e0319923ac818349fcf81ced00df1bfc2925788c): the arithmetic CRT menu is priced by compatible packings, not raw triple totals; the quadruple bank here is a physical witness attaining the relaxed capacity.
- Peer [Project 01 second missing-degree rung](https://github.com/eliottcassidy2000/absolute-shtuka/commit/5980020a4a3461ecc20e6dbf96dd96f414c62042): two available repairs have different costs after the first threshold. Here the third/fourth neighbor transition has exact three-extra-triple tariff versus the original one-extra-triple tariff.
- No LRC14 proof, no general Zarankiewicz resolution, and no assertion that every unit-excess chart is an M-value at n14.

## Dependency-free exact witness replay
```python
from itertools import combinations
from math import comb
from collections import Counter
bank={9:[[[0,1,2,3],1],[[0,1,3,5],1],[[0,1,4,6],1],[[0,1,5,7],1]],
10:[[[0,1,2,4],1],[[0,1,2,8],1],[[0,1,3,7],1],[[0,1,4,8],1],[[0,1,5,6],2],[[0,2,5,7],2]],
11:[[[0,1,2,3],1],[[0,1,3,5],1],[[0,1,4,6],1],[[0,1,4,7],1],[[0,1,5,8],1],[[0,1,6,8],1],[[0,1,7,9],1]],
12:[[[0,1,2,3],1],[[0,1,3,10],1],[[0,1,4,5],1],[[0,1,4,9],1],[[0,1,5,8],1],[[0,1,6,7],2],[[0,2,4,6],1],[[0,2,5,7],1],[[0,2,6,8],1],[[0,3,6,9],2]],
13:[[[0,1,2,6],1],[[0,1,2,11],1],[[0,1,3,9],1],[[0,1,3,11],1],[[0,1,4,5],1],[[0,1,4,8],1],[[0,1,6,7],1],[[0,2,4,9],1],[[0,2,5,8],1],[[0,2,6,9],1],[[0,2,7,10],1]],
14:[[[0,1,2,3],1],[[0,1,3,7],1],[[0,1,4,6],1],[[0,1,4,10],1],[[0,1,5,10],1],[[0,1,5,11],1],[[0,1,6,8],1],[[0,1,7,9],1],[[0,1,8,12],1],[[0,1,9,11],1],[[0,2,4,7],1],[[0,2,4,11],1],[[0,3,6,9],1]]}
def pack(p):
    out=[]
    for b,m in bank.get(p,[]):
        orbit=sorted(set(tuple(sorted((i+j)%p for i in b)) for j in range(p)))
        out.extend(orbit*m)
    assert max(Counter(t for b in out for t in combinations(b,3)).values(),default=0)<=2
    return out
def cert(p,q):
    B=2*comb(p,3)
    if p<=2:
        N=[tuple(range(p))]*q
        target=p*q
    elif q>=B:
        N=[t for t in combinations(range(p),3) for _ in range(2)]+[(0,1)]*(q-B)
        target=2*q+B
    else:
        t=(B-q)//3
        a=pack(p)
        assert q>=t and len(a)>=t
        N=a[:t]
        C=Counter(tri for b in N for tri in combinations(b,3))
        pool=[tri for tri in combinations(range(p),3) for _ in range(2-C[tri])]
        assert len(pool)>=q-t
        N+=pool[:q-t]
        target=3*q+t
    assert len(N)==q
    assert max(Counter(tri for b in N for tri in combinations(b,3)).values(),default=0)<=2
    assert sum(map(len,N))==target
    return target
for p in range(1,15):
    q=14*p-1
    E=cert(p,q)
    plan=p*q if p<3 else 2*(p+q)-4
    print(p,q,E,p*q-E,p*q-plan)
checks=0
for p in range(9,15):
    B=2*comb(p,3); L=len(pack(p))
    for q in range(max((B+3)//4,B-3*L),B+16):
        cert(p,q); checks+=1
print("extra fixed-shore checks",checks)

```
