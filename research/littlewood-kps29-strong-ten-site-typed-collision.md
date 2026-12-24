# Minimum-order strong tournaments losing the odd-cycle length type

The [KPS S29 grade map](https://github.com/eliottcassidy2000/each-problem/commit/faaf7a23580eaa655ad0f762b7505107c52a1293) has an actual strong collision on ten vertices, not just a relation in the signed span. In row i, the binary mask has bit j set exactly when i→j. The two rows of masks are

    A = (494,508,696,976,993,584,900,800,548,3)
    B = (254,924,824,1008,416,834,918,804,513,17).

A has spanning directed cycle (0,8,9,1,7,5,6,2,3,4); B has (0,7,9,4,5,6,1,2,3,8). Each listed cycle closes at 0. Thus both are strongly connected.

| Nonempty length type | A | B |
|---|---:|---:|
| 3 | 27 | 27 |
| 5 | 171 | 171 |
| 7 | 611 | 611 |
| 9 | 650 | 650 |
| 3+3 | 112 | 112 |
| 3+5 | 391 | 391 |
| 3+7 | 109 | 107 |
| 5+5 | 52 | 54 |
| 3+3+3 | 28 | 28 |

The empty type is 1 on both. The bivariate report records number c of cycles and defect j=sum((length−1)/2). Only 3+7 and 5+5 share a grade and both counts total 161, so the entire report agrees. The typed difference is twice the primitive length transfer. The pair is nonisomorphic by the distinct typed counts. Ten is minimal: on at most nine vertices, the only possible nonempty types are the table rows apart from 3+7 and 5+5, and their grades are distinct. This does not claim a primitive one-unit collision.

## Independent replay (Python)

```python
from collections import Counter
A = (494,508,696,976,993,584,900,800,548,3)
B = (254,924,824,1008,416,834,918,804,513,17)
def read(a, cycle):
    n=len(a)
    edge=lambda i,j:(a[i]>>j)&1
    assert all(not edge(i,i) for i in range(n))
    assert all(edge(i,j)+edge(j,i)==1 for i in range(n) for j in range(i))
    assert sorted(cycle)==list(range(n))
    assert all(edge(u,v) for u,v in zip(cycle,cycle[1:]+cycle[:1]))
    L=[]
    for v in range(n):
        def dfs(u,mask):
            z=mask.bit_count()
            if z>=3 and z%2 and edge(u,v):
                L.append((mask,z))
            for w in range(v+1,n):
                if edge(u,w) and not (mask>>w)&1:
                    dfs(w,mask|(1<<w))
        dfs(v,1<<v)
    C=Counter({():1})
    def pack(start,used,parts):
        for i in range(start,len(L)):
            mask,z=L[i]
            if not used&mask:
                t=tuple(sorted(parts+(z,)))
                C[t]+=1
                pack(i+1,used|mask,t)
    pack(0,0,())
    G=Counter()
    for t,v in C.items():
        G[len(t),sum((z-1)//2 for z in t)]+=v
    return C,G
ca,ga=read(A,(0,8,9,1,7,5,6,2,3,4))
cb,gb=read(B,(0,7,9,4,5,6,1,2,3,8))
assert ga==gb
assert {t:ca[t]-cb[t] for t in ca.keys()|cb.keys() if ca[t]!=cb[t]}=={(3,7):2,(5,5):-2}
```

The first search used subset path DP; the independent replay lists cycles anchored at their least vertex and packs lists in increasing index order. Repeated masks are retained because they can represent different cycles.

## Archive comparisons

- [Seven-port quotient signatures](https://github.com/eliottcassidy2000/math/blob/c69fdcdb7905dc484d4a40e64916d01a1b01706b/research/chan-pak-seven-port-quotient-signatures-paley-carousel.md): equality off one path coordinate is another physical observation collision, not just a signed relation.
- [Seven-sheet Bockstein detector](https://github.com/eliottcassidy2000/math/blob/00b72d40abbb3cf27d64084d233d805e8581eb92/research/chan-pak-seven-sheet-integral-homology-bockstein-deck-module.md): a refined observable separates objects the coarser report cannot. Here the two length partitions, not a change of coefficient field, supply the extra read.
- [Balanced puncture blind spot](https://github.com/eliottcassidy2000/math/blob/f8b55aac5d490c5c878268c61f8a87da3e34a5f3/research/rotating-tournament-pooled-puncture-blindspot-and-repair.md): all balanced reads miss a named uniform seam; here the entire grade bank is likewise blind, and counting just 3+7 repairs the first length ambiguity.
