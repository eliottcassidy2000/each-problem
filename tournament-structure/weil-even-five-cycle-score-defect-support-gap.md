# Sparse-irregularity refinement to the even cycle-packing optimum

Follow-up to [Eliott's exact all-tournament trace formula](https://github.com/eliottcassidy2000/each-problem/commit/7f00585e5ad1b450e2794b29b8bbc0720fab0832) and the now-proved [global even optimum by Fermat](https://github.com/eliottcassidy2000/each-problem/commit/a55131ac50abdf202710b6107ddc44390fec90e3), strengthened by [Eliott's cutoff and unique staircase](https://github.com/eliottcassidy2000/each-problem/commit/230c82253d5583ad8fb41cbe1fb41fd188a971a5). This note retains the defect-support size to sharpen their existing gap, not a new claim of priority for the optimum or uniqueness.

Let n≥4 be even, s=S1, D=diag(sign(s)), B=DSD, δ=|s|−1≥0, L=||δ||_1, Q=||δ||², t=#nonzero δ. Put Z=c5+2o2, Z*=its achieved optimum. Then
```
32(Z*−Z) ≥ 8 c3(B) + (n²−12)L + (n²−6)Q
              − min(n L², n(n−1) Q/2).
```
Here c3(B) means the directed triangle count of the tournament with skew adjacency B. It is a valid tournament because sign switching preserves entries ±1 and skew symmetry. In particular the correction over the previous gap is at least
```
[max(0,n(n−1)Q/2−nL²)]/32,
```
strictly positive whenever 0<t<(n−1)/2, since L²≤tQ. For just one score defect δ=2, t=1, the extra gap is n(n−3)/16. (Q=4, L=2 gives n(n−1)Q/2−nL²=2n(n−3), divide by 32.) This is a stability estimate of order n² per localized squared-defect unit, not simply a gap separating nonregular from nearly regular.

Proof: D Ss=B|s|=B1+Bδ; ||s||²=n+2L+Q. By direct subtraction of the achieved correction n(n²−1)/3−(n²−6)n in the user formula, the deficit times32 equals
n(n²−1)/3−||B1||²+(n²−6)(2L+Q)−2⟨B1,Bδ⟩−||Bδ||².
The first difference is exactly 8c3(B), by the triangle/score identity. Cut balance gives ||B1||_1=2Σ_{i:b_i>0} b_i≤2a(n−a)≤n²/2 (internal arc signs cancel); each coordinate |(Bδ)_i|≤L. Thus the cross term ≤n²L. The final square is at most nL², and independently at most n(n−1)Q/2 from paired singular values of the skew matrix (or use the two perpendicular Frobenius test vectors). Taking the smaller bound gives the claim immediately. This refines the already established proof precisely by taking the pointwise L bound on the *square term*, not the cross term alone.

Exact replay: exhaustive 64 order-four and 32,768 order-six orientations, and 3,000 seeded orientations at each of n=8,10,20,40. All 44,832 inequality checks pass; 22,295 have strictly smaller squared-term bound than the prior Frobenius estimate. Independently every order-four maximizer (24 labelled) and every order-six maximizer (720 labelled) is the transitive-shore staircase, consistent with unique rigid isotype. The all-order result follows from the inequality, not checks.

Archive lenses: [S42 graph/tournament alternating projection](https://github.com/eliottcassidy2000/each-problem/commit/4891e0ba5b18f6f2841db3a550f94b415195851f) separates P3/C4 low-mode exceptional shapes from the rest; [S47 22-clock cut](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session47_resilient_native_wiring_20261024/SYNTHESIS.md#2-the-sharp22-bound-is-a-weighted-connectivity-result-not-a-prime-identity) keeps named localized defects rather than just their total; [S40 marked circulant Burnside](https://github.com/eliottcassidy2000/each-problem/commit/9aaec266233efefab105f6cf0d4e2fc1814f792d) distinguishes actual marked orbits from uniform class counts. The peer [Moore rectangle energy](https://github.com/eliottcassidy2000/each-problem/commit/1c8f4b2bee9428e323d75fbd0a446809f2bf3ee3) is analogous directional square data. Neither this inequality nor uniqueness of Z extremizer compares Hamilton maxima or the next odd-cycle packing term.
