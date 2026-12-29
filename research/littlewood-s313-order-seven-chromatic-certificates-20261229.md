# S313: seven-site merged wiggly graph has chromatic number between five and six

Source: [March 24 S313](https://github.com/eliottcassidy2000/math/commit/69b79cc69f2fab2109b2c4c870b77586f793826d). It reports exact merged chromatic numbers at orders five and six, then proposes n−1 at seven. Here are independently verified lower and upper certificates for order seven. A five-coloring remains unresolved in this pass, so we do not claim the conjecture.

Use the Hamilton-pinned chart on n=7, with M=15 free nonadjacent bits in lexicographic order, 1 indicating reversal. Merge each tournament class with its converse. Its canonical ID is the minimum numeric chart word among all Hamilton rechartings of the tournament and its converse (the latter uses reflection of free coordinates). The complete merged graph has 272 vertices and 2123 nonloop edges, in agreement with the [order-seven complete distance census](https://github.com/eliottcassidy2000/each-problem/commit/107c1af81e35f5a464514bf97dfcc1440ea1b79a).

## Compact lower certificate: 24 vertices are not four-colorable

An induced 24-vertex subgraph, with masks

```
824,825,921,952,953,956,1237,1308,1336,1340,1361,1365,1368,1369,1372,1428,1436,1489,1492,1849,2229,2236,2442,2969
```

has 78 edges. Fix four distinct colors on the clique [1365,1336,1489,1361], without loss of generality. An exhaustive backtracking search choosing an uncolored vertex with the most distinct already-used neighboring colors (ties by degree then fixed order) explores 142 nodes on this subgraph and proves infeasibility. Independent replay of the full graph also gives four-color infeasibility (121 nodes in the original static-degree version, 128 with dynamic-degree tie break). Thus χ≥5. The small induced subgraph allows a cheap verification independent of full graph search heuristics.

## Explicit upper certificate: six colors

These six lists partition all 272 minimum merged chart masks, and no edge has endpoints in one list. The sizes are 60,64,44,42,38,24. This certifies χ≤6.

```python
COLOR = [[10,17,24,40,45,60,64,70,73,83,85,92,113,140,144,150,157,170,178,180,190,203,209,218,284,293,312,338,340,356,365,392,397,404,458,491,663,684,688,691,694,698,792,810,821,905,915,948,953,1216,1306,1365,1368,1436,1464,1492,2236,4097,7059,16385],[4,13,16,22,28,32,37,43,55,56,78,81,84,91,93,109,128,133,146,158,176,181,182,188,200,241,282,297,300,310,332,357,372,376,429,472,512,656,659,665,690,692,696,819,825,826,828,876,904,913,919,1232,1308,1332,1336,1370,1428,1468,1972,2442,2460,2826,2969,8193],[2,9,14,20,44,53,80,105,115,141,149,154,177,184,202,204,210,212,217,222,235,268,306,308,331,344,362,380,408,426,428,657,664,672,693,697,809,812,877,952,1333,1337,1340,1489],[0,6,11,12,21,26,36,41,48,72,77,82,89,94,125,148,152,172,185,208,220,265,314,316,330,364,394,412,424,459,631,640,689,695,776,824,920,956,1361,1372,1434,1849],[1,19,49,52,59,61,75,76,90,117,121,145,156,160,173,186,214,216,261,267,280,298,301,324,333,370,436,440,777,787,820,888,921,1237,1301,1369,1465,2229],[5,8,18,51,57,74,86,88,107,153,165,192,266,269,329,346,348,396,456,700,793,889,945,1233]]
```

A separate DSATUR implementation independently found a different six-coloring after 444 nodes, corroborating feasibility. The direct five-color branch search reached a cap of 3,000,000 nodes without settling feasibility; additional tabu search was exploratory, never a lower-bound proof.

## Reproduction

```python
from itertools import combinations
n=7; E=[(i,j) for i in range(n) for j in range(i+2,n)]; M=len(E)
rev=[E.index((n-1-j,n-1-i)) for i,j in E]
def reflect(x): return sum(((x>>i)&1)<<j for i,j in enumerate(rev))
def fiber(x):
    A=[0]*n
    for i in range(n-1): A[i]|=1<<(i+1)
    for i,(a,b) in enumerate(E):
        if x>>i&1: a,b=b,a
        A[a]|=1<<b
    out=set()
    def go(p,unused):
        if not unused:
            m=sum((not(A[p[a]]>>p[b]&1))<<i for i,(a,b) in enumerate(E))
            out.add(m); out.add(reflect(m)); return
        for u in range(n):
            if unused>>u&1 and (not p or A[p[-1]]>>u&1): go(p+[u],unused^(1<<u))
    go([], (1<<n)-1); return out
C={}
for x in range(1<<M):
    if x not in C:
        F=fiber(x); r=min(F); C.update((y,r) for y in F)
A={x:set() for x in set(C.values())}
for x,a in C.items():
    for i in range(M):
        b=C[x^(1<<i)]
        if a!=b: A[a].add(b)
assert len(A)==272 and sum(map(len,A.values()))==4246
color={v:i for i,g in enumerate(COLOR) for v in g}
assert len(color)==sum(map(len,COLOR))==len(A)
assert set(color)==set(A)
assert all(color[a]!=color[b] for a in A for b in A[a])
S=set([824,825,921,952,953,956,1237,1308,1336,1340,1361,1365,1368,1369,1372,1428,1436,1489,1492,1849,2229,2236,2442,2969])
clique=[1365,1336,1489,1361]
assert all(b in A[a] for a,b in combinations(clique,2))
# Complete four-color test on the induced 24-vertex graph.
c={v:i for i,v in enumerate(clique)}
def possible():
    if len(c)==len(S): return True
    choices={v:set(range(4))-{c[w] for w in A[v] if w in c} for v in S-c.keys()}
    u=min(choices,key=lambda v:(len(choices[v]),-len(A[v]&S),v))
    for a in sorted(choices[u]):
        c[u]=a
        if possible(): return True
        del c[u]
    return False
assert sum(len(A[v]&S) for v in S)==156
assert not possible()
```

The proof distinguishes graph adjacency from the [pinned chart distance lifting problem](https://github.com/eliottcassidy2000/each-problem/commit/54d653143738adc3cfa332b2871b7808f624e224) and from the [metric dimension obstruction](https://github.com/eliottcassidy2000/each-problem/commit/3e38273016676d7c500bb5bc3513de3f7948c88f). In particular it does not infer colorability from distance layers, H-height or Gaussian kernels. The all-order χ=n−1 conjecture is not resolved.

Independent review verified the 24-vertex/78-edge obstruction (75 search nodes with a different tie break) and every supplied color group against the 2,123 edges.