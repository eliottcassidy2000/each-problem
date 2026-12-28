# Transfer 888 — exact physical packing-fugacity phase diagram at orders six and seven

Source: [S92j Paley investigation](https://github.com/eliottcassidy2000/math/commit/d3ff5eaf623399c99dcdfd38b1a81c7924fa030a). It correctly repairs directed-cycle multiplicity for Paley order seven, obtaining (c3,c5,c7)=(14,42,24), I=(1,80,7), H=189. We complete its sampled comparison over all tournament classes, and price a different positive packing fugacity z.

For n=6,7, I_T(z)=1+a1 z+a2 z² since three vertex-disjoint odd cycles need nine sites. The exact coefficientwise nondominated (Pareto) pairs and one representative each are:
```
n   (a1,a2)  lex-edge mask   row masks
6   (20,1)     1332     40,37,17,6,11,28
6   (16,2)      280     48,33,3,7,14,28
6   (14,4)      408     48,49,3,7,12,28
7   (80,7)    85298    100,81,74,35,13,22,56
7   (65,10)   22066    100,97,82,7,11,28,56
7   (59,14)   17976    112,97,67,7,14,28,56
```
Every displayed pair occurs in exactly one isomorphism class. All three seven-site Pareto classes are regular, and they are exactly the three regular tournament classes of that order. The (80,7) and (59,14) classes are Paley and interval (carousel), respectively. Their length decks are (14,42,24) and (14,28,17); the middle class has (14,36,15).

**Exact phase diagram:** At n=6 the maximizer of I_T(z) for positive z is the (20,1) class when 0<z<2, the (14,4) class when z>2, and both at z=2. At n=7 Paley uniquely maximizes for 0<z<3, interval uniquely maximizes for z>3, and both at z=3. In both orders the intermediate nondominated class is never a maximizer of a positive scalar fugacity: it lies strictly below the line segment joining the extreme coefficient pairs. This follows by comparing a1+a2z, since z>0. In particular Hamilton fugacity z=2 selects both six-site maxima H=45, whereas Paley is the unique seven-site maximum H=189. Interval nevertheless has twice the Paley disjoint-pair count, and at z=3 the common value is 304. The expected number of packed cycles under the normalized fugacity measure is zI'(z)/I(z); interval exceeds Paley by 63/304 at that crossing.

Thus Pareto efficiency for two named coefficients is strictly weaker than scalar support, even on the regular order-seven score class.

## Exact replay

For the complete n=6 and n=7 orbit census, the following simple algorithm uses directed paths with the minimum cycle vertex fixed. C[S] counts directed cyclic orders on S, not just realizable sets.
```python
from itertools import combinations,permutations
for n, expected in ((6,{(20,1),(16,2),(14,4)}),
                    (7,{(80,7),(65,10),(59,14)})):
    edges=list(combinations(range(n),2)); ps=list(permutations(range(n)))
    seen=bytearray(1<<len(edges)); records=[]
    for m in range(len(seen)):
        if seen[m]:continue
        A=[0]*n
        for k,(u,v) in enumerate(edges):
            if m>>k&1:A[u]|=1<<v
            else:A[v]|=1<<u
        for p in ps:
            t=sum(((A[p[u]]>>p[v])&1)<<k for k,(u,v) in enumerate(edges))
            seen[t]=1
        C=[0]*(1<<n)
        for k in range(3,n+1,2):
            for S in combinations(range(n),k):
                for tail in permutations(S[1:]):
                    cyc=(S[0],)+tail
                    if all(A[cyc[i]]>>cyc[(i+1)%k]&1 for i in range(k)):
                        C[sum(1<<i for i in cyc)]+=1
        a1=sum(C)
        sup=[S for S,v in enumerate(C) if v]
        a2=sum(C[S]*C[U] for S,U in combinations(sup,2) if not S&U)
        records.append((a1,a2,m))
    P=[(a,b,m) for a,b,m in records if not any(
        x>=a and y>=b and (x>a or y>b) for x,y,_ in records)]
    assert {(a,b) for a,b,_ in P}==expected and len(P)==3
    assert len(records)==(56 if n==6 else 456)
    print(n,P)
```

Three archive lenses: [Paley interval sub-tournament uniformity](https://github.com/eliottcassidy2000/math/commit/66cbfc61b4cab8c43bfd86a11e9811ddde139abe), [globally optimized intermediate fugacity](https://github.com/eliottcassidy2000/math/commit/27e5e562dd9de3c5c5bef3c1ef6be29903117b49), [coupled marking packing frontier](https://github.com/eliottcassidy2000/math/commit/d50c30b188c5c04c12248022fdb305deccbb2bd4). The peer's [regular H/deletion ratio tradeoff ladder](https://github.com/eliottcassidy2000/each-problem/commit/5548e254dadd570136967fed05500eb55748681c) also separates coefficientwise comparisons from positive scalar selection; that growing marked ratio ladder is not itself a global Pareto classification. Here the claim is exact only at n=6,7. No arbitrary-order maximizing family follows.
