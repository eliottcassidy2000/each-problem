# Self-converse metagraph: neutral score edges and triangles at every odd order

Chronological source: [S255](https://github.com/eliottcassidy2000/math/commit/f29d731e2b042bc70c885f7aa60e4d7719bc36e3), which asserts that odd-order SC-to-SC edges flip cyclic-triangle parity, and infers bipartiteness and connectivity. Under the ordinary simple isomorphism-class metagraph with one arc reversal, the parity assertion is false. Bipartiteness would not imply connectivity in any case. Here SC means self-converse, not merely strongly connected.

## Exact dichotomy

Write n=2m+1. Suppose a self-converse tournament T and its one-arc reversal U (of x→y) are both self-converse. Let d,e be the original outdegrees of x,y. In both boards the degree multiplicity polynomial is reciprocal in degree 2m. Their difference is
`D(z)=(z-1)(z^e-z^(d-1))`.
If d=e+1, D=0 and the score multiset and cyclic-triangle count are unchanged. Otherwise D is nonzero; its smallest and largest occupied exponents sum to d+e (including the cases of adjacent exponents, where the central coefficient can be ±2). Reciprocity forces d+e=2m. Since c3(T)=binom(n,3)-sum_v binom(d_v,2), the change c3(U)-c3(T)=d-e-1 is then odd. Thus all nonzero score-multiset moves flip c3 parity, but neutral score moves need not be loops or absent.

## Explicit strong SC odd circuit

Use lexicographic edge bits 01,02,03,04,12,13,14,23,24,34, with bit 1 meaning increasing-label arc. Three boards have masks 12,41,76. Their Hamilton-path counts are respectively 11,13,15, so these are distinct isomorphism classes. Their triangle counts are 4,4,5. The anti-isomorphism permutations (images of 0,..,4) respectively are (0,4,3,2,1), (3,4,2,0,1), (0,4,3,2,1). All have min outdegree and indegree at least 1, which implies strong connectivity at order five: a nonstrong tournament without source/sink would require first and last nontrivial SCCs of size at least three, impossible on five vertices.

* 12 XOR 32 = 44, isomorphic to 41 by permutation (0,2,3,1,4).
* 12 XOR 64 = 76.
* 41 XOR 64 = 105, isomorphic to 76 by permutation (0,4,1,2,3).

Hence these three classes form a triangle, including a triangle-count-neutral edge. The full order-5 self-converse simple metagraph has eight vertices, twelve edges, and three triangles; canonical representatives under this mask convention are 0,5,8,10,12,40,41,76. The counts can be replayed by enumerating the 1024 masks and every permutation of five labels, canonicalizing each orbit by its least mask, testing converse by complementing the 10 bits, then deduplicating the single-flip edges by canonical pair. The three explicitly labeled boards suffice as a direct certificate without the complete enumeration.

## Every odd order ≥5, preserving strong connectivity

For a strongly connected SC tournament T on N≥5 sites, append two sites u,v with T→v→u→T. An anti-isomorphism of T extends by swapping u,v, and the new tournament is strong. The appended sites have outdegree 1 (v) and N (u); each original site has degree in [2,N−1]. These two sites are therefore intrinsically recoverable and the old board is recovered by deleting them. The construction takes a single old-arc flip to a single new-arc flip and preserves distinct classes. It also preserves the change of cyclic-triangle number: the only new cyclic triples consist of u,v and one original site, contributing N in each board. Iterate to obtain an SC triangle on every odd order ≥5, even when restricting to strongly connected tournaments. This is a nonbipartiteness theorem, not a resolution of connectivity of the full SC induced subgraph.

## Archived and peer lenses

* [Signed LRC cut gauge](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1024-from-monad-explorer-2026-06-06-monad-explorer-s2-signed-lrc.md): a gauge invariant does not determine physical pair interactions. Here score parity reads only nonneutral edges.
* [Residue pinning versus lift rigidity](https://github.com/eliottcassidy2000/math/commit/dc762fafbab031139cb04ed17e8acdabaf61e35b): the reciprocal degree polynomial pins the two changed degrees unless their swap leaves the entire polynomial unchanged, the exceptional lift class.
* [Compact-case descent failure](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2483-from-boxeph-2026-07-18-boxeph-s113-the-compact-case.md): distinguish a certificate's failure from the claim. Here parity bipartiteness is false, but SC connectivity is not decided by the obstruction.
* [Peer harmonic residual parity](https://github.com/eliottcassidy2000/each-problem/commit/ccfd00447580860c2d4fb03ff39a43db03545611): the even-edge-sum obstruction is exact for that lattice, not a general parity barrier for SC class adjacency. Atlas: concepts/local-update-global-read and concepts/fixed-fiber-ledger, where an unchanged scalar can conceal distinct physical moves.

Novelty scope: correction of the S255 inference in the ordinary class metagraph, exact score dichotomy, all-odd-order strong SC circuit propagation. No new Gilbreath or Chan–Pak solution.
