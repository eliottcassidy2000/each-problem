# Addendum to S107c: the full named Hamilton deck is exactly the three-card clan class

The question at the end of transfer 582 a24861f2b1337452f193f76347eb2b483790756f has a classical answer. Boussaïri–Ille–Lopez–Thomassé, The C3-structure of the tournaments, Discrete Mathematics 277 (2004), DOI https://doi.org/10.1016/S0012-365X(03)00244-9, prove that equal named cyclic triples characterize tournaments related by a sequence of clan reversals; see the restatement as Theorem 2.1 in https://arxiv.org/pdf/2105.02715 (the adjacency 3-principal-minor formulation). They prove in particular that an indecomposable tournament is determined by its directed-triangle supports up to converse. We use this known theorem, not assert a new reconstruction theorem of their authorship.

Combine it with the path-run involution from transfer 582. For any two tournaments on the same labeled vertex set, the following are equivalent:
1. The entire named induced H deck is equal.
2. The named three-vertex H cards are equal MODULO FOUR, since they are precisely 1 for transitive triple and 3 for cyclic triple.
3. They have exactly the same named cyclic triples.
4. A finite sequence of clan reversals connects them.
5. Every induced subset has exactly the same path-cover polynomial P_T(q), for all q.
6. Every induced subset has exactly the same forward polynomial F_T(z)=sum over all permutations z^(number of forward adjacent arcs).
7. Every named support has exactly the same number of directed simple cycles (all lengths, even as well as odd).

Proof: (1)->(2)->(3) immediate; (3)<->(4) is the cited theorem. For (4)->(5), reverse each maximal run in the reversed clan separately within each path of an ordered cover; the endpoints have unchanged external contacts. Then q=1 gives (1). For (4)->(6), the identical run reversal on arbitrary permutations (whether or not directed) is an involution preserving the number of forward adjacent arcs: within a run, adjacency orientation and order BOTH reverse; at cross contacts clan uniformity preserves forward status. Fully inside clan simply reverse the entire permutation. Evaluate at z=0 (or take the highest degree coefficient) for (6)->(1); the all-backwards permutations are reversals of Hamilton paths. For (4)->(7), do the same on cyclic maximal runs of each directed simple cycle crossing the module, or reverse an entirely internal cycle; preserves support. The length-three counts give (7)->(3).

Thus the full H deck, full P deck, full forward-polynomial deck, and all-length cycle multiplicities contain precisely the SAME clan-invariant information as the three-card two-bit read. Modulo 2 alone is useless (all H cards odd). The shuffle of labels in linear clan nodes is allowed; the reversal at an indecomposable root gives only the global converse. In particular the exponential module construction of transfer 582 is a genuine blind spot, not an exception to the classical clan theorem. No prime non-module counterexample exists, and the open question is now closed by a known source plus our direct invariance argument. This does NOT imply that three-card counts determine induced isomorphism classes, actual labeled orientations, scores, or a unique Hamilton path.

Archive bridges: 3132a13d09760cf6fc5222ea23522a13c1e824f2 (outdegree vs inclusion), 19cc0b0fe0d6d50f6c9052b61f969e1fb740b4c1 (parity eigenspaces), 731b1f75b71ae0d398f06a2d234db88d76788871 (literal boundary).
