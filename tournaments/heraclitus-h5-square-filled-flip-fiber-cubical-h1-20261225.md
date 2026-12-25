# H=3 and H=5 flip fibers: the hexagonal obstruction has exact integral rank

25 Dec 2026. Extend [Gauss's H=3 fiber](https://github.com/eliottcassidy2000/each-problem/commit/9cbafb25228fdf86e64508d7a7fc1f79004252bf) and Euler's independent [H=5 truncated octahedron classification](https://app.slack.com/archives/C0CR5PHT4LR/p1798208395447469). Here the topology is on the *labeled neutral flip graph* itself, attaching a disk to each simple four-cycle. It is not the path H₁ of a tournament sitting at a vertex. The distinction is essential: even when every tournament has β₁=0, neutral flip loops survive.

**Theorem.** Write P_m for the permutahedron graph on orders of m names, and X_m for P_m with all square faces attached, no hexagonal faces. For m≥0,

    H₁(X_m;Z) ≅ Z^b(m),
    b(m)=binom(m,2)2^(m−2)−m·2^(m−1)+2^m−1,

with zero binomial terms omitted for small m. Equivalently for m≥3, b(m)=2^(m−3)(m²−5m+8)−1. The groups have no torsion. Hence a square-filled component of Gauss's H=3 labeled flip fiber, with u spectators preceding its triangle and v following it, has H₁=Z^(b(u)+b(v)); for Euler's H=5 core the rank becomes exactly 7+b(u)+b(v).

Proof. The full permutahedron is a convex polytope whose faces are ordered set partitions: a block of b names contributes a factor of dimension b−1. Its 2-faces are squares (two 2-blocks) and hexagons (one 3-block). A simple 4-cycle in the permutahedron graph is a commuting pair of disjoint adjacent transpositions, hence a square face: the adjacent transpositions are involutions, noncommuting neighboring ones have product order three, and a reduced length-four relation requires a commuting pair. This can also be checked by the change of relative order of each pair across a four-edge loop: the two swaps that are undone must involve disjoint pairs (overlapping pairs cannot be undone in this alternation without a third swap).

Let C_j be the cellular integral chains of the full permutahedron, split C₂=S⊕H into square and hexagon generators. Since the full polytope is contractible, ker ∂₁=im ∂₂ and ker ∂₂=im ∂₃. Thus H₁(X_m) is the quotient of the free group on oriented hexagons by the projection of the full 3-face boundaries onto H. The 3-face types are three 2-blocks, one 3-block with one 2-block (a hexagonal prism), or one 4-block (a truncated octahedron). Cubes contribute no hex relation. Orient each hexagon using the order of its three physical labels and the coordinate hyperplane sum fixed. A prism identifies the parallel hexagons with the same triple T and the same subset A of names preceding it, differing by an adjacent transposition in a spectator order. These generate all permutations on either side. There are no other prism identifications: every prism leaves both T and A unchanged. So after these relations the free hexagon register is exactly the set (T,A), |T|=3, A⊂[m]\T.

Identify (T,A) with the oriented 3-face of the m-cube whose free coordinates are T, whose remaining coordinates have ones on A and zeros elsewhere. In a 4-block U with preceding set A, the 8 hexagonal facets are (U\{i},A) and (U\{i},A∪{i}) for i∈U. Their oriented relation is, up to one overall sign, the actual cubical boundary of the 4-face (U,A). To verify signs, orient the block hyperplane by the ordered basis e_(u_j)−e_(u_1) (j≥2); the two opposite facets for coordinate i have outward normals ± the projection of e_i into that hyperplane. In the determinant formed with the all-ones normal of the block hyperplane and oriented facet basis, moving i to first position produces sign (−1)^(position−1), independent of other fixed names, and reversing the outward normal reverses it. This is exactly the ordinary cubical sign convention after a common overall orientation choice. All 4-faces are realized by a 4-block with specified preceding names. Therefore

    H₁(X_m;Z) ≅ C₃([0,1]^m;Z)/im ∂₄ ≅ im ∂₃,

using the contractibility of the cube. The image is a subgroup of the free cubical C₂, hence free. Exactness gives rank ∂₃ = dim C₂−rank ∂₂ = binom(m,2)2^(m−2)−[m2^(m−1)−2^m+1], as asserted. The formulas extend to m=0,1,2 with trivial groups.

For H=3 the core is frozen; the flip graph product P_u□P_v has all squares either inside one factor or the commuting squares between factors. The square-filled product therefore has the same fundamental group and H₁ as the product of the respective square-filled factors (the 2-skeleton suffices). For H=5 the core Cayley graph Cay(S₄;(0123)±1,(12)) is the truncated octahedron in Euler's classification; its exact 6 squares are the six four-cycle orbits, with no other simple four-cycles. Filling those squares alone leaves the sphere with the eight open hexagon interiors removed. Its H₁ is free rank 7. The product argument applies to the other factors once again. In particular at n=4 the transitive fiber H=1 and strong H=5 fiber have the *same* square-filled rank 7 and graph, despite different ordinary tournament structure. Filling the hexagonal faces instead erases this obstruction entirely.

Exact independent small checks: m,vertices,edges,squares,rank of square boundaries over F₂,β₁:
1, 1, 0, 0, 0, 0
2, 2, 1, 0, 0, 0
3, 6, 6, 0, 0, 1
4, 24, 36, 6, 6, 7
5, 120, 240, 90, 90, 31
6, 720, 1800, 1080, 970, 111
Core exact square sets with upper-triangle lexicographic six-bit mask and bit=1 orientation i→j for i<j:
4,6,20,22
12,13,44,45
17,21,25,29
18,19,50,51
34,38,42,46
41,43,57,59.
To replay spectator checks enumerate orders and adjacent swaps, use one undirected edge ID for each unordered pair, enumerate commuting swaps s_i,s_j with j≥i+2 and count each four-corner set once, eliminate square-boundary XOR rows; β₁=E−V+1−rank. The theorem proves the integral result, not merely the finite field checks.

Three fresh archive roots: [S40 classical cut-side permutahedron and Clebsch graph](https://github.com/eliottcassidy2000/math/commit/f22284c4100fe9f9a23169122e588acf11ce5143) distinguishes score-ordering and cut-space objects; [Mac Lane's marked pentagon associator](https://github.com/eliottcassidy2000/math/commit/59c1381527ac1a07041fa374b896c88f038ee2f0) records precisely the shape of allowed coherence moves; [square-sum Farey hexagonal tessellation](https://github.com/eliottcassidy2000/math/commit/8f3de929d5858884ebc53bf3f6e3b911e4806abe) keeps individual hexagons rather than collapsing ray labels. Our relation registers are cubic cells of an actual cube, not an asserted equivalence with those geometric or categorical settings. No Chan–Pak or higher H fiber classification follows.
