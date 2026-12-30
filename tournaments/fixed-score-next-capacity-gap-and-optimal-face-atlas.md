# Fixed-score orientation capacity: next universal gap, equality shapes, and all 51 optimal seven-site faces

Independently auditing Hadamard's degree-two/branching entropy theorem (2026-12-30 21:11 UTC). Let G be a finite simple undirected graph of free comparisons, β=|E|−|V|+#components, and F(d) the number of orientations with prescribed outdegree vector d. The normalized capacity is F(d)/2^β.

**Theorem.** Every such ratio is 1, 3/4, 5/8, or <=9/16. The first three equality cases have the following structure, with arbitrary cactus attachments:
1. Ratio 1 is attainable for a graph iff it is a cactus.
2. Ratio 3/4 is attainable iff one noncactus block is a union of 3 or 4 internally disjoint paths between two vertices, all other blocks cactus.
3. Ratio 5/8 is attainable either by a 5- or 6-route block, or by the two-support cut type specified explicitly below.
The next upper bound 9/16 is sharp: take two independent three-route blocks joined by an articulation or a bridge, each with capacity 3/4. The sharper successor gap uses no enumeration of graphs.

## Fundamental-cut cube

Fix a spanning forest. Choose arbitrary binary directions of its β chord edges. At each fundamental tree edge cut, the number of outgoing crossing chords must belong to two adjacent integers (to match the sum of d on that side after the tree edge contributes 0 or1). Conversely if every cut passes, the tree edge orientations are uniquely fixed and their incidence equations hold; use leaf elimination or tree-cut basis. A feasible d has the correct sum on each component. Thus the fiber is precisely an intersection of such interval tests on chord subsets, with arbitrary coordinate complements on each subset.

A cut on m chords accepts at most the maximum two consecutive binomial masses. For m=0,1 a nontrivial test loses at least half; m=2 or3 can accept at most 3/4, with every other nontrivial ratio <=1/2. At m=4,5 the maximum is 5/8; for m>=6 it is <=35/64<9/16, by averaging the binomial distribution with its unit shift. The m=2 maximal forbidden event is one specified pattern on two bits; m=3 it is one antipodal pair of three-bit patterns. Distinct quarter events have intersection at most 1/8 (and if smaller, at most 1/16): check the size of their shared supports. Therefore, unless one already loses at least 7/16, the first loss is one forbidden quarter, or one forbidden 3/8, or two distinct quarters meeting in 1/8. The latter two cases leave exactly 5/8.

## New successor gap by a tiny Boolean audit

For the existing forbidden mass 3/8 there are precisely five canonical types, after permuting and complementing cube coordinates:
- m=4: forbid weights 0,3,4 (or their complements);
- m=5: forbid weights 0,1,4,5;
- 2+2 quarters: forbid (x1,x2)=00 or (x1,x3)=00;
- 2+3 quarters: forbid (x1,x2)=00 or (x1,x2,x3)∈{000,111};
- 3+3 quarters: forbid (x1,x2,x3)∈{000,111} or (x1,x2,x4)∈{000,111}.

For each base type, an additional cut accepting more than 9/16 must use <=5 chords. Any such interval test either removes no new points (and is trivial or repeats one of the original forbidden sets), or removes at least **1/16** of the full cube. The following exact bounded replay verifies both claims in a space of at most ten bits. The outside bits are independent, so their signs can be ignored and summed binomially. This is an exhaustive algebraic audit of only five local templates, not a finite-graph extrapolation.

```python
from itertools import combinations,product
from math import comb
bases=[
 (4,[lambda x: x.bit_count() in (0,3,4)]),
 (5,[lambda x: x.bit_count() in (0,1,4,5)]),
 (3,[lambda x:x&3==0,lambda x:x&5==0]),
 (3,[lambda x:x&3==0,lambda x:x in (0,7)]),
 (4,[lambda x:x&7 in (0,7),lambda x:x&11 in (0,11)])
]
def C(n,k):return comb(n,k) if 0<=k<=n else 0
for m,events in bases:
    good=[x for x in range(1<<m) if not any(f(x) for f in events)]
    assert 8*len(good)==5*2**m
    minimum=None
    for a in range(m+1):
      for I in combinations(range(m),a):
       for b in range(6-a):
        if not a+b:continue
        for flip in product((0,1),repeat=a):
         for r in range(-1,a+b+1):
          def bad(x,y):
            w=sum(((x>>i)&1)^f for i,f in zip(I,flip))+y.bit_count()
            return w not in (r,r+1)
          loss=sum(2**b-C(b,r-w)-C(b,r+1-w)
                   for x in good
                   for w in [sum(((x>>i)&1)^f for i,f in zip(I,flip))])
          assert loss==0 or 16*loss>=2**(m+b)
          if loss==0:
            new=[bad(x,y) for x in range(1<<m) for y in range(1<<b)]
            assert not any(new) or any(new==[f(x) for x in range(1<<m) for y in range(1<<b)] for f in events)
          else:
            if minimum is None or loss*minimum[1]<minimum[0]*2**(m+b):
                minimum=(loss,2**(m+b))
    assert minimum[0]*16==minimum[1]
```
This implies the asserted gap to <=9/16 whenever capacity 5/8 fails but all larger capacities have already been excluded.

## Intrinsic high-capacity structures

