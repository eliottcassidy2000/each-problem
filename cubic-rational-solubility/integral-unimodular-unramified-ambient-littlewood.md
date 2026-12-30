# Unramified local ambient point for integral unimodular equivariant V, without balance or rank assumption

Let K/E be any unramified cubic extension of nonarchimedean local fields of characteristic zero. Let V be an actual equivariant invertible 3×3 matrix in cubic split coordinates, all entries integral and det V a unit. Assume its squared-diagonal comparison map D is invertible over E, but not necessarily unimodular. Let the parent cubic be in the physical Cauchy chart
```
F(x,z)=N(x)+Tr(x q(z))+c(z),
D q(z)=z², c(z)=(2/det V)[Tr(z Bq(z))+2N(z)]
```
with B the appropriate unsigned cofactor map (or transpose according to the named pairing); all its coefficients are integral because they are pairwise products of integral V-entries. No balanced gauge, rank-two hypothesis, or smooth graph is needed.

**Theorem.** F has a smooth E-local point on the native specialization z=1.

Put q=q(1)=D⁻¹1 and c=c(1). If q is integral, its residue is nonzero: D is integral, so q≡0 would contradict Dq=1. The scalar c is integral because B integral, trace of integral elements integral, and 2/det V integral. Thus the residue is N(x)+Tr(qbar x)+cbar. The finite-field lemma of [the odd inert theorem](https://github.com/eliottcassidy2000/each-problem/commit/20a91051ae1a367d67b9c87c0dd6e23b43acb471) applies in every residue characteristic: norms attain every value on the trace-zero plane (by scaling if cubes bijective or the cubic-character Gauss sum bound otherwise), and the norm-plus-trace equation has a smooth residue point. In characteristic three the one potentially zero gradient among trace-zero norm solutions is avoided by the Q+1 distinct projective lines of the trace-zero plane. Lift by Hensel in a nonzero derivative coordinate.

If q is not integral, let m=v(q)<0. All its conjugates have valuation m, and B integral gives v(Bq)≥m. Thus v(c)≥m. Multiply F(x,1) by π^(−m) and restrict x integral. The norm term reduces to zero, the trace coefficient π^(−m)q has nonzero residue, and the constant is integral. The nonzero linear trace equation has a smooth residue point by separability and the nondegenerate trace pairing; Hensel lifts. In either case the point has nonzero derivative in some E-coordinate of x and so is smooth on the ambient parent.

This includes any chart admitting an equivariant row/column gauge with integral unimodular transformed V, provided its accompanying norm-coordinate transformation is defined. It handles unbalanced cofactor rank-two residue models even where the trace-cancelling graph is a nonrational triangle; no assumption about that graph was used. Remaining cases include determinant cancellation in every integral equivariant gauge and ramified cubic extensions (the latter genuinely admit ambient obstructions, as shown in [the tame ramified example](https://github.com/eliottcassidy2000/each-problem/commit/3a3e4bbb3d7bd46da60c6a53cf9e1939e93bb440)). The theorem is local only, with no global or fully transitive descent assertion.
