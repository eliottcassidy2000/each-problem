# S225 — Literal 5/6/7 geometry dictionary: cyclic tournament faces, odd curvature defects, and handle parity

Source: [S225/HYP-3061 geometry-regime audit](https://github.com/eliottcassidy2000/math/commit/129d22b213fe47a53f73655bcfe57e3db7e5fbba). The archive distinguishes the (2,3,5)/(2,3,6)/(2,3,7) curvature axis from tournament order. Here we give an exact graph-topological bridge rather than identify the two numerologies. A tournament orientation is restricted to the edges of a triangulated orientable surface; only its actual triangular faces are tested. Chords not on the triangulation are free.

## The oriented-face equivalence

Fix an orientation of a closed orientable triangulated surface with primal graph P and cellular dual D (one dual vertex per face). A cyclic triangular face has an orientation sign ± relative to the surface orientation. Along a primal edge shared by two cyclic faces their signs must be opposite, since the oriented face boundaries traverse that edge oppositely. Thus a prescribed set of faces can all be cyclic iff its induced subgraph of D is bipartite. Necessity is the sign rule; for sufficiency choose signs on each bipartite component and orient every edge incident to those faces accordingly. This is consistent on shared edges, and all other edges are free.

Consequently the minimum possible number of noncyclic faces is precisely the odd-cycle-transversal number of D. For every optimum deleted-face set F the number of realizing orientations of the primal edges is
    2^{c(D−F)+e_D(F)},
where c counts components of the retained dual graph, e_D(F) counts dual edges between deleted faces. Proof: one independent bipartition flip per retained component, one free bit per edge with both faces deleted. Every orientation so obtained must have all faces of F noncyclic, because otherwise the optimal deletion cardinality could be reduced. Summing over all optimal F counts each optimum exactly once.

## Sphere: complete component parity criterion

Let H_F be the spanning primal subgraph consisting of the edges belonging to the deleted triangles, including isolated vertices. Write O={v : deg_P(v) odd}. On a sphere D−F is bipartite iff every component of H_F meets O in EVEN cardinality.

Proof over F2. Cycles in the dual graph, viewed as edge chains, are exactly primal cuts on the sphere, since H1(S²;F2)=0 and dual 2-cell boundaries are the vertex coboundaries. Dual cycles supported in D−F are precisely those cuts δ(U) with no edge in H_F, i.e. U is a union of H_F components. Their edge-count parity is |δ(U)| mod2 = Σ_{v∈U}deg_P(v) mod2 = |O∩U| mod2. This vanishes for every such U iff every component has even odd-degree population. A graph is bipartite iff every cycle has even length. In particular an odd-degree vertex cannot be left isolated, and merely covering each odd vertex with some deleted triangle is INSUFFICIENT: each connected covered group must close its total parity. This is the actual owner/gluing sidecar.

On a higher-genus closed orientable surface the same component criterion precisely handles nullhomologous cycles; the additional necessary and sufficient condition is that dual-edge length parity vanish on the image of the retained dual cycle space in H1(surface;F2). Once the component parity is satisfied this functional is well-defined on that image; at most 2g independent handle reads are needed. The local and global debt are therefore distinct. This is NOT a claim that zero local face curl implies zero global holonomy.

## Odd regular degree forces a sharp size tariff

If every primal vertex has odd degree, every component of H_F must have even size and must contain at least one deleted face. Within a component with v vertices and f selected triangles, the triangle–vertex incidence hypergraph is connected; its incidence graph has v+f vertices and 3f edges, so v≤2f+1. Evenness improves to v≤2f. Thus
    |F|≥|V(P)|/2.
Equality holds on the sphere exactly when the selected triangle–vertex incidence graph spans all vertices and every component is unicyclic (then v=2f in each component). This is a literal implication from equality: the hidden triangle/tetrahedral link is that the selected triangle blocks are glued with exactly one incidence cycle per component, not merely that three vertices are covered at a time. For positive genus the same local lower bound holds, with the additional handle condition at equality.

Tetrahedron (degree3, four vertices): minimum two bad faces, maximum two directed faces, 24 orientations. Octahedron (degree4, six vertices): all eight faces can be cyclic, exactly two primal orientations. Icosahedron (degree5, twelve vertices): minimum SIX bad faces, maximum14 of 20 cyclic. An explicit witness below attains six; the dual's odd-degree pentagonal boundaries force this, not a naive 12/3=4. In the simply connected triangular tiling, every finite dual cycle is controlled by primal vertex parity; even q=6 allows checkerboard face orientation, odd q=7 forbids it because its local dual heptagon is odd. Thus the 5→6→7 analogy becomes a genuine parity obstruction independent of the sign of curvature. For a closed q-regular triangular map, V(6−q)=6χ=12(1−g), so for q=7 one has V=12(g−1) and at least6(g−1) bad faces where such a regular triangulation exists. This does not prove existence of any regular map at a given genus.

## Exact icosahedral certificate

Label poles 0,11 and rings a_i=1+i, b_i=6+i, subscripts mod5. Faces are
    {0,a_i,a_(i+1)}, {11,b_i,b_(i+1)},
    {a_i,a_(i+1),b_i}, {b_i,b_(i+1),a_(i+1)}.
The explicit six removed faces below give two six-vertex parity components, so suffice by the sphere theorem. Exhaust all 60,460 face subsets of size≤6; each bipartition decision agrees with component parity. Exactly 3,240 sets attain minimum six. The sum of 2^{c+e} is 16,000 optimal primal edge orientations; free nonedges of K12 contribute 2^36, meaning 1,099,511,627,776,000 labelled tournament orientations attain max14 *on these specified 20 faces* (not a global tournament cyclic-triangle maximum).
```json
{
  "census": {
    "degrees": [
      5,
      5,
      5,
      5,
      5,
      5,
      5,
      5,
      5,
      5,
      5,
      5
    ],
    "counts": {
      "6": 3240
    },
    "witness": [
      [
        0,
        1,
        2
      ],
      [
        11,
        6,
        7
      ],
      [
        0,
        2,
        3
      ],
      [
        11,
        7,
        8
      ],
      [
        0,
        4,
        5
      ],
      [
        11,
        9,
        10
      ]
    ],
    "checked": 60460
  },
  "orientations": {
    "hist": {
      "1,1": 1860,
      "1,2": 660,
      "1,3": 20,
      "2,1": 30,
      "2,0": 660,
      "3,0": 10
    },
    "orient": 16000,
    "allTournament": "1099511627776000"
  }
}
```

Three roots: HYP-2887 support-six octahedron face curl; S224 Boolean-layer hexagon homology; S212 directed cyclic-triangle support (the full triangle deck is different from this specified surface). The old three plane tilings vs five solid geometry theme now has a named orientation criterion. Lagrange's disjoint two-back-arc triangle seam and Fermat's actual column veto both motivated preserving incidence rather than scalar geometry. For LRC an actual proof-state surface would need to be constructed before this certificate could discharge a route. No unrestricted LRC, Fermat-prime, Hadwiger–Nelson or absolute shtuka proof is claimed.
