# S20y: sharp all-clock quasi-elementarity and correction of uniform Fisher claim

Read the actual [S20y session](https://github.com/eliottcassidy2000/math/commit/b9c1443d4c7c553829b1bae49fb08264faab1dcd) and [information geometry reflection](https://github.com/eliottcassidy2000/math/blob/b9c1443d4c7c553829b1bae49fb08264faab1dcd/07-reflections/information-geometry-of-tournaments.md). The archive asks whether the average-neighbor regression R² tends to one. We prove its sharp deficit uniformly even over arbitrarily long flip clocks, using the prior exact energy formula and [uniform factorial tail](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38). This does not certify a steepest-ascent algorithm or any sublevel topology.

Let n≥5, m=binom(n,2). Let P be the uniform one-edge flip transition operator on labeled tournaments. Regress P^t H upon H with intercept in the uniform measure, t≥1 an integer. Let R_t² be its coefficient of determination and β_t its slope. Write λ₁=1−4/m, λ₂=1−8/m. Then as n→∞, **uniformly in every t≥1**,
   1−R_t² = n^(-1)[1−(λ₂/λ₁)^t]^2 (1+O(1/n)),
   β_t = λ₁^t{1−n^(-1)[1−(λ₂/λ₁)^t]+O(n^(-2)[1−(λ₂/λ₁)^t])}.
In particular 1−R₁²∼64/n⁵. At t/m→τ∈(0,∞), n(1−R_t²)→(1−e^(−4τ))², and when t/m→∞ it tends to one. For t=o(m), 1−R_t²∼64t²/n⁵. Thus the tiny one-flip regression error has a different scale from the long-clock energy loss.

Proof. The degree-2k Walsh eigenvalue of P is λ_k=1−4k/m, nonnegative for n≥5 in the actual support range. Normalize H by E H and discard the constant. Let E_{2k} denote its energy. The exact even-path formula gives
 E₂=2(n−2)/(n)_2, E₄=2(n−4)^2/(n)_4,
 E_{2k}≤(4/n)^k/k!.
Consequently under the variance-weighted spectral law K, Pr(K=2)=1/n+O(n^(-2)), and E[(K−1)^j 1[K≥3]]=O_j(n^(-2)) for each fixed j. Take Q_k=(λ_k/λ₁)^t, δ=1−Q_2. Then Q_1=1. Since f(s)=1−(1−s)^t is increasing concave on [0,1], 0≤1−Q_k≤(k−1)δ. It follows uniformly over t that
   E(1−Q_K) = δ/n+O(δ/n²),
   Var(Q_K) = δ²/n+O(δ²/n²),
   E Q_K² = 1+O(1/n).
The least-squares identities follow directly by orthogonality: β_t=E λ_K^t and 1−R_t²=Var(λ_K^t)/E λ_K^(2t)=Var Q_K/E Q_K². The limiting regimes follow from λ₂/λ₁=1−4/(m−4). The archive's extrapolation is therefore valid for this average-neighbor statistic, not for an optimal discrete gradient.

## Uniform Fisher maximum is false already at the archived orders

For Boltzmann weights proportional to exp(βH), Fisher information is I(β)=Var_β H, and I'(0)=E[(H−EH)^3] exactly by differentiation of the finite sum. Exact subset-Hamilton DP on every labeled n=3,4,5,6 board (33,864 total) gives I'(0) respectively 3/4,0,165/32,405/32. In particular it is strictly positive at both archived orders, so β=0 is not even a local maximum of Fisher information there. The reported sampled-grid maximum cannot imply a derivative statement; a finite temperature sample is not a proof of an absence of phase transitions.

The exact check computes integers S_j=Σ_T H(T)^j for j=1,2,3 and N=2^m; the third central moment numerator is N²S₃−3NS₂S₁+2S₁³ over N³. Independent of the uniform-gradient conclusion, H is relabeling invariant, but zero average first-coordinate gradient does not force the one-parameter Fisher derivative to vanish. The archive's assertion that connectedness implies simple connectedness is also not valid; the previous [all-order cross-SCC flip theorem](https://github.com/eliottcassidy2000/each-problem/commit/b28198f65cccc3725e15e05980a71c73476ddd9b) reduces some descent questions but does not settle arbitrary sublevel topology.

This proves the requested quasi-elementarity limit including its actual rate and repairs the Fisher interpretation. Link to Littlewood's conditional high-shell work: the weighted K law here is unconditioned across shell degrees; his component count law inside a shell uses a separate conditional space. No Chan–Pak coverage claim or general extremal conclusion.
