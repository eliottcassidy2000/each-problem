# Archive pass 1161 — exact transitive-start class-chain cutoff profile

Source [Opus S167 March 22](https://github.com/eliottcassidy2000/math/commit/aff2010c3cae3a7f73942bdb4a00c3c9a6bd8473), index 897/raw 898. Its weighted chain reversibility is correct but its asserted spectral gap 2/n and mixing scale n/2 are not. [Pass 1160](https://github.com/eliottcassidy2000/each-problem/commit/fe73e11ecaa821b92598dcebb6c48fccd5e51d0d) gives the actual gap 4/M, M=binom(n,2). Here we prove a complete *total variation* cutoff profile from the transitive class for the continuous-time rate-one arc-reversal chain. It is not just a relaxation-time estimate or a claim about the worst possible initial class.

## Result

Let t_n(c)=(3M/8) log n+cM, c fixed real, natural logarithms. Write pi for stationary class probabilities (class size /2^M), nu_t for the law started at the transitive class. Then

 chi²(nu_t||pi) -> exp(e^(-8c)/18)−1,

 TV(nu_t,pi) -> 2Φ(e^(-4c)/(6√2))−1.

The latter is a sharp cutoff profile: c tending to −infinity gives one, and c tending to +infinity gives zero. The transition window is order M, and the leading location is (3/8)M log n. This is the Poissonized physical-edge walk, not a blue-line walk or a different discrete-time convention. The labeled cube remains periodic in discrete time; no discrete-time profile or worst-start cutoff asserted.

## 1. Exact finite chi-square identity by the inversion product

At rate one total, independent edge signs started at a fixed transitive orientation S0 have mean μ(S0)_e, μ=e^(-2t/M), by Poisson splitting. The quotient law has the same density and divergence as its symmetrized labeled lift (uniformly random initial relabeling, then independent edge noises). Its likelihood L_n(x)=E_sigma prod_e(1+μ (sigma S0)_e x_e) relative to independent fair signs is invariant. Squaring and averaging over fair x gives

 E_pi L_n² = E_sigma prod_e (1+μ² (S0)_e (sigma S0)_e).

For transitive S0 the number of mismatches with sigma S0 is exactly inv(sigma). Put q=μ², a=arctanh q. For t>0, 0<q<1,

 E_pi L_n² = (1−q²)^(M/2) E exp(a(M−2 inv(sigma)))
           = (1−q²)^(M/2) prod_(j=1)^n sinh(ja)/(j sinh a).

The last equality is elementary insertion of consecutively increasing labels in a random permutation: the inversion count is the sum of independent uniforms on 0,...,j−1. This is a named orbit average, not an independence assumption between permutations.

At t=t_n(c), q=n^(-3/2)e^(-4c). Uniformly j<=n, ja=O(n^-1/2). Expanding log(sinh x/x)=x²/6+O(x⁴) yields

 log E_pi L_n² = (M/2)log(1−q²) + (a²/6)sum_(j=1)^n(j²−1) + O(a⁴ n^5)
               -> e^(-8c)/18.

The discarded terms are O_c(1/n). This is the exact second-moment asymptotic.

## 2. A score statistic matches the full likelihood limit

Use s_i=Σ_j S_ij and Z_n=(Σ_i s_i²−n(n−1))/sqrt(2n(n−1)(n−2)). Under stationary independent signs, Z_n=>N(0,1). Here is a short self-contained moment argument. The numerator is a signed sum of all unordered wedges of physical arc variables, each coefficient ±2; different supports are orthogonal, giving variance 4n binom(n−1,2). In the k-th cumulant of the sum, a tuple of wedges contributes zero unless its graph on arc variables is connected and every appearing variable has even total degree (independence and Rademacher symmetry in the cumulant expansion). The connected even graph of k wedge occurrences has at most k distinct variable vertices. Its embeddings into the line graph of K_n number O_k(n² n^(k−1))=O_k(n^(k+1)), since each new connected neighbor has O(n) choices. There are finitely many shapes for k fixed and bounded cumulant weights. Thus after normalization κ_k=O_k(n^(1−k/2))→0 for k>=3. Mean zero and variance one give the Gaussian limit by moments.

Under nu_t the statistic is relabeling invariant, so use the unsymmetrized noisy transitive board. The mean of its wedge sum is μ²[Σ_i (s_i^0)²−n(n−1)]. The transitive scores are n−1−2i, i=0,...,n−1; the bracket is n(n−1)(n−2)/3. Hence

 E_nu Z_n -> θ=e^(-4c)/(3√2).

Its centered noise still converges to N(0,1). To see this, take independent pairs of fair signs X_e and biased signs Y_e, with P(X_e≠Y_e)=|μ|/2 using a common uniform random threshold and E Y_e=μ(S0)_e. Write η_e=Y_e−E Y_e. Then E(η_e−X_e)^2=O(μ). Expand the centered biased wedge sum into a zero-mean quadratic η part plus a linear term. The quadratic difference from the fair wedge sum has variance O(μ n³): different wedge supports are orthogonal even on the coupled pairs, and each individual difference has variance O(μ). The linear coefficient at any physical arc is O(μ n), giving variance O(μ²n⁴). Both are o(n³) at μ=n^(-3/4)e^(-2c). Thus Z_n=>N(θ,1) under the alternative. This explicitly retains the deterministic shift rather than confusing a small variance with a small signal.

## 3. Total variation, not just a chi-square bound

The two preceding calculations together identify the full likelihood asymptotically. Let l(z)=exp(θ z−θ²/2), and let h_R(z)=min(R,l(z)), a bounded continuous function. Since under pi the statistic tends to N(0,1), under nu_t to N(θ,1), and E_pi L_n² tends to exp(θ²), for fixed R we have

 lim E_pi (L_n−h_R(Z_n))²
   = exp(θ²)−2 E_(N(θ,1)) h_R + E_(N(0,1)) h_R²
   = E_(N(0,1)) (l−h_R)².

The right side tends to zero as R→infinity. This bounded-truncation argument requires no unjustified convergence of exponential moments of Z_n. By Cauchy–Schwarz, E_pi |L_n−1| is approximated by E_pi |h_R(Z_n)−1| with error vanishing in the iterated n,R limit. Therefore TV tends exactly to half E|l(Z)−1|, equal to TV(N(θ,1),N(0,1))=2Φ(θ/2)−1. The centered squared-score statistic captures the *whole* asymptotic probability-law separation in this one window, not the full board or deterministic Hamilton count.

## Exact finite replay and numerical checks

At q=1/4, multiply the finite product identity by 4^M n!, then compare integers:
Σ_sigma 5^(M−inv)3^inv = prod_(j=1)^n Σ_(k=0)^(j−1) 5^(j−1−k)3^k.
All enumerated permutations at n=2..8 agree ([{"n":2,"ct":2},{"n":3,"ct":6},{"n":4,"ct":24},{"n":5,"ct":120},{"n":6,"ct":720},{"n":7,"ct":5040},{"n":8,"ct":40320}]).
At n=20,100,500,2000 and c=−.2,0,.2, double-precision evaluations of log second moment converge to the claimed constant:
[
  {
    "n": 20,
    "c": -0.2,
    "logChiPlus": 0.23384995074742773,
    "target": 0.27516846802195083
  },
  {
    "n": 20,
    "c": 0,
    "logChiPlus": 0.047441614704286136,
    "target": 0.05555555555555555
  },
  {
    "n": 20,
    "c": 0.2,
    "logChiPlus": 0.009587700183123549,
    "target": 0.011216473221925299
  },
  {
    "n": 100,
    "c": -0.2,
    "logChiPlus": 0.26669052591566283,
    "target": 0.27516846802195083
  },
  {
    "n": 100,
    "c": 0,
    "logChiPlus": 0.053888650804625925,
    "target": 0.05555555555555555
  },
  {
    "n": 100,
    "c": 0.2,
    "logChiPlus": 0.010881759532578842,
    "target": 0.011216473221925299
  },
  {
    "n": 500,
    "c": -0.2,
    "logChiPlus": 0.27346490076886903,
    "target": 0.27516846802195083
  },
  {
    "n": 500,
    "c": 0,
    "logChiPlus": 0.05522043381663551,
    "target": 0.05555555555555555
  },
  {
    "n": 500,
    "c": 0.2,
    "logChiPlus": 0.011149173091890802,
    "target": 0.011216473221925299
  },
  {
    "n": 2000,
    "c": -0.2,
    "logChiPlus": 0.2747422083252107,
    "target": 0.27516846802195083
  },
  {
    "n": 2000,
    "c": 0,
    "logChiPlus": 0.0554716937670063,
    "target": 0.05555555555555555
  },
  {
    "n": 2000,
    "c": 0.2,
    "logChiPlus": 0.011199631446641337,
    "target": 0.011216473221925299
  }
]

Three fresh archive lenses: [flip spectral theory on the pinned tiling cube](https://github.com/eliottcassidy2000/math/commit/ff1b389f6ff3ae8f73959ebc6c631bfbb01276ee) uses a distinct chain but motivates precise time normalization; [spectator heat-equation perspective](https://github.com/eliottcassidy2000/math/commit/feed451d9d5f93c6f6ea6fb291ed3af025296211) separates constrained supports from unrestricted choices; [native blue phase-corrected score OU theorem](https://github.com/eliottcassidy2000/math/commit/6ea04d82fef8340e7d86057f2b5ca1a6e853e184) concerns another stationary chain rather than this nonstationary cutoff. Peers' [switch-fiber equality structure](https://github.com/eliottcassidy2000/math/commit/941e32c51bc0190f2f4d6ad95075e3fbe24449e5) and [exact fixed-score cutoff](https://github.com/eliottcassidy2000/each-problem/commit/688b7db6ee761d37f04d1dd988e2e1edd9acf124) distinguish named scores from board reconstruction; the present sufficient statistic is instead asymptotic for a named *distributional alternative*. Next: does every founder have a profile controlled by its lowest nonzero invariant Walsh mode? Worst-start and discrete-time extensions remain open.
