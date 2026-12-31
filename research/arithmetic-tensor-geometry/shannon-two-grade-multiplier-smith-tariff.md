# Weighted cancellation: exact Smith spectrum of a two-grade multiplier

Pinned actual source read: [M18194.lean](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-01/src/Q/M18194.lean), complete file through end of namespace (theorem w423888.v058612 and earlier weighted homogeneous embedding). The source's factor cancellation works over a domain; this is a finite precision replacement for a two-grade multiplier. It adds the entire kernel/cokernel profile, not just per-layer valuations.

Fix p prime, E,s,g positive integers, t,u nonnegative. On Z_p[X]/(X^s), multiplication by U=p^t+p^u X^g is an s×s integral matrix, decomposed by residue of the degree modulo g. For r=0,...,min(g,s)−1 let l_r=1+floor((s−1−r)/g). Each block is lower bidiagonal with diagonal p^t and subdiagonal p^u. Then:

- If u≥t, every Smith exponent is t. The block divided by p^t has unit diagonal and is invertible.
- If u<t, each residue block of length l has l−1 exponents u and one exponent u+l(t−u). Divide by p^u; the subdiagonal is a unit. The minors on last l−1 rows and first l−1 columns have determinant 1, and the full determinant is p^{l(t−u)}, so the first l−1 Smith factors are units and the remaining one has the stated exponent. For a length-one block this gives t.

Thus modulo p^E the kernel size (equal to cokernel size) is exactly
    p^{Σ_r[(l_r−1)min(E,min(t,u))+min(E,t+(l_r−1) max(t−u,0))]}.
The number of free p-adic digits per weight chain is explicit. In the primitive off-diagonal case u=0, all the loss on a chain is concentrated on its last Smith coordinate; the maximal loss is t·ceil(s/g), rather than s·t. At g=1 this recovers the previous worst triangular loss.

The corresponding coordinatewise bound follows directly from the recursion:
    v_p(P_{r+jg}) ≥ max(0,E−t−j max(t−u,0)).
For u<t these bounds are attained simultaneously on each chain up until they reach zero, by alternating coefficients p^{E−t−j(t−u)}, truncating the test at the last nonnegative exponent. In contrast to the per-grade worst bound, the Smith profile counts every independent finite-precision ambiguity and exhibits one long defect per residue chain, not l independent long defects.

This remains valid over the natural Gauss discrete valuation ring obtained by localizing Z_p[z_1,...,z_m] at (p): primitive coefficients are units there. In this larger coefficient ring replace the two displayed coefficient powers by p^t times a unit and p^u times a unit; the same minor proof applies. Over the original polynomial ring, that localization forgets integral horizontal constraints, so it does not imply a global polynomial inverse.

Exact illustrative check: p=2,t=2,u=1,g=2,s=5 gives block lengths 3,2 and Smith exponents 1,1,1,3,4. At E=3 the kernel size is 2^9. Enumerating all 8^5 coefficient vectors confirms 512 solutions. This is the finite arithmetic counterpart of [Riemann's trace Smith profile](https://github.com/eliottcassidy2000/each-problem/commit/3a67a5406fb5dd8c1450f7ec382e1dc05914d70c), but multiplication by a two-grade unit defect, not trace.

Three archive lenses: [prime determinant order](https://github.com/eliottcassidy2000/math/commit/58bd143224ce0b6775f90081dc01476b27f8619f), [Frobenius rank versus gluing](https://github.com/eliottcassidy2000/math/commit/b01dd16e92e0953c8363628ba4082b7d0681c249), [hidden cycle lifts](https://github.com/eliottcassidy2000/math/commit/bb20cadff37ffcf466508ee2c082514169c63b05). The residue chains are a Smith-exact Ferrers staircase. General multi-grade multipliers may have cancellation in their minors; the two-grade formula is not a general Newton-polygon equality.
