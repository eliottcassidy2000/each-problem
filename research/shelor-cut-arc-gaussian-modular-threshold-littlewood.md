# Gaussian cut-arc clock and sharp modular mixing scale

Recovering [Opus S74 audited grammar](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/experiments/uh_one_arc_cut_20261104_audit_S74/AUDIT.md), which proves HYP-9458 given the classical Shelor bijection. Its exact cut count is K=3+U−D in a length m=n−4 word on U,F,D in which deleting F leaves no adjacent Ds, starting D-ready. Uniformly sample the uniquely Hamiltonian isomorphism class through this bijection (equivalently sample a uniform legal word). This is not a random labelled tournament.

The transfer on ready/unready is

    M(z)=[[1+z,z^(-1)],[z,1]],

in row convention. F stays put, U makes ready, D goes from ready to unready. Then P_m(z)=z³ (1,0) M(z)^m (1,1)^T. Trace 2+z, determinant z, so the archive's recurrence and rational GF follow. The eigenvalues are

    λ_±(z)=(2+z ± sqrt(4+z²))/2.

At z=1 the Perron eigenvalue λ_+=(3+sqrt5)/2=φ². In a complex neighborhood of 1 it is analytic, the coefficient of λ_+^m in P_m is analytic and nonzero near 1, and |λ_-|<|λ_+| there.

## Exact asymptotic density and variance

For log z=t the cumulant growth is log λ_+(e^t)−log λ_+(1). Its first two derivatives at 0 yield

    μ=(5−sqrt5)/10 = 0.276393202250...
    σ²=3/(5 sqrt5) = 0.268328157300....

Therefore E K=μm+O(1), Var K=σ²m+O(1). Expanding the normalized characteristic function at frequency t/sqrt(m) shows (K−μm)/(σ sqrt(m)) tends to standard normal. In particular the typical uniquely Hamiltonian tournament has a linear number of cut arcs rather than a bounded bottleneck, despite being recursively built by single-parent births.

## Local limit and the modulo q transition

The stronger estimate is a uniform lattice local limit:

    sup_k |sqrt(m) P(K=k) − (1/(σ sqrt(2π))) exp(−(k−μm)²/(2σ²m))| -> 0.

Proof: for θ not 0 mod 2π, |1+exp(iθ)|<2, while all other entry magnitudes equal those of M(1). The matrix M(1) is positive, so Perron monotonicity gives spectral radius strictly below λ_+(1) for M(exp(iθ)); compact away from 0 yields uniform geometric damping of its powers (polynomial factors at repeated eigenvalues can be absorbed by a slightly larger rate). Near 0, use the analytic Perron expansion with real part −σ²θ²/2+O(|θ|³), and the analytic prefactor tending to its value at 1. In Fourier inversion, rescale θ by sqrt(m). The near-zero bound dominates by exp(−c t²), and the complement vanishes exponentially; comparison to the Gaussian Fourier integral is uniform in k because the Fourier phase has modulus one. This proves the displayed estimate, not merely global weak convergence. In particular for all θ∈[−π,π] there are positive absolute c,C such that |E exp(iθ K)|≤C exp(−cm θ²).

For q=q_m≥2, let D_m(q) be total variation between K mod q and uniform mod q. The following scale is sharp:

- q=o(sqrt(m)): D_m(q)->0. Fourier inversion and the above bound give D_m(q)≤C sum_{j=1}^{floor(q/2)} exp(−c' m j²/q²) (enlarge C for the reflected modes). This tends to zero, exponentially in m/q² when that quotient tends to infinity.
- q/sqrt(m)->∞: D_m(q)->1. By Chebyshev, an interval of width o(q) but width >>sqrt(m) contains K with probability approaching one; its residue projection is a vanishing fraction of the q bins.
- q/sqrt(m)->α∈(0,∞): after shifting the mean (which changes only a phase), define the normalized wrapped Gaussian

      g_α(u) = α/(σ sqrt(2π)) sum_{j∈Z} exp(−α²(u+j)²/(2σ²)),  0≤u<1.

  Then D_m(q)->(1/2) integral_0^1 |g_α(u)−1| du.

For the last statement, truncate K within L sqrt(m) of its mean, using Chebyshev for a uniform tail bound O(L^-2). On the retained interval the uniform local limit approximates the sum per residue by finitely many Gaussian samples (with O(L/α) terms), and the total L1 error is o(1) for fixed L. The sum over residues is a Riemann sum for the translated periodic Gaussian. Send L to infinity; Gaussian tails and the discarded probability tend to zero. This proves the entire crossover, including arbitrary integer rounding of q and the mean.

No claim here concerns primality, the spacing of actual primes, or Collatz descent. It is a sharp finite-information threshold for the actual archive's tournament class grammar. In particular an odd-modulus sensor of size o(sqrt(n)) forgets the cut-count residue entirely in the limit, while size >>sqrt(n) retains a highly nonuniform histogram. Compare S192's rare missing-slot clock; this clock has Gaussian rather than polynomial-valley scaling. S197's converse measure and S193's marked stabilizer distinguish the class sampling law from the labelled sampling law; KPS S11's dyadic residue gates are an example with a quite different contraction.

## Controls

A BigInt two-state Laurent-weight DP verified 46,644 coefficient recurrence identities through m=300. At m=100: mean 30.3337474160, variance 27.2283574828. At m=300: mean 85.6123878660, variance 80.8939889428; variance/m=0.26964663 tends toward the exact constant. These are computations of the archived grammar, with bijective class identification inherited, not a new direct census to order304.
