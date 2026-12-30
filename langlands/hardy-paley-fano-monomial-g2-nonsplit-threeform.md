# The Paley heptagon lifts to a nonsplit 1,344-element G₂ subgroup; a named order-four seam becomes order eight

This is a finite coherent construction for the user's GL₇/G₂ and tournament comparison. I read the full peer sources [one GL₇ conditional descent](https://github.com/eliottcassidy2000/each-problem/commit/de50376da73cedf23ce84f3eb9ab0ceb90a5f99f), [irreducible recognition](https://github.com/eliottcassidy2000/each-problem/commit/02a54140958e42e2a7a73c5f37c8d973293e47a1), and [sharp orthogonal coherence and G₂ transfer](https://github.com/eliottcassidy2000/each-problem/commit/cf4b1f61baa8199c7f31633eb6375455672773c0). They explicitly reduce the analytic descent to an actual matching cuspidal GL₇ representation; they do not independently prove that occurrence or that the Lean model has the full classical semantics. The new result below supplies an actual finite G₂ structure and describes the signed correction, independent of existence of any automorphic realization. Here the natural third-degree register is an alternating 3-form; we do not assume a separate undefined group G₃.

## 1. Actual cyclic Fano octonion chart

Let e_0,…,e_6 be an orthonormal basis of V=R⁷, indexed by Z/7. With the cyclic orientation on each line i,i+1,i+3, put
```
φ = Σ_(i mod7) e_i* ∧ e_(i+1)* ∧ e_(i+3)*.
```
On R·1⊕V set e_i²=−1, e_i e_j=−e_j e_i for i≠j, and e_i e_(i+1)=e_(i+3) with its cyclic variants on the seven lines. This is the standard cyclic octonion table (the precise signs matter). For a direct verification, the seven signed-permutation left-multiplication matrices L_i on the eight basis vectors satisfy L_i^T=−L_i and L_iL_j+L_jL_i=−2δ_ij I. One checks the displayed seven triples on the eight coordinate vectors (all 224 unordered i,j vector cases); the identities imply L_x^T L_x=||x||²I for arbitrary x=x_0·1+Σx_i e_i. Hence this is a real 8-dimensional unital normed composition algebra, the octonions. Its norm-preserving automorphisms form the compact real G₂ and sit in complex G₂ after complexification.

The seven directed line triangles are a cyclic Steiner triple system, as the six differences of {0,1,3} are precisely the six nonzero residues. Their **oriented edges are exactly the Paley7 tournament** with positive steps {1,2,4}: a line's cyclic steps are 1,2,4 in that order. Translation i→i+1 and multiplication i→2i preserve the oriented lines (the latter takes (0,1,3) to (0,2,6), a cyclic rotation of the line beginning at 6). They are genuine octonion automorphisms, not merely permutations preserving abstract degree counts.

The pure basis-permutation stabilizer of φ is exactly the Paley tournament automorphism group of order 21. To see no larger group, an automorphism fixing 0 preserves its outshore {1,2,4}, a directed triangle, on which at most three rotations are possible. Its three other vertices {3,5,6} have distinct incidence patterns to that outshore (each dominates a different single outshore vertex). Thus a point stabilizer acts faithfully on the triangle. The translation and doubling already give 7·3 permutations. In particular the exposed Paley tournament sees the 21 pure permutations, not every automorphism of the Fano geometry.

## 2. Sign completion and its genuinely nonsplit seam

Consider the group M of signed-permutation matrices preserving φ, equivalently the signed basis transformations preserving the octonion table. The underlying permutation must preserve the unoriented Fano line system; explicitly identify its points with the seven nonzero binary 3-vectors
```
u_0,…,u_6 = (1,2,4,3,6,7,5)
```
in bit encoding. Every line has vector sum zero, so its automorphism group is GL₃(F₂), order 168: a line-preserving permutation extends by zero to an additive linear bijection. Diagonal sign patterns in the kernel satisfy ε_i ε_j ε_k=1 on every line. They are exactly ε_i=(-1)^(a·u_i) for the eight choices of a, again because line-preservation of signs extends additively. Thus kernel ≅(Z/2)³.

