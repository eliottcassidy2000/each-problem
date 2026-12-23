# March 5 S8: the even–odd split is a separate all-order identity

[Historical split lemma](https://github.com/eliottcassidy2000/math/blob/07c506440b9c28811ba7d2f4b4dc690181c5220d/03-artifacts/drafts/even-odd-split-lemma.md) corrects the claim that the alternating cancellation alone proves the odd-cycle formula. It has a short independent proof, by transporting the endpoint reversal identity from S328.

Use commuting variables x_a with x_a²=0 for each vertex in the core V−{i,j}. A subset generating function multiplies by disjoint-set convolution. Write H(x) for the unrooted path count series (empty coefficient one), R_v(x) for rooted-start paths with root v and other vertices in the core, and L_v(x) for the rooted-end series. The signed endpoint identity is

    L_v(x) = R_v(−x) H(x).

For completeness let G be the core adjacency, X=diag(x_a), e the all-ones column, and a the indicator column for out-neighbors of v. Then R_v(−x)=1−aᵀ X(I+GX)^−1e. In any term left-multiplied by X, using G+Gᵀ=eeᵀ−I allows I+GX to be replaced by I−GᵀX+eeᵀX: corrections with the removed X vanish because X²=0 and all intervening transitions end in X. The rank-one inverse gives denominator 1+eᵀX(I−GᵀX)^−1e=H, since reversing a path preserves its support and swaps the adjacency with its transpose. Transposing the remaining numerator turns it into the sum for paths whose endpoint beats v. This proves the identity over the integers, with no assumption about odd-cycle packings.

Now L_j(−x)R_i(x)=R_j(x)H(−x)R_i(x)=L_i(−x)R_j(x). Taking the coefficient of the full core monomial is exactly the signed sum in the historical S8 note; taking any smaller subset gives the same cancellation locally on that induced core. This is strictly a statement about the parity of the split into path slots; it does not identify the odd part with a cycle-through-the-seam contribution. The extra marked endpoint reads kept by S328 are precisely what the scalar even–odd average forgets.
