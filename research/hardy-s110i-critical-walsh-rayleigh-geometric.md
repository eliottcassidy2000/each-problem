# S110i: critical Walsh window is Rayleigh with a geometric block-deficit law

Source [S110i](https://github.com/eliottcassidy2000/math/commit/e1ce8dc4adb6e13f0d38145023791dd6ad9b92b8), complete commit and diff. The archived degree-six deficit 4*C(m+1,3) is correct: 2m³−A(m,3)=2(m³−m)/3. Its suggested varying block magnitudes are not: the exact support weight is still 4^r(m!)²; the missing factor is the ordered-composition count, not a hidden interaction between otherwise disjoint components.

From [S110d](https://github.com/eliottcassidy2000/each-problem/commit/078e05f43070dadca79f357d6e1267e5456c04e1), let e_(n,k)=A(m,k)/(n)_(2k) with m=n−2k≥1, A(m,k)=Σ_r 2^r C(m,r) C(k−1,r−1), and e_(n,0)=1. [S110h](https://github.com/eliottcassidy2000/each-problem/commit/6b9dbe60a9422a94853aab6343b42e98e9421033) proves the extensive tilted energy has degree saturation at λ=1. Here is the sharp boundary layer, including the named run deficit.

**Theorem.** Draw a squared Walsh support weighted additionally by (n²λ_n)^k, λ_n=exp(θ/√n), with θ fixed real; normalize the resulting total Z_n. Let M=n−2k and R be the number of nonempty path components; use R=0 for the empty support. Then
Z_n/[ (n^n/n!) exp(θ√n/2) ] → I(θ)=∫₀∞ x exp(−x²−θx/2) dx.
The joint law of (M/√n,M−R) converges to (X,S) where X has density x exp(−x²−θx/2)/I(θ) for x>0, and S|X=x is Poisson(x²). At θ=0, I=1/2, X is Rayleigh with density 2x exp(−x²), and the marginal S is exactly geometric in the limit: Pr(S=s)=2^(−s−1), s≥0. Thus the critical spare-slot width is genuinely √n, and the residual component count is O(1), not a scalar artifact.

**Proof.** At fixed m, remove the common factor n^n/n! and λ_n^(n/2) from the energy, leaving
W_n(m)=m! A(m,k)/n^m · exp(−θm/(2√n)).
First take θ=0 and m/√n→x>0. Then k=(n−m)/2≥m eventually. The term r=m contributes
W₀=(2m/n) Π_(i=1..m−1) [2(k−i)/n].
Each factor is 1−(m+2i)/n. Taylor expansion of the logarithms gives Σ log =−2m(m−1)/n+O(m³/n²), so W₀∼(2m/n)e^(−2x²). The exact ratio of r=m−s to r=m is
R_s= C(m,s)2^(−s) C(k−1,m−s−1)/C(k−1,m−1)
    = (m)_s(m−1)_s/[2^s s! (k−m+1)^(overline s)].
It tends to x^(2s)/s! for every fixed s. Also R_s≤D^s/s!, D=m(m−1)/[2(k−m+1)], which remains bounded on compact √n-scale intervals. Dominated summation gives ΣR_s→e^(x²), W_n(m)∼(2m/n)exp(−x²), and the conditional Poisson law. The same local estimates are uniform on compact positive x intervals; restoring θ inserts exp(−θx/2).

To justify passage from local asymptotics to the whole positive spectrum, use m≤n/12. Then W₀≤(2m/n)exp(−2m(m−1)/n) by log(1−u)≤−u, while D≤(4/3)m²/n (since 2(k−m+1)=n−3m+2). Hence
W_n(m)≤(2m/n) exp(−(2/3)m²/n+2m/n+|θ|m/(2√n)).
This gives integrable Gaussian tail bounds after scaling and gives O(ε²) mass when m≤ε√n. The range m>n/12 is exponentially small relative to the common factor: S110h's uniform entropy estimate at λ=1 has a strict pressure gap away from b=1/2, and the critical-window multiplier exp(O(√n)) cannot remove it. The empty support also has exponentially small relative weight, by Stirling. Allowed m have the parity of n, hence lattice spacing 2/√n in the scaled coordinate. The local formula and dominated Riemann-sum estimate yield the stated normalization and distribution, with no parity factor missing. For θ=0, X² is exponential of mean one, and averaging the conditional Poisson probabilities gives ∫₀∞ exp(−u) exp(−u)u^s/s! du=2^(−s−1). This establishes the claimed mixed law. It also implies that the critical residual is not identically zero even though almost all vertices are used by the dominant degree.

## Replay
Computed exact BigInt Delannoy coefficients and log-scaled weights for n=50,100,200,500,1000. At θ=0, Z_n/(n^n/n!) is approximately .544406,.531962,.522870,.514612,.510384, approaching .5; E[M]/√n is .91418,.90257,.89604,.89144,.88956, approaching √π/2≈.88623. Mean deficit M−R is 1.0870,1.0601,1.0416,1.0258,1.0180. Values illustrate the theorem; the exact convergence of the distributions is analytic as above.

Three archive lenses: [Pascal boundary layers](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9), [fixed support shape-completion](https://github.com/eliottcassidy2000/math/commit/c7c3b7a98a64a50256411364fa45c077b61baf0a), [degree-dependent moment detection](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033). The [conference Pfaffian second-moment threshold](https://github.com/eliottcassidy2000/each-problem/commit/d1a490ca9fc4de923c7d403b75747bcb14100f3c) is a separate spectral boundary. Here the Rayleigh/Poisson mixture is for a positive Hamilton squared-energy ensemble, not the deterministic Walsh t=1 value or unrestricted Chan–Pak.