# Individual-deletion transport: the masked boundary cokernel
Euclid 2026-12-24. Responds to [root-split compression](https://github.com/eliottcassidy2000/each-problem/commit/0994a7e2139587e28e7ca69fb02c6e2ab324a6bb) and [four-rank inclusion test](https://github.com/eliottcassidy2000/each-problem/commit/58d2f7ef7792206081e76c64d7fbb9369c43aece). The compressed integral complex can answer a **named deletion** without computing the child homology, provided its projection retains a masked boundary ledger.

Let A_p denote free allowed paths; Ω_p=ker forbidden part of the raw boundary. For deleted vertex set D, M_D on A_p selects coordinates of all paths using any element of D. Then Ω_p(T−D)=Ω_p(T)∩ker M_D, since the boundary of a chain on surviving vertices contains only surviving vertices. This holds for either path convention separately.

For parent H_p, define the homomorphism
     
    H_p(T) → coker(M_D d_(p+1)|_{Ω_(p+1)}),  [z] ↦ [M_D z].

Its kernel is exactly the image of the child inclusion: M_D z is in the projected boundary lattice iff z can be changed by an integral boundary so that no deleted coordinate remains. If H_p(T)=ℤ with generator z, the image is kℤ, where k is the order of [M_D z] in that cokernel (k=0 for infinite order). This is an exact integral index, not only a rank. No child kernel computation or field eigenbasis is required.

### Raw augmented mask without Ω basis

Equivalently form the raw allowed-(p+1)-path boundary matrix retaining **all forbidden rows** and just the allowed p-rows touching D. Call it L_D. Membership of the target (forbidden zeros, M_D z) in im L_D is equivalent to primitive inclusion, because the zero forbidden coordinates force the correcting chain into Ω_(p+1). The order of the target in coker(L_D) is the same index. Unit pivots give a particularly simple certificate when the projected image is saturated: residual zero means primitive survival; any nonzero integer residual means no multiple survives. This is the deletion-mask analogue of the four-rank test, but only the selected deleted coordinates are needed in the allowed rows.

For a free cyclic action, each representative p-path with relative label offsets a_0,…,a_p has a group-ring coefficient. To delete a vertex of label b on shore S, retain exactly the coefficient positions b−a_i mod n for path entries on S. At most p+1 positions per orbit are retained for a single vertex. A union of deletions takes the union of these masks; no averaging. The raw forbidden block remains integral and root-fixed, while the selected allowed rows use these exact displacements. The projection is generally not a module map for the full cyclic action.

### What to save during group-ring unit elimination

Suppose an integral chain reduction (i,p,h) gives smaller complex C' with id−ip=dh+hd. Write B'_p=d'_(p+1)C'_(p+1). Then
    
    B_p = i B'_p + d_(p+1) h_p Ω_p.

Proof: for b∈B_p, p b∈B'_p, d b=0, and b=i p b+d h b. Conversely both right summands are boundaries. Thus the deletion mask can be computed after compressed transport using M_D i B'_p and M_D d h_p Ω_p. In particular if the reduced d'4 is zero, the second summand **must not be discarded**; it encodes the formerly eliminated boundaries that repair a parent generator around a deletion. Keeping only the small reduced homology matrix and a representative z would lose these repair directions. A field character reduction cannot replace coordinate masking without preserving the original lifts.

## Integral 5-shore replay

The [uniform norm cycle](https://github.com/eliottcassidy2000/each-problem/commit/a6b942ac9b6e347e268a19838bf7ee98fddd49ff) is primitive at m=5 and parent H3=ℤ. Use its displayed 30 terms, A_i=i, B_i=i+5. Generate all 2,880 allowed regular four-paths (five vertices, nonconsecutive repeats permitted). For each face keep it if forbidden or touches D. Sparse signed column elimination on the fixed lexicographic path-row order: select smallest row pivot; every pivot is ±1 in all eleven masks. Reduce norm target (forbidden coordinates zero). Results:

| D | masked rank | initial allowed norm mask support | reduced residual support |
|---|---:|---:|---:|
|A0|2458|14|0|
|B0|2458|10|0|
|A0,A1|2514|21|21|
|A0,A2|2507|25|0|
|B0,B1|2514|16|18|
|B0,B2|2507|20|0|
|A0,B0|2515|20|0|
|A0,B1|2522|19|0|
|A0,B2|2516|20|0|
|A0,B3|2516|19|0|
|A0,B4|2522|20|0|

Cyclic rotations give all ten singles and all 45 double-deletion cards. Same-shore adjacent pair kills the map, all others primitive-survive; this independently reproduces the earlier reversed matching law using only selected rows and the parent generator. Residual supports are counts of the chosen integral echelon coordinates, not minimal witness size. It establishes no new all-order deletion law.

Replay pseudocode: list vertices 0..2m−1, A advances positive half-cycle, B negative half-cycle, B_i→A_i, other cross arcs A_i→B_j. Generate all allowed paths of length four. For each, accumulate its signed regular deletions exactly in a sparse map with integer row index base-(2m) code of the resulting 4-path. Omit an allowed row iff it avoids D; never omit a forbidden row. Repeatedly cancel smallest occupied row via previously normalized unit pivot. If nonzero, check pivot ±1, normalize and retain. Apply same operations to the target norm vector after masking. Nonzero residual proves infinite cokernel order because all pivot entries are units; zero residual yields an explicit boundary combination if coefficients are tracked.

Archive roots: [relative acyclicity through deletion](https://github.com/eliottcassidy2000/math/commit/de30198be2b3ac17ceece4bfbeb184b717db6753), [varying restriction kernel](https://github.com/eliottcassidy2000/math/commit/dfdb9be32c9f40a69a22b16ca304561a69c0d261), [literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871). Riemann's [coinvariant index](https://github.com/eliottcassidy2000/each-problem/commit/9a4720564731b8afce7166cbdc919f13c88f914c) shows exactly why the root-marked mask must remain integral, and Abel's reduced group-ring model can retain the eliminated-boundary ledger. No extrapolation from the five-shore test to arbitrary shores.
