# S214: all-order deletion-increment parent spectra through 24

[Archived S214 forced-shuffle theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session214_chan_pak_combined_proof_20261107/forced-shuffle/PROOF.md) proves every positive one-vertex deletion increment 2k has parent H<=4k-1, and classifies k<=4. We extend the exact all-order classification to k=5,...,12. This is not a finite tournament-order observation: the upper bound makes the finite check exhaustive at every order.

## Exact parent spectra

Write h=H(Y-v), H(Y)-h=increment.

| Increment | All possible parent counts h | Number |
|---:|---|---:|
| 2 | 1, 3 | 2 |
| 4 | 1, 5 | 2 |
| 6 | 3, 5, 9 | 3 |
| 8 | 1, 5, 9, 11 | 4 |
| 10 | 1, 3, 5, 9, 13, 15, 17 | 7 |
| 12 | 3, 5, 11, 13, 15, 17, 19 | 7 |
| 14 | 1, 3, 5, 9, 11, 15, 17, 19, 23 | 9 |
| 16 | 1, 9, 13, 15, 17, 19, 23, 29 | 8 |
| 18 | 1, 5, 9, 11, 13, 15, 17, 19, 23, 25, 27, 33 | 12 |
| 20 | 3, 5, 9, 13, 15, 19, 23, 25, 29, 31, 33 | 11 |
| 22 | 1, 3, 9, 11, 15, 17, 23, 29, 31, 33, 35, 39 | 12 |
| 24 | 1, 3, 5, 9, 11, 13, 15, 17, 19, 23, 25, 27, 29, 31, 33, 35, 37 | 17 |

The first four rows recover the archived results. In the new rows, the strongest realized parent/increment ratio through 24 occurs at increment16,parent29 or increment18,parent33 (33/18=11/6 exceeds 29/16). The general asymptotic 2 upper ratio is not improved by this finite table. In particular the exact increment24 maximum parent is 37, ten below the scalar bound47.

## All-order proof of exhaustive reduction

Let S be the strong component of Y containing v; if S is singleton the increment is zero. All other SCCs have path-count product g, an odd positive integer. By multiplicativity and the archived growth bound, the active component satisfies

    H(Y)=g H(S), h=g H(S-v), k=g d,
    H(S)-H(S-v)=2d>0, H(S)<=6d-1<=71.

The [archived S197 proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session197/unrestricted-target/PROOF.md) records Busch's published sharp minimum for strong tournaments: at order9 it is 75, monotonically increasing thereafter. Therefore S has at most eight vertices, regardless of the total order of Y. The possible external g divide k<=12 and are odd; hence g in {1,3,5,7,9,11}. The archived universal omission of 7 excludes that factor, and all remaining listed g are attained (1 singleton, 3 triangle, 5 strong four-tournament, 9 triangle join, 11 a first creator at order5). Consequently for each k we need only the union of g times the active-component parent sets at d=k/g, over the finite attainable g. Conversely every such product is realized by adjoining an ordinal factor with H=g. This proves both directions of the reduction, and the listed finite census finishes the theorem.

## Finite exact computation (independent implementation)

I generated every isomorphism class through order eight by extending every prior class with all possible incidence masks, canonicalizing by permutations within ordered outdegree classes. This is complete because every tournament has a vertex deletion, and two isomorphic tournaments' outdegree partitions agree. It gives 1,2,4,12,56,456,6880 classes at orders 2..8; strong counts 0,1,1,6,35,353,6008. For every strong representative I counted H and every deletion simultaneously by literal subset endpoint DP. Strong outputs with H>71 are safely discarded. All parent values were stored with an actual adjacency witness and deleted vertex before multiplying by g; the first four rows agree exactly with the independently archived table.

The following self-contained Python reference uses the same complete construction; the actual run was JS integer bitmask code. The canonicalization is exact, not a heuristic score signature: each degree-block permutation is tested.

```python
from itertools import permutations, product
def canonical(a):
    parts={}
    for i,row in enumerate(a):
        parts.setdefault(row.bit_count(),[]).append(i)
    groups=[list(permutations(parts[d])) for d in sorted(parts)]
    def key(order):
        return tuple(sum(((a[u]>>v)&1)<<j for j,v in enumerate(order))
                     for u in order)
    return min(key(sum(blocks,())) for blocks in product(*groups))
def strong(a):
    n=len(a)
    for i in range(n):
        s=1<<i
        for _ in range(n):
            for j in range(n):
                if (s>>j)&1:s|=a[j]
        if s!=(1<<n)-1:return False
    return True
def counts(a):
    n=len(a)
    dp=[[0]*n for _ in range(1<<n)]
    for i in range(n):dp[1<<i][i]=1
    for s in range(1,1<<n):
        for j in range(n):
            if dp[s][j]:
                for k in range(n):
                    if a[j]>>k&1 and not s>>k&1:
                        dp[s|1<<k][k]+=dp[s][j]
    return list(map(sum,dp))
bank={(0,)}
core=[set() for _ in range(13)]
for n in range(2,9):
    fresh=set()
    for a in bank:
        for b in range(1<<(n-1)):
            t=[a[i] | ((not b>>i&1)<<(n-1)) for i in range(n-1)]+[b]
            fresh.add(canonical(t))
    bank=fresh
    assert len(bank)==[1,2,4,12,56,456,6880][n-2]
    for a in bank:
        if not strong(a):continue
        h=counts(a);H=h[-1]
        if H>71:continue
        for v in range(n):
            old=h[((1<<n)-1)^(1<<v)]
            d=(H-old)//2
            if 1<=d<=12:core[d].add(old)
for k in range(1,13):
    ans=sorted({g*h for g in (1,3,5,9,11) if k%g==0 for h in core[k//g]})
    print(2*k,ans)
```

## Three archival bridges and onward direction

- S197's logarithmic reduced-core bound is not a fixed-order spectrum claim; here the active-component bound caps the **actual** local edit cost. Arbitrarily many count-preserving SCCs are permitted.
- Historical S16 first-creator Geneva/orphan value 63: first-creator deletion edges can be studied as a directed numerical graph, but this table records all physically possible parent labels, not only least-order ones. It gives exact local exclusion steps even under arbitrary padding.
- The earlier 7/21 prime/7p dichotomy and S15 CRT local-factor correction distinguish numerical product closures from true path changes. Here the product g is extracted as an actual SCC product, and 7 really cannot occur as g; the 7:21 analogy thus has a specific finite reduction rather than a coincidental count.
- Littlewood's feedback-type occupancy theorem constrains the full tournament geometry with a logarithmic budget. This increment-specific census retains the physical deleted vertex and gives a separate local tariff.

Next extend the finite cutoff to order nine using the archived class bank, and classify when the 3/2 growth envelope is approached. The unrestricted Chan-Pak conjecture stays open.
