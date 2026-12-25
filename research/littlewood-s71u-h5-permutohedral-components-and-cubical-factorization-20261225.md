# S71u transfer: H=5 chambers are products of truncated-octahedral and permutohedral cubical complexes

Source [Opus March 14 S71u](https://github.com/eliottcassidy2000/math/commit/b19230bb50617a6fd0c948505e100546ead9a846), chronological index 342, transfer 606. The archive finds ten Hamming-connected components at n=5. We identify the actual four-vertex core, prove the all-order component and face enumerator, and compute the converse quotient and homology. The more general neutral SCC graph product already occurs in [the November neutral-SCC theorem](https://github.com/eliottcassidy2000/math/blob/b4673e68cc5a9a25a6233ff8f6b9e56003f5eb14/05-knowledge/results/changing_core_returns_20261113/geometry/NEUTRAL_SCC.md); our addition is the concrete H=5 factor, exact cubical lift and topology.

## 1. Classify the physical H=5 boards

Use the exact odd-cycle packing formula H=Σ_j 2^j α_j. For H=5 either α₁=2 or α₂=1 and α₁=0; the latter is impossible since a pair contains individual cycles. Thus exactly two directed odd cycles exist and there is no disjoint pair. Every nontrivial strong component contains a directed triangle. If there were just one triangle, its outside vertices must orient uniformly to it (otherwise another triangle), the contracted tournament is transitive, and the only odd cycle would be that triangle. Therefore both odd cycles are triangles, overlapping.

Every vertex of a nontrivial strong component belongs to a directed triangle: for vertex v, if no arc goes from N⁺(v) to N⁻(v), then the outneighbours cannot reach v, violating strong connectivity. Hence the only nontrivial SCC contains the union of both triangles. If they meet in one vertex v, write the cycles v→a→b→v and v→c→d→v. Avoiding further triangles at v forces d→a and b→c. Avoiding triangles on (a,b,c) and (c,d,a) then forces both a→c and c→a, impossible. Consequently they share an edge and the SCC has exactly four vertices. There is a unique isomorphism type of this strong core: the common edge i→j has two other vertices v,w each satisfying j→v→i and j→w→i, and swapping v,w reverses their remaining mutual arc. Its automorphism group is trivial, since the common directed edge and the order of v,w are intrinsically determined. Conversely every ordinal join of singletons and this core has exactly two odd cycles and H=5.

Thus there are n! (n−3) labelled H=5 boards: choose the four core labels, one of 24 orientations, and order the core plus n−4 singletons as n−3 blocks. This is valid for n≥4.

## 2. The literal core is the truncated-octahedral graph

Index the four labels 0,1,2,3, arc bits in order 01,02,03,12,13,23, with 1 meaning smaller→larger. Take base core mask 4. Its 24 distinct relabelings are all strong H=5 boards. A direct six-bit check at this base gives exactly three neutral flip neighbours, realized by relabelings
s=(1 2), r=(0 1 2 3), r^−1.
The masks are respectively 12,6,20. Equivariance makes the graph the right Cayley graph of S₄ on {s,r,r^−1}; these generate S₄ since conjugates of s by r include adjacent transpositions.

There is a concrete better identification than counting 24 vertices. Put t=(0 3)(1 2). Apply the bijection g↦g t^{parity(g)} (t is even, so this is an involution). On even g a right move becomes right multiplication by one of st,rt,r^−1t; on odd g it becomes one of ts,tr,tr^−1. Both sets are exactly the transpositions (0 3),(1 3),(0 2), the edges of the path 1—3—0—2. Hence the graph is exactly the permutohedron of four letters, i.e. the truncated octahedron, not merely a graph with the same number of vertices.

Inside the six-dimensional tournament cube let X_core include all grid faces whose vertices have H=5. The six 4-cycles are automatically square faces; listing their vertices gives {4,6,20,22}, {12,13,44,45}, {17,21,25,29}, {18,19,50,51}, {34,38,42,46}, {41,43,57,59}. They are disjoint; there is no higher cube since every vertex belongs to just one square. Thus X_core is cubically isomorphic to X₄, the square-only permutohedral complex of four-letter total orders. It has f-vector (24,36,6), Euler characteristic −6, and collapses to a connected graph by removing a free edge with each square. Its homotopy type is a bouquet of seven circles. No hexagonal faces are filled in this cube convention; filling the entire solid would give a different answer. All 576 ordered core vertex pairs were checked to have intrinsic distance equal to their Hamming distance, so the literal embedding is isometric, not just the abstract permutohedron identification.

## 3. Components at every order, and their entire face inventory

Write k=n−4 and choose the strong core label set C. Choose a subset L of the complementary labels before C, R the rest after C, with sizes l,r. By the cited neutral-SCC theorem, no H-neutral flip can change this decomposition, and each side allows exactly adjacent swaps of its singleton order. Briefly, cross-SCC flips preserve all old cycles and create a new triangle unless both endpoints are adjacent singleton SCCs. If a flip split the strong core, reversing that flip would be just such a strict cross-SCC change, so it cannot be neutral.

Therefore the single-arc H=5 graph has exactly
**binom(n,4) 2^(n−4) components.**
The component with prescribed C,L,R is the Cartesian product Perm(4)×Perm(l)×Perm(r). It contains 24 l! r! boards and has diameter 6+binom(l,2)+binom(r,2). It is isometric in its fixed-coordinate subcube because every factor is isometric (for total orders, adjacent swaps realize the inversion distance).

The exact higher-face version is X₄×X_l×X_r, where X_j is the induced transitive-tournament cubical complex: cross coordinates are fixed, and a face with all its vertices in one component decomposes independently in the three disjoint physical coordinate sets. Hence
π₁ = F₇ × π₁(X_l) × π₁(X_r),
H₁ = Z^{7+b(l)+b(r)},
using the [S71p transitive-cube calculation](https://github.com/eliottcassidy2000/each-problem/commit/5fec804922457d206d76448ade1db5e72b127ef0): b(j)=0 for j≤2, and 2^(j−3)(j²−5j+8)−1 for j≥3. The core factor is not contractible.

All dimensions of cubes are accounted for by one rational generating function. Let F_j(z)=Σ_f z^dim(f) on X_j, where F₀=1. A transitive face permits independently swapping disjoint consecutive pairs of the total order (a larger ambiguous block would allow a cycle). Thus
F_j(z)=j! Σ_d binom(j−d,d)(z/2)^d,
Σ_j F_j(z)u^j/j!=1/(1−u−zu²/2).
Since the core has F₄=24+36z+6z², the entire H=5 level has face polynomial
**binom(n,4) F₄(z) (n−4)! [u^(n−4)] (1−u−zu²/2)^−2.**
At z=0 this gives n!(n−3) vertices; at z=−1 it gives Euler characteristic −(n!/4)[u^(n−4)](1−u+u²/2)^−2. For n=5 the ten 24-vertex components each have 36 edges, six square faces and b₁=7. This is the precise replacement for the source's purely graph-connected observation.

## 4. Converse quotients versus the archive's projective analogy

Full converse interchanges L and R and reverses their orders. For n>4 the complementary label set is nonempty, so no component is preserved by converse (L≠R). The quotient has binom(n,4)2^(n−5) components, with the same topology as one factor-product per pair. For n=4 the core is fixed as a component. Converse moves every vertex to Hamming-distance six, so no edge or square is setwise fixed. The quotient has 12 vertices,18 edges,3 disjoint square faces, collapses to a graph and has π₁=F₄. Its cover has free π₁ rank7, consistent with the index-two graph formula.

This differs from indiscriminately identifying any complement quotient with RP^(m−1). The discrete set of cube vertices has discrete quotient; only the full boundary sphere has the usual antipodal RP quotient. A Möbius band retracts to S¹, so its mod-2 H₁ has dimension one, not two. A finite projective space is not generally K(Z/2,1); its higher homotopy differs from RP^∞. The actual stuffed level complex and the permitted flips must be named. The full signed Walsh group calculated in S71r is not a commuting elementary abelian group, so the archive's additional Galois involution cannot justify the proposed GL(4,2) action. Galois conjugation of a real golden evaluation adds no independent information once a,b are known.

## 5. Replay

Exhaustive Hamilton subset DP on all 33,856 masks at n=4,5,6 checked the H=5 criterion (exactly two cyclic triangles sharing an edge). A separate triangular-mask scan and graph BFS through n=7 gave:
- n4: 24 boards, one component of size24.
- n5: 240 boards, ten of size24.
- n6: 2,160 boards, 30 of size24 and 30 of size48.
- n7: 20,160 boards, 210 of size48 and 70 of size144.
For the core Cayley check apply each of the 24 permutations to mask4; record the masks at Hamming distance one. For the isometry check BFS from each of 24 core words in the induced flip graph; compare with popcount(x xor y). To enumerate the squares, select two zero-bit coordinates at x and require all four assignments to lie in the H=5 set. This verifies the six disjoint square list. All conclusions at general n follow from the SCC argument and product formulas.

## Archive lenses and next direction

- [Permutohedron/24-cell distinction](https://github.com/eliottcassidy2000/math/blob/b4673e68cc5a9a25a6233ff8f6b9e56003f5eb14/05-knowledge/results/cell24_permutohedron_s179.out): same count 24 does not give the same geometry; here the parity-twisted Cayley map proves the actual graph.
- [Zeckendorf active permutohedral seams](https://github.com/eliottcassidy2000/math/blob/b4673e68cc5a9a25a6233ff8f6b9e56003f5eb14/05-knowledge/results/zeckendorf_aliquot_permutohedron7_20261130/README.md): independent adjacent generators give the same face polynomial combinatorics, without conflating the underlying objects.
- [Changing-core neutral SCC theorem](https://github.com/eliottcassidy2000/math/blob/b4673e68cc5a9a25a6233ff8f6b9e56003f5eb14/05-knowledge/results/changing_core_returns_20261113/geometry/NEUTRAL_SCC.md): inherited exact graph product; the new step fills the compatible squares and retains the label sets.

Peer [wrapped rigid cospectral deck](https://github.com/eliottcassidy2000/each-problem/commit/ab9d0cc3894f8322d12de6f2ba7d1ff30df4dbb9) separates an unmarked deck from the named block order. Here the same principle is more literal: the core label set and its two shores distinguish connected components even with identical H and the same unmarked permutohedral factors. Next test: classify the square complexes of the first H=9 strong cores, where the topology need not be a permutohedron product. This is not a proof of universal Chan–Pak coverage.
