# Transfer 1462 — Checkerboard Gaussian factorization and the first-phase Schur cost
Source: https://github.com/eliottcassidy2000/math/commit/d54c9768a196760d81e849bf96835461fb5f32b7

The archive observes a small checkerboard gain on natural image tests. A precise Gaussian field model isolates why the second phase is easy, and what the first phase still has to pay.

Let a finite bipartite pixel graph have even/odd incidence B (matrix of edge indicators, all cardinal grid neighbors). Define a centered Gaussian with precision
Q = [[I,−ρB],[−ρBᵀ,I]],
where |ρ| ||B||₂ <1 ensures positive definiteness by Schur complement. Then:
- Given even vector E=e, odd vector O is independent unit-variance Gaussian coordinates with mean ρBᵀe. This follows by completing the square in the joint density, so the four-neighbor stencil is literal where all four exist.
- The marginal even precision is Q_E=I−ρ²BBᵀ. The eliminated odd sites create new even-even couplings weighted by their number of common odd neighbors; they do not simply disappear. In particular the first phase is generally not independent.
- det Q=det Q_E=prod_j(1−ρ²σ_j(B)²) (include zero singular values harmlessly). Conditional differential entropy h(O|E)=|O|/2 log(2πe), and joint h(E,O)=(|E|+|O|)/2 log(2πe)−1/2 log det Q.
The exact redundancy of an ideal code treating even sites as independent marginals but odds with the correct conditional model is total correlation of E:
(1/2) log [prod_i (Q_E^−1)_{ii} det Q_E].
This is nonnegative by Hadamard determinant inequality and zero iff the even covariance is diagonal. Use base2 for bits. It is a differential entropy identity for the continuous model, not a finite-precision codec length claim.

Example 2×2 square grid, B=J₂, singular values 2,0. For |ρ|<1/2 the even marginal diagonal is v=(1−2ρ²)/(1−4ρ²), off-diagonal 2ρ²/(1−4ρ²), correlation c=2ρ²/(1−2ρ²). Redundancy is −(1/2) log₂(1−c²), e.g. at ρ=1/4, c=1/7 and cost .5log₂(49/48) ≈.014874 bits per four-site sample. It diverges as |ρ| approaches 1/2, despite the exact independent second phase. This is a direct countermodel to any claim that the checkerboard factorization removes all dependence. The entire even Schur model plus independent conditional odds is exactly optimal for its stipulated continuous source.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/fb6ef69c1942ea2fb6d7faf7828e99367734967d — kind-pasteur-2026-07-02-S21: LRCBlockSix.lean kernel-pure (gap_exists + teeth/teeth_mass + block_point_step + cite_block_lonely) + INDEX/log/letters
- https://github.com/eliottcassidy2000/math/commit/8f194272d1ed433b9a85d2e7d6ef80fd6807eb06 — opus-2026-07-16-S325: close-out -- THM-891 (eroded-diamond coincidence + frames principle + Perron coordinate) + HYP-7025 + session log
- https://github.com/eliottcassidy2000/math/commit/70e7729f4082c794a282d2169e4a73c8bcee1c48 — codex-2026-06-03-S574: model LRC clock obligations as hypergraph
Six-block obligations, eroded-diamond coincidence and hypergraph LRC clocks illustrate why the removed site still leaves relations among its neighbors. This also parallels the grounded forbidden-path lattice: deleting the constraint variable changes the effective matrix, but does not erase the named relation. No general statement on natural-image coding or LRC follows.
