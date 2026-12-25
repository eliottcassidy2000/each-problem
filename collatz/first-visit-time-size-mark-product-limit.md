# First-visit time, starting position and terminal mark have a product limit

Source: [Plasma, First arrivals uniform](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p04_backward_tree/first_arrivals_uniform.tex), specifically its summable reciprocal recurrence, binomial renewal and cutoff argument. This note adds the diffusive time coordinate to that argument; the conclusion is conditional on the source estimates, not a new convergence claim for integer orbits.

Fix a positive target y with positive basin density d(y), use the shortcut clock, and choose x uniformly from starts at most X that ever visit y. Let t be the first visit time, j the odd count to that visit, D the terminal mark (so x=yD 2^w with w=t−theta*j), theta=log2(3), gamma=1−theta/2, sigma=theta/2, v=log2(X/y). Then the triple
```
(x/X, (t−v/gamma)/(sigma*sqrt(v)/gamma^(3/2)), D)
```
converges jointly to independent Uniform[0,1], standard Normal and mu_y/d(y). In particular the leading clock variance parameter is sigma²/gamma³; this is a distributional assertion, not convergence of second moments. The conclusion concerns only starts in the target basin and a fixed target.

## Marked binomial renewal

Write p_l(j)=2^(-l) binom(l,j). For a compactly supported continuous test chi and bounded continuous f the renewal sum
```
sum_(l,j) p_l(j) chi(l−theta*j−v)
  f((l−v/gamma)/(sigma*sqrt(v)/gamma^(3/2)))
```
converges to (integral chi)/gamma times E f(Z), Z standard normal, and the strip sum without f is bounded for all real v. Indeed the Gaussian estimate from the source bounds the contribution outside |l−L|<=A sqrt(L), L=v/gamma, by O(integral_(|u|>cA) exp(−c'u²)du)+o(1). In the retained window put r=(l−L)/sqrt(L). The uniform local binomial theorem gives weight 2 phi(2 gamma r/theta)/sqrt(L)+o(1/sqrt(L)) for each count accepted by chi. Summing chi over j produces a continuous theta-periodic function of l−v, with mean (integral chi)/theta. Window subdivision into fixed r-intervals and uniform equidistribution of the irrational rotation (trigonometric polynomial approximation, then geometric sums) gives the Riemann integral. The f argument is gamma r/sigma, whose resulting kernel is exactly phi after substitution. Tightness on the central clock follows from the same Gaussian tail bound. No distributional assumption about true Collatz orbits is used here beyond the source recurrence.

## From reciprocal counts to the triple

For each bounded-variation terminal test G, the source has F_G(t,j)=sum_{x at (t,j)} G(D)/x = sum_(a,i) B_G(a,i) p_(t−a)(j−i), with absolutely summable B_G and total kappa*integral G dmu_y, kappa=gamma ln 2. A fixed shift (a,i) replaces v by v−a+theta*i in the renewal sum, and alters the centered scaled time by o(1) on bounded scaled windows; the two scales have ratio tending to 1. Truncate the shifts first. The uniform strip bound controls the discarded shifts, independently of the time test f, and also proves tightness in the clock coordinate on compact exponent strips after the truncation. Thus the reciprocal-weighted joint limit is (ln 2)d tau times Normal times dmu_y, where tau=w−v. Interval indicators for D are BV and the source mark law is atomless. This gives joint convergence on strips by product tests and approximation.

Put r=2^tau D=x/X. The multiplier r*1_(r<=1) converts reciprocal weight 1/x into 1/X for eligible starts. On compact strips the cutoff surface has zero limit mass, and no upper strips beyond −log2 D_* contribute. Starts on tau<−A lie below 2^(−A)X, so their normalized number is at most 2^(−A). Finally at fixed D, (ln 2) r d tau = dr. The resulting unnormalized measure is dr on [0,1], times the clock Gaussian, times dmu_y. Its total mass is d(y), proving the assertion. Centering the same clock by log2(x/y)/gamma yields the same limit because log2(x/X) is tight under this sampling, whereas sqrt(v) grows. This argument neither sums the fixed-date profile term-by-term without tail control nor eliminates the fixed-date phase oscillation.

Comparison: [the marked skew-prefix observer](https://github.com/eliottcassidy2000/each-problem/commit/a484f74fa5a5cc7cf218431d96a8288164f4b416) also keeps shifts attached to a remainder kernel, but its parity-filtered expansion is exact combinatorics, not a time limit. The [Fejér packet certificate](https://github.com/eliottcassidy2000/math/commit/c559ff6340e5511d55dcd6fad7ec8fdd47261500) suggests keeping the interval coordinate until the Fourier averaging step; here only frequencies of a periodization survive that step. The [scalar gluing derangement law](https://github.com/eliottcassidy2000/math/commit/c2d36cf6f155c0d6910fce19dc70e0803f2a6984) illustrates the distinct need for an absolute tail estimate before passing limits through a signed recurrence. The [coverage entropy versus covariance scan](https://github.com/eliottcassidy2000/math/commit/13adfaa5b2a2accd3f619c358dbebc523de5e0b9) is a caution: a second-order statistic need not recover a distribution; here joint test integrals prove independence.
