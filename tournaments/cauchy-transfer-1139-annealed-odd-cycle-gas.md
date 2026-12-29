# Annealed odd-cycle gas has logarithmic particle number at every fixed activity — transfer 1139

Source opus:2026-03-22:S174, pinned math commit f8302ff26e40d63826a7dab76638d7818be3b5ee. The exact hard-core partition-function interpretation H(T)=I(Ω(T),2) is sound, but activity two is not a truncation at two particles, and a finite graph has no literal positive-real singularity. A concrete solvable thermodynamic model is the *annealed* gas, jointly sampling a labeled tournament T and an odd-cycle packing C with probability proportional to 2^(-M)λ^|C|, where M=binom(n,2), λ>0. This is not the quenched experiment of first choosing T uniformly and then normalizing each individual gas.

Let K be the number of chosen directed odd cycles, of lengths ≥3, and U the number of unused vertices. The exact exponential generating function for the joint unnormalized partition sum is

    Σ_(n≥0) E_T Σ_C λ^K s^K t^U x^n/n!
      = exp(tx + λs Σ_(ℓ odd≥3) (x/2)^ℓ/ℓ)
      = exp((t−λs/2)x) ((1+x/2)/(1−x/2))^(λs/2).

Proof: a directed cycle on a prescribed ℓ-set has (ℓ−1)! cyclic orderings and occurs with probability 2^(-ℓ). In a vertex-disjoint packing all involved arc sites are distinct, so these probabilities multiply exactly. Unused sites are singleton blocks. The labeled assembly/exponential formula then gives the stated expression. At λ=2,s=t=1 it reduces to (1+x/2)/(1−x/2), whose positive-n coefficient multiplied by n! is n!/2^(n−1), the known annealed Hamilton expectation.

## Asymptotics at fixed λ>0, including λ=2

Put θ=λ/2. Standard coefficient transfer at the dominant positive singularity x=2 gives

    E_T I(Ω(T),λ) ~ n! 2^(-n) [ exp(2−2θ) 2^θ / Γ(θ) ] n^(θ−1).

The other endpoint x=−2 has local exponent +θ and contributes order 2^(-n)n^(-θ−1), strictly smaller. This follows by expanding the analytic factors at the two endpoints and using the coefficient formula for (1−x/2)^(-θ); the transfer is uniform for complex s,t in a sufficiently small neighborhood of 1. In particular the joint probability generating function under the annealed law obeys

    E[s^K t^U] =
      n^(θ(s−1)) exp(2(t−1)−2θ(s−1)) 2^(θ(s−1))
      Γ(θ)/Γ(θs) · (1+o(1)).

Consequences, with n→∞ and activity fixed:

- U converges in distribution to Poisson(2), independently in the joint limit below.
- E K=θ log n + θ(log 2−2−ψ(θ))+o(1), and Var(K)=θ log n+O(1), where ψ=Γ'/Γ. These follow by differentiating the analytic uniform PGF.
- (K−θ log n)/√(θ log n) converges to standard Gaussian. Substitute s=exp(iu/√(θ log n)) in the uniform expression, multiply the centering factor, and expand log s and n^(θ(s−1)); the analytic prefactor tends to 1. Keeping t=e^(iv) near 1 yields joint characteristic-function convergence with U, or use the corresponding real moment-generating function near zero.

Thus at λ=2 there are typically log n occupied cycles and n−O_P(1) covered physical vertices in this annealed ensemble. At every other positive fixed λ there is the same saturation regime, with θ log n cycles. No sharp phase transition at λ=2 is implied. The physical number of covered vertices and the count of occupied cycle-sites are different density registers; the latter is not a constant fraction of the enormous conflict graph's site count. Neither this law nor the complex zeros of finite partition polynomials implies a singularity or an extremal theorem for actual tournament sequences under the quenched measure.

Reference for coefficient transfer: P. Flajolet and R. Sedgewick, Analytic Combinatorics, chapter VI (singularity analysis of algebraic singularities). The combinatorial joint generating function and scope distinction above are direct; the normal and Poisson deductions use that classical transfer.
