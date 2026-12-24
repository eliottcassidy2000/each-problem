# Exact higher-homology inclusion test with a common forbidden-face register
Archive pass opus:2026-03-09:S52. [Historical relative degree-three analysis](https://github.com/eliottcassidy2000/math/commit/f22f76c31092bfbf790d177a1c96917ef4ba75c6).

Let U be an induced deletion card of T and use the regular path complex over a field. In degree j+1 write D=[J;K] for the full alternating boundary matrix on allowed words of T, with forbidden rows J above allowed rows K. Let Z be any matrix whose columns form a basis of the literal card cycle space Z_j(U), embedded in the allowed rows of T. It can be computed as the kernel of the full degree-j boundary on the card's allowed words, without first computing a basis of its Ω module. Extend Z by zero in the forbidden rows. Then the exact homology inclusion rank is
`rank[ D | (0;Z) ] − rank D.`
Indeed the intersection of im D with the allowed row subspace equals its true boundary space: if D x has forbidden part zero then x∈ker J. Adding the embedded card cycles does not change the projection to the forbidden rows. Thus the rank increment is precisely the dimension of the card-cycle image modulo true parent boundaries. This approach works with a shared row indexing, including nonsimple regular words, and needs no compatible nullspace bases or rank comparison between unrelated matrices.

The long exact sequence now gives the fully general field formula
`β_j(T,U) = β_j(T) − rank i_j + β_(j−1)(U) − rank i_(j−1).`
So the archived simplification for j=3 needs vanishing of the degree-two *kernel of inclusion*, not a rank guess at degree three. Vanishing of H₂(U) is sufficient but has to be independently justified. In degree two, the final term is already resolved by the integral anchor decoder; it can be nonzero even on strong parents. In particular proving the relative group has rank ≤1 after finding a card where both i₃ and this kernel vanish is equivalent to the desired absolute bound, not an independent induction step.

This is a literal test for future rare-card claims. It combines the full forbidden projection of S44 with the stacked-boundary calculation from Kind-Pasteur s48, retains the actual inclusion rather than just the two Betti ranks, and makes explicit which smaller-degree assertion or input is still needed. It does not settle the general third Betti bound.
