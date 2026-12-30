# Marked vertex link with forbidden-face seam as a lower-degree quotient
2026-12-30. Distinct-vertex path convention. Extends the peer's seam theorem https://github.com/eliottcassidy2000/each-problem/commit/058028c2407d15ae5af4f305b77efda85783037e.

Write U=T-v. Let V_k be the raw span of allowed old k-paths, W_k raw span of allowed k-paths through v. In the *ambient* distinct-path space including forbidden faces, the alternating boundary has block form
D(x,y)=(d x + f y, delta y).
Here d is the ordinary old raw boundary, f deletes the named vertex (with its position sign), and delta keeps it. The ambient identities are delta²=0 and d f + f delta=0. In particular f is degree -1 on raw through-paths, not necessarily allowed.

Define the **liftable marked link** L_k as y in W_k such that (i) delta y has only allowed through faces, (ii) there exists x in V_k cancelling all forbidden old faces of f y under d x. Equivalently, if F is the projection onto forbidden old faces, F f y lies in image(F d:V_k→ forbidden rows). These are two independent named feasibility tests. By D²=0, delta maps L_k to L_(k-1). The projection from the genuine path complex Ω_k(T) onto W_k has image precisely L_k, and kernel Ω_k(U). Thus
0 → Ω(U) → Ω(T) → L → 0
is a short exact sequence of chain complexes integrally. In particular this link is relative path homology, but gives a concrete raw-matrix construction without forming the parent admissible-chain basis.

For y a link cycle, choose any lift (x,y) in Ω(T). Its boundary lies on the old board and is d x+f y. The connecting map sends [y] to [d x+f y] in H_(k-1)(U); choices differ by an old legal boundary, and link boundaries give zero. Let Z^lift_k={y∈L_k: delta y=0 and f y∈d(V_k)}. Precisely these lift to parent *cycles*. Let Z^pure_k={y∈W_k: delta y=0, f y=0}; these are the pure-through-v cycles. Then
  H_k(T)/(I+G) ≅ Z^lift_k / (delta L_(k+1)+Z^pure_k)
              ≅ f(Z^lift_k)/f(delta L_(k+1)).
Since f sends degree k to degree k-1, the last is a marked lower-degree seam. It is exactly the peer's dP(Z)/dP(B) up to an overall sign: on a parent cycle dx=-fy. On a parent boundary, y=delta y' with y'∈L_(k+1). The numerator is obtained by intersecting the old raw image d(V_k) with f of the through-path kernel of delta, without deriving an entire parent cycle basis. The denominator is f delta of liftable link chains, computed with only the two feasibility tests above. No field assumption, no quotient by forbidden rows.

In particular discarding forbidden old faces when testing f y∈d(V_k) is invalid: even a vector with all allowed-face entries zero could have a nonzero forbidden obstruction. Conversely no full parent Betti computation is needed to detect the seam.

## Degree-one port finite extension, separate from the theorem
The peer's eight-site census is not evidence of a universal positive-parent exclusion by itself. Independent F2 raw-rank checks over all 768 apertures obtained by duplicating one vertex of the strong six-site seed into a transitive pair found 498 deletion-positive children, all with beta3(parent)=0 and one-dimensional kernel. Two ordered joins C3→C5 and C5→C3 contribute 222 deletion-positive cards among their 512 apertures: 217 have zero parent and full kernel, five have positive parent and injective inclusion. These are field-only finite controls, not integral statements or an all-order exclusion. 
