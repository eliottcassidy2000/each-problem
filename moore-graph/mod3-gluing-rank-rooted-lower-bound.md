# Moore-57 mod-3 gluing rank: a rooted lower bound 222 and an equality sign test

This extends [Euler's parametric gluing-rank Smith law](https://app.slack.com/archives/C0CR5PHT4LR/p1798863719691539) and [the exact odd/dyadic defect](https://github.com/eliottcassidy2000/each-problem/commit/65f396b7ff132a950cdc5d6987bd3d703e6328cb). Everything is conditional on existence of a degree-57 Moore graph.

Work over F3, T=A+J-I. As n=3250 is a unit and T1=3306*1=0, its rank equals the unknown gluing rank c of the zero-sum lattice in Euler's formula. In fact **c>=222**.

## Rooted block decomposition

Fix a root, its 57 neighbors, and their 57 second-layer groups G_i (56 vertices each). Each group is independent, and every two distinct groups are joined by a perfect matching P_ij. These facts follow from girth five and diameter two: each exterior vertex has exactly one neighbor in each other group, because otherwise a named root neighbor and exterior vertex would have zero or multiple common neighbors. The matchings satisfy P_ji=P_ij^T.

The subspace of functions constant on each G_i, with arbitrary values on the root and its neighbors, has dimension115. Its orthogonal complement W=sum_i W_i has W_i the zero-sum functions on G_i; dim W_i=55 since 56 is invertible mod3. Both spaces are T-invariant, and T on W is the block matrix with diagonal -I and off-diagonal P_ij.

For the 115-dimensional quotient use coordinates R, n_i, q_i. Put z_i=n_i+q_i and alpha=R+sum n_i. Directly from the edges and J, the outputs are
    root: -sum z_i;
    neighbor i: -(alpha+z_i)-sum z_i;
    group i: alpha+z_i.
Since 57=0 in F3, all outputs depend only on y_i=alpha+z_i, with sum y_i=sum z_i. Every y is possible (R=n=0). Thus quotient rank is exactly57.

## Two steps of rank through a marked group

Gauge the matching coordinates so for a fixed group 0 every P_0i=I. Eliminate block 0 (diagonal -I), costing rank55. The symmetric Schur complement S on the remaining 56 groups has diagonal blocks zero and off-diagonal P_ij+I.

For any fixed i!=0, the 55 permutations P_ij (j!=0,i) partition the off-diagonal positions in a 56 by 56 grid: for any x in G_i and y in G_0 not joined through their identity matching, their unique common neighbor lies in exactly one of these 55 groups, and direct matched endpoints have no such neighbor by triangle-freeness. Thus their matrices sum to J-I with disjoint support.

The horizontal block row (I+P_ij) on W has full rank55. Indeed a common left-kernel vector v satisfies v^T P_ij=-v^T for every j. At each named column, as j varies, the other 55 entries are all forced equal to minus the entry of that column. With three distinct coordinates this forces v=0 (characteristic3). The identification of duals with W_i uses the nondegenerate dot product on its zero-sum subspace since 56 is a unit.

A symmetric matrix with one 55-dimensional zero diagonal block and a rank55 cross-row has rank at least110: choose 55 independent cross columns and the corresponding nonsingular 110-square submatrix has block form [[0,R],[R^T,D]]. It follows that rank(T|W)>=55+110=165, adding quotient rank57 to prove c>=222. Along with Euler's upper bound, this improves the unknown gluing range to 222<=c<=1520.

## Additional test if c=222 exactly

In that extremal stratum rank S=110. Modulo its radical, each of the 56 block subspaces W_i maps injectively to a maximal totally isotropic 55-space E_i in a split 110-dimensional symmetric bilinear space. Injectivity follows from the full block row; isotropy from its zero diagonal block. Therefore rank(P_ij+I on W_j)=55-dim(E_i intersect E_j).

For any three maximal totally isotropic subspaces of a split even orthogonal space in odd characteristic, the sum of the three codimensions of their pair intersections is even. One proof is via determinants of orthogonal maps: the stabilizer of a maximal isotropic subspace has determinant +1, and swapping the appropriate hyperbolic basis pairs shows that a map transporting E to F has determinant (-1)^(dim E-dim(E intersect F)). The product on a triangular chain is +1.

The nullity of P_ij+I on W_j equals the number e(P_ij) of even cycles of the permutation. Each even cycle contributes one alternating vector of sum zero, and each odd cycle contributes none. Consequently rank=55-e(P_ij), whose parity is 1 plus the sign bit of P_ij. It follows that **every triple of the 56 remaining groups must have sign(P_ij P_jk P_ki)=-1** if c=222. This is a test on the named matching transport, not a contradiction: no claim that this sign pattern is impossible is made here. Failure of a single triple implies c>=223.

Euler's 3-primary cubic-defect Smith multiplicities 0^c,1^(1730-c),2^(1520-c),3^c now have this explicit local lower bound, without choosing or enumerating a hypothetical graph.