Every Fano permutation lifts to precisely eight signed automorphisms. Direct exact replay: enumerate 7! permutations, filter the 168 line-preservers, and for each enumerate all 128 sign masks, checking the seven actual oriented line equations. All 168 have eight sign solutions, and every one of the 1,344 resulting matrices has determinant +1. There is an independent smaller generator certificate: translation, doubling, and p=(0 6)(1 5 4 3), fixing 2, generate all 168 Fano permutations (permutation closure); the former two lift purely and p lifts with negative signs exactly at 1 and 2 (mask 6). The eight kernel elements generate all other lifts. Therefore
```
1 → (Z/2)^3 → M → GL₃(F₂) → 1,     |M|=8·168=1344.
```

**This extension does not split.** For p just specified the transported oriented line (1,2,4) has sign +1, while (2,3,5) has sign −1. Any sign lift satisfies ε1 ε2 ε4=+1 and ε2 ε3 ε5=−1, hence ε1 ε3 ε4 ε5=−1. The four-cycle (1 5 4 3) has negative sign product. Thus every lift of that order-four permutation has order eight (fourth power acts by −1 on those four coordinates). A section of the quotient would have to send p to an order-four lift, impossible. This is a literal 4→8 obstruction in a seven-vertex heptagon and illustrates why coherent signed G-codes cannot simply be assembled by independent base permutation selections.

The complete lift-order census:
| order of underlying permutation | number of such permutations | orders of its eight lifts |
|---:|---:|---|
|1|1|1×1, 7×2|
|2|21|4×2, 4×4|
|3|56|4×3, 4×6|
|4|42|8×8|
|7|48|8×7|

This was computed exactly by composing the permutation and sign masks, not inferred from the group order. It is consistent with the pure order-21 Paley subgroup and the known nonsplit monomial octonion extension.

## 3. Marked irreducibility and the seven-to-three projector

Over C the sign kernel consists of seven distinct nontrivial characters on the seven axes, so its invariant subspaces are sums of the named coordinate lines. The quotient's action is transitive on those axes. Therefore the 7-dimensional M representation is irreducible. On Λ³V* the sign kernel keeps a coordinate wedge iff its three point vectors sum to zero, precisely the seven Fano lines. M acts transitively on those seven one-dimensional lines of wedges, with signs corrected by the actual octonion form; thus the M-invariant space is exactly the single line Cφ. A concrete group-average projector factors as the eight-sign average (rank 7) followed by the order-168 permutation/sign quotient average (rank 1). This displays the coherent 35→7→1 tensor reduction directly.

By contrast the pure Paley permutation group of order 21 is reducible (the all-ones vector is fixed) and has **three** independent invariant alternating three-forms: there are three orbits on the 35 unordered triples (two Fano-line systems of size seven and the remaining 21 triples). Every stabilizer is odd-order, so acts with even sign on each ordered triple and each orbit contributes one invariant. This is a useful exact distinction: a Paley spectral or ordinary tournament symmetry register does not itself force a unique G₂ 3-form. The seven independent wedge channels must be coupled with the literal sign lift. No claim that this finite subgroup is Zariski dense, that it establishes the classical GL₇ automorphic realization, or that all G₂ representations come from such a tournament.

The analytic input remains the actual cuspidal GL₇ match of the cited peer and the separate Chenevier recognition theorem, not just φ-invariance in a finite example. Three archive lenses: [difference-set coverage versus homology](https://github.com/eliottcassidy2000/math/commit/0cbd63cc42568f602239e53931dad4f7b87d43be), [Paley zero-sum triples](https://github.com/eliottcassidy2000/math/commit/af093952a4685dd06362b8536a220ceb92c7cc20), and [Fano-heptagon erasure recovery](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/fano-heptagon-four-charts-sharp-erasure-recovery.md). The [coherent SO orientation critical exponent](https://github.com/eliottcassidy2000/each-problem/commit/2395803897b37bb206f6e26db74c93ab0ebb9407) used parity hyperplanes to expose a global determinant bit; here the Fano sign-kernel average gives an exact first projector, but the order-eight witness proves that the subsequent quotient cannot be treated as an independent section of signed choices.
