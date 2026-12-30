# Six matchings do not have a universal pair-type 3-colouring decoder

Archive transfer 671, source [S116n21](https://github.com/eliottcassidy2000/math/commit/70ef3bc2c3c1bc50b2b690f30941c1ed15d59b99). The old analogy between Eisenstein splitting types and cubic edge-colouring needs a distinction: 2-edge-colouring of a cubic graph is impossible by degree. Petersen's theorem instead supplies a perfect matching (and its complementary 2-factor) for bridgeless cubic graphs. Vizing supplies four colours for simple cubic graphs. A nowhere-zero 3-flow on a cubic graph is equivalent to bipartiteness, whereas a nowhere-zero 4-flow is equivalent to a proper 3-edge-colouring. The 5-flow and Berge–Fulkerson conjectures are separate.

## Exact finite decoder obstruction

Suppose six named perfect matchings M_0,...,M_5 double-cover a cubic graph. Every edge has a pair label ij; at any vertex its three labels partition the six names, i.e. constitute one of the fifteen perfect matchings of K6. Call the set of actually used partitions B. A **uniform pair-type decoder** is a function c: binom([6],2) → {0,1,2} assigning distinct colours to each triple in B. It produces a proper 3-edge-colouring, but not every 3-edge-colouring must descend to this function. In the F2² flow formulation these are the three nonzero elements and their sum is zero.

The complete bank of fifteen cannot be decoded. Any colour class must be pairwise intersecting as a family of K6 edges, since any disjoint pair extends to a partition. An intersecting two-subset family is a star or a triangle, hence has size at most five. Partitioning fifteen edges into three such families would require three full stars, which intersect. This is independent of the existence of a particular six-cover.

**Finite theorem.** Every bank of at most eight partitions decodes. Among the nine-partition banks exactly 60 fail, and they form one S6 orbit. Inclusion-minimal forbidden banks consist of those 60 nines and 1,212 tens (five orbits of sizes 60,360,360,360,72). Thus the criterion is exact: a bank decodes iff it contains no relabeling of the following six sets. Number partitions in lexicographic recursive ordering (pair least remaining name with each later remaining name, recurse). Encode a set by its 15-bit mask in that order. Minimal representatives:

|mask decimal|size|orbit size|
|---:|---:|---:|
|6059|9|60|
|4863|10|60|
|5087|10|360|
|5503|10|360|
|5627|10|360|
|5629|10|72|

The nine-pattern obstruction is
01/23/45, 01/24/35, 02/13/45, 02/15/34, 03/14/25, 03/15/24, 04/12/35, 04/13/25, 05/12/34.
Its pair multiplicity deck is three 1s and twelve 2s. The six-orbit catalogue is about named matching types, not isomorphism classes of cubic graphs.

### Reproducible exact enumeration

The following short Python reference uses only finite integer comparisons. Enumerate all 3^14 colourings with the first edge colour fixed to zero by global colour symmetry. Mark the bank of every satisfied partition; downward closure gives all decodable subsets. A forbidden bank is minimal iff every one-partition deletion decodes.
```python
from itertools import combinations, product, permutations
from collections import Counter
E=list(combinations(range(6),2)); idx={e:i for i,e in enumerate(E)}
def match(v):
    if not v:
        yield ();return
    for b in v[1:]:
        for m in match([x for x in v[1:] if x!=b]):
            yield (idx[v[0],b],)+m
M=list(match(list(range(6))))
F=[False]*(1<<15)
for tail in product(range(3),repeat=14):
    c=(0,)+tail
    u=sum(1<<i for i,(a,b,d) in enumerate(M)
          if c[a]!=c[b] and c[a]!=c[d] and c[b]!=c[d])
    F[u]=True
assert sum(F)==16109
for i in range(15):
    for u in range(1<<15):
        if not (u>>i&1): F[u] |= F[u|(1<<i)]
bad=[u for u in range(1<<15) if not F[u]]
assert Counter(u.bit_count() for u in bad)=={9:60,10:1518,11:1140,12:440,13:105,14:15,15:1}
minimal={u for u in bad if all(F[u^(1<<i)] for i in range(15) if u>>i&1)}
assert Counter(u.bit_count() for u in minimal)=={9:60,10:1212}
key={tuple(sorted(m)):i for i,m in enumerate(M)}
acts=[]
for p in permutations(range(6)):
    a=[idx[tuple(sorted((p[i],p[j])))] for i,j in E]
    acts.append([key[tuple(sorted(a[e] for e in m))] for m in M])
left=set(minimal); orbits=[]
while left:
    u=min(left)
    orb={sum(1<<a[i] for i in range(15) if u>>i&1) for a in acts}
    assert orb<=minimal
    orbits.append((u,len(orb)));left-=orb
assert orbits==[(4863,60),(5087,360),(5503,360),(5627,360),(5629,72),(6059,60)]
```
Checked the equivalent JS enumeration over all 4,782,969 assignments (16,109 distinct raw satisfaction masks), all 32,768 banks and 720 permutations. Independent conflict-graph backtracking with saturation-degree ordering checked all 6,435 size-eight banks and all 1,272 minimal forbidden banks; no discrepancies. The conflict graph has vertices the 15 pair labels and a triangle for each bank partition.

## Realizability and sharp information loss

Every connected bank (connect two partitions if they share a pair label) occurs on a connected **simple cubic bipartite** graph with a named six-perfect-matching double cover. For each partition take a separate K3,3 and decompose it into its three standard cyclic perfect matchings, labelled by the three pairs. For a spanning tree of the bank overlap graph, join blocks in tree order: choose one edge of the common pair label in each component and switch their right endpoints. Labels and bipartition stay fixed. A regular bipartite graph has a 1-factorization; in a connected cubic bipartite graph every edge belongs to an alternating cycle between its factor and another, so deleting it cannot disconnect. Thus each splice connects the two components and creates no repeated edges. At each vertex the pair partition is unchanged. For each of the six names the union of all edges whose label contains that name is a perfect matching. Since every edge has exactly two labels, these six are a double cover.

A minimal forbidden bank has connected overlap graph, since disjoint components use disjoint pair labels and can be coloured independently. Therefore even the nine-pattern failure has a realized connected simple bipartite cubic graph with 54 vertices and a six-cover. The graph itself is perfectly 3-edge-colourable; it is the loss of individual edge names in the pair-type register that prevents a uniform decoder. This is analogous to the marked versus unmarked tournament tiling and return-pair correction, not a counterexample to Fulkerson or the 5-flow conjecture.

Related source lenses: [clocked Petersen 4-pole parity](https://github.com/eliottcassidy2000/each-problem/commit/e9922eaf740503f3e2c2c3cc7ce75bd52846f796), [six-site typed boundary](https://github.com/eliottcassidy2000/math/commit/fcbab37127c5d3e2469ebd12d5738eca618a7633), [joint return support](https://github.com/eliottcassidy2000/each-problem/commit/4116b6170c1a839825bb5b4603c164d41afc9342). The next test is to charge extra bits to split overloaded pair labels in forbidden banks, rather than assuming this uniform observer is complete.
