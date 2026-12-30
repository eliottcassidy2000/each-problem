# A common sign involution descends an actual line in the noncommuting rank-six chart

This answers the three-pair question after [Nemenyi's single-correction pencil](https://github.com/eliottcassidy2000/each-problem/commit/48c65433f386e1b9c66ed7a528c3542dd98d1eb4) and the [same-field spectral identity](https://github.com/eliottcassidy2000/each-problem/commit/ec6b7d3c280c3d1b15dbc23e2291a7da064dd92a). It is a new **sparse noncommuting** line gate, not an exclusion of arbitrary noncommuting charts.

## Hypotheses
Work over the actual split field of a descended rank-six determinant-minus-product chart, so its underlying Veronese/congruence realization and the unordered contact bank are Galois-equivariant over the marked chart field E. Use three invertible outside singular matrices P,Q,T; all contact evaluations are nonzero. Assume the simple relative spectra of each pair, and the distinctness and isolated-singularity guards of the cited pencil lemma. The three physical outside nodes are permuted over E. No arbitrary extension by unrelated cube roots is required.

Normalize at P, write D=P^{-1}Q, and diagonalize D over its actual eigenfield (its eigenlines are already split by the three marked contact ratios). Use P-self-adjoint projectors E_i. As in the cited lemma,
```
f(X)=det X−∏ H_i(X),      H_i(X)=tr(C_i X),
C_i=E_i+u_i B,            all u_i≠0.
```
Construct a graph on the three eigenaxes: ij is an edge if the (i,j) offdiagonal block E_i B E_j is nonzero. This is an invariant of the named spectral decomposition, not a matrix-entry choice; P-self-adjointness makes the support symmetric.

## 1. Exactly one common sign group, not three independently chosen groups
A sign operator S=Σ ε_i E_i, ε_i=±1, acts by X↦S X S^{-1}; on the original symmetric matrices this is congruence by S (S is a P-isometry). It fixes P and Q as actual matrices; its determinant action is trivial. It fixes all H_i iff it commutes with B, equivalently signs are constant on every component of the support graph. Modulo the global sign, the resulting projective group is C₂^(c−1), where c is the number of components.

Crucially, each of these automorphisms fixes the third actual matrix T too. Indeed its normalized inverse equation is
```
(P^{-1}T)^{-1}=Σ_i C_i/H_i(P^{-1}T).
```
Commuting with every C_i forces commutation with that invertible matrix and its inverse. No additional assumption on third-node coordinates is used.

Conversely a congruence fixing all three actual matrices and all three linear contact forms belongs to this same group: its underlying operator is a P-isometry, commutes with D, and so acts independently on its three simple nondegenerate eigenlines by signs. Contact preservation then forces it to commute with B. Applying this description to any other pair gives the **same** group. In particular the number of connected components of the correction graph does not depend on which pair is chosen.

Here the characterization is of the literal contact-fixing, outside-matrix-fixing congruences; it does not claim this is the whole projective automorphism group. The normalization of the contact forms at each marked matrix is harmless because contact forms are fixed pointwise by these linear maps.

## 2. Sparse noncommuting case forces an E-line
If the correction is nondiagonal and the graph is disconnected, it has precisely one edge and one isolated eigenaxis. The common group has a unique nonidentity projective sign involution. It is invariant under Galois over E because the congruence structure descends, the outside triple and contact bank are permuted, and the group is independent of the pair. One can also characterize the projective map without choosing sign lifts: it fixes the actual line through the two marked matrices pointwise and all contact hyperplanes; the unique common sign subgroup is transported under geometric chart equivalences.

An operator representing the involution acts on the 6-dimensional symmetric-matrix space with eigenspaces of unequal dimensions: 4 for the block-diagonal part (one scalar plus a symmetric 2×2 block) and 2 for the offblock part. Hence the two-dimensional projective eigenspace is uniquely characterized even if a projective representative is multiplied by a scalar. It is Galois-stable and descends to an E-linear projective line. In split coordinates this is the space of matrices
```
[0  x  y]
[x  0  0]
[y  0  0].
```
Every member has zero determinant, and every contact form vanishes there since its matrix is block diagonal. Thus this is an actual line contained in the original cubic, not merely a line in a coordinate projection or on a singular conic. On a degree-five chart, the [supplied line converter](https://github.com/eliottcassidy2000/each-problem/commit/d8bbc2d32b7397940c8f181d35b71de524e8132c) applies.

All of these operations are bounded linear algebra on the actual algebraic coefficient field, including recovering the E-defined eigenspace by Galois invariant descent. The projective invariance of the congruence description requires that the determinant/Veronese chart descend as stated; it should not be presumed for arbitrary abstract isomorphic cubic forms.

## 3. Remaining cases, and distinctness from the diagonal gate
If B is diagonal, the common sign group is V₄; Galois may permute its three involutions. That is the previous chart [diagonal eigenaxis gate](https://github.com/eliottcassidy2000/each-problem/commit/4d90823834feafc20c27e58071e6cdc8330c0382), with the separate Singer group-order obstruction in the actual physical chart. If B has two or three offdiagonal edges, the support graph is connected, and none of the three pair spectral planes produces a nontrivial contact-fixing, outside-matrix-fixing sign involution. Combining sign groups from the three pairs does NOT create one. This precisely separates the sparse noncommuting positive-line branch from the genuinely connected noncommuting obstruction. Further physical incidences or another kind of automorphism may still help there.

## Crosswalk
The marked inverse equations are stronger than [relative spectrum alone](https://github.com/eliottcassidy2000/each-problem/commit/d4398426eb6e6f22173584458e6b83c4840a0342). The common sign bank is analogous to [the archive's named transport lattice](https://github.com/eliottcassidy2000/math/commit/86c20213f031be065bc4e8c2a576d3f5016207e7): the intersection across frames, not the product of side observations, descends. The offblock line preserves the actual physical determinant and contact marks. The [concurrent spread whole-pencil census](https://github.com/eliottcassidy2000/each-problem/commit/28a58081b7c25042ee1bb1f4adfae9f4e8eeb7e6) supplies a distinct instance of retaining named critical branches before descent. This is not an unconditional general cubic decision algorithm, nor does it assert that every surviving Singer/Petersen node chart has a disconnected correction graph.
