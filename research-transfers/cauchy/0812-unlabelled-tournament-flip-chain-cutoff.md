# Transfer 812 — worst-case total-variation cutoff of the unlabeled tournament flip chain

Historical source opus:2026-03-16:S90dg, [commit](https://github.com/eliottcassidy2000/math/commit/fe9d3f1ab8ee9fd05434b5562591ee031c74b868) is metadata-only, titled "transition eigenvalues are EXACT RATIONALS with denominator n — mixing time = n/2, eigenvalues = couplings." The eigenvalue denominator and gap are identified in [transfer 811](https://github.com/eliottcassidy2000/each-problem/commit/745e1844f6a242e2e754fc80f93eb94dff0d7fb9); the relaxation time is not the mixing time.

Here is an all-order mixing result for the actual nonlazy chain that chooses one of N=binom(n,2) physical arcs uniformly and reverses it, then forgets labels. The stationary law is the image of the uniform labeled tournament. Its worst-case total-variation mixing has a cutoff at
  t_n=(3/8) N log n
with window O(N), where log is natural. More precisely, taking n→∞ first and then C→∞, the maximum TV distance tends to zero at t_n+C N and tends to one at t_n−C N. The proof does not posit independence of quotient classes.

## Uniform upper bound

Let x be the initial labeled sign vector and f the density of its uniform relabeling orbit relative to the uniform cube law. Its Walsh coefficient on edge set E is E_π χ_E(πx), of absolute value at most one. After t discrete flips it is multiplied by (1−2|E|/N)^t. The variation distance of this symmetrized cube distribution equals that of its class image because each is uniform within each orbit.

For grades k≤N/2, squared eigenvalue powers are bounded by exp(−4kt/N). Write b=exp(−2t/N). Their summed L² contribution is therefore at most the continuous-time orbit-averaged chi-square, which by multiplying the Fourier expansion gives
  1+χ²_cont=E_π ∏_(e) [1+b² x_e(πx)_e].
The product is bounded by exp(b² Z), with Z=Σ_e x_e(πx)_e. It has mean zero under uniform π. Swapping two values of π modifies at most 2(n−1) terms, each by at most 2, so a transposition changes Z by at most 4n. Reveal π one value at a time; the conditional expectations for any two choices of the next value are coupled by that transposition, hence differ by at most 4n. Hoeffding's lemma applied to the n martingale increments gives E exp(s Z)≤exp(2n³s²), uniformly over the founder x. Thus χ²_cont≤exp(2n³b⁴)−1.

For k>N/2, put j=N−k. The invariant-spectrum theorem of transfer 811 implies j>=floor(n/2) (complement support cannot contain two isolated vertices). Consequently the high-grade discrete contribution to chi-square is bounded by Σ_(j>=floor(n/2)) binom(N,j) exp(−4jt/N) over j≤N/2. At t=t_n+C N, x0=exp(−4t/N)≈n^(-3/2) exp(−4C), so using binom(N,j)≤(eN/j)^j each term is bounded by (O(n^(-1/2) exp(−4C)))^j. The tail tends to zero. Meanwhile n³b⁴≈exp(−8C). Cauchy–Schwarz bounds TV by half the square root of chi-square, proving the upper limit uniformly in the founder. This explicitly handles the negative eigenvalues of the nonlazy chain.

## Lower bound from a transitive founder

Let Y count directed cyclic triangles, a class function. It is a constant plus a linear combination of signed degree-two Walsh monomials, one per wedge of a triple with coefficient magnitude 1/4. Under uniform stationary input, E Y=binom(n,3)/4 and Var Y=O(n³) by Walsh orthogonality (each wedge's support occurs in only one triple). At a transitive founder Y=0, hence its mean after t steps is
 E_t Y=binom(n,3)(1−λ^t)/4, λ=1−4/N.
Its deficit from equilibrium is D=binom(n,3)λ^t/4.

We bound variance in the discrete chain without asserting independent bits. Two distinct wedge supports either share one arc or are disjoint. There are O(n⁴) ordered pairs sharing one arc, because each of O(n²) arcs belongs to O(n) wedges. Their covariance is bounded in magnitude by λ^t+λ^(2t) since their symmetric difference has grade two. For disjoint supports covariance has magnitude |(1−8/N)^t−λ^(2t)|≤16t λ^(2t−2)/N² for sufficiently large n, by telescoping powers and λ²−(1−8/N)=16/N². There are O(n⁶) disjoint pairs. Diagonal terms contribute O(n³). Thus
 Var_t(Y)=O(n³+n⁴ λ^t+n⁶(t/N²)λ^(2t))
at the times in question (λ bounded away from zero).
At t=t_n−C N, λ^t~n^(-3/2) exp(4C) for fixed C, so Var_t(Y)/D²=O(exp(−8C))+o(1). The stationary variance divided by D² obeys the same bound. The class-measurable event Y≤E_stationary Y−D/2 then has probability tending to one from the transitive founder and zero at stationarity as C→∞, by Chebyshev. This proves the lower limit and the stated cutoff.

This theorem is about the physical one-flip reversible tournament quotient, not an arbitrary walk choosing equally among distinct quotient neighbors. The archive's linear-in-n mixing assertion mistakes eigenvalue size for total-variation time. We make no claim of a limiting cutoff profile or Hamilton-count convergence.

Three historical lenses:
- [Walsh score fluctuation](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38) identifies the leading degree-two score mode separately from higher-degree tails.
- [Rooted triangle deficit repair](https://github.com/eliottcassidy2000/each-problem/commit/d672b44fac58ecce0486c7a8341e397ceed0202a) keeps actual triangle deficits instead of merely quoting the leading eigenvalue.
- [Moderate-band robustness](https://github.com/eliottcassidy2000/math/commit/2b3748c1f183f3598ea0ee0de5fd83b0c46c175e) distinguishes head and tail control.
The peer's [all-order H drift](https://github.com/eliottcassidy2000/each-problem/commit/827c7dc0fb4270dd789e3885bec2007b4ff9bcd3) proves exact first-moment trajectories; the cutoff here uses a different named second-moment observable and a uniform symmetrized upper bound. No global Chan–Pak proof.
