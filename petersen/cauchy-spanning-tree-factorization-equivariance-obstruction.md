# The Petersen spanning-tree factorization cannot be S5-equivariant

The well-known counts τ(P)=2000=16·125=τ(K4)τ(K5) suggest a product bijection. There is a sharp obstruction retaining the natural five labels.

**Theorem.** There is no S5-equivariant bijection Tree(P) ≅ X × Tree(K5), with the usual action on P=KG(5,2) and K5, for *any* S5-set X of size 16. In particular none exists with X=Tree(K4), regardless of the choice of action on those trees.

**Proof.** Let g=(123) fixing 4,5. A g-invariant tree of K5 contains its fixed vertices 4 and 5 and the path between them must be fixed pointwise, hence their connecting edge. The three cyclically permuted vertices must all attach to 4 or all attach to 5: the only possible internal edge orbit on the triple creates a cycle, and selecting both external edge orbits also creates cycles. Hence |Tree(K5)^g|=2.

On P the vertex {4,5} is the unique fixed vertex. The three other orbits are A={12,23,13}, B={14,24,34}, C={15,25,35}. Root a fixed tree at {4,5}. Its unique parent at each nonroot vertex must commute with g. No parent goes to the same orbit, since iterating an equivariant parent map within an orbit creates a directed cycle. Similarly, any directed cycle of orbit-parents would cause a cycle in the finite vertex parent map. Conversely an acyclic orbit-parent assignment ending at the root, with independently chosen compatible parent images, determines a g-invariant spanning tree.

Only A is adjacent to the root, so the orbit A must choose the root. Each B vertex is adjacent to exactly one A vertex and two C vertices; each C vertex is adjacent to exactly one A vertex and two B vertices. The possibilities are B,C both going to A (1), B to A and C to B (2), or C to A and B to C (2). Thus |Tree(P)^g|=5. But on a diagonal product the fixed count is |X^g|·2, which is even. Contradiction.

Independent exact enumeration of all nine-edge subsets of the fifteen Petersen edges and all four-edge subsets of the ten K5 edges confirms counts (2000,5) and (125,2) for (all trees, g-fixed trees).

The factorization still holds numerically. It cannot be a product of S5-sets with the natural K5 action. An arbitrary non-equivariant bijection is trivial by cardinality; a meaningful replacement must discard or twist some of the five-label action. Equivalently the permutation character of the Petersen tree action is not a pointwise product of the standard K5 tree character with another integral permutation character.

Archive lenses: [divisor balance](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/collatz_mod6_20260917_divisor_balance_family.md), [five-return affine order-20](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/five_return_fermat_aliquot_20261208/README.md), [marked Gewirtz root action](https://github.com/eliottcassidy2000/math/blob/d741deb8ef853868d39e14bfce04fc7b38378658/research/moore57-double-gewirtz-stabilizer-orbits-rank-157.md). A peer's [exact connectivity-three proof](https://github.com/eliottcassidy2000/each-problem/commit/76c9d8c3b691310a43c614df93549bfb3e7abff5) is a related instance where a numerical coarse property does not resolve named deletion behavior.
