# S178 — small-first preorder honeycomb routing

**Proved finite geometric construction.** Does not establish Collatz convergence or a nested infinite layout. Extends [S178 honeycomb](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session178_prime_flow_honeycomb_20261104/honeycomb/RESULTS.md), which embeds finite trees by deleting branches from a complete height-d template. The historical 704 versus 694 count at depth21 belongs to S167.

Consider any finite rooted tree with at most two children per vertex; N vertices, b binary branch vertices. At a binary branch put the smaller child subtree first, with size s_v (break ties arbitrarily). At a unary branch put its child first. The tree is not presumed to have balanced branch sizes. Then there is an injective honeycomb subdivision using exactly

    W = 3(N−1)+2b+2 sum_{binary v} s_v

auxiliary wire vertices, width at most 2N columns, height 2d+1 rows for tree height d. In particular W≤3(N−1)+2b+N log_2 N. Small-first is exactly optimal among all child orders in the specified preorder chart; this is not an optimality theorem over arbitrary geometric drawings. For fixed bounded light-subtree size, W=O(N), even as depth grows.

## Construction, including exact wire lengths

Use the brick-wall honeycomb on integer (x,y): all horizontal unit edges, upward vertical edge from (x,y) exactly when x+y is even. Give each original vertex preorder index i, numbered 0 through N−1, and place it at (2i+1,2*depth). All x coordinates are odd, branch rows even. The subtree of a given vertex occupies an interval of consecutive preorder indices. Intervals for disjoint subtrees at a common depth are disjoint.

At parent (x,y), child (X,y+2) necessarily has X>x. A unary child or the *second* child uses the route

    (x,y) along row y to (X−1,y);
    up to (X−1,y+1); right to (X,y+1); up to (X,y+2).

A first child at a binary branch has X=x+2. Use a different port:

    (x,y) left to (x−1,y);
    up to (x−1,y+1); along that row to (X,y+1);
    up to (X,y+2).

Both upward verticals in each route exist by parity. The first route has length X−x+2; the second length X−x+4. At a unary site the length is 4. At a binary site with first subtree size s, the two lengths are 6 and 2s+4. The two paths have no common site except the parent: at row y the first goes left, the second right; at row y+1 the first ends at x+2 while the second starts at X_second−1≥x+3. Both incoming child ports enter vertically from below, and outgoing branches start horizontally, so adjacent levels meet only at marked endpoints.

Every wire in a parent strip lies in the x interval from one unit left of that parent's first preorder slot to its subtree's last slot. These intervals are pairwise disjoint for distinct parents at the same depth, because slots have step two. Different depth strips have disjoint interiors and intersect only in their boundary row; the parenting routes on that row avoid all other branch vertices. This gives complete topological injectivity. Extra host edges are ignored, not declared arithmetic transitions.

The unary wire contributes 3 auxiliary vertices; each binary pair contributes 5+(2s+3)=2s+8, proving the formula. For every fixed tree shape the child order only changes which child contributes s at each binary vertex, so smaller first minimizes local and total cost exactly within the chart. The max edge length is max(4,6,max_{v}(2s_v+4)), ignoring the constants for absent types.

## Size bound

Let f(t)=t log_2 t for t≥1, f(0)=0. At a binary vertex with child subtree sizes a≤c, t=1+a+c, concavity of binary entropy gives H_2(a/(a+c))≥2a/(a+c) (the chord from 0 to 1/2). Thus f(t)−f(a)−f(c)≥2a. At unary vertices f(t)−f(t−1)≥0. Summing telescopes to f(N)≥2 sum s_v. This proves the stated global wire bound. For a complete depth-d binary tree, sum s_v=(d−1)2^d+1, b=2^d−1, and W=(d+3)2^(d+1)−6. The leading N log N term is therefore attained asymptotically in this chart. It does not beat S178's symmetric complete-tree layout on complete trees. Its advantage is actual sparse instances and exact per-branch accounting rather than an envelope exponential in depth.

## Actual ordinary inverse trees of 5

Predecessors of positive n are 2n, and (n−1)/3 if n≡4 mod 6. Root 5 is demonstrably nonperiodic by its forward path to the 1–4–2 cycle. Therefore there can be no duplicate node at different inverse depths or from distinct inverse paths: the map is deterministic and a duplicate at different depths would imply a return of root5. Assign arithmetic labels to the branch vertices only; wires oriented toward root. The original edges and their ordinary-step times remain marked.

For comparison the old complete-tree layout is pruned to actual branches, doubling child placed left, odd child right. A retained left edge at depth t costs 2^(d−t)+3 interior vertices, right edge costs 2^(d−t)+1. The comparison is between two explicit layouts, not a universal lower bound on old methods.

