# S6176 — Hexagon antineighborhood boundary cycles and exact spectral transfer

Source: [prime24 boundary and hexagon prism](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/prime24_boundary_and_hexagon_prism_20261126/README.md). **Conditional theorem** for a degree57 Moore graph. U has 2917 antineighbors of the fixed hexagon, W its outer contact shell (324 cubic prism-cover vertices V and three isolated mediators D), X adjacency on U, C=A_W, B the U-by-W incidence. Source proves rank B=322, ker B five-dimensional, X B=J−B−BC, and restricted spectrum off im B equal to 7^1402,(-8)^1193.

## Exact cyclic boundary decomposition

Write the three mediator columns of B as b_0,b_1,b_2; δ=their sum. As the mediators are isolated in W, 
[
 Xb_i=1-b_i,qquad Xδ=3\cdot1-δ .
]
So every vertex of U has exactly one neighbor incident to each mediator that it does not itself contact, and none incident to a mediator that it does contact. Keep these three *named* equations, rather than just the degree profile.

Concurrent case: there is one δ=3 apex, 162 δ=1 vertices in three classes of size54, and 2754 δ=0 vertices. The apex has only ordinary (δ=0) neighbors, exactly54. Each δ=1 vertex has exactly one neighbor in each of the other two δ=1 classes: the apex cannot be its neighbor. Thus the whole exclusive boundary is a 2-regular graph whose cycles have lengths **3ℓ≥6** (the two neighbors have different colors, so color repeats with period3; girth excludes triangles). Its cycle partition is exactly a partition of54 into parts≥2. Of the ordinary vertices, exactly54 observe the apex (and no exclusive class), the other2700 have one neighbor in each exclusive class.

Separated case: there are three δ=2 vertices, one for each pair of mediator labels, 159 δ=1 vertices (53 per color), and2755 ordinary. Each δ=2 vertex has one and only one boundary neighbor, a δ=1 vertex of the third color; these three δ=1 vertices are distinct and have no other boundary neighbors. The remaining 156 exclusives have one neighbor in each other exclusive class, hence cycles **3ℓ≥6** with partition of52 into parts≥2. Each δ=2 vertex has 52 ordinary neighbors (degree53 minus the one exclusive). Their ordinary neighborhoods are disjoint, because every two δ=2 vertices already share a mediator. Precisely156 ordinary vertices therefore observe a δ=2 vertex plus a δ=1 vertex of the third color; the other2599 observe three exclusive vertices. These are exact named boundary constraints, not a prescription of the full graph.

## All spectral directions, not merely the residual multiplicities

On span{1,δ}, degree and the preceding identity give X1=51·1+δ and Xδ=3·1−δ. The two eigenvalues are **25±√679** (polynomial t²−50t−54). Since δ is nonconstant, both occur. The column type-constant subspace span{1_V,1_D} maps isomorphically to this plane: B1_V=6·1−2δ, B1_D=δ.

On the remaining column vectors perpendicular to both type constants, the J term in XB vanishes. Hence im B away from that two-plane is a quotient of C's eigenspaces transferred by λ↦−1−λ. The kernel has C-action −I−A_hexagon on the zero-sum cycle coordinates, of eigenvalues −2 twice,0 twice,1 once. Removing also C-eigenvalues3 and0 for the two type constants, and recalling C is A_V plus three isolated vertices, shows that the transferred eigenvalues consist of the 324 prism-cover eigenvalues of A_V with one 3, two −2 and one1 removed, then shifted by −1−λ. The transferred subspace has dimension320, agreeing with 322−2.

Therefore the complete characteristic polynomial is
[
 \chi_X(t)=(t^2-50t-54)(t-7)^{1402}(t+8)^{1193}
 \frac{\chi_{A_V}(-1-t)}{(t+4)(t-1)^2(t+2)}.
]
The notation is consistent because 324 is even. Transfer and quotient are diagonalizable since C and X symmetric, and type-constant subspace and its complement are invariant. In particular the spectral radius is 25+√679 and the remaining nontrivial positive eigenvalues are ≤7, since the transferred values lie in [−4,2]. Conversely the full X characteristic polynomial recovers exactly the prism-cover spectrum by stripping these known factors. This is not a reconstruction of the four named transport permutations.

Archive roots: [square-sum endpoint kernel](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session32_square_monster_20261023/square-sum/README.md), [coupled Latin matrices](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/moore57_coupled_latin_matrices_20261126/README.md), and [sharp prism shell](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/moore57_sharp_prism_boundary_20261126/README.md). The new cycle partitions are different from the triangular/square holonomy types of V itself.

Peer bridge: [Shannon's feedback-two nine-state clock](https://github.com/eliottcassidy2000/each-problem/commit/fc305c86c5dfd5644aec85d8492f93742b5a268a) retains actual named run state instead of only cycle count. Here the three mediator equations force named periodic cycles, and the rank-two type plane records what the earlier residual spectrum omitted. No Moore existence claim.
