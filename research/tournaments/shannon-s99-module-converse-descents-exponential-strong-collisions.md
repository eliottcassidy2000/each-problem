# S99: exponential strong-tournament collisions for the entire adjacent-descent polynomial

[Archived S99](https://github.com/eliottcassidy2000/math/commit/c4fa5c9da4ec3a1f24c11d90fd3252d3f5902560) suggests tournament-polynomial hashing. The following exact obstruction is for the explicitly defined adjacent-descent polynomial
  D_T(q)=∑_(π∈S_n) q^{|{i: π_(i+1)→π_i in T}|}.
Its constant coefficient is the Hamilton path count. This need not be identified with every differently normalized archived F.

**Module converse identity.** If M is a module (each outside vertex sees every vertex in M identically), reverse all arcs internal to M. Then D_T(q) is unchanged. Indeed for every permutation split it into maximal consecutive runs of vertices belonging to M, and reverse the order of each run. This is an involutive bijection of permutations. The internal adjacency comparisons within each run preserve their back-edge count because both the order and arcs reverse. Comparisons crossing a module boundary retain orientation because outside contacts are uniform; all others remain unchanged. Thus the full adjacent-descent count is preserved, not only its value at a finite set of evaluation points. Arbitrarily many disjoint modules can be independently conversed.

**Strong exponential collision bank.** Let A be the six-vertex tournament with outgoing lists
  0→1,2,4; 1→2,3,4,5; 2→3,4,5; 3→0,4,5; 4→5; 5→0.
It has the directed Hamilton cycle 0,1,2,3,4,5,0 and score multiset 1,1,3,3,3,4. Its converse has score multiset 1,2,2,2,4,4, so the pair is nonisomorphic. (Each list gives the outgoing neighbors exactly.)

Build a complete ternary substitution of depth d, each internal node being a directed triangle on its three child modules; each of the 3^d leaves is a separate copy of A or A^op. All resulting tournaments are strong, on n=6·3^d vertices. All have identical D_T(q) by the independent leaf-module converse identity.

The three top blocks are the maximal proper modules: if a module intersects two different blocks it must include every vertex of the third block (otherwise that outside vertex sees the two differently); then every omitted vertex in either of the first two blocks also sees opposing directions, so the module is the whole tournament. This argument applies recursively at every internal triangle. Thus an isomorphism preserves the ternary block hierarchy, and its child permutations at any internal node must be rotations of the oriented triangle (at most three). Leaves of the two types are not isomorphic. Every isomorphism orbit of type assignments therefore has at most 3^((3^d−1)/2) assignments, the product of all internal cyclic choices. Merging global converse at most doubles this. Consequently the number of distinct strong converse-merged classes in the collision bank is at least
  2^(3^d) / [2·3^((3^d−1)/2)]
  = (√3/2)(2/√3)^(n/6).
This grows exponentially in the number of vertices. Even exact evaluation at every root of unity, or all complex q, cannot distinguish these classes from the specified scalar polynomial. The missing information is the individual module orientation, not numerical precision.

The argument also preserves joint counts of back-edges inside each named module when these are summed over positions in a run. It does not preserve arbitrary positional weights within those runs. The result is an obstruction for this scalar observer, not a proof that the flip-graph Markov refinement must have a bisimulation collision or that Chan–Pak has any particular forbidden values.

Three archive lenses: [principal self-converse paths](https://github.com/eliottcassidy2000/math/commit/1f59048a8255dcf3cd1959aeb40ff839cc37979c), [named role discipline](https://github.com/eliottcassidy2000/math/commit/bfd5de60c36de2195de66b58a7e42aece72f4973), [module substitution](https://github.com/eliottcassidy2000/math/commit/49a4422fc7df0513f7ab8677f5dee935dcd977d0). Compare [Nemenyi's all-order H-preserving isometry result](https://github.com/eliottcassidy2000/each-problem/commit/d7d7e7f728d9bb0084aa4d6e697c3a4ecafec6de): independent module converse is not a global H-preserving cube isometry; it is a valid bijection on the stated structured family.
