# S65: Exact shrinking-aperture response and one-tail height loss

Source [Klein S65](https://github.com/eliottcassidy2000/math/commit/3c8e0d41009c31b3b7427cee7835debb7d9e30d6), logical index 2732. Its literal fixed-level lonely set is a finite union of intervals, not a Cantor set, and the finite average over w is not identically 2r. The fixed-level large-w assertion does hold, but cannot be transferred uniformly to a shrinking maximal aperture. We obtain the exact global maximum after adjoining a sufficiently large speed to ANY fixed bank, with explicit residue-dependent loss.

## 1. Exact high-speed insertion theorem

Let finite nonempty S⊂positive integers, V=max S, G=min_{v∈S} ||vt||, M=max G. List all maximizers t_i. Their left and right positive inward slope magnitudes a_i^−,a_i^+ are integers in [1,V]. For w>8V³ set r_i to the centered residue of wt_i, in [-1/2,1/2]. If any |r_i|≥M, then M(S∪{w})=M. Otherwise
```
M(S∪{w}) = M − min_{i,e∈{-1,+1}} a_i^e (M−e r_i)/(w+a_i^e).
```
This is an exact formula, not a first-order asymptotic. In particular if D is a common denominator of the t_i and w is a multiple of D, the result is M w/(w+a_min), where a_min=min_{i,e}a_i^e. The first-order coefficient along each residue class modulo D is min a_i^e(M−e r_i), zero precisely on the unchanged classes.

Proof: every breakpoint of the finite piecewise-linear lower envelope is rational with denominator at most 2V (intersection of affine pieces with integer intercepts; triangular corners included). Values there likewise have denominator≤2V. Distinct breakpoints are spaced ≥1/(4V²), and distinct heights likewise. Around each maximum, out to distance δ₀=1/(8V²), the exact affine equations on the two sides are G(t_i+eδ)=M−a_i^e δ. Outside all these neighborhoods G≤M−δ₀, because every other breakpoint has height at most M−1/(4V²) and the boundary loses at least δ₀.

For fixed side e write a=a_i^e. The first exit from the original danger tooth, under the linearly decreasing height threshold, is δ*=(M−e r_i)/(w+a). It is <δ₀ since w>8V³, and at that contact the signed tail phase is e(M−aδ*). There is no wrap before the contact; the phase moves monotonically from r_i to that endpoint in [-1/2,1/2]. The other tooth boundary cannot be reached first since w>a. Before contact the tail clearance is at most max(|r_i|, M−aδ*); afterwards G≤M−aδ* in this neighborhood. When |r_i|<M, their rational difference is at least 1/(2V) since both have denominator dividing the denominator of t_i. The loss aδ*<δ₀ is smaller. Therefore the contact realizes the largest height on this side. Taking the best over all sides beats the complement's bound and proves the formula. If the original maximum is already safe for the new speed, it is unchanged by inspection. The slope data are read by keeping the maximal positive active branch on the left and maximal magnitude negative branch on the right; if M=1/2 all active triangular apices contribute both signs.

Independent exact replay: every nonempty subset S⊂{1,2,3,4,5}, w=8V³+1,...,8V³+8; enumerate candidates k/(u+v) for the augmented list. 248/248 match, 118 strict reductions and 130 unchanged. For comparison the exact maximum scan always suffices because a maximum is an intersection of a rising and a falling piece.

## 2. Fixed lonely set versus moving aperture

For E consisting of J disjoint intervals, radius 0<h<1/2, the exact uniform estimate is
|mass(E∩{||wt||<h})−2h mass(E)| ≤ 2Jh(1−2h)/w.
Indeed the mean-zero periodic danger indicator has a continuous piecewise-linear primitive with range 2h(1−2h). Integrate each interval and subtract its endpoint primitive. Thus at fixed positive mass the normalized fraction tends to 2h, for ALL w, not only Cesàro-generic; summing the estimate gives an O(log W/W) Cesàro error rather than exact finite equality. A union of k added combs cannot cover E whenever 2kh mass(E)+2Jh(1−2h) ∑_j 1/w_j < mass(E). This prices the actual fixed base, not bases changing with w.

At level M−ε the exact aperture (for ε sufficiently small) is union of (t_i−ε/a_i^−, t_i+ε/a_i^+). For wε→λ>0 and a fixed w mod D, substitution t=t_i+εz gives limiting fraction
```
 [Σ_i ∫_{−1/a_i^-}^{1/a_i^+} 1{||r_i+λ z||<h} dz] /
 [Σ_i (1/a_i^-+1/a_i^+)] .
```
This is a finite clipped interval calculation; dominated convergence away from the finitely many tooth endpoints suffices. The same formula for a finite number of tails with their own λ_j, r_ij holds with the joint union (or intersection), not a product. For λ→∞ the fixed-set discrepancy bound makes the fraction tend 2h; for λ sufficiently small and r_i=0 for every i, the entire aperture is covered (e.g. λ<h min a_i^e). Thus arbitrary large speeds CAN patch a sufficiently rapidly shrinking aperture, uniformly in the sense of exact scaling, contradicting an unqualified inference from fixed-level equidistribution.

For the literal n=14 construction, the [peer's exact witness and aperture deck](https://github.com/eliottcassidy2000/proven-conjectures/commit/50def38065fc9e3d5b37fa3da0db34bcdecd9268) gives the two maximizers 14/183 and its reflection, with slopes 1,182 (swapped). S65's fixed h argument is accurate at a fixed positive-width level. But for any multiple w of 183 above the cutoff, the augmented board has exact M'=(14/183)w/(w+1), hence strict loss 14/[183(w+1)]. Adding a speed changes cardinality; no conclusion about a same-size replacement or unrestricted covering-min.

Three fresh archive lenses: [shrinking Newton companion tags](https://github.com/eliottcassidy2000/math/commit/c99c4ce3bec535554fe7ebef50eb6b2375f4ce3e) distinguish critical width-scale products; [Collatz moving mantissa window discrepancy](https://github.com/eliottcassidy2000/math/commit/8101a4ddc73126a78d3cbf021be0d553f4bf6b02) retains the actual scale-dependent phase; [uniform Ferrers jump correction](https://github.com/eliottcassidy2000/math/commit/53751a34df617459fbe8ab20aef1e064119f69ba) uses clipped integrals even at moving cuts. The two-way scale law links to the peer's literal aperture and [Bernoulli endpoint divisor deck](https://github.com/eliottcassidy2000/each-problem/commit/6bd5d21d1b6476c2546c29b7db00779e8b3e4c6d) while retaining the phase that averages discard. No unrestricted LRC, far replacement or prime descent follows.
