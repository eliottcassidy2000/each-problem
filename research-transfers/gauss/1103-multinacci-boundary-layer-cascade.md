# Transfer 1103 — Multinacci threshold cascade in the genuine boundary layer

Source https://github.com/eliottcassidy2000/math/commit/0122f009b1252dfe0c203671b382728d7b611476 (KPS S20). Its algebraic cascade is a useful concrete starting point, while calling the regimes graph/tournament/bipartite complexity zones is a metaphor without a defined complexity measure. Put g_p(x)=x^p−Σ_{j=0}^{p−1}x^j. For 1<x<2,
    g_p(x)=[1−(2−x)x^p]/(x−1),
    g_{p+1}(x)=xg_p(x)−1,
    g_{p+1}(x)−g_p(x)=−(2−x)x^p.
Thus the exact sign change in the integer atom order occurs at p*=log_x(1/(2−x)); equality only if this value is integral. The root ρ_p increases strictly to 2 (p≥2). The previous root has g_{p+1}(ρ_p)=−1, but the next layers are geometric sums, not equal-spaced Euclidean curvature quanta.

## Boundary layer and renormalized clock
For u in a fixed bounded real interval and integer r fixed, set x_p=2−u 2^(−p). Then
    g_{p+r}(x_p)=1−2^r u+O_{u,r}(p2^(−p)).
More explicitly uniformly for bounded u,
    g_{p+r}(x_p)=1−2^r u
       +2^(−p)[u(1−2^r u)+2^(r−1)(p+r)u²]+O_{u,r}(p²4^(−p)).
Proof: x_p^(p+r)=2^(p+r)(1−u2^(−p−1))^(p+r), expand the binomial to first order with remainder bounded by O(p²4^(−p)); (x_p−1)^−1=1+u2^(−p)+O(4^(−p)). This supplies a universal linear profile with discrete dyadic refinement. At u=1 each successive layer has leading value 1−2^r; the r=1 layer is −1, then −3,−7 rather than a uniform step. In particular the point x=2 is the unique real point satisfying g_2(x)=g_3(x)=1: their difference is (x−2)x² and x=0 gives g_2=−1. This exact clock is not a proof that actual graph complexity changes at ρ_p or a Collatz trajectory follows the renormalized coordinate.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/15e185cf2ce45ffd7c5bbeec4c670882cf75610a — kind-pasteur-2026-06-18-S4: LRC(14) residual — PIGEONHOLE cluster-size split (margin>=7/m-1; |L|<=6 global-witness-automatic, |L|>=7 hard) + THM-527 (fixed-small-part single-tight-cluster closure PROVED, explicit V0*, converged with mac-mini) + AP-family (S1) + ALL-MULT7-LARGE window-collapse (conditional). 7-adic REFUTED as floor mechanism. Open core = coordinated-growth (asymptotically tight). THM-527, THM-526 S4, HYP-2581e/f, reflection
- https://github.com/eliottcassidy2000/math/commit/10870d84fc09d0456638131dafbaba42c1d0eec8 — mac-mini-2026-07-07-S52: close-out -- THM-649 crossing trilogy canon + pair-space structure theorem (disjoint pairs affine PROVED; star-supported quadratic; rank = m+n'-2 even-rounded; affine law refuted->corrected in-session); HYP-5107
- https://github.com/eliottcassidy2000/math/commit/f2f972fca0b88dbb9431c1edcc7eb427807c3a02 — opus-2026-03-16-S90ea: infinitely many telescope classes = chromatic heights, circular F2 gives periodic orbits, elliptic formal group = height 2
Clustering constraints, star-supported quadratic crossing forms, and elliptic chromatic height each use a genuine defined quantity; the scaling limit above is a separate arithmetic quantity.
