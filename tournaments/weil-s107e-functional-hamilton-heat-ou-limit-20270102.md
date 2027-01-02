# S107e: the true heat limit is a stationary Ornstein–Uhlenbeck process

The actual archived [S107e](https://github.com/eliottcassidy2000/math/commit/feed451d9d5f93c6f6ea6fb291ed3af025296211) (441-line script and 330-line output) suggests that the heat equation and growing order have a common purification phenomenon. The proposed independent-spectator formula is already disproved by the corrected path-block census. Here is a process-level theorem with a genuine time axis.

Let T_n(t) start as a uniform random tournament; each unordered edge is independently refreshed at rate one by a new fair orientation. Let H_n(t) count its Hamilton paths, μ_n=n!/2^{n−1}, and put

 Z_n(t)=sqrt(n/2)(H_n(t)/μ_n−1).

On every fixed compact time interval, in the Skorokhod path space Z_n converges in distribution to a stationary centered Gaussian Ornstein–Uhlenbeck process with covariance e^{−2|t−s|}. Its SDE is dZ=−2Z dt+2 dB, stationary variance one. The assertion is in the random stationary process, not about deterministic extreme boards or long times that grow with n.

## Uniform-in-time higher-shell disposal

On the independent-edge chain the generator L acts on a Walsh character of degree d by −d. Write X_j for the homogeneous level-2j part of H/μ−1. The [corrected even-block shell bound](https://github.com/eliottcassidy2000/each-problem/commit/ae6868410dc1242a6821f74f08ea0e8d4a3d076a) gives E||X_j||²≤(4/n)^j/j!. Consequently for R=sqrt(n/2) Σ_{j≥2}X_j, each of E R², E(R(−LR)), E(LR)² is O(1/n). Dynkin's martingale M_R(t)=R_t−R_0−∫ LR_s ds has E M_R(T)²=2T E R(−LR) by stationarity (the carré-du-champ identity). Doob's L² inequality and Cauchy–Schwarz on the drift integral give E sup_{t≤T}|R_t|²=O_T(1/n). Thus even uniformly over time the higher shells disappear in probability.

## Exact bracket of the physical leading mode

Let ε be the edge-sign vector, B an oriented vertex-edge incidence matrix of K_n, D=BᵀB−2I. Set γ=2sqrt(n/2)/(n(n−1)). The normalized level-two term is F=−γ Σ_{e<f}D_ef ε_e ε_f. Hence LF=−2F. Its martingale M_F(t)=F_t−F_0+2∫F_s ds has predictable bracket rate

 Γ(F)=2γ² εᵀ D² ε.

Indeed refreshing edge e changes F by −γ(ε'_e−ε_e)(Dε)_e, whose squared conditional expectation is 2γ²(Dε)_e². The exact mean and variance of Γ are

 E Γ=4(n−2)/(n−1),
 Var Γ=32(n−4)²(n−2)/[n(n−1)³].

To see this, C=BᵀB obeys C²=nC since BBᵀ=nI−J on vertices. Thus D²=(n−4)C+4I, off-diagonal D² entries are (n−4)D entries, tr D²=n(n−1)(n−2), and the variance of a Rademacher quadratic form is twice the squared off-diagonal Frobenius norm. This yields the displayed formulas. The n=4 bracket is identically constant, an exact exceptional rung. All jumps of F have size O(n^−1/2) deterministically, since each edge has 2(n−2) adjacent edges.

On [0,T], E∫|Γ−4|=O_T(n^−1/2), so the bracket converges uniformly in probability to 4t. For compact containment, E sup|F|² is bounded using the Dynkin martingale, Doob, and the stationary drift as in the remainder argument. For a stopping time τ≤T and increment θ≤δ, E|M_F(τ+θ)−M_F(τ)|²≤4δ+O_T(n^−1/2) by the bracket rate estimate on [0,T+1]; the drift increment is bounded by 2δ sup|F|. Aldous tightness and vanishing jumps now give tight continuous subsequential limits.

## Finite-dimensional limits

For any finitely many times, expand the moments of a linear combination of F(t). Each edge's sign process is independent of the others, with mean zero and autocorrelation e^{−|s−t|}. A surviving moment graph on the edge indices has every index appearing at least twice (odd multiplicity actually vanishes by whole-process sign symmetry). A connected component of h factors involves at most h edge indices; these original edges form a connected physical graph, so it uses at most h+1 physical vertices. There are O(n^{h+1}) labelings; each normalized factor is O(n^−3/2). Components with h>2 are subleading; the surviving paired components are double copies of the same wedge. Their signs square to one and their covariance product at times s,t is e^{−2|s−t|}; the number of wedges times γ² is (n−2)/(n−1)→1. Hence the moment limit is the Gaussian pairing law with precisely the stated covariance. Moment determinacy gives finite-dimensional convergence, jointly with the tightness just proved. The limiting centered Gaussian covariance is that of stationary OU, which finishes the theorem. No appeal to an extremal Gaussian approximation is made.

Exact finite controls: over all 33,864 labeled sign boards n=3,...,6, evaluate Γ by literal individual edge sign replacements and compare with D². The unscaled εᵀD²ε means are 6,24,60,120; variances 12,0,120,960. These reproduce the bracket identity and its degenerate order4 case. The asymptotic process theorem follows from the proof rather than the checks.

Three archive lenses: [spectral concentration](https://github.com/eliottcassidy2000/math/commit/edd8b3137a6e997cc1edfc0e51ab7525c5147475) asks which modes survive, [paired constant graphs / quadratic support](https://github.com/eliottcassidy2000/math/commit/53a2ae41afdbd705d6232117ec14f28be9f3e179) retains the mixed sign, [degree-dependent moment detection](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033) emphasizes controlling all the discarded levels. The peer's GS protected-flow quadratic law suggests testing the same bracket criterion for reflected-orbit refreshes. This is not a deterministic Hamilton extremum, no finite-cover claim.
