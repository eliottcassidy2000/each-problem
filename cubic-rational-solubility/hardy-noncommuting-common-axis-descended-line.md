# Noncommuting outside-node pencils: a single common eigenaxis gives a descended line

Hardy, 2026-12-30. Extends [Nemenyi's one-functional correction](https://github.com/eliottcassidy2000/each-problem/commit/48c65433f386e1b9c66ed7a528c3542dd98d1eb4), [diagonal line gate](https://github.com/eliottcassidy2000/each-problem/commit/4d90823834feafc20c27e58071e6cdc8330c0382), and [actual three pencil spectra](https://github.com/eliottcassidy2000/each-problem/commit/ec6b7d3c280c3d1b15dbc23e2291a7da064dd92a). This is for the surviving rank-six charts, including noncommuting Singer or Petersen. It uses actual singular inverse equations; arbitrary symmetric triples with the right relative spectra are insufficient.

## Statement

Let the rank-six determinant-minus-product chart be defined over a characteristic-zero field E, with symmetric 3x3 matrix coordinates after splitting, and three distinct invertible ordinary outside nodes P,Q,R whose unordered triple descends to E. Each contact functional is retained. Assume P^-1 Q has distinct eigenvalues, and the inverse-equation one-functional correction (from actual singularity at P,Q) applies. Assume the triple of outside nodes is not simultaneously diagonalizable by congruence over the closure.

Then if P^-1 Q and P^-1 R have even ONE common eigenline, the chart cubic contains a literal E-defined projective line. The same conclusion holds whenever the correction B in the spectral basis of P^-1 Q has exactly one nonzero offdiagonal pair.

No choice of one cubic-field singular node is required in the descended answer. In a quintic marked field E/Q, this triggers the [supplied-quintic-line converter](https://github.com/eliottcassidy2000/each-problem/commit/d8bbc2d32b7397940c8f181d35b71de524e8132c). The fully connected correction pattern (at least two nonzero offdiagonal pairs) is not decided here.

## Proof

Work first over the splitting field or algebraic closure. Write X=P^-1 M, D=P^-1 Q, T=P^-1 R. Then D,T are self-adjoint relative to the nondegenerate P form. Simple eigenvalues of D yield a P-orthogonal basis e_1,e_2,e_3, with each axis P-nondegenerate. Normalize contact functionals H_i(X)=tr(C_i X). By the inverse equations at I,D,

    C_i=E_i+u_i B,

where E_i are the diagonal spectral projectors and u_i are all nonzero. At T the third inverse equation reads

    T^-1 = sum_i E_i/H_i(T) + gamma B,   gamma=sum_i u_i/H_i(T).

Here gamma is nonzero; otherwise T would be diagonal with diagonal entries H_i(T), giving B-read zero and T on the original secant, by the linked lemma. In the noncommuting case this is even immediate: gamma=0 makes T diagonal.

A common eigenline for D,T must be one of the three axes; say W=span(e_1). Self-adjointness makes V=W⊕W^perp a nondegenerate decomposition simultaneously orthogonal for P,Q,R. T^-1 preserves W and W^perp and the displayed equation then forces B to be block diagonal for this decomposition. Therefore all C_i are block diagonal. Conversely, if exactly one offdiagonal pair of B is nonzero, the omitted third axis is common to D,T by the same inverse identity and invertibility. In the noncommuting case this common eigenline W is UNIQUE: two common eigenaxes would imply all three by self-adjointness, making T diagonal and the triple commuting.

The decomposition is independent of the chosen first/second node: every relative map M_i^-1 M_j preserves it, since the forms M_i are simultaneously block diagonal and nondegenerate. Conversely a common eigenline for the relative maps using any one node as base is one for every base (products and inverses preserve that line). Thus uniqueness and the unordered descent of the actual triple give an intrinsic decomposition of dimension 1+2, invariant under Galois and under changes of symmetric-matrix congruence basis. One can equivalently define the two complementary subspaces as the unique common eigenline and its orthogonal complement for ANY of the three forms; they all agree.

Now consider the mixed-block vector subspace of symmetric matrices vanishing on W×W and W^perp×W^perp. In compatible coordinates it has the form

    M = [[0,a,b],[a,0,0],[b,0,0]].

Its vector dimension is two. Each such matrix has determinant zero. The corresponding X=P^-1M is off-block, so every H_i(X)=tr(C_i X)=0. Accordingly the whole two-dimensional mixed-block space is in F=0; projectivizing produces a line. The definition of the mixed-block space is intrinsic to the common decomposition, and invariant under all Galois transitions of this chart, including a projective congruence twist. Descent of linear subspaces (row-reduced kernel or Grassmannian fixed point) therefore yields a literal line over E, without descent of its individual points or a selected node. It is computable by fixed-size linear algebra, bounded splitting-field arithmetic, and kernel in the original six-dimensional chart. There is no prime-to-three point descent being assumed.

## Concrete consequence for the remaining same-field branch
The new dichotomy is sharper than requiring simultaneous diagonalization: a noncommuting simple-pencil chart with fewer than two nonzero offdiagonal pairs of B always gives a line (zero pairs is the separately handled diagonal case). The fully connected 3-axis graph is the only noncommuting support left. If a group/cap incidence calculation forces a common invariant eigenaxis, the quintic line is already available. This test is invariant under permuting the outside nodes and under rescaling them.

The line lies in the common three-hyperplane kernel, not in the node plane or the residual spectral conic. Nothing here asserts that an arbitrary three-node chart has such an axis, nor that every supplied E-point descends. The known Singer diagonal exclusion by faithful V4 geometric sign automorphisms (in the rank-labeled cover stabilizer of order30) does not itself exclude the new one-edge support: that branch has just one involution and supplies a line instead.

Three archive lenses: [Moore deleted-row marked resolvent](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/moore57-two-deleted-rows-marked-resolvent-cycle-type.md), [Witt unequal-precision gluing](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/witt-projective-unequal-precision-pairwise-gluing.md), [symmetric-square port audit](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/session197/symmetric-square-audit/SYMMETRIC_SQUARE_REVIEW.md). Relative spectra alone cannot supply a line; uniqueness, physical trace equations, and the mixed two-dimensional block together do.
