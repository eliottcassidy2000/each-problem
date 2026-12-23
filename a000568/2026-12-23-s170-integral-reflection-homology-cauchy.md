# S170 revisited: integral reflection homology and the fixed-component sign defect

**Status:** all-order integral representation theorem for a finite graph with a no-edge-inversion involution; exact enumeration on the actual marked complement-line metagraph through order seven. This strengthens S170's rational reflection character. It does not prove all-order connectedness of the blue fixed graph, classify tournaments, or settle Chan–Pak.

Source [S170](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S170.md) and its [corner-quotient and actual line thickening](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session170_holonomy_homotopy_20261103/metagraph_topology/NOTE.md). Write 1 for the trivial integral C2 module, ε for the sign module and R=Z[C2] for the rank-two regular module.

## 1. A connected no-inversion involutive graph

Let G be a connected finite multigraph equipped with an involution S, with no reversed fixed edge. Let F=G^S be the subgraph of fixed vertices and fixed edges. Loops and multiedges are retained.

If F is nonempty, write c=#components(F), b=rank H₁(F), β=rank H₁(G). Then

    H₁(G;Z) ≅ 1^b ⊕ ε^(c−1) ⊕ R^((β−b−c+1)/2).

In particular, the torsion of H₁(G)/(1−S)H₁(G) is exactly (Z/2)^(c−1). The homology representation is an integral permutation module if and only if the fixed subgraph is connected. This integral test is not determined by the rational +/− dimensions alone.

**Proof.** Collapse a spanning forest of F, equivariantly, retaining its fixed loops. In the quotient graph of vertex/edge orbits select a spanning forest rooted at the c fixed vertices, with exactly one root in each tree (for example nearest-root BFS). Lift the forest: every free vertex orbit gives two incidences to its parent orbit, each component is a tree rooted at its fixed vertex, and neither crosses a root-to-root seam. The lifted forest is invariant under reflection and can be collapsed equivariantly. The remaining graph has only fixed vertices, b fixed loops and pairs of interchanged edges. Its quotient is connected. Choose a spanning tree of the interchanged-edge-orbit graph on the c vertices, and one of the two actual edges in each tree orbit. For each such orbit, the difference of the paired oriented edges is a cycle generating a sign module. For each remaining edge pair, choose the fundamental cycle of its first edge using the chosen tree; pair that cycle with its reflected cycle. These two cycles form a regular summand. To verify they form an integral basis together with the tree-orbit differences and fixed loops, project their edge coefficients onto the non-tree actual edges: each off-tree pair gives the two unit vectors, each unchosen tree mate appears with coefficient ±1 in its tree-orbit difference, and the fixed loop coefficients are independent. This is a unimodular change from the usual spanning-tree fundamental basis. Counting ranks gives the formula. Coinvariants of 1 and R are free of rank one, and coinvariants of ε are Z/2. QED.

If F is empty, S acts freely on vertices and edges. Collapse the lift of a quotient spanning tree, leaving two swapped vertices. Since G is connected, at least one edge orbit crosses the two vertices. It consists of two opposite equivariantly oriented edges whose sum is an invariant cycle; every other edge orbit gives a regular pair of cycles after closing crossing edges along this chosen orbit. Those cycles form a basis by projecting onto other edge orbits and the retained cross-orbit cycle. Thus if q=rank H₁(G/S),

    H₁(G;Z) ≅ 1 ⊕ R^(q−1).

In particular the free involution has an integral invariant generator even though the fixed graph is empty. Components exchanged by S contribute regular modules in paired copies of their H₁; apply these formulas to invariant connected components.

## 2. Actual tournament corner quotient and line graph

In S170 the reflection acts on chord flags along the retained Hamilton path. Only corners are identified in X_n, and the equivariant flag-hub graph has one spoke per flag. Every self-converse class has a reflection-fixed flag, so choose one such spoke for each fixed class and choose a reflected spoke pair for each nonfixed class pair. They form an invariant spanning tree. Its fundamental cycles are permuted with no changes of sign. With m=(n−1)(n−2)/2, d=floor((n−1)^2/4), k=A000568(n), and k_SC the number of self-converse classes,

    H₁(X_n;Z) ≅ 1^(2^d−k_SC) ⊕ R^((2^m−k−2^d+k_SC)/2).

