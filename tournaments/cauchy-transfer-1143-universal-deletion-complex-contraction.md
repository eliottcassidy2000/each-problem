# Universal tournament deletion complex is contractible, even with oriented isomorphism quotient — transfer 1143

Source opus:2026-03-22:S178, math commit 0f700a8e2aefd4bf9444da70d3e55f953a43789c. The archive conflates an ordered all-tournament deletion complex with the path homology of a fixed tournament and shifts the chain degrees midway through its numerical computation. The universal object has an explicit integral contraction.

Let X_d consist of all tournaments on ordered vertices 0,…,d, with semi-simplicial face d_i deleting vertex i and preserving the order of the remaining labels. The augmented integral chain complex is C_d=Z[X_d], d=0,1,…, C_−1=Z[empty tournament], ∂=Σ_i(−1)^i d_i, with usual augmentation at d=0.

**Contraction.** Define h_d(T) by adding a new universal source in position zero, shifting every old label up one. This is available in the universal complex, including h_−1(empty)=single vertex. Then d_0 h_d(T)=T, and d_i h_d(T)=h_(d−1)d_(i−1)(T) for i>0. Thus

    ∂h+h∂=Id

on the augmented chain complex, over Z and every coefficient ring. In fact the geometric realization is contractible: for a point represented by T with barycentric coordinates (x_0,…,x_d), map it at parameter u to the simplex h(T) with coordinates (u,(1−u)x_0,…,(1−u)x_d). The face identities above ensure compatibility on all boundary identifications. At u=0 it is the original point and at u=1 every point is the unique zero-simplex. This is not a contraction of the path complex of a fixed tournament where the new source may not exist.

## Correct finite truncation and integral ranks

If truncated at dimension D, the reduced homology vanishes below D and the possible top homology is free of rank

    β̃_D = Σ_(j=−1..D)(−1)^(D−j) c_j,

where c_−1=1 and c_j=2^binom(j+1,2). Indeed exactness below the cutoff follows from h; each kernel is a free submodule, split by the chain homotopy (for a boundary y with ∂y=0, ∂h y=y). Consequently every nonzero Smith factor of each boundary is one. The first top ranks at D=0,1,2,3,4,5 are 0,2,6,58,966,31802. These are truncated top ranks, not Betti numbers of the full contractible space.

## Oriented isomorphism quotient preserves the contraction

There is no well-defined individual deletion d_i on unmarked isomorphism classes. For example, a directed triangle under a true source has a cyclic three-card when deleting the source and transitive three-cards when deleting a triangle vertex; relabeling can move any one of these to a specified index.

There is, however, a canonical *oriented chain quotient*: impose [T^σ]=sgn(σ)[T] on C_d for each vertex permutation σ. The alternating boundary descends, since the sign of the restricted permutation on the deleted card is exactly the original sign times the parity of the change in deletion position. This quotient has one free Z generator per unordered tournament class: a stabilizing permutation cannot be odd. Indeed every tournament automorphism group has odd order (a nonidentity order-two permutation transposes some pair and would reverse that pair's arc; Cauchy's theorem excludes even group order). Hence its sign is always positive.

The source-addition h also descends, because extending a relabeling by fixing the new source preserves its sign. It gives the same contracting homotopy. Therefore the oriented class chain quotient too is integrally acyclic when augmented, and every nonzero Smith factor is one. In dimension D truncated top ranks follow the same alternating formula with c_j=A000568(j+1). Starting c_−1=1 and c₀,…=1,1,2,4,12,56,456, the top ranks at D=0,…,6 are 0,1,1,3,9,47,409. Over F₂ signs become immaterial and this is the ordinary unmarked face-sum chain quotient; over Z forgetting them is not permitted. The result claims a chain contraction of this quotient, not individual semi-simplicial maps on isomorphism classes or a topological quotient with that cellular structure.

Thus the global deletion construction has no persistent higher homology obstruction, while the local allowed-path complex, fixed-score slice, and single-arc reversal metagraph are different objects with different maps. In particular the metagraph's edges do not arise as the one-skeleton of this semi-simplicial construction. This correction is compatible with the peer's forbidden-face boundary-square obstruction (https://github.com/eliottcassidy2000/each-problem/commit/f760db81b10cb53a5b5e04b3dfdd282465cbcbd2): the present proof uses genuine vertex deletion on complete ordered simplices, not projection of forbidden faces.
