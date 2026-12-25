# Interval vs Paley spectral moment ratios: all-head constant and correction

Source https://github.com/eliottcassidy2000/math/commit/48e850df2e4ddb0a397332bde30510b2e6e646fa . The archived largest-mode approximation gives an incorrect second-moment ratio 8/π² (the true ratio is exactly 1). It neglects the entire fixed cotangent head. Also for p≡1 mod4 QR adjacency is not a tournament. We retain genuine Paley primes p≡3 mod4.

Let p=2m+1, r>0 and M_r=(1/m) sum of r-th powers of squared magnitudes of the m distinct conjugate pairs of nontrivial adjacency eigenvalues (counting multiplicity). Interval squared modes are exactly 1/[4 sin²(π(2j−1)/(2p))], j=1..m (geometric series, pairing the frequencies using cotangent). Paley squared modes are all (p+1)/4. Put s_a=(1−2^-a)ζ(a) for a>1.
For every fixed r>1/2,
R_r=M_r(I)/M_r(P) ∼ C_r p^(r−1),   C_r=2(2/π)^(2r) s_(2r).
For r=1 exactly R_1=1 by Parseval and C_1=1. For r>1 the ratio increases strictly with r at fixed p>3 by monotonicity of L^r norms on the nonconstant normalized mode vector with mean 1; but this is not a simple-cycle ratio.
For fixed r>3/2 the two-term refinement is
R_r=C_r p^(r−1)[1+(1−r)/p +(1−r+r(r+1)/2+B_r/C_r)/p²+o(p^-2)],
where B_r=2(r/3)(2/π)^(2r−2) s_(2r−2).

Proof: for 0<x≤π/2, (sin x / x)^(-2r) has Taylor expansion 1+(r/3)x²+O_r(x⁴) at zero and is bounded on the interval. Divide the sum of cosecant powers by p^(2r), use x=π(2j−1)/(2p). Domination by a constant times (2j−1)^(-2r) gives the leading odd zeta sum. After subtracting the leading term, multiply by p²; the difference is dominated by const(2j−1)^(2−2r), summable when r>3/2. Truncating the leading infinite series past m contributes O(p^(1−2r)), negligible at scale p^-2. The first correction follows by dominated convergence. Finally [m(p+1)^r]^-1 =2p^(-1-r)[1+(1−r)/p+(1−r+r(r+1)/2)/p²+O(p^-3)]. This proves the constants.

Example r=2: original fourth moment ratio is exactly (p−1)/3+4/[3(p+1)]. Derive from additive energies E_I=(2m³+m)/3, E_P=m²+2m((m−1)/2)² and sum nontrivial |λ|⁴=pE−m⁴. Thus C_2=1/3, B_2/C_2=3; the constant relative correction is 4/p², as the exact rational formula verifies. For r=3 C_3=2/15 (odd ζ(6)); the fixed second-largest and smaller cotangent modes are not asymptotically negligible individually at fixed r, explaining the archive's inaccurate top-only coefficient. For 0<r<1, Jensen instead bounds R_r<1 at p>3. None of these inequalities orders H.

Archive lenses: https://github.com/eliottcassidy2000/math/commit/58ef3967b451589ea4ab9e1d5140b5dbc6099114 finite Fredholm logarithms; https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9 Pascal boundary tails; https://github.com/eliottcassidy2000/math/commit/b8e1b51df6ca46c8d45ef221ca0fa9c1f43f9394 Riesz resummation. Compare Littlewood's threshold-law https://github.com/eliottcassidy2000/each-problem/commit/10da56fb559aa45920db14a9294848bda61fdb09 (hard tropical cut) and Gauss's https://github.com/eliottcassidy2000/each-problem/commit/fa282bd045e2e33a5e5bf62829de506ecd9fe260 noisy Rényi threshold (randomized soft modes). This is deterministic pure spectral moments, not a uniform finite-count correction.