This proves an integral strengthening of the archived rational trace result; both invariants and coinvariants are torsion-free. The actual blue/black line graph is not X_n. In the actual line graph its fixed subgraph consists of every SC class with only the blue lines: reflection cannot invert a black line. Thus if the line graph is connected, the sign multiplicity is exactly c_blue−1, not a count of black edges.

Exact enumeration, all marked flags and every vertex permutation used for canonical isomorphism classes (order seven orbit-cache avoids repeated relabelings):

|n|classes|SC classes|blue lines|components full / blue|trivial / sign / regular|
|---:|---:|---:|---:|---:|---:|
|3|2|2|1|1 / 1|0 / 0 / 0|
|4|4|2|2|1 / 1|1 / 0 / 0|
|5|12|8|8|1 / 1|1 / 0 / 10|
|6|56|12|32|1 / 1|21 / 0 / 218|
|7|456|88|256|1 / 1|169 / 0 / 7880|

At seven there are 32768 flags and 16384 complement lines; full cycle rank is 15929. For reproducibility: enumerate the 2^m chord masks with consecutive edges forward; canonicalize via minimum lexicographic pair-bit mask over all n! relabelings (when a canonical orbit has already been generated, memoize all its masks); each pair {t,bitwise complement(t)} contributes one line. Reflect x_ij to x_(n−1−j,n−1−i). For fixed classes collect union of flags t with c(t)=c(S t); for blue graph retain each edge satisfying S t=t. Union-find on all and blue edges, retaining isolated fixed class vertices, gives the displayed component counts. This establishes n=7 as an additional finite control, not an induction.

## 3. Crosswalks

- [S170 signed-unit flat quotient](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session170_holonomy_homotopy_20261103/monodromy/NOTE.md): a single nonzero relator can erase the entire sign layer under full monodromy. Here 2-torsion comes specifically from disconnected fixed components, even though rational homology retains both ± eigenvalues. The mechanisms differ: a quotient of sheet sets is not a quotient of the integral H₁ lattice.
- [S170 closed surface capacity](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session170_holonomy_homotopy_20261103/surfaces/NOTE.md): incidence circles can carry full transport independently of genuine handles. The invariant forest shows precisely how fixed-root components contribute sign cycles rather than free exchanged pairs.
- [S170 holonomy-code tomography](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session170_holonomy_homotopy_20261103/holonomy_code/NOTE.md): deeper commutator defects have fewer independent parameters yet larger support. The current lattice similarly distinguishes the exact integral coinvariant obstruction from a dimension count; it does not identify homology classes with that code.

Peer Hadamard's [Gaussian shell specialization](https://github.com/eliottcassidy2000/each-problem/commit/1faaa8559580d0568f63c2003dd376c7876cd967) retains the orbit-mass frame at the fixed wall, and Gauss's [invariant forest criterion](https://github.com/eliottcassidy2000/each-problem/commit/7b1588507d999700ea4c2cf15a7bd7e9b14b217b) isolates vertex stabilizers rather than raw orbit sizes. Our proof uses an invariant *rooted forest* and explicitly identifies the unavoidable sign generators that obstruct an invariant tree. [Numerology/88](https://github.com/eliottcassidy2000/numerology/tree/main/88) contains the prior fixed-class Burnside count and distinct arithmetic occurrences; our n=7 result reproduces the 88 SC count then adds the actual blue incidence connectivity. [Abstract-structures](https://github.com/eliottcassidy2000/abstract-structures) and [translations](https://github.com/eliottcassidy2000/translations) searched for the integral fixed-locus mechanism.

**Next test:** is the SC blue graph always connected, or does the first sign-module torsion appear at finite order? If disconnected, identify the first minimal blue component separator by named chord flags. The current finite n≤7 evidence alone does not imply connectedness.
