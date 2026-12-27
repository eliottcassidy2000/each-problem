# A directed triangle's path-homology class is decided on six vertices

Use the [integral triangle-component presentation](https://github.com/eliottcassidy2000/each-problem/commit/5a6d7781e97d4317cd548b7a1ee8f37057659729): directed cyclic triangles sharing an edge are identified, and a component is killed by any fourth site uniform against one of its triangles. Statements here concern integral path \(H_1\), not directed flag homology or higher path homology.

**All orders.** For any tournament, \(H_1\) is either 0 or \(\mathbb Z\). More finely, the class of a named cyclic triangle \(A\) is zero iff some induced subtournament containing \(A\), on at most **six vertices**, already kills it. Six is sharp. Thus neither a long sequence of edge-sharing moves nor ambient size can be compulsory in a minimal anchored death certificate.

Two finite facts suffice:

1. On at most six vertices, there is at most one live component (the published exact census, also independently reproduced).
2. On seven vertices, an anchored death already appears in an anchored six-card. Fix the root triangle as \(0\to1\to2\to0\); the remaining 18 arcs are arbitrary. The complete check covers all \(2^{18}=262144\) completions, with zero counterexamples. The code below supplies a standalone replay.

To see the rank conclusion, any two ambient live triangles are still live on the union of their vertices. That union has at most six vertices, hence they already belong to the same component there. It also yields a short equality certificate on their union.

For locality, suppose an anchor \(A\) has no death on at most seven vertices. In its ambient triangle component, walk from \(A\) along an edge-sharing chain of triangles. Inductively the latest triangle \(B\) is live on \(A\cup B\) and equal to \(A\) there. At the next triangle \(C\), the union \(A\cup B\cup C\) has at most seven vertices. In it \(A,B,C\) represent the same nonzero class, so \(C\) stays live on \(A\cup C\). By the six-vertex rank bound \(C\) is already equal to \(A\) on that smaller union. If some reached triangle is killed by an ambient uniform fourth site, adjoining it to the smaller union kills the anchor within seven, a contradiction. Hence every ambient death has a witness on at most seven vertices; finite fact 2 reduces it to six.

Sharpness: the out-neighbor masks \((42,20,17,6,9,30)\), indexed \(0,\ldots,5\) with bit \(i\) naming vertex \(i\), have root \(012\). It dies in the full board through the chain \(012,014,045\), where vertex 3 is uniform against \(045\). The root survives on all three five-cards containing it. This gives an obstruction only for the *named class*: the survivor in a card cannot be read from the parent rank alone.

## Substitution and deletion consequence

For a quotient tournament on at least two sites, substitute arbitrary nonempty tournaments as its fibers, with all cross arcs given by quotient arcs. Every internal triangle is dead by a vertex in another fiber. Every external cyclic triangle projects to a cyclic quotient triangle on three distinct fibers; all its lifts are connected by changing one site at a time, and adjacent quotient triangles have adjacent lifts. A fourth vertex in a participating fiber cannot be uniform, because it sees the other two fibers with opposite signs. Thus the surviving components of the blowup and quotient coincide canonically. This gives an integral isomorphism induced by collapsing the fibers, natural for induced deletions leaving at least two fibers; the source card simply uses the quotient induced on its surviving fibers. If a card has only one nonempty fiber, its map into the original blowup is zero, even when the card has \(H_1=\mathbb Z\). These assertions do not require transitive fibers and make no claim about \(H_3\).

## Replay

```python
from itertools import combinations

def engine(n):
    pairs = list(combinations(range(n),2))
    ix = {e:i for i,e in enumerate(pairs)}
    triples = list(combinations(range(n),3))
    masks = [sum(1<<v for v in t) for t in triples]
    tripod = [(ix[a,b],ix[a,c],ix[b,c]) for a,b,c in triples]
    near = [[j for j,z in enumerate(masks) if j!=i and (z&w).bit_count()==2]
            for i,w in enumerate(masks)]
    def load(m):
        out = [0]*n
        for i,(a,b) in enumerate(pairs):
            if m>>i&1: out[a] |= 1<<b
            else: out[b] |= 1<<a
        cyclic = [((m>>i&1)==(m>>k&1)!=(m>>j&1)) for i,j,k in tripod]
        uniform = [(out[a]&out[b]&out[c]) | ~(out[a]|out[b]|out[c])
                   for a,b,c in triples]
        return cyclic,uniform
    def walk(S,i,cyclic,uniform):
        queue = [i]; seen = {i}; dead = False
        for j in queue:
            if S & ~masks[j] & uniform[j]: dead = True
            for k in near[j]:
                if k not in seen and cyclic[k] and S&masks[k]==masks[k]:
                    seen.add(k); queue.append(k)
        return dead,seen
    return pairs,ix,masks,load,walk

expected=[(6,2),(40,24),(720,304),(27968,4800)]
for n in range(3,7):
    P,ii,M,load,walk=engine(n)
    S=(1<<n)-1
    count=[0,0]
    for m in range(1<<len(P)):
        cyclic,uniform=load(m)
        remaining={i for i,x in enumerate(cyclic) if x}
        live=0
        while remaining:
            dead,C=walk(S,next(iter(remaining)),cyclic,uniform)
            remaining-=C
            live+=not dead
        assert live<=1
        count[live]+=1
    assert tuple(count)==expected[n-3]

P,ii,M,load,walk=engine(7)
roots=[ii[0,1],ii[0,2],ii[1,2]]
free=[i for i in range(len(P)) if i not in roots]
anchor=(1<<roots[0])|(1<<roots[2])
count=0
for t in range(1<<len(free)):
    m=anchor|sum((t>>j&1)<<i for j,i in enumerate(free))
    cyclic,uniform=load(m)
    if walk(127,0,cyclic,uniform)[0]:
        assert any(walk(127^(1<<v),0,cyclic,uniform)[0] for v in range(3,7))
    count+=1
assert count==262144

P,ii,M,load,walk=engine(6)
cyclic,uniform=load(1205)
assert cyclic[0] and walk(63,0,cyclic,uniform)[0]
assert not any(walk(63^(1<<v),0,cyclic,uniform)[0] for v in range(3,6))
```

Archive comparisons: [half-open handoff graph versus scalar lift bound](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L10341-L10348) suggests tracking the actual handoff triangle; [mediant block versus convergent escape](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L34712-L34719) separates one intermediate obstruction from a certificate on the same starting site; [Paley eigenvector result versus held-out orientation bank](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L66235-L66242) distinguishes an invariant identity from the finite check that makes the induction usable.
