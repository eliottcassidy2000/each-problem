# Absolute H2 vanishes on cyclic compositions with a singleton slot

Archive [Opus S49 proof v2](https://github.com/eliottcassidy2000/math/blob/7a67388a3d1f75968e9a58b73220ebe8f01bc294/05-knowledge/beta2_zero_proof_v2.md) gives an induction conditional on the sum of relative H2 ranks. Here one unlimited positive-H1 subclass closes unconditionally.

**Theorem.** For arbitrary nonempty tournaments A,B, let T=A→v→B→A with the other two slots A,B carrying arbitrary internal tournaments. Then H2(T;Z)=0 in the distinct-vertex path convention. This covers the entire first and second giant-module rare-event shells, without any assumption on the internal homology of A,B.

Proof. The earlier [cyclic-apex filling](https://github.com/eliottcassidy2000/each-problem/commit/0e02a26918893e535f2e18403dd4edc86b222695) proves H2(T,T-v;Z)=0. It suffices by exactness to show H2(T-v)=0. But T-v is the ordinal join B→A, and any directed path has a unique B-run followed by an A-run (one may be empty). In the augmented complexes let degree −1 be the free rank-one empty word. The join has the suspended tensor decomposition

    Ω_k(B→A) = ⊕_{i+j+1=k} Ω_i(B) ⊗ Ω_j(A).

For clarity, at the allowed-path level this is the direct split by run length. A forbidden deletion face in a nonempty B-run can arise only from a forbidden deletion inside B: deleting inside A leaves the B-run allowed. The symmetric statement holds for a forbidden A-run. Thus within a summand the conditions are ker(J_B⊗I)∩ker(I⊗J_A)=ker J_B⊗ker J_A. The kernels of integer matrices are free direct summands of their source free lattices, which justifies the tensor intersection over Z. No forbidden constraints mix the two possible run-length sources since a forbidden run identifies its source side. Ordinary signed deletion gives the standard suspended tensor differential, including empty-run faces.

Both tournaments are nonempty, with augmented homology zero in degrees −1 and 0, since their underlying 1-skeletons are connected. The Künneth short exact sequence for their free augmented chain complexes shows that the shifted tensor has no reduced homology through degree 2: a nonzero tensor contribution requires i,j≥1, so join degree i+j+1≥3; Tor terms occur still later. Thus H2(B→A)=0. The relative exact sequence finishes the proof.

The same argument applies over every field. It does not force H3 or higher degrees to vanish: a join of two H1-positive child tournaments may have a primitive degree-three product. It is also independent of the child sizes and of their own H2.

## Implication for rare-event census

The [first two positive H1 shells](https://github.com/eliottcassidy2000/each-problem/commit/add234e6e8f11d64ff24ea956a85961fd3db884a) have block sizes (n−2,1,1) and (n−3,2,1); all therefore satisfy absolute H2=0 exactly. In the [third shell](https://github.com/eliottcassidy2000/each-problem/commit/a3e2c66d6f6accf05101bd0bd56356da5546237b) the (n−4,3,1) type also satisfies it, while this proof does not handle (n−4,2,2) or the genuine five-slot prime quotient. Conditional on nonzero H1 in a uniform random tournament, the probability that this restricted proof does not certify H2=0 is at most asymptotically the latter two third-shell contributions divided by the leading H1 probability: O(n² 4^{−n}).

This provides structurally certified coverage rather than the circular claim that a positive deletion indicator alone forces absolute vanishing. In general, if H2(T-v)=0, the LES gives dim H2(T,T-v)=dim H2(T)+dim ker(H1(T-v)→H1(T)) over a field. Thus an upper bound on bad H1 deletions alone is insufficient without injectivity or the missing degree-two bound. The next genuine hurdle is the cyclic composition with *no* singleton or a prime quotient of five or more sites.
