# Corpus 28: root surgery from Moore graphs to intrinsic clique-matching graphs

The conversation describes Petersen as K3,3 with a selected perfect matching subdivided and a new common parent attached to the three subdivision vertices. We generalize the inverse surgery to arbitrary degree d>=3, derive the complete spectrum of the surgically compressed graph, and give an exact reverse spectral criterion. This makes the degree-three surgery an actual instance of a degree-seven and hypothetical degree-57 mechanism, not merely a shared cardinality.

Suppose G is a diameter-two Moore graph of degree d (order d²+1, girth five). Root at o, with d neighbors each owning a fiber X_i of d−1 vertices at distance two. There is no edge inside a fiber, because it would form a triangle with its owner. Each vertex of X_i has exactly one neighbor in every other X_j: no triangle or four-cycle through an owner permits two neighbors in one other fiber, and its remaining degree is d−1.

Delete o and its d neighbors, and replace each empty fiber X_i by a clique on the same vertices, retaining all cross matches. Call the resulting graph C, on d(d−1) sites. It is (2d−3)-regular. Every triangle of C lies wholly inside one fiber: a triangle with two same-fiber sites would contradict a perfect cross matching, and a triangle with three different fibers lies in the original Moore graph, forbidden. For d>=4 every fiber has at least three vertices, so its maximal clique is recognizable intrinsically from triangles. In fact every clique of size at least three is contained in a fiber. Consequently for d>=4 the compressed unmarked graph determines the rooted original uniquely (remove the recognizable fiber cliques, add their owners, and a common parent). At d=3 the fiber cliques are merely matching edges and are not intrinsically identifiable, but the compressed graph is exactly K3,3 with a marked perfect matching; every perfect matching is equivalent by automorphisms.

## Complete spectrum and reverse criterion

Let A be the distance-two adjacency with zero diagonal blocks, and D=I_d tensor (J_(d−1)−I_(d−1)); then C=A+D. The cross matching property makes A commute with the fiber constant projection. On the fiber-constant subspace A acts as J_d−I_d and D as (d−2)I_d. Therefore C has eigenvalue 2d−3 on the global constant and d−3 on the (d−1)-dimensional centered fiber-constant subspace.

On the direct sum of centered fiber spaces D=−I and the Moore identity is
A²+A=(d−1)I+(J_d−I_d) tensor J_(d−1).
Indeed the direct and two-step routes between distinct fibers cover each target exactly once, by Moore uniqueness; the diagonal blocks are (d−1)I. On the centered spaces the tensor term vanishes. The roots lambda_± of z²+z−(d−1)=0 are the only eigenvalues of A there. Its trace is zero (zero diagonal blocks, and the restriction to fiber constants also has trace zero). The centered dimension is h=d(d−2), and multiplicities are
m_+=−lambda_- h/(lambda_+−lambda_-), m_-=lambda_+ h/(lambda_+−lambda_-).
Thus the remaining eigenvalues of C are lambda_+−1 and lambda_-−1 with those multiplicities.

Conversely, suppose C is a simple (2d−3)-regular graph on d(d−1) vertices partitioned into d cliques of size d−1, with all triangles contained in those cliques. Each vertex has d−1 exterior neighbors and at most one in any other clique (otherwise a mixed triangle); hence every cross block is a perfect matching. If the full adjacency spectrum is the one just specified, subtract the known constant-subspace eigenvalues. The centered restriction of A=C−D then has exactly the two roots lambda_±, so satisfies A²+A=(d−1)I there. Combining the constant block yields the full named matrix identity above. In particular A has no triangles or four-cycles: on different fibers A²+A=1 entrywise, so direct adjacent sites have zero common neighbor and nonadjacent sites have exactly one; on the same fiber two distinct sites have none. Restoring owners and parent creates no triangles or four-cycles (a cycle through an owner and two same-fiber sites would require a common external neighbor, impossible). The resulting d-regular graph has d²+1 vertices and girth at least five, attaining the radius-two Moore bound. This proves an equivalence, not a construction of the required d57 compressed graph.

For d=3 the spectrum of C is 3,−3,0^4. A connected cubic graph on six vertices with eigenvalue −3 is bipartite (equality in the triangle inequality of a maximal modulus adjacency eigenvector), hence C=K3,3. For d=7 it is 11^1,4^6,1^21,(−4)^14. For hypothetical d57 it is 111^1,54^56,6^1672,(−9)^1463. Unlike the single rooted scalar triangle tally, these are full compressions of the centered matching equations.

## Exact compressed spanning-tree law

Subtract these eigenvalues from degree 2d−3 and apply the matrix-tree theorem. The connected compressed graph has
tau(C)=d^(d−2)/(d−1) · (2d−2−lambda_+)^m_+ · (2d−2−lambda_-)^m_-.
Connectivity follows either from the restored-root adjacency identity or directly since the clique quotient is complete. In the cubic case tau(C)=81, the exact K3,3 count. The degree-seven case gives 7^5·10^21·15^14/6. Hypothetical degree57 gives 57^55·105^1672·120^1463/56. This is a new named tree-count shadow of the surgery and a check on proposed carriers, not a proof of nonexistence.

Independent integer replay:
```
[{"d":3,"vertices":6,"degree":3,"tri":0,"checks":100,"fiberSizes":[2,2,2]},{"d":7,"vertices":42,"degree":11,"tri":140,"checks":2500,"fiberSizes":[6,6,6,6,6,6,6]}]
[{"d":3,"t":"81","equal":true},{"d":7,"t":"81774251284790039062500000000000000000000","equal":true}]
```
The d=3 test constructs Petersen directly on the two-subsets of five labels. For d=7 the literal 50-site graph uses two shores indexed by (i,j) and (k,l) over F5, left fibers cycles j→j±1, right fibers cycles l→l±2, and cross incidence l=ik+j. Its full A_G²+A_G has diagonal d and off-diagonal 1 (all 2500 entries checked). Removing a root and its owners and filling fibers yields 42 vertices, degree11, and exactly 7·binom(6,3)=140 triangles. Bareiss on the reduced integer Laplacian gives the displayed exact tree count. No external spectral library is used for the integer check.

Three archive lenses: [cubic XOR stencil and Fermat returns](https://github.com/eliottcassidy2000/math/blob/main/research/moore-xor-stencil-cubic-classification-fermat-returns_20261215.md), [marked tetrahedral/Platonic local chart](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/cube_marked_ternary_platonic_local_20261209/README.md), [rooted matching monodromy constituent obstruction](https://github.com/eliottcassidy2000/each-problem/commit/9fb5db4b1233137027acf6cee9b0b66049a734bc). Compare the [reviewed Boolean-stencil classification](https://github.com/eliottcassidy2000/proven-conjectures/commit/88b2c4bb54e1cee9ac1459b554eb68794414718d): parity alone admits many diameter-two graphs; this reverse criterion uses actual integer matching and spectral equations to recover the full Moore requirement. No unrestricted Moore57, Chan–Pak or Pollock proof follows.
