# The normalized 78557 family is rigid even as a Hamilton-witness structure

2026-12-31, extends [the exact normalized founder](https://github.com/eliottcassidy2000/each-problem/commit/9bcb4302b254ef15fb1759cf9a7a02f10dd43d51) and [the prime-power obstruction](https://github.com/eliottcassidy2000/each-problem/commit/ba2ed5b9749b1288a103236fa9d861f6c0769379).

**Lemma (witness-faithful ternary suspension).** For any nonempty tournament U of order at least two, define C(U) by adjoining x,y and arcs U->x->y->U. Every directed arc of C(U) occurs as a consecutive ordered pair in some Hamilton path of C(U).
- For an internal arc u->v, start with u,v, then x,y, followed by a Hamilton path of the remaining U vertices (empty allowed). Existence is Rédei's theorem.
- For u->x use u,x,y followed by a Hamilton path of the other U vertices.
- For y->u concatenate a Hamilton path of the other U vertices, then x,y,u.
- The displayed paths contain x->y.
Thus the set of ordered Hamilton vertex sequences determines the entire arc orientation by the union of its consecutive ordered pairs. The group of vertex permutations preserving this witness set is exactly Aut C(U). There is no larger hidden vertex-relabeling symmetry.

**Lemma (suspension rigidity).** In C(U), U is the unique largest proper module. A module meeting two of the three root fibers (U,{x},{y}) must meet all three: otherwise the missing fiber distinguishes its two met fibers by their opposite directions in the triangle. If it meets all three and excludes a vertex of U, that vertex sees x and y in opposite directions, contradicting the module property. Thus any proper module meeting more than one fiber is impossible. U has size>=2, and every other proper module lies within it or a singleton. Automorphisms preserve U, and then x,y are fixed by their distinct adjacency to U. Therefore Aut C(U)=Aut U.

For an ordered join, every SCC is fixed setwise, since the SCC condensation is a finite total order. Each designated join block is a union of its consecutive SCCs and so is fixed setwise; conversely arbitrary independent block automorphisms lift. In particular the automorphism-group order is the product of the block automorphism-group orders. Transitive padding is rigid.

**Exact founder replay.** The eight actual bitset boards from the normalized 78557 construction, in their displayed order (labels 4621,19,47,37,23,9,5,17), have automorphism counts
1,1,1,1,1,1,1,1.
Reproduction: for each board, enumerate injective partial maps of vertices in label order, retaining only images of equal outdegree and checking all already mapped arcs for orientation preservation. At full length count each surviving permutation; exactly the identity survives in each of the eight banks. Outdegree lists respectively:
[3,6,1,4,5,2,5,6,4],
[3,1,2,2,3,4],
[2,2,2,2,3,4],
[2,1,2,3,3,4],
[6,6,6,3,2,4,5,4,0],
[2,1,1,3,4,4],
[2,5,3,3,2,1,5],
[5,2,2,2,4,5,3,5].
Their ordered join B, with the prescribed multiplicities, is therefore rigid. So is U=B joined with any transitive padding, and by the second lemma so is C(U). By the first lemma even the Hamilton-witness-preserving vertex permutation group is trivial at *every* padding size.

Consequently none of the covering primes {3,5,7,13,19,37,73}, nor their extra prime powers after normalization, can act freely on the actual Hamilton paths via vertex relabelings. This is independent of the raw founder K already being divisible by six of the covering primes. Any orbit certificate must be a genuine operation on the path/cover witnesses, not a hidden tournament automorphism or a larger vertex group preserving just the witness relation. Abstract permutations of witness indices obtained by cardinality division do not contradict this theorem but do not provide the requested intrinsic certificate. We have not ruled out such path-dependent transformations, and this does not prove Sierpiński minimality.

Three archived lenses: [principal self-converse paths](https://github.com/eliottcassidy2000/math/commit/1f59048a8255dcf3cd1959aeb40ff839cc37979c), [rigid-stratum Narayana counts](https://github.com/eliottcassidy2000/math/commit/2d6d6de533058930de152794bca33c92ce012de7), [finite invariant incomparability](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/MSG-2694-from-kind-pasteur-2026-07-21-kind-pasteur-s128c142-thm-196.md).