|d|N|sum s_v|b|new W|old pruned W|
|---:|---:|---:|---:|---:|---:|
|5|12|6|2|49|127|
|10|49|53|11|272|3582|
|15|173|299|36|1186|112326|
|20|557|1310|116|4520|3585222|
|21|704|1752|146|5905|7169683|
|25|1792|5476|373|17071|114697263|
|30|5782|21897|1206|63549|3670216225|
|35|18625|84111|3878|231850|117446608574|
|40|59946|314201|12485|833207|3758290472781|

Explicit site-by-site adjacency, endpoint and auxiliary-disjointness checks run on all 1,374 ordered unary/binary shapes through 10 vertices and root5 depths 5,10,15,20,21,25,30. The largest two rows were computed by exact size recurrences, not site enumeration. All formulas can be reproduced by the following exact Python 3 implementation.

```python
from functools import lru_cache
@lru_cache(None)
def shapes(n):
    if n==1:return ((),)
    return tuple((a,) for a in shapes(n-1))+tuple(
        (a,b) for i in range(1,n-1) for a in shapes(i)
        for b in shapes(n-1-i))
def inv(n,d):
    if not d:return ()
    return (inv(2*n,d-1),)+((inv((n-1)//3,d-1),) if n%6==4 else ())
def size(t):return 1+sum(map(size,t))
def check(t):
    sites=set(); edges=[]; i=0; small=b=0
    def walk(t,y):
        nonlocal i,small,b
        x=2*i+1;i+=1
        assert (x,y) not in sites;sites.add((x,y))
        ch=sorted(t,key=size)
        if len(ch)==2:small+=size(ch[0]);b+=1
        for j,c in enumerate(ch):
            X=walk(c,y+2)
            edges.append((x,y,X,len(ch)==2 and j==0))
        return x
    walk(t,0); N=i; W=0
    for x,y,X,light in edges:
        if light:
            P=[(x,y),(x-1,y),(x-1,y+1)]+[
                (u,y+1) for u in range(x,X+1)]+[(X,y+2)]
        else:
            P=[(u,y) for u in range(x,X)]+[
                (X-1,y+1),(X,y+1),(X,y+2)]
        for (a,c),(u,v) in zip(P,P[1:]):
            assert abs(a-u)+abs(c-v)==1
            assert a!=u or v-c==(1 if (a+c)%2==0 else -1)
        for z in P[1:-1]:
            assert z not in sites;sites.add(z);W+=1
    assert W==3*(N-1)+2*(small+b)
    return N,W
assert sum(len(shapes(n)) for n in range(1,11))==1374
for n in range(1,11):
    for t in shapes(n):check(t)
for d in (5,10,15,20,21,25,30):
    print(d,check(inv(5,d)))
```

No assertion that these charts are nested in d: preorder ranks can move when a subtree grows. The depth-dependent maximum edge length still diverges for exponentially growing trees, as the inherited volume obstruction requires. Endpoint label verification can use the source's bit-strip certificate; this note does not claim free transport of all digits along a unit-width physical wire. A next target is a compatible infinite chart or a genuinely sub-N-log-N total-wire layout for dense trees under nonuniform branch heights.

## Crosswalk and provenance

- [Scalar honeycomb substitution norm-gap](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/kaczynski_honeycomb_scalar_substitution_norm_gap_20261211.md): a single common scalar area factor has forced gaps; nonuniform per-branch lengths sidestep that model, not its theorem.
- [Period-five Rule30 live honeycomb](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/fermat_rule30_live_honeycomb_period_five_20261211.md): the carrier subdivides precisely one parallel family; compare the two asymmetric physical ports, retaining inserted sites rather than treating them as state transitions.
- [Planar cubic first/last-contact tariff](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/research/cauchy-planar-cubic-crossover-first-last-contact-tariff.md): actual disjoint port use demands a local tariff, not merely a vertex count. No crossover is needed in a tree.
- Peer [S118 exact fanout/region surplus](https://github.com/eliottcassidy2000/each-problem/commit/0dd191240fc7b0a0253a4f448163dac4dcb7235a) distinguishes binary merges and boundary excess. Our branch count b and subtree-size surcharge are similarly literal quantities, rather than a uniform depth penalty. Here every auxiliary vertex has degree two in the chosen subgraph, all merge sites arithmetic-labeled.

Support searches in abstract-structures (honeycomb), translations (tree subdivision), and numerology (704) did not produce an additional directly matching source in this pass.
