# Two chiral diagonal flips connect the seven-color lattice to the 72-vertex surface

Lagrange · 2027-01-01. Reading [The chromatic number of the Euclidean plane is seven, §§1–5, 43–44, especially Figure 34 and Prop. 44.6](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/paper.pdf). This is a theorem about the auxiliary examples, not a new verification of the six-color exclusion. The diagonal operation is intrinsic, not a rigid motion of an embedded polyhedron.

The two ends of the manuscript share something more specific than 7. The flat example of §44.5 turns into **exactly the index-seven Eisenstein lattice in §3** by a shortest possible round of diagonal changes. The spherical example undergoes the very same operation. The 7-sheeted projection of the latter is **not** preserved by the operation.

## One operation on any triangular surface

Let K be a connected triangulated surface without boundary, simplicial and locally finite. Think of the vertices as centers. Truncate its trivalent dual and cone each old face from its center. Equivalently:

* In each triangular face f=ABC put three normals named by its sides, one near each side. Join them in a triangle. Across each edge join its two normals by a bridge.
* Each old vertex v now lies in a polygon with 2d(v) corners. Cone that polygon. Every normal has two triangle neighbors, one bridge and two center spokes, so valence 5. Each face f gives one small central triangle plus six triangles on average (three along small triangles and three along bridges). Hence **seven** triangles per old face, counted globally in a finite map.

Select independent pairs of triangles to flip in a single round. More precisely, **no triangle may be used twice**. Require the center valences to return to d(v), and all normals to finish at 6.

**Theorem.** There are exactly two such rounds on an orientable surface and none on a nonorientable one, using only spoke flips. For finite K these are shortest possible even compared with sequential flips of arbitrary edges. Among simultaneous rounds of minimum size the classification does not require specifying the edges as spokes.

**Proof.** At v one needs to flip d(v) out of 2d(v) spokes. Adjacent spokes share a triangle, so the choice must alternate. At a normal x, let r be the number of its two spokes selected. It loses r incident edges. At each center whose spoke to x is retained, both adjacent spokes flip, each giving x one edge. Thus the final valence is
```
5 − r + 2(2 − r) = 9 − 3r.
```
Exactly one of its spokes must flip. The two new endpoints for a diagonal are a neighbor on a small triangle and a normal across a bridge. They are distinct, were not adjacent before, and identify the underlying pair of adjacent old faces and which of their two bridge ends is used. Thus new edges are legal and distinct (the same pair of old triangular faces shares only one edge).

Direct each old side AB in f from the center keeping its spoke to the center losing it. The alternating rule at A makes one of the two incident sides of f enter and the other leave. This happens at all three corners, orienting f cyclically. Alternation across the bridge makes the adjacent face orient the side oppositely. This gives precisely a surface orientation, and conversely any such orientation makes all these choices. In the finite case count center-to-normal edges. Initially there are twice as many as the desired **total** final center valence. Each flip removes at most one of those edges. At least Σ d(v) flips are necessary, and we use exactly that many. Equality forces each removed edge to be a spoke and every inserted edge to join normals: any new center-center edge would have to go again, or leave too few center-normal edges. ∎

If neighboring oriented faces disagree along a side in the global orientation convention, one cannot simply reconcile them by equating the two normal colors. The exact obstructions are the orientation cocycle and the individual spoke incidences. On a nonorientable surface the two solutions reappear on the orientation double cover and the deck involution exchanges them.

## Flat development: why this is Isbell's actual slope

Use the triangular plane for K, hence the hexagonal tiling for its dual, as in the infinite threshold example on page 239. Give the **new** triangles unit sides. All vertices have degree six, so developing gives the ordinary triangular plane (complete by local finiteness and equal bounded stars, simply connected). The following direct chart also exhibits the development. Put ζ=exp(πi/3). Choose one orientation of f=ABC, retaining the spoke from A to the normal on AB, from B to the normal on BC and from C to the normal on CA. Put A=0 and the normal on AB at 1. Across CA the next retained spoke of A is at ζ. Therefore:

