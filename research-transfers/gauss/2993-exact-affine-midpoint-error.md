# Exact midpoint correction on a nonrefining grid

Source [July 1 S34](https://github.com/eliottcassidy2000/math/commit/24fc75b20308af0721a0829d241741fbbdf1e047), computational gap-surplus ledger and analytic bridge. Let F:[0,1]→R be continuous piecewise affine, with internal slope jumps J_t. For M positive integer put Q_M(F)=M^{-1}Σ_{j=0}^{M−1} F((j+1/2)/M). Then

 ∫F−Q_M(F) = (1/(2M²)) Σ_t J_t ||Mt||²,

where ||x|| is distance to nearest integer. In particular |error|≤Σ|J_t|/(8M²), and any grid containing all breakpoints is exact.

Proof. Every continuous piecewise affine function decomposes uniquely as an affine function plus Σ_t J_t(x−t)_+. Midpoint quadrature is exact on the affine part and on every cell except the one containing the hinge. Write Mt=j+λ, 0≤λ<1. On that cell the hinge integral is (1−λ)²/(2M²), whereas the midpoint contribution is (1/2−λ)_+/M². The difference is min(λ,1−λ)²/(2M²), including endpoints. Linearity proves the result.

For the archived F_U=sum circular gap-surpluses at width1/7, internal breakpoints have denominators dividing 7*lcm(diffs), so this proves the exact analytic midpoint statement used by the ledger. It additionally characterizes cancellation of errors on a coarser grid and gives a signed error certificate using only the slope jumps from the earlier [denominator law](https://github.com/eliottcassidy2000/each-problem/commit/65ec1848d7bc193c410f4455a4d9fdf6bc47370b). No Lean compilation performed; the finite table validation and analytic theorem are distinct, and the full core-conditioned census is still required.
