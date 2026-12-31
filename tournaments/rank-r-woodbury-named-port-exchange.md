# Signed Woodbury exchange of named rank-r ports

Extend the [rank-one signed split](https://github.com/eliottcassidy2000/each-problem/commit/12a120f84d1a8ef8cd77db158c870e97dd464dd8) and the [rank-r path-cover determinant](https://github.com/eliottcassidy2000/each-problem/commit/2812f69266e693d14e1e3f27c1be549c088bdd7f). In a commutative squarefree site ring let A+Aᵀ+D=UVᵀ, D diagonal, Q=X(I−AX)^−1, K=I+VᵀQU. All inverses are finite because the positive-degree ideal is nilpotent. Then
    Q(−X)ᵀ=−Q+QUK^−1VᵀQ,
    Q(−X)ᵀU=−QUK^−1,
    (I+UᵀQ(−X)V)ᵀ=K^−1.
In fact −Q(−X)ᵀ=X(I+AᵀX)^−1, and completing Aᵀ replaces it by UVᵀ−A after removing D: a diagonal step repeats a site variable, so does not affect a leading-X inverse. Apply Woodbury, then use K−I=VᵀQU.

For a named exterior port choose a width-r column b and an outgoing adjacency column o. Require incoming adjacency Vb−o. Define R=bᵀ+oᵀQU, E=b+UᵀQ(Vb−o). Then exactly **E(−X)ᵀ=RK^−1**: insert the second Woodbury equation and multiply by K. For U=V=1, b=1 this is the scalar exchange. Under U↦UG, V↦VG^−ᵀ, b↦Gᵀb, these formulas transform as K↦G^−1KG and R↦RG. Both exchanged rows stay in the same frame.

For k named incoming rows the entire k-minor vector transforms by right multiplication by the kth compound of K^−1 (Cauchy–Binet). At k=r, all rows exchanged gives the scalar det(K)^−1. In contrast a mixed row determinant generally depends on WHICH rows are exchanged: take A=0,D=I,U=V=I on two internal sites, ports b_1=e_1,b_2=e_2 and o_i=0. Then the R rows are the identity and K=diag(1+x_1,1+x_2). Exchanging only row 1 gives 1−x_1; exchanging only row 2 gives 1−x_2. These are different in every nonzero base ring, including characteristic two. Keeping the named minor register is necessary; no analogue of position-independent H^−k survives generally.

This is a finite signed exchange theorem, not a new Hamilton count realization.
