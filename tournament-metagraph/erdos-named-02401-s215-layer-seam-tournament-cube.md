# S215 — The hidden seam quotient of the layer-extension graph is exactly a labeled tournament cube

[Source S215](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L70742) starts with consecutive layers k and k+1 joined by k(k+1) lines and orthogonal rectangle parity. It proved the single sheet needs only 2k potential bits. The missing question is whether all local rank-one sheets actually glue. We give the exact global obstruction, its triangular tournament dictionary, and its independent-layer unmarking count. At n5 this quotient has EXACTLY six bits, 64 elements.

## Local vs global sheets

Let G_n have layers L_k of size k, 1≤k≤n; join all vertices in consecutive layers only. Orient edges from k to k+1 for bookkeeping. Let A be any abelian coefficient group, write e_{ij}=y_j−x_i for an additive rank-one sheet (over F2 this is XOR). On the k-th complete-bipartite block all alternating 2×2 rectangles vanish iff such potentials exist; choose one vertex in each layer, and use the row/column through them to recover a potential pair. It is unique up to simultaneously translating both endpoints.

Let Z be the group of edge labelings satisfying ALL within-block rectangle constraints, and B the globally exact vertex gradient labelings e_{ij}=f(j)−f(i). For interior layer L_k, 2≤k≤n−1, it receives two potential functions, y_k from the left block and x_k from the right block. Their difference is defined modulo a constant. Define seam obstruction
d_k=[y_k−x_k] ∈ A^{L_k}/A·1.
Then the joint map is surjective, its kernel is B, and
Z/B ≅ ⊕_{k=2}^{n−1} (A^k/A·1).
Indeed each block's two endpoint potential classes can be chosen independently; prescribe one side zero, other side desired d_k (plus arbitrary constants); no coupling between disjoint endpoint spaces. If every difference is constant, recursively translate the next block's two potentials by that constant to match the preceding one. The path has no cyclic obstruction, so they match into one global vertex function. Conversely any global gradient gives zero differences.

Over F2 the dimensions are
E=n(n−1)(n+1)/3,
V=n(n+1)/2,
dim Z=∑2k=n(n−1),
dim B=V−1,
dim(Z/B)=∑_{k=2}^{n−1}(k−1)=binom(n−1,2).
Thus the savings claimed by each separate rank-one sheet omit a second exact triangular register needed for global gluing. At n5: E40, V15, local Z dimension20, global B dimension14, seam dimension6. **Exactly 64 quotient classes at n5.**

## Literal triangular dictionary

Choose a base vertex in every interior layer plus an ordering, index i=2,…,k for the remaining vertices. Seam coordinates d_k(i)−d_k(base) are independent. Assign each of these bits to the labeled tournament edge {i−1,k} on vertices1,…,n−1, with 1 meaning the arrow from i−1 to k. Every edge is represented exactly once. This is a genuine linear bijection onto the labeled (n−1)-tournament orientation cube, not just an equality of cardinalities. It uses the marked layer structure; it is not a canonical bijection between ordinary unmarked tournament classes and the quotient. The archive's separate size5 tiling64 count can now be tested against this actual seam map rather than by number alone. If its tiling model is precisely the quotient of locally XOR-factorable interlayers by global vertex potentials, then this is the requested 64-object identification.

## Removing layer marks gives a different Burnside recursion

Act by independent permutations S_k on every L_k. Each seam class A=F2^k/<1> orbits indexed by smaller of its two complementary Hamming weights: exactly floor(k/2)+1. The actions are independent on the direct sum. Hence number of unmarked seam orbits is
Q(n)=∏_{k=2}^{n−1}(floor(k/2)+1)
= (m!)² for n=2m, and (m!)²(m+1) for n=2m+1.
First values n2..8 are 1,2,4,12,36,144,576.
This **recovers the early 2,4,12 numerals but breaks at n6 in another precise way**: Q6=36, whereas ordinary U6=56 and rooted P5=48. Independent layer permutation is not simultaneous vertex relabeling of the labeled tournament produced by the seam map. The distinction explains why an apparently natural local quotient agrees in tiny dimensions and then fails. It is a controlled alternative unmarking law, not A000568 recurrence.

## Topological cycle basis, all coefficient groups

Within each k×(k+1) block, the rectangles based at the two selected base vertices supply k(k−1) independent local cycle tests. Together they leave Z. For each interior layer L_k and each nonbase vertex i, add the single mixed length-four cycle through base vertex of L_{k−1}, i in L_k, base vertex of L_{k+1}, base vertex of L_k. Its alternating sum reads exactly d_k(i)−d_k(base), up to fixed sign. These binom(n−1,2) seam cycles are independent modulo local cycles. All local and mixed cycles form an integral cycle basis of G_n: count is
∑k(k−1)+∑(k−1)=E−V+1,
and the vanishing conditions force a vertex gradient over any abelian coefficient group via the explicit potential construction. Integrally the basis can also be obtained by successive row/column elimination (each cycle has a distinct eliminated edge or seam coordinate), so no hidden torsion in H¹. Filling just within-block rectangles leaves H¹≅⊕ A^{k−1}, killed by filling the mixed cycles. This matches the Mayer–Vietoris picture: adjacent filled sheets overlap along k discrete vertices, contributing k−1 first-cohomology classes. No claim about higher homotopy of the filled complex.

## Exact control and source connections

At n3, two consecutive sheets dimensions2+4, vertex gradient dimension5, one obstruction bit. At n4: local12, global9, seam3; n5:20/14/6; n6:30/20/10. For every n choose arbitrary seam bits and construct a local representative using zero left potentials and assigned differences on incoming side; gauge quotient map returns precisely the original vector. Reversal along shared layer complements local representatives by constants only and leaves seam class well-defined. This explicitly handles coincidences from the old torus/tiling discussions.

[S38 cut-cycle obstruction](https://github.com/eliottcassidy2000/each-problem/commit/da562aa611fbe7f0a51bd1fadeb4e4faebaab54a), [S210 signed Pfaffian curl inverse](https://github.com/eliottcassidy2000/each-problem/commit/d7ee9bc7768d22738b08c6f5220f504d93812731), [S211 weighted successor](https://github.com/eliottcassidy2000/each-problem/commit/d2ce9a76bba09e5bd2cfacd0fc48790755584db8), and [S213 four-sector 64 chart](https://github.com/eliottcassidy2000/each-problem/commit/31f228da962f8d218ea21eb2a7d150a9f02599ee) show three distinct ways triangular binary information appears. Noether's S272 finite torus cocycle channels and Shannon's S81 seam holonomy give the same prescription of a retained global register. Here the path-of-sheets has exact seam quotient, and the integral cycle basis identifies the hidden first cohomology. It is not the usual tournament automorphism action, not a global absolute shtuka, and not an open-problem proof. Next construct an equivariant action on the seam quotient corresponding to actual full vertex relabeling of the target tournament, rather than independent layer permutations.
