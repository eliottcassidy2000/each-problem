# Twelve single-center normals and the five-vertex tournament classes: an exact metric bridge

January 1, 2027. Read the actual [Size proposition and 84-vertex construction](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/build/sections/size.tex). The twelve new single-center normals in the sharp example correspond one-to-one to the twelve decagon faces of the truncated dodecahedron (dual icosahedron vertices); the four subdivided triangles group them into four disjoint triples. This is about that construction, not arbitrary equality cases or a realized coloring. Also read the main theorem statements of [Gao–Hu–Zou, Strong Borel Asymptotic Dimension and Commuting Function Graphs](https://arxiv.org/html/2612.49509v1) and the eventual-definition/Collection formulation in [Prunescu–Negulescu, How much set theory does a model of mathematics require?](https://arxiv.org/html/2612.49117v1). Their infinite theorems are not needed for the finite identities below.

## 1. Same count, different natural structures

Using lexicographic upper triangle bits (bit 1 means lower vertex → higher), the canonical five-vertex classes are:

| mask | Hamilton paths | cyclic triples | automorphism order | converse mask |
|---:|---:|---:|---:|---:|
|0|1|0|1|0|
|2|3|1|3|11|
|4|5|2|1|9|
|5|3|1|3|5|
|8|9|3|1|8|
|9|5|2|1|4|
|10|9|3|1|10|
|11|3|1|3|2|
|12|11|4|1|12|
|40|15|4|3|40|
|41|13|4|1|41|
|76|15|5|5|76|

All 1024 labeled tournaments and 120 label permutations give exactly 12 classes. Eight classes are self-converse; the remaining four form two converse pairs. On the twelve single-center normals, by contrast, the stabilizer of a selected four-face partition is a regular action of A4: 120 automorphisms of the dual icosahedron, ten face partitions into four disjoint triangles, a 12-element stabilizer, transitive with element orders 1 (one), 2 (three), and 3 (eight). Its nonidentity involutions have no fixed normal. Thus tournament converse on classes cannot correspond to any such involution. Likewise the single-arc-flip graph on the 12 classes is not the normal-induced 4K3: it has degree sequence [6,3,7,4,6,7,7,3,6,3,6,2], is connected, and the class mask 40 lies in no triangle. Therefore it cannot even be partitioned into four flip-triangles. The twelve counts alone do not give an equivariant isomorphism of these observables.

## 2. The exact positive bridge: from labeled regular tournaments to an icosahedron

The unique regular five-vertex class is mask 76, whose automorphism group has order five. Its 24 labeled realizations split into two A5 orbits of size 12 (the order-five stabilizer is even). The even-permutation orbit is
```
76, 217, 313, 341, 355, 410, 613, 668, 682, 710, 806, 947.
```
The unordered pair Hamming distance census on this orbit is EXACTLY 30 pairs at 4, 30 at 6, and 6 at 10. At each board there are 5 boards at distance 4, 5 at 6, and one at 10 (its converse). Connecting distance-four pairs gives the actual icosahedral graph, not merely an A5-set of the same size.

In the Size section label the dual icosahedron vertices p,q,u0,...,u4,v0,...,v4, in this order. Edges are p-u_i, q-v_i, the two pentagon cycles, and v_i-u_i and v_i-u_(i+1). The explicit graph isomorphism from those 12 geometric names to tournament masks is
```
76, 947, 217, 341, 613, 710, 668, 313, 355, 806, 682, 410.
```
The source's selected four faces consequently become the four disjoint triples
- 76, 217, 341
- 613, 710, 806
- 668, 682, 410
- 947, 313, 355
with pairwise Hamming distance 4 within each triple. This is an actual correspondence of the marked four-face partition. The other orbit gives the same structure; the inter-orbit distances have multiplicities 60 at 3, 24 at 5, 60 at 7. No arbitrary map from the twelve *unlabeled* classes preserves this edge-length dictionary.

## 3. Exact Euclidean realization by a golden spectral split

Let A be the adjacency of the distance-four graph, B adjacency of the distance-six graph, and P the antipodal permutation (converse). Write each tournament's 10 arc signs as a row s with entries ±1. The Gram matrix of these twelve real sign rows is
```
G=10 I + 2 A - 2 B - 10 P.
```
The graph identities are B=AP, I+A+B+P=J, and A^2=5I+2A+2B. Thus on the antipodal-odd subspace (P=-I), A^2=5I and G=20I+4A. On the even subspace G=0. The odd subspace splits into two three-dimensional eigenmodules with A=±sqrt(5); explicitly their orthogonal projectors are
```
P_±=(I-P)/4 ± (A-B)/(4 sqrt(5)).
```
They have rank three, since they are projections with diagonal 1/4. The Gram spectra of the original sign bank are 20+4sqrt(5) and 20-4sqrt(5), each three times, with six zeros. The normalized Gram 4P_+ has diagonal 1, entries +1/sqrt(5) on geometric edges, -1/sqrt(5) at distance-two pairs, and -1 at antipodes. This is exactly the Gram of the unit-radius regular icosahedron. The standard realization (0,±1,±phi), (±1,±phi,0), (±phi,0,±1), normalized by sqrt(1+phi^2), has these dot products. The other projector exchanges the two pair-distance lanes, giving the conjugate golden 3-dimensional representation. This proves the Platonic geometry can be extracted from the literal tournament signs via a rank-three spectral projection, while the unprojected Hamming embedding is not a Euclidean icosahedron.

## 4. What the two linked logic papers clarify

The commuting-functions paper's Theorems 1.2 and 1.3 impose commuting countable-to-one generators for its dimension/proximity criteria; the finite normal action demonstrates why commutation is an actual hypothesis rather than a convenience. Choose the A4 stabilizer acting regularly on the selected normals, and identify the set with A4. Every equivariant self-map for its left action is right multiplication by one element, hence a permutation. Pairwise commuting equivariant maps generate an abelian subgroup of A4, of order at most four (the Klein four subgroup or a 3-cycle subgroup). Their connected components therefore have size at most four, never twelve. In particular a commuting scheduler respecting all tetrahedral marks cannot connect this twelve-site carrier. One can drop equivariance and build a cyclic traversal, or keep symmetry by using noncommuting moves; these are distinct choices. This is not a counterexample to the paper, and finite graphs themselves have asymptotic dimension zero.

The eventual-value/Collection paper distinguishes individual stable definitions from collection at a common rank. For this finite census there is no such high-rank difficulty: the lex canonicalization is finite and absolute over hereditarily finite objects. Encode (n,mask) by a natural number (using a fixed injective arithmetic pairing). Each individual finite census belongs to V_omega, while the set of all canonical tournament codes, for all n, is an infinite subset of omega in V_(omega+1), not in V_omega. This is an exact toy instance of a common container being a different object from each individual evaluation. It does not identify the paper's eventual-truth or Collection thresholds with these finite computations or infer any result about its large ordinals.

## Replay

```python
from itertools import permutations, combinations
E=list(combinations(range(5),2))
P=list(permutations(range(5)))
def arc(m,i,j):
    return (m>>E.index((i,j)))&1 if i<j else 1-arc(m,j,i)
def code(m,p):
    return sum(arc(m,p[i],p[j])<<k for k,(i,j) in enumerate(E))
def even(p): return sum(p[i]>p[j] for i,j in E)%2==0
can=[min(code(m,p) for p in P) for m in range(1024)]
assert len(set(can))==12
O=sorted(set(code(76,p) for p in P if even(p)))
assert len(O)==12
def dist(a,b):return (a^b).bit_count()
assert [sum(dist(a,b)==d for a,b in combinations(O,2)) for d in (4,6,10)]==[30,30,6]
T=[76,947,217,341,613,710,668,313,355,806,682,410]
I=set()
def add(a,b): I.add(tuple(sorted((a,b))))
for i in range(5):
    u,v=2+i,7+i
    for a,b in ((0,u),(1,v),(u,2+(i+1)%5),(v,7+(i+1)%5),(v,u),(v,2+(i+1)%5)):add(a,b)
assert all(((a,b) in I)==(dist(T[a],T[b])==4) for a,b in combinations(range(12),2))
tri=[f for f in combinations(range(12),3) if all(e in I for e in combinations(f,2))]
def partitions(R):
    if not R:yield ();return
    a=min(R)
    for f in tri:
        if a in f and set(f)<=R:
            for tail in partitions(R-set(f)):yield (f,)+tail
parts=list(partitions(set(range(12))))
assert len(tri)==20 and len(parts)==10
# exact icosahedral automorphisms by partial adjacency checks
def aut(S,used):
    if len(S)==12:yield S;return
    i=len(S)
    for v in set(range(12))-used:
        if all(((j,i) in I)==(tuple(sorted((u,v))) in I) for j,u in enumerate(S)):
            yield from aut(S+(v,),used|{v})
auts=list(aut((),set()))
key=lambda F: frozenset(frozenset(f) for f in F)
target=key(((0,2,3),(4,5,9),(6,10,11),(1,7,8)))
stab=[a for a in auts if key([tuple(a[i] for i in f) for f in target])==target]
assert len(auts)==120 and len(stab)==12 and len({a[0] for a in stab})==12
```

Related mechanisms: [curvature and duality](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/curvature-and-duality/README.md), [marked path and jets](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-path-jet-comparison/README.md), [exact versus noisy trace](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/exact-vs-noisy-traces/README.md). This is a finite geometric/group representation theorem, not a new proof of HN, Chan–Pak, or either linked set-theoretic theorem.
