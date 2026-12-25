# Critical-window moments and macroscopic rare-rise tail in actual early Collatz

This continues the [Fréchet/critical-moment result](https://github.com/eliottcassidy2000/each-problem/commit/f1adaa4c265a9c00d4191440f1ee78fbeaebb18c), using [Lagrange's passage-time marks](https://github.com/eliottcassidy2000/each-problem/commit/f205d0ec57657f4f7f3341714ce955d0d3d8a5c6) and complementing [Parmenides' sublinear cap renewal](https://github.com/eliottcassidy2000/each-problem/commit/62b495f3a6bf2e3de13d15204b2887846d17977f).

Let x be uniform on the integers in [X,2X), L=floor(log_2 X-2 log_2 log_2 X-10), and G=max_{0<=i<=j<=L} T^j(x)/T^i(x) for the positive shortcut map. Logs below are natural. Put mu_*=(3/4)log(3/2)+(1/4)log(1/2)>0 and let kappa be the previous Fréchet constant (approximately .09051588).

**Theorem.** For every fixed real s,
```
E G^(1+s/L) / L^2 -> kappa ∫_0^mu_* (1-v/mu_*) exp(s v) dv
 = kappa (exp(s mu_*)-1-s mu_*)/(mu_* s^2) (s != 0).
```
At s=0 this is kappa mu_*/2, giving the exact leading coefficient of the previously established quadratic first moment. Under the probability measure weighting each seed by G, log(G)/L converges to the descending triangular density 2(1-v/mu_*)/mu_* on [0,mu_*]. In particular the large-gain weighted population is on an exponential scale, not the Fréchet scale L of the ordinary sample.

**Proof.** First use the independent fair log walk with increments log(3/2),log(1/2). Let G_L^0 be its exponential maximum drawup. Strict descending record times R_i, including R_0=0, are renewal times with iid lengths tau_- of mean m_-, and their successive complete excursion heights have tail K exp(-u)(1+o(1)), where K=kappa m_-. Since exp(S) is a martingale, the probability that a fresh excursion hits u>0 by any time, before descent, is at most exp(-u).

Let q_h(u)=Pr(tau_u<=h,tau_u<tau_-), where tau_u is the first crossing of u. Under exp(S) tilt the odd probability is 3/4. The tilted first crossing satisfies tau_u/u -> 1/mu_* almost surely by the positive-drift strong law. On the successful stopped words the fair law has weight exp(-u-overshoot), with the extra factor exp(-overshoot)<=1. Consequently, for fixed v>0 and t>=0,
```
exp(v L) q_{floor(t L)}(v L) -> K if t>v/mu_*, and 0 if t<v/mu_*.
```
Indeed for the first case the finite-time cutoff removes at most the tilted probability of crossing later, tending to zero, from the unlimited weighted tail. For the second case the tilted probability of crossing sooner tends to zero. Nothing is asserted at equality.

Count the strict descending records by time L whose excursion reaches u while still inside the window. The expected count is sum_{r=0}^L U(r) q_{L-r}(u), with U(r)=sum_i Pr(R_i=r). The renewal strong law and the deterministic bound on the number of records by L (at most L+1) imply weak convergence of L^(-1) sum_{r<=L} U(r) delta_{r/L} to dt/m_-. The monotonically increasing dependence of q_h on h gives uniform convergence away from the single threshold in the previous display, by sandwiching on a finite grid. Thus, for each fixed v>0,
```
exp(v L)/L * E count -> kappa (1-v/mu_*)_+.
```
The probability of two or more successful excursions has a negligible effect at this scale: the count is at most the count among the first L+1 complete iid excursions, and each complete excursion has tail at most exp(-u). The second factorial moment is at most (L+1)^2 exp(-2u). A drawup reaches u iff at least one of the counted excursions does, including the final unfinished excursion. Hence
```
exp(v L)/L * Pr(G_L^0 >= exp(v L)) -> kappa (1-v/mu_*)_+.
```
Uniformly in v>0 the left side is <=(L+1)/L; it vanishes for v>log(3/2), the deterministic speed ceiling.

Apply the layer-cake formula to p_L=1+s/L>0:
```
E (G_L^0)^p_L = 1+p_L L ∫_0^log(3/2) exp(p_L L v) Pr(G_L^0>exp(L v)) dv.
```
Dominated convergence gives the stated integral on dividing by L^2. Replacing >= by > does not change the pointwise limit away from the threshold (sandwich with u+epsilon, then epsilon->0). The exact integral is as displayed in the theorem. For the gain-weighted law the mgf of log(G_L^0)/L is the ratio of the moments with s and with 0. The limiting mgf is that of the triangular density; compact support also gives moment determinacy.

Finally the L-bit parity residue map is bijective modulo 2^L, so every cylinder under the actual seed sample has probability (1+O(2^L/X))2^(-L) uniformly. Each actual orbit value is at least X/2^L, and the total additive correction over any interval of L steps to the log walk is nonnegative and at most L/(3 X/2^L)=O(1/log X). Accordingly G/G_L^0 is between 1 and exp(O(1/log X)) pointwise in the parity word. All the p_L moments transfer with relative error o(1); this also transfers the size-biased limit by the mgf formula. This only concerns the guarded initial window, not an indefinitely refreshed parity law or ordinary Collatz convergence.

The triangle of allowed (record start, log gain) times is a physical version of three archive lenses: [CRT channel modularity](https://github.com/eliottcassidy2000/math/commit/7de46d8a7882492336f3c3fefa2ca1685defff8b) separates the independent cylinder register, [gain-cap throttling](https://github.com/eliottcassidy2000/math/commit/7a9fb58f5e3e0581595c0f55f3c2e0549b485f13) motivates the finite-time cutoff under tilt, and [factorization/vertex bridge](https://github.com/eliottcassidy2000/math/commit/c1238ca975efc5b9e773d8798fc72a22e63e33e1) suggests separate local factorization and global gluing. These are analogies, not inputs to the proof.