Every chord corresponds to its fundamental cycle, with its tree path connecting its endpoints. A cut is nontrivial at any tree edge belonging to at least two chord paths. In the full-capacity case none does; the fundamental cycles are edge-disjoint, and they can only meet at single articulation vertices: their tree-path intersection is connected, and a cycle of such intersections would create a cycle in the tree. Thus the graph is cactus. Conversely orient each cactus cycle coherently and choose arbitrary fixed tree-edge directions; each cycle reversal preserves the residual degree, giving all 2^β possibilities.

For ratio 3/4 all nontrivial cuts must forbid the same quarter event, so have exactly the same chord support of size two or three. The common intersection of their tree paths is a nonempty tree path, and no pair of these paths shares an edge outside that common path. Each fundamental cycle consequently comprises the common path and a separate route between its endpoints. The separate routes are internally vertex-disjoint (the intersection of paths in a tree is connected). Other fundamental cycles meet that connected subtree only at single vertices. Thus there is exactly one 3/4-route block and cactus attachments. Orientations with central margin floor(q/2) on q fully flexible routes attain binom(q,floor(q/2))/2^(q−1), giving 3/4 for q=3,4.

For the first two 5/8 base types, the audit shows all nontrivial cuts have one shared support of size four or five, hence similarly give one 5/6-route block. For the remaining types, the exact criterion is this: there is a spanning forest whose nontrivial fundamental-cut chord supports are precisely two distinct sets K1,K2; their cardinalities/intersection sizes are one of (2,2;1), (2,3;2), (3,3;2). The corresponding maximal quarter exclusions must meet in 1/8. This can always be arranged by margin choice for such a tree: for two-bit cuts choose the compatible excluded extreme, and three-bit cuts exclude the antipodal extremes. Shared chord signs are aligned up to simultaneous complement along the common intersection path of the shared fundamental cycles, because each chord's path traverses that common path consistently. Thus the two quarters have the claimed overlap. Choose any accepted chord assignment, then orient each tree edge so that its total outgoing cut count specifies the desired allowed two consecutive integers; this induces an actual margin vector realizing all the interval tests. Trivial cuts impose no constraint (m<=1). Conversely the Boolean audit forces precisely one of these two-support patterns whenever 5/8 arises from quarters.

The two supports overlap, so all cycles in their union form one 2-connected exceptional block (unions of cycles sharing an edge are 2-connected). Its cycle rank is three in the first two cases and four in the last; all other cycles attach cactus-like. This is an explicit spanning-tree classification without needing a catalogue of subdivided multigraph skeletons.

## Apply the capacity check to the 51 optimal seven-site masks

Use the [literal mask bank](https://github.com/eliottcassidy2000/each-problem/commit/62deb65e24c160acc28a84266a2f9bc772c24f56). Each mask fixes nine forward arcs; the complement is the 12-edge free graph. For all 51 it is connected and β=6, so the abstract cube capacity is 64. Enumerate its 4096 orientations and record the residual outdegree vector. Their exact maximum-fiber histogram (over the 51 masks), for arbitrary residual margins, is
    {16:10,17:8,18:10,19:8,20:11,22:2,24:2}.
The best capacity is 24/64=3/8, attained only by masks 378053 and 1433667; all lie well below even the new 9/16 cutoff. With the original fixed forward arcs kept and the actual regular degree-three target imposed, the 51 completion counts have histogram
    {4:2,5:8,6:6,7:23,8:2,9:4,12:2,13:4}.
The four attaining 13 are 1354053,1476933,1484869,1485121, exactly the four Hamilton-backbone masks. In contrast the two arbitrary-margin maximizers have only seven regular completions. Thus maximum margin capacity and actual regular completion count are genuinely different observers.

Replay:
```python
from itertools import combinations
from collections import Counter
masks=[118085,307427,308387,315619,335049,347213,363597,367685,367713,367716,377927,378053,378057,379112,379973,382021,400097,432368,436301,436553,436561,436805,465993,1346217,1346835,1347209,1349872,1354053,1354529,1355013,1387651,1387785,1394883,1395779,1425479,1425731,1426499,1426501,1426691,1429571,1429586,1433667,1448176,1449029,1466691,1476761,1476933,1477769,1484869,1485121,1513572]
E=list(combinations(range(7),2)); C=Counter(); R=Counter()
for mask in masks:
    d=[0]*7;F=[]
    for i,(u,v) in enumerate(E):
        if mask>>i&1:d[u]+=1
        else:F.append((u,v))
    P=Counter()
    for b in range(1<<len(F)):
        s=[0]*7
        for j,(u,v) in enumerate(F):s[u if b>>j&1 else v]+=1
        P[tuple(s)]+=1
    C[max(P.values())]+=1;R[P[tuple(3-x for x in d)]]+=1
assert C==Counter({16:10,17:8,18:10,19:8,20:11,22:2,24:2})
assert R==Counter({4:2,5:8,6:6,7:23,8:2,9:4,12:2,13:4})
```

This verifies the earlier all-graph entropy gap and adds its sharp successor, while using the actual 51 masks rather than comparing only a bipartite subset. It is a fixed-score completion theorem, not proof of universal Hamilton count coverage.

Independent replay of the Boolean audit above: 8,099 interval checks, 59 zero-additional-loss cases (trivial or repeated original event), zero violations of the 1/16 bound.
