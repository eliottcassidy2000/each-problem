# Perfectness already fails on seven sites: exact 7/9-antihole classification

Pass 291/5413, actual index 27, [Opus S7](https://github.com/eliottcassidy2000/math/commit/f3a02a719c899c5d52ea60c684c5944133a95fee). The historical [THM-019](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-019-omega-perfectness.md) says perfection first fails at eight after searching C5's. **That threshold is false:** a seven-site tournament can have an induced 7-antihole or 9-antihole in its triangle conflict graph, with no C5. The omitted complement-side checks are decisive.

## Exact result

For all tournaments of order <=6 the odd-cycle conflict graph is perfect. At order7 there are exactly 104,880 imperfect labelled tournaments (out of 2^21), i.e. 5.001068115234375%, in 23 isomorphism classes. Their complete induced odd-antihole types are:

    90,720 labelled boards with exactly one 7-antihole, no 9-antihole;
       720 labelled boards with exactly two 7-antiholes, no 9-antihole;
    13,440 labelled boards with exactly one 9-antihole, no 7-antihole.

No larger induced odd antiholes, and no overlap between the 7-type and 9-type classes. The two-7-antihole boards form a single class with automorphism order seven, the cyclic interval tournament of order seven (steps {1,2,3} up to relabeling). The earlier 7-site C5 sample missed these obstructions by design.

At <=7 all long odd cycles of length>=5 conflict with every other cycle, because disjointness would need at least 5+3=8 sites. Thus perfection reduces to the triangle conflict graph. Its complement is an induced subgraph of the disjointness graph KG(n,3). At n<=5 this is edgeless and at n=6 a matching of complementary triples, so bipartite. At n=7 it remains triangle-free; as in [pass 288](https://github.com/eliottcassidy2000/each-problem/commit/74aa660145da25229fd2fc238ba94182df6ae6a1) perfection of the conflict graph is equivalent to bipartiteness of this compatibility graph. To see the positive direction directly, on every induced subgraph of a co-bipartite graph the clique-cover matchings and vertex covers in its bipartite complement yield equal chromatic and clique numbers by König's theorem. Negative direction: an induced odd cycle in the triangle-free complement yields an induced odd antihole, which is imperfect (or use the direct chromatic/clique count of the odd antihole). A shortest odd cycle is induced.

## Structural 7-antihole count without enumerating tournaments

An odd cycle of length L in KG(7,3) gives at most floor(L/2) occurrences of each physical site, so 3L<=7 floor(L/2); L=3,5 impossible. For L=7 equality forces every physical site to appear in exactly three positions. In a 7-cycle, each maximum independent 3-set of positions leaves exactly one pair of consecutive unoccupied sites. Since consecutive triples together cover exactly six physical sites, the seven missing labels x_i at these edges are all distinct. They determine the family uniquely: up to a cyclic indexing shift the triangles are

    C_i = {x_i, x_(i+2), x_(i+4)}  (indices mod 7).

This is an induced 7-cycle in compatibility, thus an anti-C7 in the conflict graph. Consecutive-by-two triangles share the pair x_(i+2),x_(i+4), so their orientation choices must agree in the displayed cyclic orders. Step two connects all seven triangle labels, hence exactly two consistent orientations, reverses of each other. Choosing an oriented cyclic order of the physical x labels absorbs this binary choice. Forced arcs are precisely difference +2 or +3 (mod7) in that order; the seven difference-one pairs are free. This gives 6! * 2^7 = 92,160 labelled witnesses with multiplicity.

The double-witness correction has a very small exact certificate. Fix base order (0,1,2,3,4,5,6). Among the 6!=720 oriented cyclic orders with zero first, only three compatible forced-arc sets exist: the same order, the progression with step 3, and the progression with step 5. Each of the two new orders specifies all seven previously free pairs: the resulting complete connection steps are {2,3,6} and {1,2,3}. They are isomorphic (multiply labels by 3 or 5 as appropriate). Each base order can coexist with only one of the two, since these completions differ on the free pairs. Thus exactly 720 boards have two witnesses, and 90,720 have one. The exhaustive finite compatibility comparison is:

```python
from itertools import permutations
def force(p):
    return {(p[i],p[(i+d)%7]) for i in range(7) for d in (2,3)}
a=force(tuple(range(7)))
ok=[]
for tail in permutations(range(1,7)):
    p=(0,)+tail; b=force(p)
    if not any((v,u) in a for u,v in b): ok.append(p)
assert set(ok)=={tuple(range(7)),(0,3,6,2,5,1,4),(0,5,3,1,6,4,2)}
```

This counts 91,440 boards with the 7-antihole. For example take cyclic interval order 0..6, steps +1,+2,+3. It has the displayed C_i triangles because the third edge closes along difference +3. Its conflict graph is therefore not perfect already at seven.

## The independent 9-antihole and complete finite shape classification

The induced odd cycles in KG(7,3) of lengths 7..13 have the following exact shape census, up to cyclic rotation/reversal and permutation of the seven physical labels. There are no need to examine longer cycles in a physical tournament because any seven-site tournament has at most 14 directed triangles (degree-sum identity, attained by regular tournaments).

    Length   abstract shapes   labelled undirected cycle sets   realizable shapes
       7           1                       360                        1
       9           1                       840                        1
      11           0                         0                        0
      13           1                      2520                        0

For nine, a representative in compatibility cyclic order is

    012,345,016,234,015,236,045,123,456.

The orientation constraints along shared pairs force a connected sign graph, with exactly two consistent triangle orientation assignments; each fixes 18 pair directions, leaving three free. Thus 840 * 2 * 2³ = 13,440 rooted witnesses. The exact union census below shows each completion occurs only once in this nine-type and none overlaps seven-type boards. These are distinct minimal nine-antihole obstructions, not just additional longer witnesses on the seven-type.

For thirteen, a representative is

    012,345,016,234,015,236,014,256,034,125,046,123,456.

The three triangles 012,015,125 give a sign inconsistency: the first agrees with each of the others on its shared edge, with respect to the sorted cyclic order, but 015 and 125 disagree on their common edge {1,5}. Therefore no consistent tournament orientation exists.

## Complete reproducible shape enumeration (small, not 2^21 tournament scans)

List the 35 triples lexicographically, adjacency by disjointness. DFS induced paths, always root at the least triple index, disallow any new vertex adjacent to a previous nonterminal vertex other than the initial root. Once the last is adjacent to root and length>=3, record if odd, length<=13, and second index<last index; then stop. If length=13 without closure stop. This enumerates exactly induced odd cycles (each with one rotation and reversal representative). Canonicalize a cycle by sorting the seven physical-site incidence bit masks after each dihedral ordering of the cycle and choosing the minimum. Enumerated 87,420 partial induced paths to obtain the shape table.

For every recorded cycle, enumerate two orientations per constituent triangle, rejecting conflicts as soon as a pair direction contradicts an assigned one, then enumerate the unset pair bits. Count by final labelled tournament bit mask. The 7-type set size 91440 with multiplicities {1:90720,2:720}; 9-type size 13440, every multiplicity1; their intersection is empty. This is a fully independent shape enumeration and was cross-checked against all 456 seven-site tournament classes (17th? not assumed: exactly 23 failing), weighting by orbit sizes. Total 104,880 boards. The following compact code reproduces the enumeration:

```python
from itertools import combinations
from collections import defaultdict,Counter
V=range(7); T=list(combinations(V,3))
sets=[set(t) for t in T]; E=list(combinations(V,2))
ix={e:i for i,e in enumerate(E)}
N=[{j for j,r in enumerate(sets) if not(q&r)} for q in sets]
shape={}; counts=defaultdict(Counter)
def canonical(path):
    l=len(path)
    return min(tuple(sorted(sum(1<<i for i in range(l)
              if v in sets[path[(s+d*i)%l]]) for v in V))
              for s in range(l) for d in (1,-1))
def record(path):
    l=len(path); key=(l,canonical(path))
    shape[key]=shape.get(key,0)+1
    bits=[]
    for j in path:
        a,b,c=T[j]; one=zero=0
        for u,v in [(a,b),(b,c),(c,a)]:
            bit=1<<ix[tuple(sorted((u,v)))]
            if u<v: one|=bit
            else: zero|=bit
        bits.append((one,zero))
    def orient(i,one,zero):
        if i==l:
            free=((1<<21)-1)&~(one|zero)
            f=free
            while True:
                counts[l][one|f]+=1
                if f==0: break
                f=(f-1)&free
            return
        for a,b in (bits[i],bits[i][::-1]):
            if not(one&b or zero&a): orient(i+1,one|a,zero|b)
    orient(0,0,0)
for root in range(35):
    def dfs(path):
        u=path[-1]
        if len(path)>=3 and root in N[u]:
            if len(path)%2 and path[1]<u: record(path)
            return
        if len(path)==13: return
        for v in N[u]:
            if v<=root or v in path or any(a in N[v] for a in path[1:-1]): continue
            dfs(path+[v])
    dfs([root])
assert sorted((l,c) for (l,_),c in shape.items())==[(7,360),(9,840),(13,2520)]
assert len(counts[7])==91440 and Counter(counts[7].values())=={1:90720,2:720}
assert len(counts[9])==13440 and Counter(counts[9].values())=={1:13440}
assert not(counts[7].keys()&counts[9].keys()) and not counts[13]
```

### Natural structural interpretation

The prototype C5 on eight sites uses shared pairs to save physical vertices. At seven, the disjointness graph has a different obstruction, necessarily odd-antihole rather than the C5 the old search targeted. The first seven-site failure is not the Paley class simply because its order is seven; the double witness is the cyclic interval class. The n=7 → n=8 switch is a change of which side of the compatibility dual first exhibits the shortest odd hole.

Three roots: [S7 source](https://github.com/eliottcassidy2000/math/commit/f3a02a719c899c5d52ea60c684c5944133a95fee), [triangle/cycle retraction](https://github.com/eliottcassidy2000/each-problem/commit/74aa660145da25229fd2fc238ba94182df6ae6a1), [minimum induced cycle carrier](https://github.com/eliottcassidy2000/each-problem/commit/6ad5f8b52e64ae9f7e563e2217a55d98abaeee42). The odd graph KG(7,3) retains exactly the disjointness data that an induced C5-only search forgets. The peer Paley-deletion and affine-action work studies a different invariant; one must not identify absence of a homological class with perfection. This corrects the historical threshold, while real-rootedness still holds at n<=8 by claw-freeness, irrespective of perfection.

No Erdős, Hadwiger–Nelson, Chan–Pak, or Gilbreath proof asserted.
