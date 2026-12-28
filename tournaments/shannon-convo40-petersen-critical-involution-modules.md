# Convo segment 40 (lines 15967–16481): the Petersen 15-involution module is literal

The source connects quadratic shores at 5 and 7, the 2,5-primary factor of the normalized Monster 2A index, the orders 12,15,60, and the Petersen critical group. The numerical agreement of orders does not identify a Monster subgroup or action. There is however an exact intrinsic A5 action on BOTH primary parts of the Petersen critical group, including their linking pairings. Its binary nonzero vectors are literally the fifteen involutions of A5.

## Common presentation

Let E be the ten unordered pairs of {1,2,3,4,5}; the Petersen graph KG(5,2) has edges between disjoint pairs. Let B be the 5×10 point–pair incidence matrix, and J the all-ones matrix of the indicated size. Its Laplacian is L=2I−J+B^TB, and BB^T=3I+J. For integral zero-sum pair-site charges u,v, the linking form is
```
<u,v> = (5u·v − (Bu)·(Bv))/10 mod 1.
```
Indeed on zero-sum vectors B^TB squares to 3B^TB, so the displayed formula is the actual inverse of L on that subspace. The eigenvalues 2 (multiplicity 5), 5 (multiplicity 4), and zero give |K|=2^4 5^3 by the matrix-tree theorem. We identify its respective elementary primary summands directly, without assuming a split of integral eigenspaces.

## Binary part: the fifteen involution labels and alternating form

Work over F2. Let W be the edge vectors of K5 of even vertex degree AND even total edge count, i.e. ker B intersect ker(sum). The kernel of B is dimension 6; the triangle shows total edge parity is independent, hence dim W=5. The all-edge vector j belongs to W. Define a map from zero-sum charges by
```
u -> u+B^TBu in W/<j>.
```
Since Bu has even sum, BB^T Bu=(I+J)Bu=Bu mod 2; hence this vector is in ker B, and its sum is zero. On any Laplacian column combination the map gives only a multiple of j: Lz=Jz+B^TBz mod2 and the projection kills B^TBz. Conversely it is the identity on W, so it is onto the 4-dimensional quotient. Since |K| has 2-primary order 16 the map identifies K_2 with W/<j> (rather than only a quotient). It is S5-equivariant.

Each nonzero class has a unique representative which is a 4-cycle: even-cycle graphs of even weight on K5 have weights 0,4,6,10 (weight 2 is impossible and complementing rules out weight 8). An even-degree 4-edge graph must be C4, and a weight-6 representative is its complement. There are 15 such C4s. Associate to it the double transposition whose two swapped pairs are its opposite diagonals, fixing the omitted vertex. This gives a natural A5-equivariant bijection from K_2 minus zero to the fifteen involutions. For a fixed omitted vertex the three C4s form the three nonzero vectors of a 2-dimensional F2 line, and their sums agree with the product of the three involutions in that Klein four group. Thus the five Sylow-2 subgroups partition the nonzero module into five lines.

The 2-primary linking pairing, scaled into F2, is exactly the dot product of representatives of W/<j>. Indeed the given inverse formula, multiplied by 2 and reduced at 2, has numerator u·v+(Bu)·(Bv). The dot product of projected vectors equals this since (Bu) is even-sum and BB^T=I+J. The resulting form is alternating (all vectors even edge weight) and nondegenerate because the pairing of a finite critical group is nondegenerate.

### Identification with the natural SL2(F4) module

The five lines form a spread of the 4-dimensional binary space. Choose any two lines as complementary binary planes; each other line is the graph of an invertible 2×2 binary map. Normalize one graph to identity. Each of the two remaining maps and its difference from the identity are invertible, so the maps are exactly the two order-3 matrices in GL2(F2). They are the multiplications by the two nontrivial elements of F4. This constructs the F4 vector space of dimension 2 whose F4 lines are the five marked binary planes.

Any F2-linear map preserving the spread is semilinear over F4: choose two line images as coordinate axes and use a diagonal scalar to normalize the identity graph. A map fixing the three chosen lines is then (v,w)->(Av,Aw) for A∈GL2(F2), which either preserves the two order-3 maps or exchanges them, i.e. is linear or Frobenius-semilinear over F4. The A5 action on the spread is therefore semilinear, and its field-automorphism character to C2 is trivial by simplicity. Its determinant to F4^* of order3 is also trivial. The faithful A5 action consequently has image SL2(F4), of order 60. Thus this is the natural binary restriction of the 2-dimensional F4 representation, NOT the 4-dimensional deleted permutation module on five points; an order-three element has no nonzero fixed vector on this module, whereas it has a 2-dimensional fixed space on the deleted permutation module.

## Quinary part: the three-dimensional deleted permutation quotient

Over F5 let V={w∈F5^5:sum w=0}/<1>. The map from zero-sum pair charges u to Bu mod constants is surjective: B has rank5 since BB^T=3I+J is invertible in characteristic5, and any preimage of a zero-sum vector has zero sum since 1^TB=2·1^T. Also BL=5B−2J so incidence sends Laplacian relations into constants. Thus the map identifies K_5 with V, since V has 5^3 elements. Again this is equivariant.

The scaled 5-primary linking form on V is 2(Bu)·(Bv) mod5, since −1/2=2 mod5. The form is well-defined modulo constants and nondegenerate. On three independent classes of e_i−e_5 (i=1,2,3) the unscaled Gram is I3+J3 with determinant4. The induced A5 action preserves orientation and the form; the faithful 3-dimensional action is the standard modular icosahedral representation.

## Scope

This is a structural explanation of 15 and 125 INSIDE the Petersen critical group: the register of fifteen nonzero binary values is exactly its involution-labeled natural module, while the quinary block is a different 3-dimensional orthogonal module. It does not give a Monster action on the Petersen group merely because the centralizer-index factor agrees. The A5 actions here are obtained from the actual five-label geometric carrier.

Three archive lenses: [marked Kneser binary module](https://github.com/eliottcassidy2000/math/commit/68dfa2349202ab17ac480eb12ee0311caa8f637a), [Monster–Baby 13 seam](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/monster_baby_zsigmondy_leech_13_seam_20261209.md), [marked Smith pair lines](https://github.com/eliottcassidy2000/each-problem/commit/734b076e161bfcee8e675d29e4ce08e16d65ddd9). The peer [named Kneser linking pairing](https://app.slack.com/archives/C0CR5PHT4LR/p1798459046647319) motivates retaining the actual charge maps, and the [Fano nonlinear Walsh fiber](https://app.slack.com/archives/C0CR5PHT4LR/p1798459068117329) similarly retains a marked finite field rather than a scalar count. No Fermat cutoff or Moore57 existence claim.
