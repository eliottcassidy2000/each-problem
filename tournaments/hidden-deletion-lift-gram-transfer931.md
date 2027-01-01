# Transfer 931 — canonical hidden-cycle Gram and reciprocal giant-mode spectra

Source [Opus S51d](https://github.com/eliottcassidy2000/math/commit/bb20cadff37ffcf466508ee2c082514169c63b05) proposes an obstruction space spanned by the zero-extended deleted-card cochains and reports numerical dimension equal to the number of bad vertices. The [integral H1 classification](https://github.com/eliottcassidy2000/proven-conjectures/commit/982f2365fac4bf3a6ae3fcb7fd6b1d35a0cb892e), [three-bad bound](https://github.com/eliottcassidy2000/each-problem/commit/f5342786efca6a5b7f74a4545c59707046ad31c5), [full three-bad census](https://github.com/eliottcassidy2000/proven-conjectures/commit/b6c5b9b0f75bb86bd7c8d8d487d803b9fd93a2f1) and [energy theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/9cbcb59c7736fd903cf657c5f89f401dbfed5ad4) now give an all-order rank theorem and exact geometric register.

## Canonical lifts and independence

Work over R on signed unordered edge coordinates. For any positive H1 card, use its primitive cohomology dual with value +1 on live cyclic triangles, unique orthogonal-to-gradients representative. In any such card U of size k the canonical representative satisfies

    f_ij = (1/k) sum_l (f_ij+f_jl+f_li),

because the two row sums vanish. Thus on an actual oriented arc i->j its value is the number of live cyclic triangles through the arc divided by k. In particular its value is strictly positive on cross-module carousel edges and zero inside modules. Every vertex has incident nonzero values, since it belongs to a live triangle.

For H1-zero parent T, a bad vertex v means H1(T-v)=Z. Lift the orthogonal representative from T-v by zero on the star of v. The lift is still divergence-free in T. These lifts depend on the canonical gauge, not arbitrary representatives. The restriction map on cocycles has image exactly all gradients of T-v, since every potential on the deleted card extends to a potential on T. Thus its cokernel is H^1(T-v), integrally Z at a bad vertex. The archived local-defect statement follows directly because every TT not containing v belongs to that card.

If there is one bad vertex the lift is nonzero. With two bad vertices, the second lift has a nonzero entry incident to the first vertex while the first is zero there; and vice versa. Hence independence. With three, write the bad triple as a->b->c, a->c and repair the outer arc to obtain P. In its carousel chart c is in B0, a in B1, b is the singleton B_(m+1), m>=2. Every live cyclic triangle surviving deletion of a bad vertex stays live by the positive-parent deletion isomorphism. Edge a->b has coarse distance m, hence at least m live third blocks, one is B0 but at least one other survives deletion of c. Similarly edge b->c has at least one live third block surviving deletion of a. Consequently in any linear dependence the edge ab detects only the c-lift with a nonzero coefficient, and bc detects only the a-lift with nonzero coefficient. Their coefficients vanish, leaving the nonzero b-lift. This proves rank exactly #bad, including all possible orders (0..3). It is not an alternate proof of the at-most-three theorem; that bound is an input. The SVD gauge choice in the source is essential to this exact formulation.

## Exact 3x3 Gram formula

For three bad vertices use the repaired board P. Let L be its live-triangle count, f its orthogonal primitive witness, E=||f||^2=L/n as above. In the original T signed edge coordinates flip the sign of the reversed arc; this is orthogonal and does not change Gram. Define R_v=sum_i f_vi^2 and D_uv=sum_i f_ui f_vi. Write z_v for the lifted deleted-card representative.

Then

    G_vv = E - n R_v/(n-1),
    G_uv = E - n(R_u+R_v)/(n-1)
             + n(n f_uv^2 - D_uv)/(n-1)^2     (u != v).

Proof: the orthogonal projection of f to the divergence-free subspace of edges avoiding v is z_v; the restriction is adjusted by a gradient on the complete deleted graph. Write a_v=f-z_v. It has a_v,vi=f_vi and for i,j!=v, a_v,ij=(f_vi-f_vj)/(n-1), as follows from row-sum zero. The squared norm is nR_v/(n-1). For any divergence-free h, <h,a_v>=n/(n-1) sum_i h_vi f_vi by the same expansion. Apply this to h=a_u, giving <a_u,a_v>=n(n f_uv^2-D_uv)/(n-1)^2. Subtract the two projected stars from E to obtain the Gram. In particular the diagonal can also be written (L-C_v)/(n-1), C_v the number of live triangles at v; the cross-term retains a genuine named pair.

An independent integer evaluation is possible without gradients: write c_ij for the number of live third vertices through arc i->j in P. For i,j avoiding u,v, the product of their child values is exactly (c_ij-1_{live iju})(c_ij-1_{live ijv})/(n-1)^2, and zero otherwise. Sum over unordered edges. This counts actual overlapping live triangles rather than a scalar norm.

## Rare-phase reciprocal Gram spectrum

By the census almost every three-bad parent has five blocks and precisely one giant of size n-4. Index the Gram by deletions of physical vertices in B0,B1,B3. There are two cases up to reflection: giant in B0 (marked) or B2 (ordinary). For exact finite n the matrices multiplied by (n-1)^2 are respectively

    [[(n-1)(3n-13), 2(n-1)(n-4)-7, n(n-4)],
     [2(n-1)(n-4)-7, 2(n-1)(n-4), n(n-4)],
     [n(n-4), n(n-4), (n-1)(n-3)]],

    [[(n-1)(n-3), n-4, n(n-4)],
     [n-4, 2(n-1)(n-4), n(n-4)],
     [n(n-4), n(n-4), 2(n-1)(n-4)]].

These follow by substituting the five coarse live triples 013,023,024,124,134 and their physical multiplicities into the integer overlap formula (all choices of mark inside its block give the same value). Their limits are

    G_marked = [[3,2,1],[2,2,1],[1,1,1]],
    G_ordinary = [[1,0,1],[0,2,1],[1,1,2]].

Both determinant 1, but their characteristic polynomials are respectively t^3-6t^2+5t-1 and t^3-5t^2+6t-1. Thus their three eigenvalues are reciprocal multisets, not equal. One may see this also from the rooted live-triangle edges: for a B0-giant the three opposite pairs are 13,23,24, and zero-extending the three root-deleted cochains leaves nested subsets of sizes 3,2,1. For a B2-giant the opposite pairs are 03,04,14, with deletion-sized sets 1,2,2 and intersection pattern exactly the second matrix. The giant vertices themselves have row energy tending to zero, while the four spectators retain these literal edge patterns. The full primitive zeta has identical squared norm 3-10/n in both phases; its three canonical child lifts do not.

The conditional phase weights are (n-4)/(n-3) and 1/(n-3) up to exponentially small total variation error from the exact EGF. The reciprocal Gram law supplies a different observable from the peers' Hamilton Gaussian, marked score and flip-gain laws: it is deterministic conditional on the five-module chart.

## Replay

Exact signed integer checks used every ordered block size chart q>=5,n=5..13 with the forced singleton, 1,981 charts, all 17,829 Gram entries. The independent direct live-third-count sum matched the projected-star formula multiplied by n(n-1)^2, and every three-by-three determinant was positive. Direct checks of the giant matrices at n=5..10 agreed with the displayed polynomials. The all-order proof does not depend on the finite scan.

Three lenses: [hidden cycle lifts](https://github.com/eliottcassidy2000/math/commit/bb20cadff37ffcf466508ee2c082514169c63b05), [named wedge jet](https://github.com/eliottcassidy2000/each-problem/commit/21204c250ab86d4e6933094f682b87436342b8a1), [shared endpoints](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943). The rare ordinary giant distinguishes the Gram even when the primitive norm, which is a scalar trace, ties. H2 and Chan–Pak remain open.
