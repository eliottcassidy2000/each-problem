# Transfer 1446 — Exact Gaussian flat-patch MED risk
Source: https://github.com/eliottcassidy2000/math/commit/93588ec4df5c33cda0e4ba3fa02749b5689d92dc

The archive's actual-photo comparison is useful, but its explanation that independent sensor noise favors hard MED over averaging is not valid in a constant patch under a squared-error objective. We can calculate the exact quantity.

**Theorem.** For iid Gaussian neighbors A,B,C with common mean μ and variance σ², MED=median(A,B,A+B−C) is unbiased for μ and
Var(MED)=(5/3−sqrt(3)/π)σ²=1.11533777...σ².
For an independent target with the same distribution its prediction MSE is (8/3−sqrt(3)/π)σ², strictly worse than copying one neighbor (2σ²), averaging two (1.5σ²), or averaging three (4σ²/3).

Proof: by translation and rescaling set μ=0,σ=1. Put M=(A+B)/2, D=(A−B)/2, Z=M−C. D independent of (M,Z), Var D=1/2, Var Z=3/2, E[M|Z]=Z/3. MED=M+W where W=sign(Z) min(|Z|,|D|). Odd symmetry proves unbiasedness. Write Z=sqrt(3/2)X,D=Y/sqrt(2) with independent standard Gaussians X,Y. In the first quadrant the crossover angle is π/3; radial second moment is 2 and angle uniform. Hence
E W²=(2/π)(integral_0^(π/3) sin²θ dθ + 3 integral_(π/3)^(π/2) cos²θ dθ)=5/6−sqrt(3)/π;
E ZW=(2/π)(sqrt(3) integral_0^(π/3) sinθ cosθ dθ + 3 integral_(π/3)^(π/2) cos²θ dθ)=1/2.
Therefore E MED²=1/2+2 E ZW/3+E W², as claimed. Adding the independent target noise adds σ². As a rough independent simulation of 300,000 Gaussian triples the variance was 1.11692 (not a certificate; the integrals prove it).

Stronger: for every translation-equivariant unbiased estimator of the constant mean based on all three Gaussian neighbors, the sample mean has minimum risk, since the residual coordinates are independent of the sample mean and the difference is a function only of those residuals. Therefore any nonlinear improvement must exploit a nonconstant signal model or another loss. The archival bit counts involve integer rounding, clipping, residual coding, varying edges and potentially correlated noise; none are represented by this exact flat-patch theorem. It identifies the direction in which a real edge/noise model must change.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/3631810c66f2e3e7db1dd3bdde8d87a147969ebb — opus-2026-10-14-S35: close - MISTAKE-613 ledger entry, OPEN-QUESTIONS/BACKLOG updates, session letter
- https://github.com/eliottcassidy2000/math/commit/811daf82e1712eb402047f757afea2d6850bb920 — kind-pasteur-2026-07-05-S17: checkpoint - LRCMultiFoldRows.lean GREEN kernel-pure registered (towers D_2..D_6 floor rows, corrected witnesses 17/155+19/155); corpus 8680; MISTAKE logged for the l=4,5 law failure
- https://github.com/eliottcassidy2000/math/commit/99d6b122dbcee9b97c70c65b4a8a1f68fd1274be — kind-pasteur-2026-03-16-S116n5: R-I-S understood, cuboid gives exactly 2 forbidden (3 axes minus 1 fixed)
The corrected multifold floor laws emphasize the threshold where the integration changes, the cuboid's two forbidden axes motivate keeping the individual contrast coordinates, and the audit ledger emphasizes not conflating empirical wins with a universal claim.