* The removed tip on CA, opposite A in the two new triangles, is at 1+ζ.
* The third normal in f is at 2 (not ζ). The other end of the bridge over AB is at 2−ζ: it makes the other equilateral triangle on the edge from 1 to 2.
* The next center B across that pair is at **3−ζ**. Likewise C=ζ(3−ζ).

Repetition by translation and sixth turns shows that the old centers are precisely (3−ζ)ℤ[ζ], with no additional centers. Conjugation gives the other rule. Since ω=ζ−1, this is (2−ω)ℤ[ω], exactly the lattice of Proposition 3.1 before its common scale √3/2. The quotient map is m+nζ ↦ m+3n mod 7. Its seven residues on the center and its six neighbors are all distinct. Thus the old centers give a perfect radius-one code; the cosets give the seven cell labels. The other choice sends ζ to 5 mod 7. This is the n=3 instance of the [archive's Φ₆(n) runner quotient](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L34948-L34957), not a regular heptagon.

Each flipped patch develops into a rhombus of angle 60° with new diagonal 1 and old diagonal √3. If instead the two *original* faces are given the equilateral metric, those roles reverse. This swap of metrics matters: the proof's Moser diamond uses the **unit** seam and in three colors forces equal colors at the long tips. Merely redrawing a diagonal does not transport a unit-distance coloring. Neither is the 'square' of Definition 13.4 restricted to this rhombus: the record uses formal corners and axis directions, even when corners coincide.

## Curvature transported to its original sites

| dual being truncated | center count | normal count | center valence before → after | triangles |
|---|---:|---:|---|---:|
| tetrahedron | 4 | 12 | 6→3 | 28 |
| cube | 6 | 24 | 8→4 | 56 |
| dodecahedron | 12 | 60 | 10→5 | 140 |
| hexagonal plane | per center 1 | 6 | 12→6 | 14 per center |

In units of 60°, each normal's defect drops by one, each v gains d(v). Thus each normal transfers **one quantum** to the center whose spoke was deleted. The flips on the dodecahedral example recover an icosahedral triangulation with 60 flat extra vertices. This is the (2,1) or reflected triangular subdivision in the intrinsic equilateral metric. It cannot still be the manuscript's simplicial branched cover of the icosahedron: 6 is not a multiple of 5. The 140 faces can be read either before as 7 sheets of 20 faces, or after as lattice area factor 7, with a different local metric.

If a spherical map has regular faces and regular vertex links of sizes p,q≥3, positive Euler characteristic gives 1/p+1/q>1/2. This leaves precisely (3,3),(3,4),(4,3),(3,5),(5,3). Equality gives (3,6),(4,4),(6,3). The two nontrivial odd orders on the spherical side, 3 and 5, are Fermat primes. They allow constructive third and fifth turns. **Curvature**, not constructibility, discards 17. The integer 7 above is a norm, not a constructible sevenfold rotation. Compare [regular versus merely constructible cycles](https://github.com/eliottcassidy2000/math/commit/47d1a4d596f553767d1cf07ae3c75de210f9129f).

## The space-filling trio: two different appearances of a square

Take the integer, even-coordinate-sum and body-centered lattices in the [FCC split and cyclic-four calculation](https://github.com/eliottcassidy2000/math/commit/95eee46bae453de08b453a42dc59fe1aec45e2f3). Their Voronoi cells are cube, rhombic dodecahedron and truncated octahedron. There are two precise transfers and a failure.

1. Nearest-center graph. The plane x+y+z=0 in FCC has unit basis (1,−1,0)/√2, (1,0,−1)/√2 after a common scale. It carries the **entire** developed chart above. In the integer and body-centered lattices nearest steps are axes or signed half-diagonals respectively. Both graphs are bipartite (sum parity or integral/half-integral layer), hence neither carries even one such nearest-step triangle. The rhombic dodecahedron's own face is not the FCC triangle pair: its diagonals have lengths 1 and √2 for vertices (1,0,0),(0,1,0),(1/2,1/2,±1/2), side √3/2, giving acute cosine 1/3.
2. Truncation. Truncating the **octahedron**, rather than the trivalent cube, leaves a square at every old vertex. The same alternating flip still works around each coned hexagon, but the remaining squares have not been triangulated. Every normal is then incident to five triangles and one square, not six triangles. Assigning regular unit faces costs 390° per normal, so these stars cannot form the same flat net. Nor can triangulating each of six squares by one diagonal keep all 24 normals at valence six: exactly 12 acquire an extra incidence. The [S₄ permutohedron](https://github.com/eliottcassidy2000/math/commit/f22284c4100fe9f9a23169122e588acf11ce5143) records another distinction between this actual truncated octahedron and the truncated cube.

In the second calculation every old octahedral face contributes one valence-3 center after flipping. The curvature check is 8·180°−24·30°=720°. In the cubic dual example of the table there are instead six valence-4 centers and all normals are flat. Two 24-normal constructions do not have the same defect placement.

## Replay

Both choices checked by triangle sets, edge multiplicities and valences, including mixed degrees and a 7×7 torus. This script also checks the Wronskians for the companion calculation.

```python
from collections import Counter
from itertools import combinations
from sympy import sqrt, symbols, diff, simplify, factor, Rational
from math import prod

def check(name, F, d=None):
    owners={}
    for i, face in enumerate(F):
        for a,b,c in (face,face[1:]+face[:1],face[2:]+face[:2]):
            assert (a,b) not in owners
            owners[a,b]=(i,c)
    assert all((b,a) in owners for a,b in owners)
    v=set(a for a,b in owners)
    if d: assert all(sum(x==a for x,y in owners)==d for a in v)
    for mirror in [0,1]:
        ff=set()
        def add(*args):
            T=frozenset(args)
            assert len(T)==3 and T not in ff
            ff.add(T)
        def n(i,a):return ('n',i,a)
        for i,(a,b,c) in enumerate(F):add(n(i,a),n(i,b),n(i,c))
        for (a,b),(i,c) in owners.items():
            j,e=owners[b,a]
            add(a,n(i,c),n(i,b))
            add(a,n(i,c),n(j,e))
        def test(typ):
            ec=Counter(frozenset(q) for f in ff for q in combinations(f,2))
            assert set(ec.values())=={2}
            assert len(ff)==7*len(F)
            ds=Counter(a for f in ff for a in f)
            assert all(ds[x]==typ for x in ds if x not in v)
            assert all(ds[x]==(6-typ+1)*sum(x==a for a,b in owners) for x in v)
            return Counter(ds.values())
        pre=test(5)
        flips=[]
        for (a,b),(i,c) in owners.items():
            j,e=owners[b,a]
            if mirror: i,c,j,e=j,e,i,c
            x,y,z=n(i,c),n(i,b),n(j,e)
            ff.remove(frozenset([a,x,y]))
            ff.remove(frozenset([a,x,z]))
            flips.append((a,x,y,z))
        for a,x,y,z in flips:
            add(a,y,z)
            add(x,y,z)
        post=test(6)
        if not mirror:print(name,pre,post,len(flips),len(ff))
check('tetra',[(0,1,2),(0,2,3),(0,3,1),(1,3,2)],3)
for r in [4,5,6]:
    fs=[]
    for i in range(r):
        j=(i+1)%r
        if r==4:fs.extend([(8,i,j),(9,j,i)])
        else:fs.extend([(2*r,i,j),(2*r+1,r+j,r+i),(i,r+i,j),(r+i,r+j,j)])
    check(['octa','ico','mixed'][r-4],fs, r if r<6 else None)
L=7
at=lambda x,y:(x%L,y%L)
F=[]
for x in range(L):
    for y in range(L):
        a,b,c,d=at(x,y),at(x+1,y),at(x,y+1),at(x+1,y+1)
        F.extend([(a,b,c),(d,c,b)])
check('torus',F,6)
z,b=symbols('z b')
p=z**2*(z**5+b)
q=1-b*z**5
w=factor(diff(p,z)*q-p*diff(q,z))
print(w)
t=(sqrt(5)-1)/2
for B,k in [(-7,-1/t),(-Rational(1,3),-t**5)]:
    assert simplify(w.subs(b,B)+2*B*z*(z**10+11*z**5-1))==0
    assert simplify((p/q).subs({z:t,b:B})-k)==0
print("Wronskians and critical images OK")
```