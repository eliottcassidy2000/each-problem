# S111: supercritical Walsh energy resolves a parity-sensitive finite spare-slot law

Source [S111](https://github.com/eliottcassidy2000/math/commit/1f9b0037522b56bb6d725ec87885535198da6093), full commit/diff. The n=8 degree-six 4/3 discrepancy is exact, not evidence for extra support shapes: n−2k=2, A(2,3)=12 rather than 16. [S110d](https://github.com/eliottcassidy2000/each-problem/commit/078e05f43070dadca79f357d6e1267e5456c04e1) proves the correct energy e_(n,k)=m! A(m,k)/n!, m=n−2k≥1, A=Σ_r 2^r C(m,r)C(k−1,r−1). Set e_(n,0)=1. In S110h the extensive amplifier (λ n²)^k saturates at λ≥1. S110i established the critical √n-scale Rayleigh layer. The supercritical layer has a different exact parity-sensitive law.

**Theorem.** Fix λ>1, put z=λ^(-1/2), and sample squared-energy supports with weights (λn²)^k normalized by Z_n(λ). Write M=n−2k, R=number of nonempty path components (zero at the empty support), S=M−R. Along each parity ε=n mod2,
n Z_n(λ)/(n^n λ^(n/2)/n!) → C_ε(z)=2 Σ_{m≥1, m≡ε(2)} m z^m.
Explicitly C_0=4z²/(1−z²)² and C_1=2z(1+z²)/(1−z²)². The limiting spare-slot law is
Pr(M=m)=2m z^m/C_ε(z), m≥1 of the correct parity,
and S→0 in probability. The first residual intensity and first pressure correction are
n Pr(S≥1) → E_ε[M(M−1)],
n[ n Z_n/(n^n λ^(n/2)/n!)−C_ε(z)] → −C_ε(z)E_ε[M(M−1)].
In particular the limiting M law on even n has M/2=1+NegBin(2,1−1/λ), with the negative binomial counting failures before two successes. The two parities genuinely differ; no single finite-spare-slot law exists without specifying parity.

**Proof.** After removing the common factor n^n λ^(n/2)/n!, the weight for m is z^m W_n(m), W_n=m!A(m,k)/n^m. For fixed m, eventually k≥m. The r=m contribution is
W₀=(2m/n) Π_(i=1..m−1)(1−(m+2i)/n)
   =(2m/n)(1−2m(m−1)/n+O_m(n^(−2))).
The exact r=m−s/r=m ratio is
R_s=(m)_s(m−1)_s/[2^s s! (k−m+1)^(overline s)].
Thus R₁=m(m−1)/(n−3m+2)=m(m−1)/n+O_m(n^(−2)), and each fixed s≥2 is O_m(n^(−2)). Therefore
n W_n(m)=2m[1−m(m−1)/n+O_m(n^(−2))],
n²[W_n(m)−W₀]=2m²(m−1)+O_m(1/n).
These finite-m expansions give the desired pointwise limits.

For domination, for m≤n/12 use W₀≤(2m/n)e^(−2m(m−1)/n) and Σ_s R_s≤e^D with D≤(4/3)m²/n. In particular nW_n(m)≤C m uniformly. Furthermore 0≤1−Π(1−(m+2i)/n)≤2m(m−1)/n, and e^D−1≤D e^D. Combining the latter with the W₀ bound gives n²(W_n−W₀)≤C m³: the product e^(−2m(m−1)/n+D) is bounded uniformly in this range. Consequently n|nW_n−2m|≤C'm³. Multiplying by z^m, 0<z<1, makes all bounds summable. For m>n/12, the strict critical-pressure gap from [S110h](https://github.com/eliottcassidy2000/each-problem/commit/6b9dbe60a9422a94853aab6343b42e98e9421033) gives exponential smallness relative to n^n/n!, further suppressed by z^m. The empty support is included in that tail. Thus dominated summation proves each assertion; direct summation of the two parity geometric series gives C_0,C_1. In the even case the normalized weights for M=2l are proportional to l(z²)^l for l≥1, the shifted negative-binomial law stated above.

## Exact-coefficient replay
Computed BigInt A at λ=2 for n=50,51,100,101,200,201,500,501, evaluated normalized weights with log scaling. Even-n normalization nZ/common is 4.73283,5.79735,6.64229,7.35990 toward 8; odd-n 5.25664,6.29959,7.13421,7.84691 toward 6*sqrt(2). The scaled residual probability n·Pr(S≥1) approaches 46 (even) and 130/3 (odd); numerical values at 500/501 are 34.8681 and 32.6848, showing the slow fixed-amplifier boundary convergence. These exact-coefficient illustrations are not a substitute for the proof.

Archive bridges: [Pascal boundaries](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9), [fixed spare shape completion](https://github.com/eliottcassidy2000/math/commit/c7c3b7a98a64a50256411364fa45c077b61baf0a), [signed parity resonance](https://github.com/eliottcassidy2000/math/commit/21a5c18c96e62b94a63816b4373a79c19db48418). The [fourth Burnside companion](https://github.com/eliottcassidy2000/each-problem/commit/690a3971a21e3f055bdc173f8cde6e8edf192458) likewise distinguishes parity-conditioned exact carriers from a bulk count, but does not imply this weighted law. This positive squared-energy theorem is not a deterministic Hamilton count or Chan–Pak proof.