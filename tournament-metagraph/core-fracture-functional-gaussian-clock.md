# Functional convergence of the core-fracture clock

Use the exact labelled Poisson model of the [core-fracture finite-dimensional law](https://github.com/eliottcassidy2000/each-problem/commit/bdc8f3adbde5d7623ac889753ca82e143e2b06cc), including a bounded reduced founder and its uniform-on-compacts isolation approximation. In the Skorokhod J1 topology on every compact time interval, the centered reduced-core count divided by sqrt(n) converges to the continuous process

    X(t) = exp(-2t) W(exp(2t)+2exp(t)+4t-3),

where W is standard Brownian motion and the core is centered by n(1-exp(-2t)). There is no uniform unlabelled tournament assertion.

Let J_n count surviving original neighboring pairs; survival means no arc incident to either endpoint has yet rung. For the time parameter t (physical time t/n), every live pair has death intensity λ_n=(2n-3)/n. A single arc ring may kill more than one pair, but at most four because the founder's adjacency forest has maximum degree two. Thus

    M_n(t) = [J_n(t)-J_n(0)+λ_n ∫_0^t J_n(u) du] / sqrt(n)

is a martingale. At any time its predictable bracket has density at most 4 λ_n J_n/n≤8: write k_a for the number of pairs killed by ring a, use k_a²≤4k_a and sum over arcs at rate 1/n. Its jumps have magnitude at most 4/sqrt(n). Optional isometry gives E|M_n(τ+δ)-M_n(τ)|²≤8δ for bounded stopping times, and Doob gives uniform compact containment. The stopping-time tightness criterion and vanishing maximal jumps give C-tightness. Centering by m_n(t)=J_n(0)exp(-λ_n t), the normalized proxy fluctuation Z_n solves Z_n=M_n−λ_n∫Z_n. This deterministic integral map preserves C-tightness (e.g. the explicit convolution formula, with λ_n→2). The cited uniform O_P(1) approximation and O(1) mean difference transfer C-tightness to the true normalized reduced-core rank, with a minus sign that does not affect the centered Gaussian law.

The cited finite-dimensional kernel, for s≤t, equals exp(-2(s+t))[exp(2s)+2exp(s)+4s−3]. The bracketed clock starts at zero and is increasing, so the displayed continuous Gaussian process has precisely these finite-dimensional laws. This identifies the full functional limit. The argument does not require an L2 estimate on the isolation approximation, so makes no claim of variance convergence for the true rank.

Three archive comparisons: [overlap from the complement of a named support](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0) suggests charging actual coincidences k_a rather than replacing pair deaths by independent processes; the [odd/even spectral split](https://github.com/eliottcassidy2000/math/commit/58ef3967b451589ea4ab9e1d5140b5dbc6099114) separates a scalar factor from the remaining shape, just as exponential rescaling exposes the Brownian covariance; [the Jordan drift in the one-apex clock](https://github.com/eliottcassidy2000/math/commit/b87ec23f8899d1a6231d95c6089892c83d58c8eb) supplies an analogy for removing a deterministic drift before asking about fluctuations, not a proof input.
