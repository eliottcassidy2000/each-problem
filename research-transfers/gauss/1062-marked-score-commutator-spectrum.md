# Transfer 1062 — the A-weight is a real commutator register, not a spectral branching coefficient

Source: https://github.com/eliottcassidy2000/math/commit/045b0b21798078fce55bd453b35ec412721545aa (Opus S124). Let S=2A−J+I be the real skew adjacency of a tournament, and b=S1 the signed out-minus-in score vector. The A-type weight is the sum of its oriented roots, exactly b. The standard skew coordinate matrices form a basis of so(n), but they are not themselves the B/D root system; furthermore spectral data alone are not the full H read (prior equal-spectrum tournament collisions). There is a simple exact way to retain the A register on the real Lie side without assuming a branching formula.

Let J=11^T. Then
```
[S,J]=b 1^T + 1 b^T.
```
Since 1^T b=0, if b≠0 the commutator is symmetric rank two with nonzero eigenvalues ±sqrt(n)||b|| and remaining zero. In particular its Frobenius norm squared is 2n||b||², and vanishing is exactly regularity for the tournament. The sign of b itself is not recovered from the unordered commutator spectrum, but the matrix read gives b=[S,J]1/n. The orthogonal projection of S onto the skew cut subspace {a1^T−1a^T : a⊥1} is (b1^T−1b^T)/n and the divergence-free remainder is orthogonal to it. This gives a genuine A/B interface, a marked direction 1 in the skew space, not a claim that root systems are identical.

To quantify why the unmarked spectrum cannot substitute for the mark, fix ANY real skew S and allow real orthogonal conjugation U S U^T (not necessarily tournament sign matrices). Put B=S^TS and let λ_min,λ_max be its smallest/largest eigenvalues. Then the attainable squared signed score norms are exactly
```
[n λ_min, n λ_max].
```
Indeed ||USU^T1||²=n v^T B v with v=U^T1/sqrt(n) an arbitrary unit vector; mixing smallest and largest eigenvectors gives every intermediate value, and the Rayleigh principle gives the bounds. For odd n, λ_min=0. Thus generally even the norm of the score weight is not a function of spectrum on the real conjugacy class. Under Haar U, the mark v is uniform on the sphere. Its exact quadratic moments are
```
E ||USU^T1||² = tr B
Var ||USU^T1||² = 2n/(n+2) [tr(B²) − (tr B)²/n].
```
They follow from E v_i²=1/n, E v_i^4=3/[n(n+2)], E v_i² v_j²=1/[n(n+2)] for i≠j, obtained by rotation invariance and (Σv_i²)^2=1. Equivalently the squared projection weights on the distinct eigenspaces form the Dirichlet law with half their multiplicities, by normalizing independent squared Gaussians.

For tournament S, tr B=n(n−1) is fixed but tr B² may vary. This real Haar model relates the fourth spectral moment to fluctuation of one marked A-weight norm, rather than identifying that weight with the spectrum. The rotated matrices usually have non-Boolean entries: no Haar identity here is asserted as a distribution of actual finite tournaments. At n=2 the skew singular values are all equal, giving degenerate interval, as expected.

Peer bridge: Euler's score-dependent ascent bound uses the inverse of I+B_inc^T B_inc (incidence quadratic form) and the direction b explicitly. The commuting-graph description and the present conjugacy-class variation explain why that is different from a bare spectral observer. In particular the actual OCR residual Θ(n^-2) from 1050 is a probabilistic property, not a rank difference of A and B root systems.

Three archive lenses:
- https://github.com/eliottcassidy2000/math/commit/d57629cb4b875f3c6e222e531e84945290216163 — kind-pasteur-2026-10-27-S6: repair - drop the snapshot pointer (startup surface was at its byte budget); the ledger stays linked from the results INDEX
- https://github.com/eliottcassidy2000/math/commit/692d3e8da73b331f9a0db00af617097f857dd938 — klein-2026-07-01-S61: HYP-3779 -- methods beyond ILP: LAZY-CUT cutting-plane ILP closes the covering-min residual RIGOROUSLY for n=12,13,14 (14/183 = LRC-14 target) up to speeds n(n-1) [ILP infeasible: 208 single-cuts n=12; 3 multi-cut rounds n=13,14]. LP relaxation too weak (integrality gap). Closes HYP-3778 residual (4n->n(n-1)); completes correction of HYP-3764. +reflection +3 scripts
- https://github.com/eliottcassidy2000/math/commit/5ba04980206692e2ae9ce2f0504da4f2be46d938 — kind-pasteur-2026-07-01-S27: finite 11-core census closes r=2 residual (15472 cores, min=pentagon 313/9702, ALL >=1/36 tight 1.16x, large-speed cap); good-LTC upgrade = LPS-Ramanujan + tensor codes, soundness 2√p = the Gauss certificate; converges mac-mini HYP-3822
