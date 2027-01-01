# Low-degree Fourier comparison on a graph: a local formula and an exact reduction

Use the [boundary-priced support theorem](https://github.com/eliottcassidy2000/each-problem/commit/17c02f336268203e1660368248965a3923460cde) in its pair-prime model. A connected simple graph G has a distinct odd prime on each edge; a vertex has the product of its incident primes as conductor. For a support U pay its size plus the number of its vertices with a neighbor outside. One permitted mark covers every edge internal to U. We minimize the number of marks of cost at most D. This is the abstract phase or weighted-footprint problem, not a Boolean-footprint lower bound. Degrees in the following rules are always those of the **original graph**.

In a connected graph on more than D sites any used support is proper and has a boundary. We can ignore isolated vertices in a support. Two separate components containing edges would cost at least three each, so for D at most five only connected supports matter.

## D = 4, no triangle-free restriction

For n>4 the exact minimum is
$$|E|-2T-P-\sum_v\lfloor l_v/2\rfloor.$$
Here T counts triangles with two degree-two vertices, P counts degree-two vertices adjacent to a leaf, and $l_v$ counts leaf neighbors of v.

Indeed beyond individual edges the only options are three vertices with just one boundary vertex. A triangle must have two degree-two vertices. A path either bundles two leaves at one center or has a leaf followed by its degree-two neighbor and the next site. The triangle's edges occur in no other multi-edge package: neither nonboundary vertex can leave the triangle and the third has degree at least three. Similarly a two-edge pendant path can only interfere with another one through a shared central edge between two degree-two leaf parents, which would make the entire component a four-vertex path. Its leaf is the sole leaf at that parent. Hence these first two kinds give their full independent savings. At each remaining center pair the leaf edges arbitrarily, saving one per pair. This proves the formula, including when several triangles share the same attachment site.

## D = 5, minimum graph degree at least two

For n at least seven, the following algorithm is exact.

1. Take all four-vertex supports having just one boundary vertex. Mark all their edges as covered.
2. Take each still-uncovered triangle having a vertex of original degree two, counting it once even if two such triangles share a base edge. Here “still-uncovered” means at least one of its edges is not yet covered.
3. On the remaining edges, regard two as consecutive if they meet at a vertex of original degree two. The resulting components of edges are paths, isolated edges or cycles. For a component of h edges add $\lceil h/2\rceil$ marks.

**Proof.** A four-set U as in step 1 has a boundary vertex v. The other three form a connected component of G−v: each has at least one neighbor among the three and none outside U except v. Distinct such sets cannot share an edge. If the boundary vertex is the same their interiors are distinct components. With different boundary vertices, a shared edge puts an interior point of each set in the other. Connectivity forces each boundary vertex to lie in the other set, since otherwise that other set of size four would lie in a component of size three. Thus their union has no exit and at most six vertices, impossible.

There is an interior edge of U. Any package covering that edge lies inside U: its endpoints have no neighbors outside U and a different four-set cannot share the edge. Replace one such package by U. This does not uncover anything and the replacements for distinct four-sets do not conflict. Extra packages crossing the attachment may be kept until the last step.

A triangle sharing an edge with U is contained in U, since at least one endpoint has no outside neighbor. For a remaining degree-two triangle take an edge incident to its degree-two vertex x. No other triangle can contain that edge. Nor can it be bundled in an induced three-site path: the middle of an eligible path must have degree two (both endpoints have outside neighbors); if the middle were either endpoint of this edge with degree two, its second neighbor would close the triangle. No four-set contains the edge by step 1. Thus a singleton covering it may be upgraded to the triangle for free, and these replacements can be made for every remaining eligible triangle.

No remaining pair of uncovered edges can be bundled except at an original degree-two vertex. Conversely every such consecutive pair can be covered by one three-site mark, since the middle has no outside neighbor. The adjacency graph of remaining edges has maximum degree two, and pairing along each path or cycle attains its lower bound. This proves the algorithm. Small orders can be handled by a constant-size enumeration. The degree-five result here does not classify arbitrary graphs with leaves.

## Cross-check

A direct subset-cover recursion, without the structural reductions, agreed on 2,100 connected inputs for degree four and 1,289 qualifying inputs for degree five. Counts include repetitions; the proof above is independent of the checks.

```python
from random import Random
from itertools import combinations
from functools import lru_cache
rng=Random(566)
def test(n,E,d):
    V=set(range(n))
    adj=[set() for _ in V]
    for a,b in E:adj[a].add(b);adj[b].add(a)
    deg=list(map(len,adj))
    if d==5 and min(deg)<2:return 0
    bags=[[] for i in range(5)]
    for t in range(2,d):
        for U in map(set,combinations(V,t)):
            if t+sum(not adj[i]<=U for i in U)<=d:
                w=frozenset(e for e in E if set(e)<=U)
                if w:bags[t].append(w)
    @lru_cache(None)
    def exact(R):
        if not R:return 0
        e=min(R)
        return 1+min(exact(R-b) for L in bags for b in L if e in b)
    true=exact(frozenset(E))
    if d==4:
        pend=sum(deg[i]==2 and any(deg[j]==1 for j in adj[i]) for i in V)
        tri=sum(len(b)==3 for b in bags[3])
        predicted=len(E)-pend-2*tri-sum(sum(deg[j]==1 for j in adj[i])//2 for i in V)
    else:
        R=set(E)
        predicted=0
        for B in bags[4]+[b for b in bags[3] if len(b)==3]:
            if B&R:R-=B;predicted+=1
        while R:
            S={R.pop()}
            while True:
                X={x for e in S for x in e if deg[x]==2}
                Z={e for e in R if X&set(e)}
                if not Z:break
                S|=Z;R-=Z
            predicted+=(len(S)+1)//2
    assert true==predicted,(n,E,d,true,predicted)
    return 1
tot=[0,0]
for n in range(7,14):
    for t in range(300):
        E={(rng.randrange(i),i) for i in range(1,n)}
        if t%2:E|={(i,i+1) for i in range(n-1)}|{(0,n-1)}
        E|={e for e in combinations(range(n),2) if rng.randrange(16)<t%5}
        for i in (0,1):tot[i]+=test(n,E,4+i)
print(tot)
```
