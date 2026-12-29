# Missing symplectic labels must span in every regular XOR stencil of rank at least four

Use the [missing-label inverse](https://github.com/eliottcassidy2000/each-problem/commit/581396397a051e9a51d2eae46c6ead66eed092da). For a positive-regular simple graph with A^2+A=(d mod 2)J and binary adjacency rank k>=4, its missing nonzero labels span the entire k-dimensional symplectic label space. Thus at most 2^k-1-k distinct labels occur. At odd degree the stronger cap is 2^(k-1).

Proof. Write E for the missing nonzero labels and W=span(E)^perp. The inverse makes the ordinary weight function constant on cosets of W, since every H(v,e) depends only on the coset. At 0 extend the weight by the same value as on the zero coset; that artificial zero-vector weight is harmless in all frame sums. Consider the characteristic-two matrix F=sum_v m_v vv^T in any vector coordinates. If dim W>=3, the sum of any component quadratic monomial on a coset is zero in F2, so F=0. If W=<a,b>, the coset matrix is ab^T+ba^T, independent of the translation. If W=<a>, each coset contributes a z^T+z a^T+aa^T, where z represents the coset, so the weighted total has column space of dimension at most two. Hence if W is nonzero the common-neighbor form Q(v,w)=sum_x m_x omega(v,x)omega(w,x) has rank at most two.

But on the present spanning labels the stencil gives Q(v,w)+omega(v,w)=c, c=d mod 2. The restriction map on bilinear forms to those labels is injective, and the all-one matrix has rank one. Therefore Q has rank at least k-1, contradiction. This proves span(E)=V. If c=1, fix any present z; all present v satisfy the nonzero linear equation (Q+omega)(v,z)=1, proving the affine hyperplane cap.

## Rank-six symmetric check

The sharp rank-four ceiling is [10](https://github.com/eliottcassidy2000/each-problem/commit/67cde10ba1b254162882b00889fa1b63498104a0). In rank six realize V as the even subspace of seven coordinates with the dot product. For weights constant on coordinate-permutation orbits the three possible classes are sizes 2,4,6, of multiplicities 21,35,7. Their real degree matrix (rows and columns ordered 2,4,6) is

    10 20 2
    12 16 4
     6 20 6

by counting odd intersections. The size-4 class alone has frame zero (coordinate counts 20 on the diagonal, 10 off diagonal). The size-2 and size-6 classes individually have the symplectic frame at odd weight. If both appear alone, their weights must match and the two frames cancel. If size 2 and 4 appear alone their weights have ratio 2:1, leaving only the zero frame. The size-4/size-6 pair cannot both have positive weights at equal degree. Full support is already excluded. Therefore in this symmetric chart the maximum is 21, attained by L(K7). This is not the unrestricted rank-six maximum.
