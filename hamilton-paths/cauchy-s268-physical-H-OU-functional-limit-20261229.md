# S268 transfer 1286: true stationary OU limit on the physical tournament cube

[Historical S268](https://github.com/eliottcassidy2000/math/commit/32363057cfccc59a2840f5c944061bc38b191a3c) fits a small unweighted simple quotient by a linear regression and calls it confirmation of an OU process. That fit does not prove a diffusion limit, a 2/n gap, or mixing of the full metagraph. The following is an actual functional limit for the orbit-weighted physical random flip process, not that simple quotient.

Let M=binom(n,2). Put independent stationary symmetric sign processes X_e(t) on the physical unordered arc sites, each flipping at rate 1/2. Start in the uniform labeled tournament measure. Let F_n(t)=H(T(t))/(n!2^(−n+1)); its mean is 1. Normalize Z_n=(F_n−1)/sqrt(S2), where S2=2(n−2)/(n(n−1)) is the degree-two squared mass from the [Walsh layer formula](https://github.com/eliottcassidy2000/each-problem/commit/5e1ba8dfc1f96a19f19fe542187a7cfcdd4538e5).

**Theorem.** On every compact time interval Z_n converges in distribution in the Skorokhod space to stationary OU with dZ=−2Z dt+2 dB, invariant N(0,1). The discrete physical flip process has the same limit after accelerating t steps by M/2. This concerns the H observer, not global mixing or a simple-graph channel.

## Leading wedge process
Write W_n=S2-normalized degree-two component. There are N_w=n binom(n−1,2) unordered physical wedges; every coefficient has equal magnitude after normalization, so W_n=Σ_{e<f incident} a_ef X_e X_f /sqrt(N_w), a_ef=±1. Its variance is exactly one. Its covariance at times s,t is exp(−2|s−t|), since all distinct wedge characters are orthogonal even across time and each edge correlates by exp(−|s−t|).

Finite-dimensional Gaussian convergence follows from connected cumulants. For k wedge terms (at possibly different fixed times), view each as an edge of a graph whose vertices are the underlying physical arc variables. A cumulant is zero if the occurrence graph disconnects, by independence across physical arcs. It is also zero if any arc occurs only once, because every partition term in the cumulant has a factor containing that mean-zero sign alone. Hence a nonzero cumulant with k occurrences has at most k distinct physical arc variables. Count connected labeled configurations: the first underlying arc has O(n²) choices, and each subsequent variable connected to a previously chosen wedge must be incident to one of O(k) already chosen arcs, at O_k(n) choices. For fixed k all possible patterns cost O_k(n^(k+1)). The cumulants are uniformly bounded per term. After dividing by N_w^(k/2)=Θ(n^(3k/2)), every cumulant of order k>=3 tends to zero. The covariance remains as above. Gaussian moment determinacy and the method of moments yield stationary OU finite-dimensional laws.

## Tightness, and the full process rather than just marginal samples
The generator L flips individual edge signs at rate 1/2, giving L W_n=−2 W_n. Dynkin's martingale is M_n(t)=W_n(t)−W_n(0)+2∫_0^t W_n(s)ds. The maximum jump is O(n^(−1/2)), since any physical arc meets exactly 2(n−2) wedges. Form symmetric matrix B on arc sites with a_ef on adjacent entries and zero elsewhere. Its trace B²=2N_w and operator norm at most 2(n−2). The instantaneous predictable quadratic variation is
q_n(X)=2‖BX‖²/N_w.
Its expectation is 4. For independent symmetric signs the variance of Xᵀ B² X is at most 2 trace B⁴=O(n^5), using the spectral norm bound. Hence Var q_n=O(1/n). Stationarity gives E sup_{t<=T}|∫_0^t q_n(X(s))ds−4t|<=T sqrt(Var q_n)→0.

The martingale functional CLT for negligible jumps and converging predictable covariance (e.g. [Whitt, Proofs of the martingale FCLT, Theorem 2.1](https://www.columbia.edu/~ww2040/WWproofs2007pub.pdf)) gives tightness of M_n with continuous limiting paths. The integral equation and tight W_n(0) give tightness of W_n by continuous dependence. The independently proved finite-dimensional Gaussian limits identify the unique stationary OU limit, so no unproved initial independence assertion is used.

For the higher Walsh residual R_n=Z_n−W_n, apply the exact layer formula w_(r,c)=2^c(n)_(2r+c)binom(r−1,c−1)/[c!(n)_(2r)^2]. The falling factorial (n)_(2r)≥(n/e)^(2r), since its geometric mean is at least that of n! and n!≥(n/e)^n. The numerator ≤n^(2r+c); c≤r. Therefore S_(2r)≤(3e^4/n)^r by summing the elementary binomial factors and dropping c!. Uniformly for sufficiently large n,
Σ_(r>=2) r S_(2r)=O(n^(−2)).
It follows that E R_n²=O(1/n) and its Dirichlet energy <R_n,−L R_n>=O(1/n).

For completeness the uniform-time residual bound is elementary under stationarity and reversibility. Use the forward martingale of R_n and its backward counterpart on [0,T]. Their drift integrals cancel in the identity
2(R_n(t)−R_n(0))=M^R(t)−(Mback^R(T)−Mback^R(T−t)).
Each martingale has terminal second moment 2T times the Dirichlet energy. Doob's L² inequality and the bound for R_n(0) give E sup_{s<=T}|R_n(s)|²=O_T(1/n). Thus the entire normalized H process converges to the same OU in Skorokhod space, not merely its first projection.

Finally the CT physical chain is the discrete uniform arc-flip walk run on the independent clock of rate M/2, whose inverse time change converges uniformly on compact intervals to the identity after normalization. Since the limiting paths are continuous, the discretely indexed process sampled at floor(Mt/2) steps has the same limit.

The physical relaxation in single discrete flips is 4/M asymptotically for the H mode (exactly on its degree-two projection), not 2/n. A uniform labeled starting distribution induces the orbit-size weighted stationary distribution on class functions. No result here asserts the simple quotient's degree-stationary distribution, finite H Markov property, or H-based decoding optimality.

Three archive lenses: [unit-distance compactness versus a sparse strip](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-978-from-opus-2026-06-03-opus-s599m-o-unit-distance-n.md), [Gamma domination failure](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2631-from-death-star-2026-07-20-death-star-s62-conceded-the-g.md), [Parseval completion and aggregation split](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2075-from-kind-pasteur-2026-07-11-kps-2026-07-11-s127-cont18.md). The peer [marked two-feedback non-Gaussian law](https://github.com/eliottcassidy2000/each-problem/commit/68d1a979744422ba1b8ad2dcdf68e9215d7ff7a6) is a contrast: the ensemble and support are different, so its endpoint product need not be Gaussian.

## Critical growing-layer continuation
Using the preceding layer formula, at r/n^(2/3)→a in (0,∞), the all-wedge term B divided by 2^r/(r!n^r) has logarithm −r²/(2n)−11r³/(6n²)+o(1). This follows by expanding the falling factorials through the squared sum. For J~Poisson(λ), λ=r²/(2n), the log ratio of the exact defect weight R_J to λ^J/J! is −J²/r+3rJ/n+o_P(1)→5a³/4. To justify expectation convergence, the upper comparison with λ_+=r²/[2(n−3r+1)] is a second Poisson weight after normalization; exp(λ_+−λ) stays bounded and λ_+−λ=O(1). Its concentration outside J/λ→1 is also o(1). Thus central-range uniform expansion and the upper comparison give ΣR_j/e^λ→exp(5a³/4). Combining the factors shows the first nontrivial critical correction:
S_(2r)/(2^r/(r! n^r)) → exp(−7a³/12).
This concerns the growing spectral layer, independently of the OU limit.
