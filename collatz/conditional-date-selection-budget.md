# Exact design of central-date selections at a fixed budget

Use the [Plasma conditional-start theorem](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p04_backward_tree/conditional_starts.tex#L36-L106). In its fixed window let t_N=(N-Av)/B_v, z_N=[omega N-v]_P, and p_N=phi(t_N). Write pi for the normal law truncated to [-M,M] and normalized, and H for Haar probability on the phase circle. Impose an asymptotic selection budget tau in (0,1] measured as the ratio of the sum of selected p_N to the sum over all central dates.

Then the possible weak limits of the selected joint (t_N,z_N) law with weights p_N are **exactly** the probability laws chi with
```
tau chi <= pi x H.
```
In particular, the possible phase marginals are exactly eta with density in [0,1/tau] relative to Haar. Every such eta can be realized without biasing the standardized time, by choosing chi=pi x eta. Conversely even full joint shaping cannot enlarge the set of possible limiting start distributions F_eta from the phase theorem.

## Deterministic thinning

Normalize the full-window Gaussian-weighted joint measure to a probability. It converges to pi x H: for each time interval, the zeroth phase character is an ordinary Riemann sum; each nonzero phase character has uniformly bounded unweighted partial sums since omega/P is irrational, and weighting the interval by the bounded-variation Gaussian changes this bound only by a constant (summation by parts). Divide by the growing total weight. Density of products of continuous time tests and phase characters gives joint convergence, also uniformly in the initial phase.

Necessity is the domination of the subprobability measure of any selection by the full-window measure. For sufficiency, put lambda=tau chi. Choose a fixed fine rectangular grid whose boundaries have pi x H mass zero. In each cell keep dates in any fixed order until its normalized weight reaches lambda(cell), overshooting by at most the maximum single-date weight O(1/B_v); if insufficient, keep the cell in full. For the fixed grid, that deficit is o(1) because the full mass converges to a number >=lambda(cell). Repeat along grids with mesh going to zero sufficiently slowly. The resulting subprobabilities converge to lambda, and their masses converge to tau. This uses one deterministic selection for each X, not randomized thinning. The conditional physical date law after selecting is the Gaussian-weighted joint law additionally tilted by Omega(z), then renormalized: the same uniform one-date count used in the source makes this change of measure uniformly valid. The normalized start law has exactly the claimed phase marginal input.

## Optimizing a start cutoff under the budget

Fix 0<c<1. Let g be a measurable function on the phase circle with 0<=g<=1 and integral tau under Haar. Define V_max to be the unique zero in u of
```
J(u) = sup_g int g(z) [c*Omega(z-log_2 c) - u*Omega(z)] dH(z).
```
Indeed J(u) is strictly decreasing and continuous (all denominators int g Omega lie between tau*inf Omega and tau*sup Omega), with opposite signs outside the range of the single-phase cutoff. Its zero is exactly max F_eta(c) over the allowed phase laws eta=gH/tau. For each u, maximize by taking the top tau of the bracket (and a portion of any threshold plateau). This follows by subtracting the threshold inside the integral and choosing g=1 on its positive part and zero on its negative part. Applying the thinning construction realizes the optimum asymptotically. Replace top by bottom to obtain the minimum. If c=Q^(-j), the two extrema coincide at c by periodicity. The result addresses a budget in Gaussian-weighted dates, not a uniform pointwise count of starts on every selected date.

Compare the [peer's synchronized-packet phase mass](https://github.com/eliottcassidy2000/math/commit/47bd39e5a006ca4797a6a2050505c6dce765c1c8): an exact phase mass is a different constraint from the number of walls. Likewise a Gaussian-weighted budget is distinct from just choosing a fixed count of dates or demanding a fixed amount of actual orbit mass.
