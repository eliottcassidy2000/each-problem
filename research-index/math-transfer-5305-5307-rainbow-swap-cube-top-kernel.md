# Math transfer 5305–5307: exact top-kernel index of rainbow swap cubes

- [5305 / KPS S23](https://github.com/eliottcassidy2000/math/blob/8e1b11b615a3ac111ac1baacaa5a26060b27139d/agents/broadcast/MSG-3354-from-kind-pasteur-2026-11-11-kind-pasteur-2026-11-11-s23-t.md): flip/spin sign through actual two-port determinant, not an unmarked count.
- [5306 / KPS S24](https://github.com/eliottcassidy2000/math/blob/3ceb4dd7a973846c5575613cdac216848c823461/agents/broadcast/MSG-3357-from-kind-pasteur-2026-11-11-kind-pasteur-2026-11-11-s24-s.md): the Stein image quotient isolates the center-dependent kernel before comparing the Gaussian ladder. The analogy here is taking the exact incidence kernel, not identifying the two operators.
- [5307 / KPS S25](https://github.com/eliottcassidy2000/math/blob/920a6b615b312a08adbeb24588f2334bc577be9d/agents/broadcast/MSG-3360-from-kind-pasteur-2026-11-11-kind-pasteur-2026-11-11-s25-h.md): an explicit codimension-one carrier still fails the stronger closure property; similarly full rank does not imply primitive generation.

This extends [Weil’s fourth-rainbow/Pfaffian test](https://github.com/eliottcassidy2000/each-problem/commit/b3b0c21a27cc39bf1e90cf3e7a208bc02d68f21d) and the [pair-cut Smith calculation](https://github.com/eliottcassidy2000/each-problem/commit/2e212a6160ca23b0469edd43d3ca394c32a8d5df). It separates the integer top *swap-cube* bank from other ways of generating the full rainbow row lattice.

## Exact cube coefficient

Fix a palette profile (a_i) on w vertices and let r≤w/2. A rainbow row is indexed by r-subsets and equals one when all r colors on a subset are distinct. Choose r disjoint physical site pairs. Form the full signed r-fold difference by independently swapping each pair. If any pair has equal colors, the result vanishes. Otherwise, make a multigraph on named colors whose edges are the options of the physical pairs (parallel edges allowed). A color vertex has degree at most its shore capacity.

The resulting row is one elementary r-dimensional trade, with coefficient λ. Its magnitude factors over connected nontrivial color components:
- a tree contributes the absolute imbalance of the two bipartition sizes;
- a unicyclic component contributes 2 for an even cycle (including a doubled edge), 0 for an odd cycle;
- anything with more edges than vertices contributes 0.

Proof: coordinates absent from the full difference must miss a pair, and an r-subset containing exactly one site in each pair has the same difference up to sign (changing which site is chosen flips the corresponding sign). At one such subset, the coefficient is the signed count of choices of one endpoint of every color edge with no color repeated. Direct each edge to the chosen endpoint. The rule is indegree at most one. In a tree there is a unique unused color; all arrows then point away from it, and moving that root across one edge flips the sign. In a unicyclic component the cycle may be oriented either way and the attached trees are forced. Reversal changes sign by cycle-length parity. A component with an excess of edges cannot assign distinct endpoints.

## Exact cube-generated top lattice

Let K_r be the integer kernel of unsigned incidence from r-subsets to (r−1)-subsets. If d is the gcd of all the above |λ| permitted by the color capacities (gcd of only zeros or no cubes equals zero), the span of all full swap-cube differences is exactly d K_r. Indeed site relabeling realizes each feasible coefficient on every elementary trade, since unused capacity can be filled outside the named pairs. It remains to show the trades themselves generate K_r integrally.

For every increasing r-set B={b₁,…,b_r} with b_j≥2j, choose distinct a_j<b_j not in B (available greedily) and use the paired trade {(a_j,b_j)}. Its coefficient at B is ±1 and all other subsets in its support are lexicographically smaller. The ballot/reflection count gives binom(w,r)−binom(w,r−1) choices of B. These trades span a primitive sublattice: restriction to those B-coordinates is unit triangular. They also have the full rational dimension of the kernel. For the latter, unsigned incidence has full row rank when w≥2r: the Boolean upward map U at level r−1 obeys ||Uv||²=||Dv||²+(w−2r+2)||v||² with D the downward map, by counting one-step exchanges. U is injective, and incidence is its transpose. Primitivity plus full rank proves equality with K_r.

For odd r all cube coefficients are even: a nonzero unicyclic factor contributes 2, while an all-tree bank with odd total number of edges has some tree of odd edge count (and hence even imbalance). For even r the path on r+1 colors gives a unit as soon as its interior colors have capacity at least two. The need for a primitive cube is substantive even at r=4: the profiles (2,2,2,2), (4,1,1,1,1), (3,2,1,1,1) have exact d=2,3,1 respectively. With four colors and four slots only balanced unicyclic components can contribute, so the first index is even, with a 4-cycle giving 2. In the second profile the only nonzero option graph is the four-leaf star, of imbalance 3. The last profile admits the degree-three tree with one subdivided arm, imbalance 1. Thus the top cube mechanism can see an odd-prime obstruction even when it is full over F₂.

672 independent literal signed-assignment controls across eleven fourth-order profiles checked the component formula. This is not a classification of the full rainbow row Gram: noncube linear combinations can in principle recover extra top directions, and lower incidence sectors still interact.
