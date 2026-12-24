# The two distinct deletion defects in path H₁
Archive pass opus:2026-03-08:S45. [Historical maximal-rank and arc-flip approach](https://github.com/eliottcassidy2000/math/commit/950752fe908e469bfe0ea07ff531e8da4e7b4bff).

For U=T−v nonempty, let a=β₁(U), b=β₁(T), and r=rank i_* for inclusion of U. The H₁ map on anchored-triangle bases sends each card generator to a single named parent generator or zero. Thus r is exactly the number of unanchored parent components met by an unanchored card component. In fact a triangle surviving in the card and belonging to an unanchored parent component automatically belongs to an unanchored card component: an anchor inside the card would also be a parent anchor. Consequently
`rank H₁(T,U) = b−r = # unanchored parent components all of whose triangles contain v.`
Here H₀(U)→H₀(T) is an isomorphism, so H₁(T,U) is exactly the cokernel and is free. Meanwhile, with L=coker[H₂(U)→H₂(T)], the previous lost-anchor theorem gives
`H₂(T,U) ≅ L ⊕ Z^(a−r)`
noncanonically. In particular the archived dimension shortcut max(0,a−b) is safe only if r=min(a,b) and L=0. Even when it happens to give the right answer, maximal rank of the H₁ map by itself gives no upper bound on L. The two defects have different geometric origins: a parent triangle family may be lost because it always uses the removed vertex, while a card class may be killed by an anchor or merged upon inclusion.

A clean relative H₁ witness uses a cyclic blow-up by transitive chains with one shore a singleton v and the other two ranks arbitrary positive. The parent has H₁=Z; the deletion U is transitive and has H₁=0. Thus relative H₁=Z and comes entirely from the parent triangle family whose every member uses v. This complements the source-cone example, where one lost anchor instead gives relative H₂=Z from a card class and relative H₁=0.

## A genuine arc-flip invariance subclass
If an arc u→v joins two externally indistinguishable vertices, its flip preserves the entire regular path complex up to chain isomorphism by swapping the two vertices. More strongly, either orientation can be contracted by the transitive-module prism homotopy to the same marked quotient. Therefore every absolute Betti number and torsion group is invariant under these flips, with explicit comparison maps in every degree. If the two twins have a first externally distinguishing vertex, the swap no longer preserves its attachment, so a lift-and-compare proof must retain that mark. This gives one all-order case of the archive's arc-flip strategy without claiming invariance for arbitrary flips.
