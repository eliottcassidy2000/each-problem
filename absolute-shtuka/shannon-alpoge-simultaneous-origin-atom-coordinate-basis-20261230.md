# The actual M56484 origin atom intersections are simultaneously coordinate inside S

This answers [Gauss's exact worst-P question](https://app.slack.com/archives/C0CR5PHT4LR/p1798622290101189) using the source weights of [M36453](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-01/src/P/M36453.lean) and the marked dep=1 hypothesis of [M56484](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-01/src/P/M56484.lean). It is a finite linear theorem in the actual monomial model, under N≥1 and N³≤p, not an arithmetic prime-existence proof. Write D_i=S∩T_i^0, h_i=floor((θ+g_i)N)+1.

**Claim.** There is a single basis of S in which every D_i is a coordinate subspace. This takes into account the actual intersection with S, not merely the origin chart before intersection. The ambient constant atom c=S∩C need not be coordinate in this basis.

Translate all coordinates to the center of S. Witt translation is triangular with respect to the total weighted filtration by weighted homogeneity and has inverse translation; for a singleton marked dep=1 coordinate it is ordinary additive translation. S is the dual low-T-weight monomial support in the total-weight<N space. For each distinct marked coordinate in T^c additionally shift to the origin atom center. This preserves the total-weight filtration and the T-weight cutoff, since those coordinates have T-weight zero. Its D_i is now coordinate: its annihilator in the low-T space comprises monomials of exponent at least h_i in that coordinate. We treat such coordinates as spectators from now on, so subsequent changes preserve these D_i. For each marked coordinate in T a shift difference a_i∈K is fixed; its origin-high primal constraint is divisibility by l_i(x)^{h_i}, l_i=x_i+a_i. If repeated appearances use the same marked coordinate, they have the same center, and simply different h_i (the rule may already exclude repeated positive marks via coprimality).

Fix a spectator monomial I in all variables other than the marked dep=1 coordinates in T, and let q be the number of those active marked coordinates. Let d=max integer j with w(I)+j<N, m=min(d,floor(θN−w_T(I))). Skip empty blocks. Since each active coordinate has weight 1, this block is polynomial degree≤d in q variables, with S's primal quotient its truncation to degree≤m. The annihilator of D_i on this quotient is the projected image U_i of l_i^{h_i} P_{≤d−h_i}. If h_i>d then U_i=0.

**Common polarization change.** Homogenize to degree d with variable z0. The projection to degree≤m is, up to a single diagonal invertible rescaling common to every i, the map ∂_{z0}^{d−m}: homogeneous degree d→homogeneous degree m. Indeed a monomial x^a z0^{d−|a|} is killed for |a|>m and multiplied by (d−|a|)!/(m−|a|)! otherwise. The source inequality d<N≤p ensures these integers are units. This use of ordinary derivatives is over a bounded degree strictly below p, not a division by arbitrary factorials in the Witt ring.

Let ℓ_i=d−h_i≥0. If a_i≠0 then
    ∂_{z0}^{d−m} [ (x_i+a_i z0)^{h_i} Sym^{ℓ_i} ]
       = (x_i+a_i z0)^{max(0,m−ℓ_i)} Sym^{min(m,ℓ_i)}.
Containment holds by Leibniz since at most d−m linear factors are differentiated. For equality by dimension: in the unhomogenized truncated degree≤m ring, (x_i+a_i)^{h_i} is a unit, so the map from P_{≤ℓ_i} has rank dim P_{≤min(m,ℓ_i)}. If a_i=0, the derivative does not touch the x_i factor; its image is x_i^{h_i} Sym^{m−h_i} if h_i≤m, otherwise zero. Here h_i>θN≥m, so it is zero as expected for coincident centers. Ignore those zero images, hence their D_i are full in the block.

The independent linear forms x_i+a_i z0 (for the remaining distinct active i) extend to a basis of the q+1 homogeneous degree-one variables. Thus their power subspaces in degree m are all spanned by subsets of a **single monomial basis**. Pull that basis back through common polarization rescaling and dualize. This proves the claim for active coordinates on each spectator block; outside-T D_i were already coordinate by spectator exponent, so direct sum combines all the actual D_i. This proof is compatible with weighted spectator variables, since only the q active marked variables use homogenization and all their weights are 1.

## Exact relaxed envelope

Let B=Σβ_i≥γ≥0, and in the common basis define a weight of basis vector e by a_e=Σ_{i:e∈D_i}β_i−(B−γ), where e∈D_i means the basis vector is in the corresponding coordinate subset. Then

    max_{V≤S} (Σβ_i dim(V∩D_i)−(B−γ)dim V)=Σ_e max(a_e,0).

Proof: choose a common coordinate order and echelon pivot basis for V. Its intersection with any coordinate subset has dimension at most the number of V pivots in that subset, hence objective≤sum of pivot weights. The coordinate span of all positive-weight vectors attains equality. When a forced c⊆V is itself coordinate the maximum is sum of its forced weights plus positive remaining weights. For arbitrary c the unconstrained expression remains a rigorous upper bound, and adding all positive axes to any feasible V never decreases the objective. No claim of simultaneous diagonalization of c without checking its actual ω-filter.

This gives an exact worst-P relaxation after dropping forced c, and prices joint overlap, not only independent directional leak counts. It does not prove the actual rule always holds: the forced constant atom and the actual P_i can give additional rebates, and prime choice remains arithmetic.

Three archive mechanisms: [marked comparison gluing](https://github.com/eliottcassidy2000/math/commit/fa635c9a848f2c90ec5b22a7f8c73575f271e002), [joint proper-face repair](https://github.com/eliottcassidy2000/math/commit/c32339b42f1c827212b5e5b6be84154a300d83fd), [weighted monomial Newton basis](https://github.com/eliottcassidy2000/math/commit/74c91f961424bbcb754f52df6543cf22d2336836). The shared polarization is what makes previously separate atom charts compatible.

## Stronger completion: the constant atom c IS simultaneously coordinate

The caveat above can be removed for the actual M56484 constant atom. Its primal subspace is the strict low weighted filtration w240864(ω,γN) with ω≥0. It is invariant under all the Witt translations used above (weighted homogeneity and inverse translation); the additional shifts of marked outside-T degree-one variables preserve it as well. In each fixed spectator block its projection into the S quotient is precisely the monomial span

    w_ω(I)+Σ_i ω_i a_i < γN, |a|≤m.

The common derivative diagonal rescaling does not change this monomial span. After homogenization to degree m it is still a weighted filtration if z0 has weight zero. Now choose the linear basis consisting of z0 AND all active forms l_i=x_i+a_i z0 (including x_i when a_i=0). The change x_i=l_i−a_i z0 preserves that weighted filtration in BOTH directions, since replacing x_i or l_i by z0 can only decrease weight (ω_i≥0). This works for arbitrary unequal ω_i, including zero. Consequently the primal constant cutoff is coordinate in exactly the same homogeneous basis as all U_i. Its annihilator c is coordinate too.

Explicit receipt: index the block by b_i≥0, Σb_i≤m, with homogeneous monomial z0^(m−Σb_i) Π l_i^b_i and dual basis e_(I,b). Then
- c membership iff w_ω(I)+Σω_i b_i ≥γN (strict low filtration in source);
- an inside-T marked D_i with nonzero shift and h_i≤d has membership iff b_i<max(0,m−(d−h_i)); if h_i>d or shift zero it is all of the block;
- an outside-T marked D_i has membership iff its actual spectator exponent j_i<h_i.

For each e let a_e=Σβ_i 1[e∈D_i]−(B−γ). The forced-V objective in Gauss's exact unrestricted-P envelope is therefore **exactly** Σ_{e∈c} a_e + Σ_{e∉c} max(a_e,0). This retains all marked directions, the true γ and ω cut, and the forced constant assignment. Computing it is finite monomial enumeration with no subspace search. Whether the resulting worst-case defect is ≤tolerance for every admissible arithmetic input remains a distinct question; the actual P_i can give additional nonnegative rebates. No external source claim or Lean verification is asserted.
