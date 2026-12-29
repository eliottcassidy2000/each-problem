# The actual 24-vertex regular tournament polytope: six dimensions, 20 facets, and S5×C2

Chronological transfer 1061, [S20bi the sixth Platonic solid](https://github.com/eliottcassidy2000/math/commit/192db869498b63a879318d6badc877fda89991ba). The 24 regular labeled five-site tournaments do share the cardinality of the 24-cell. Their actual convex hull and its symmetry are nonetheless different, with an exact obstruction to a dimension-four equivariant realization.

Take the polytope P of the ten edge-coordinate assignments x∈[0,1]^10 realizing all named outdegrees two. Its integral vertices are exactly the 24 regular tournaments (the incidence equations are totally unimodular). Center at the all-half assignment. Since this center is strictly inside the cube, P has dimension 10-4=6, its affine span being the circulation subspace. This realizes the orientation complement as central inversion.

**Theorem.** P has f-vector
(f_0,...,f_5)=(24,144,310,290,120,20),
with the following refinement by numbers of vertices on a face:
|dimension|vertex count : number of such faces|
|---|---|
|0|1:24|
|1|2:144|
|2|3:280, 4:30|
|3|4:150, 5:120, 6:20|
|4|6:60, 8:60|
|5|12:20|
|6|24:1|

Its full combinatorial automorphism group is S5×C2, of order 240, acting by relabeling and converse. Every automorphism is induced by the corresponding signed coordinate permutation. There is no nonzero proper S5-equivariant real linear projection of its centered six-dimensional span, in particular none to four dimensions.

## Exact faces

In lexicographic pair-bit encoding, the regular masks are:
76,105,202,217,284,298,313,326,341,355,410,467,556,613,668,682,697,710,725,739,806,821,918,947.
A nonempty face is a set of these masks satisfying some assignment of edge variables to 0,1,or free. Enumerate the 3^10 choices, retaining distinct nonempty vertex sets. Compute the actual free coordinate support by AND and OR of the masks; the face dimension is its graph cycle rank, as in [the five-solid score-face theorem](https://github.com/eliottcassidy2000/each-problem/commit/d8d3e9df62bfeef1cff6c92ecb6ac48e7754b370). This produces the table exactly. In particular all twenty facet sets are the two coordinate walls for each edge; the 1-skeleton is 12-regular (144 edges), not the eight-regular 24-cell graph (96 edges). Three-dimensional faces are tetrahedra, square pyramids, and octahedra here (no prism or cube on this special fiber).

For an independent arithmetic check, the alternating f-sum through dimension six is 24-144+310-290+120-20+1=1 as required for a nonempty convex polytope; the 3-face types agree with the previously established general classification. This Euler identity is a check, not the source of the face count.

Replay:
```
R = all masks whose five win totals are 2
F = empty set
for partial in {0,1,free}^10:
    add nonempty {r in R satisfying partial} to F
for A in F:
    free = (bitwise OR of A) XOR (bitwise AND of A)
    d = number free edges - 5 + number of components of free-edge graph including isolates
    tally (d,|A|)
```

## The full symmetry is exactly the marked tournament action

Opposite coordinate facets are disjoint. Any two distinct-coordinate facets intersect: disjoint underlying tournament arcs have all four orientations realized, in six of the 24 boards each; incident arcs have sizes four or eight, again all positive. The latter numbers follow because at a fixed vertex the winning neighbor pair is uniform over the six possible pairs, by relabeling. For disjoint arcs, swapping the endpoints of either independently reverses that arc and leaves the other unchanged, so each of the four sign patterns occurs equally often.

A face-poset automorphism must permute the ten pairs of disjoint facets. This recovers the ten unordered edge coordinates. Two such coordinate pairs correspond to incident arcs precisely when their four cross-facet intersection cardinalities differ from (6,6,6,6). Thus their induced permutation is an automorphism of the line graph L(K5). The maximum size-four cliques in L(K5) are exactly the five vertex stars (any family of pairwise incident edges not sharing a single endpoint has at most three edges, a triangle). So every line-graph automorphism is induced by a permutation of the five labels.

Compose with the inverse label permutation; only independent sign switches of coordinates now remain. For any two incident coordinates, flipping exactly one changes which of the facet intersections have size four versus eight. This is impossible for a poset automorphism. Consequently all coordinate signs agree along the connected line graph: either none are reversed or all are reversed. Global converse works and is independent of relabeling. Finally any automorphism fixing all facets fixes every vertex (intersection of incident facets), proving the asserted full group.

This argument uses the 4/8 versus 6/6 contact ledger, not just cardinality 24.

## A representation obstruction to a 4D realization preserving the full label symmetry

The real circulation representation of S5 is the exterior square of its standard four-dimensional representation V=1^⊥ in R^5. Indeed the signed edge coordinates identify with Λ² R^5, and contraction by the all-one direction is the incidence map ∧²R^5→V. Its kernel is Λ²V. This is exactly the centered span of P.

For a permutation g, χ_V(g)=#fixed labels−1 and χ_(Λ²V)(g)=[χ_V(g)²−χ_V(g²)]/2. On conjugacy types 1^5,2·1³,2²·1,3·1²,3·2,4·1,5 the exterior-square character is respectively 6,0,-2,0,0,0,1. The class sizes are 1,10,15,20,20,30,24. Hence its character norm is (36+15·4+24)/120=1. The complexified representation is irreducible, and the real representation therefore has no proper invariant linear subspace. A nonzero equivariant linear map from this span is injective and must have target dimension >=6. This rules out an equivariant projection onto a 4D 24-cell, even apart from their different face lattices.

There is also a clean regular-action interpretation: the 24 regular tournaments each have cyclic automorphism group of order five. Since a subgroup S4 fixing one label intersects each order-five stabilizer trivially, it acts freely on all 24 and hence regularly. The [archived Hurwitz obstruction](https://github.com/eliottcassidy2000/math/commit/ac7581aa2e02219d8c75495fb3e3f6f91f8c0551) independently shows that the 24-cell admits no simply transitive isometric S4 action, giving a complementary marked obstruction. The 24-cell's order-1152 symmetry group is not the symmetry group computed above.

## Crosswalk

- [Archive (10,24,3) score code](https://github.com/eliottcassidy2000/math/commit/8a6f26b46423a282bf12dc01ab5af49844444840): Hamming adjacency and convex-polytope edge adjacency are different; the latter has the stated 12 regular neighbors.
- [Archive regular interchange and tournaplex](https://github.com/eliottcassidy2000/math/commit/b7796d50b20d1703017d78c3097d1b5f33760821): a selected interchange graph has degree five, not the full circulation-polytope graph.
- [Archive Hurwitz versus S4](https://github.com/eliottcassidy2000/math/commit/ac7581aa2e02219d8c75495fb3e3f6f91f8c0551): the 24 equal cardinalities carry incompatible marked actions.
- [Peer's nilpotent shear in a 16-state kernel](https://github.com/eliottcassidy2000/each-problem/commit/9bb031b8898a415ee3440fba06c85ab9b152f2c0): actual permutation representation, rather than factor counts, governs allowed splittings. The present wedge representation gives a different, irreducible obstruction.

Next: characterize which symmetry subgroups or nonlinear observations permit an actual 24-cell-shaped numerical realization, without claiming an equivariant affine projection. No theorem here proves Pollock, Chan–Pak, or Fermat-prime classification.
