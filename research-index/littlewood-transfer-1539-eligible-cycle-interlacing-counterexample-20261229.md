# Transfer 1539 — HYP-1732 fails for an eligible cycle, even in a strong eleven-vertex tournament

Source [Opus May22 S2](https://github.com/eliottcassidy2000/math/commit/24e6cc78b3f39d89296d152ad5e72d9a9228b806) reports 1,637 successful tests through n=11 of the inequality α₂≤p(m−p) for the pair-partner cycle. Transfer 1537 proved *existence* of a suitable degree-two cycle by a maximum-degree selection. The stronger inequality for an arbitrary eligible pair-partner is false on an actual strong tournament of order 11.

Start with transitive vertices 0,...,10 (lower points to higher). Reverse exactly arcs (0,3), (4,10), (2,5). The first four and last seven sites are each strongly connected because they have their endpoint return edge. All cross arcs forward except 5→2, which makes the entire tournament strong.

The odd-cycle census is:
|length|3|5|7|9|11|
|---|---:|---:|---:|---:|---:|
|count|9|17|16|11|1|

There are m=54 odd cycles, α₂=57 disjoint pairs, α₃=0, so I(x)=1+54x+57x². Choose C*=(2,4,5). It is eligible: it has exactly one disjoint partner (0,1,3); an alternative maximum pack ((0,1,3),(4,6,10)) omits C*. Thus the deletion degree is 2 and link degree is 1, p=1. But

α₂=57 > 1·(54−1)=53.

Indeed A(x)=I−x(1+x)=1+53x+56x², B(x)=1+x, and A(−1)=4>0. The root of B does not interlace A. This is a failure in degree two, not merely an induction problem at later degree.

The portal calculation makes the missed excess explicit. Of the 52 other cycles conflicting with C*, portal sets have sizes:
- {2}: 1
- {4}: 8
- {2,5}: 2
- {4,5}: 8
- {2,4,5}: 33

The sole partner has 24 further disjoint neighbors among these cycles, while there are 32 disjoint pairs within the conflicting bank. Thus α₂=1+24+32=57. All same-portal disjoint pairs are still absent, and the source's local triangle-free portal inequality holds; it is not enough to bound the aggregate. The disjointness degree histogram is {0:25,1:9,2:8,4:8,8:2,16:1,25:1}. In particular choosing a maximum-degree cycle instead satisfies the *existence* conclusion of Transfer 1537.

## Exact replay
```python
n=11
A=[[int(i<j) for j in range(n)] for i in range(n)]
for i,j in [(0,3),(4,10),(2,5)]: A[i][j]=0;A[j][i]=1
C=[]
for s in range(n):
    def walk(p):
        if len(p)>=3 and len(p)%2 and A[p[-1]][s]:
            C.append((tuple(p),sum(1<<i for i in p)))
        for j in range(s+1,n):
            if j not in p and A[p[-1]][j]: walk(p+[j])
    walk([s])
from itertools import combinations
from collections import Counter
assert Counter(len(p) for p,S in C)=={3:9,5:17,7:16,9:11,11:1}
pairs=[(U,V) for U,V in combinations(C,2) if not U[1]&V[1]]
assert len(pairs)==57
assert not any(not ((U[1]|V[1])&W[1]) for U,V in pairs for W in C)
c=next(U for U in C if U[0]==(2,4,5))
assert [U[0] for U in C if not U[1]&c[1]]==[(0,1,3)]
assert Counter(sum(not U[1]&V[1] for V in C) for U in C)=={0:25,1:9,2:8,4:8,8:2,16:1,25:1}
```
Each cycle is generated from its unique smallest site, so the enumeration counts cycles modulo rotation, not orientations or multiple roots. A distinct enumeration independently confirms the census. The example disproves the universal eligible-cycle version of the portal bound, not the positive maximum-degree existence lemma.

Three archive lenses: [THM-315 portal conjecture](https://github.com/eliottcassidy2000/math/commit/24e6cc78b3f39d89296d152ad5e72d9a9228b806), [three distinct binary joints](https://github.com/eliottcassidy2000/each-problem/commit/259fa65f15f08992d30a27360fff4ffeb4d75977), and [one-marginal obstruction](https://github.com/eliottcassidy2000/each-problem/commit/1bf6ce1b9703e2ec1e267ceba9fccb05625560b8). Peer [one-return strong board](https://github.com/eliottcassidy2000/each-problem/commit/488dbe75cc5cb80adf40376f8dd5b69e0612c1fc) provides the template, now using two larger ordered blocks. This is a precise counterexample to the stronger interlacing formulation, not a refutation of the quadratic real-root theorem or Chan–Pak.

Independent complete DFS and reachability audit PASS: both the portal witness and all cycle lengths, 57 pairs, zero triples, degree histogram and strong connectivity verified.
