# S107e — Spectators have a conditioned occupancy law, not unrestricted replacement

Source [S107e](https://github.com/eliottcassidy2000/math/commit/feed451d9d5f93c6f6ea6fb291ed3af025296211) argues incorrectly that 2(n−2r)^r counts independent spectator choices with replacement. The exact numerator Q_r(x), x=n−2r, is a signed weak-composition count, so a different, rigorous probabilistic model is available.

Each of x slots has load ℓ≥0, with one choice at load zero and two signs at each positive load. The generating function of one slot is F(z)=(1+z)/(1−z). Conditional on total load r, every signed load vector is equally likely and the number c of occupied slots has exactly the shell-energy component distribution from even-path forests: weight 2^c binom(x,c)binom(r−1,c−1). The signs are counting weights, not literal additional orientations of the original tournament.

Suppose n→∞, r/n→β∈(0,1/2), and x=n−2r. Set a=r/x and choose z=(sqrt(1+a²)−1)/a∈(0,1), so a=2z/(1−z²). Under the tilted independent law, one slot has probability 1/F(z) at zero and 2z^ℓ/F(z) at positive load ℓ. Its mean is a, its variance
`σ²=z da/dz=2z(1+z²)/(1−z²)²`,
and its occupation probability is π=2z/(1+z). Conditioning x such slots on total r exactly gives the signed-composition law.

The exact coefficient identity and local limit theorem yield
`Q_r(x) = F(z)^x z^(-r) / sqrt(2π x σ²) · (1+o(1))`.
For completeness, the total-load probability at its mean is the Fourier integral of the centered characteristic function to power x. Since z stays in a compact interior subinterval of (0,1), all third moments are bounded, the centered characteristic expansion is 1−σ²t²/2+O(|t|³) uniformly near zero, and away from zero the modulus is uniformly <1 (positive probabilities at 0 and 1). Split the integral at a shrinking neighborhood of zero, rescale by sqrt(x), and use dominated Gaussian convergence. This proves the local limit valuation without assuming independence after conditioning.

Consequently c/x→π in probability conditionally: the independent occupation count has exponentially small deviation probability by Chernoff, and the conditioning event costs only Θ(x^-1/2). Thus at linearly growing Walsh degree the number of path components is set by a nontrivial density, unlike the fixed-degree or sqrt(n)-degree Poisson defect regime. Moreover log Q_r(x)=O(x), whereas log(2x^r)=r log x+log2, so the old spectator formula overcounts by exp(r log x+O(x)) in this regime. The elementary upper-envelope bound is not multiplicatively sharp here.

This replaces the archive's heuristic replacement choices by a literal conditioned ensemble. The connection to collision occupancy and selected Collatz survivor populations is that conditioning creates dependence even when a tilted representation begins with independent local variables. No deterministic bound for a selected regular board follows from this annealed shell calculation.
