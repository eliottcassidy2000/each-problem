# S299: chart saturation and class diameter agree through seven vertices

Source: [March 24 S299](https://github.com/eliottcassidy2000/math/commit/63f7b9f03cc32885d49cfff0aed862e87d9ce611). The archive extrapolates equality between minimum pinned Hamming distance and shortest quotient path length from orders 4–6. These metrics have an automatic inequality, not an automatic equality. This note extends the verified range and gives a structural diameter witness.

Let d_chart(C,D) be min Hamming distance of chart representatives, and d_graph(C,D) graph distance in the simple wiggly metagraph. Any cube path projects to a quotient walk, so d_graph≤d_chart. Conversely a shortest quotient walk may use different representatives within an intermediate class, so lifting it at no extra cost needs a proof. The cumulative F_k (≤k simultaneous tile flips) is complete exactly when k reaches max d_chart, not by definition max d_graph. Also an exact k shell may include pairs at smaller minimum distances.

## Exhaustive new order-seven result

Two independent enumerations of every 2^15 chart word give the complete pair histograms below; every pair has d_chart=d_graph, for ordinary classes and after converse merging.

| distance | ordinary pairs | converse-merged pairs |
|---:|---:|---:|
|1|4086|2123|
|2|27387|11869|
|3|51102|16318|
|4|18478|5454|
|5|2437|950|
|6|230|129|
|7|20|13|
|Total|103740|36856|

There are 456 ordinary classes and 272 merged classes. Both diameters, and both saturation indices, equal 7, vs the archived 4 at order six for the merged chart. Thus the finite pattern extends, with a substantial new last shell. It does not settle all-order equality.

## The Paley-seven structural endpoint

The transitive class has chart distance and metagraph distance exactly seven from the regular Paley tournament on seven vertices. Here is a lower-bound argument independent of the shell census. In the transitive ordering, the first three vertices have total outdegree 15, but in a regular 7-tournament they must have total 9. Each reversed arc decreases this total by at most one, requiring at least six. If only six arcs reverse, every such arc goes from the first three to their complement; none may end at the middle vertex (index 3), whose outdegree is already 3 and which cannot have a compensating outdegree decrease. So the first three together with the middle vertex remain transitive. But in Paley7 each pair has exactly one common outneighbor, forcing every three-vertex outneighborhood to be cyclic. Hence it has no transitive four-vertex subtournament, and at least seven reversals are required.

For a literal upper certificate, use the bit order
```
02,03,04,05,06,13,14,15,16,24,25,26,35,36,46
```
increasing spine 0→1→…→6 and 1 meaning reverse. Mask 9562 has exactly seven set bits and the same class as mask 7059, whose out-neighbor bitsets are [50,28,41,81,100,74,7] with every score 3 and every pair common-outneighbor count 1. In fact 9562 is exactly the ordinary residue model, arc differences {1,2,4} mod7, giving the direct upper certificate. The Paley7 class has nine chart words, exactly one at Hamming weight seven; both ordinary and merged classes agree because Paley7 is self-converse (multiply residues by a quadratic nonresidue). Thus the diameter endpoint is not simply a high Hamilton height phenomenon; the obstruction is the named four-site transitivity condition. The 20 ordinary diametral pairs concentrate on Paley7 (mask 7059), cyclic interval7 (mask 2460), and one additional class (mask 2969, paired with the origin).

## Reproducible enumeration

Here is plain Python pseudocode executable as written, though the two BFS computations over all classes are faster in JavaScript/C++ arrays. Score-block canonicalization is used by the first implementation; the independent reviewer instead traversed all directed Hamilton orders to canonicalize, with identical results. Every labeled tournament has a Hamilton path, so the chart captures all ordinary classes.

```python
from itertools import permutations, product
from collections import defaultdict, deque, Counter
n=7
E=[(i,j) for i in range(n) for j in range(i+2,n)]
M=len(E); N=1<<M
def board(x):
    A=[[0]*n for _ in range(n)]
    for i in range(n-1): A[i][i+1]=1
    for z,(i,j) in enumerate(E):
        if x>>z&1: i,j=j,i
        A[i][j]=1
    return A
def canon(A):
    groups=defaultdict(list)
    for i,row in enumerate(A): groups[sum(row)].append(i)
    blocks=[groups[k] for k in sorted(groups)]
    return min(tuple(A[p[i]][p[j]] for i in range(n) for j in range(i+1,n))
               for P in product(*(list(permutations(g)) for g in blocks))
               for p in [sum((tuple(a) for a in P),())])
for merged in (False,True):
    C=[]; F=defaultdict(list)
    for x in range(N):
        A=board(x); k=canon(A)
        if merged: k=min(k,canon([list(row) for row in zip(*A)]))
        C.append(k); F[k].append(x)
    adj={k:set() for k in F}
    for x,k in enumerate(C):
        for j in range(M): adj[k].add(C[x^(1<<j)])
    hist=Counter()
    for a,words in F.items():
        d=[-1]*N; q=deque(words)
        for x in words: d[x]=0
        nearest={a:0}
        while q:
            x=q.popleft()
            for j in range(M):
                y=x^(1<<j)
                if d[y]<0:
                    d[y]=d[x]+1; q.append(y)
                    nearest.setdefault(C[y],d[y])
        g={a:0}; q=deque([a])
        while q:
            x=q.popleft()
            for y in adj[x]:
                if y not in g: g[y]=g[x]+1; q.append(y)
        assert nearest==g
        for b in F:
            if b<a: hist[g[b]]+=1
    print(len(F), sorted(hist.items()))
```

Earlier [S287 physical vs pinned adjacency](https://github.com/eliottcassidy2000/each-problem/commit/f3f6a50f8cc5629b017a41b383b904d9aa4ab93e) establishes individual adjacency support, not no-cost lifting of an arbitrary shortest path. The [antipode repair theorem](https://github.com/eliottcassidy2000/each-problem/commit/61539b048bdf7ed2fb7353dd0cf4257708129f98) gives another exact origin-to-class distance. [S297 hidden-state defect](https://github.com/eliottcassidy2000/each-problem/commit/55087c263eae7d34ce5b6ef687d522a51c549f76) explains why quotient representative changes cannot be ignored in probabilistic transport either. This result is finite and does not claim a universal completeness theorem.

Independent full order-seven replay reproduced both histograms and verified zero metric discrepancies. A separate nonexhaustive 10,000-pair order-eight search found no failure of chart distance ≤ the tested physical alignment's number of flips; this is not an exhaustive order-eight result. No order-nine conclusion.
