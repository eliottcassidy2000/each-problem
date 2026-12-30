# Balanced near-central curvature with unbounded central volume

A refinement of [44947a9](https://github.com/eliottcassidy2000/each-problem/commit/44947a9eabf0fd52a03a12d5507ab496263a11e5): even a uniform bound on the signed truncated inverse-square sum need not price the central volume, if one permits real signed curvature as in the synthetic analytic theorem. This remains an analytic model, not an example of arithmetic L-functions.

Fix r>=1, set c=log 2, and choose 0<δ<1/10. Use the meromorphic model

 F_δ(z) = (1-e^(-cz))^(r) /
     ((1-e^(-cδ)e^(-cz))^2
      (1-e^(icδ)e^(-cz))
      (1-e^(-icδ)e^(-cz))).

Its right-half-plane logarithmic Dirichlet coefficients have magnitude <=(r+4)/j at the prime powers 2^j, and its numerator and denominator are bounded uniformly by exponential-type bounds. The central zero order is r; its central absolute leading coefficient is

 c^r / [(1-e^(-cδ))² |1-e^(icδ)|²] ≍ c^(r-4) δ^(-4).

There are exactly three noncentral nearby poles, at -δ, iδ, -iδ, of orders 2,1,1. They **all enter the centered disk at the same radius**. Their signed inverse-square contributions cancel:
 
 -2/(-δ)^2 -1/(iδ)^2 -1/(-iδ)^2 = 0.

All other noncentral singularities lie on translated copies of the imaginary period lattice 2πi Z/c, a uniform distance from the origin. Their absolute inverse-square sum is uniformly bounded by a convergent sum over nonzero integer translates. Consequently every truncated signed inverse-square sum is bounded uniformly in both δ and truncation radius R. The total curvature variation is also uniformly O_r(1+R) on any disk, and all multiplicities are literal integers. The central coefficient nevertheless grows without bound.

The pole locations on Re z=0 are allowed by the source's half-plane support condition Re z<=1/2; the function is already meromorphic on the plane. This example shows that the signed quadratic resonance bound in [IV, global factorization](https://github.com/openai/math/blob/0364b3e06d1c3b91010358658966a9ae79491f15/preprints/Synthetic-arithmetic-cohomology-IV-L-functions-of-abelian-varieties-December-25-2026/build/main.tex) cannot, on its own, fill the negative logarithmic moment gap.

The model does not meet the arithmetic requirement that Euler factors arise from actual fixed-dimensional abelian varieties, and it does not satisfy the extra full holomorphic completion and functional equation. It matches only the analytic estimates enumerated above. A successful arithmetic proof needs an additional structural input controlling the negative weighted mass or otherwise bounding the central regulator.
