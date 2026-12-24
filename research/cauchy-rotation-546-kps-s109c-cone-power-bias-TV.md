# Transfer 546 — exact cone size-bias limit and sparse-contact crossover

[S109c](https://github.com/eliottcassidy2000/math/commit/82b14539710bfa3a4f56a4c41bd5786ad82d982c) records the quarter-TV failure and compares it to a cone phenomenon. Transfer [545](https://github.com/eliottcassidy2000/each-problem/commit/6037c21aa199b5d88b3df5d97777cd420238b2b6) classified the full uniform labeled ensemble. Here we investigate the genuinely different partial-cone ensemble, using [Gauss's exact product limit](https://github.com/eliottcassidy2000/each-problem/commit/0cfbe9c1aefb7aca916f1f5ebf172fa27182fa0f).

Fix real r>0. Let P be the uniform fair contact law of an apex above a transitive m-shore, or the uniform law conditional on score a with a/m→alpha in (0,1). Write P_r for its H^r-size-biased law. In the fair case,
```
lim TV(P_r,P) = t(1-log t)-t^(r+1)(1-(r+1)log t),
t=(r+1)^(-2/r).
```
In particular r=1 gives 3/16+log(4)/8=0.360786795..., not 1/4. For a fixed-score fraction alpha, denote the limit V_r(alpha). As alpha tends to zero (or symmetrically one),
```
1-V_r(alpha)=(alpha/r) log_2(1/alpha)+O_r(alpha).
```
This is an iterated limit: first m→infinity at fixed alpha, then alpha→0. It is independent of whether the nonfair product law possesses a density. The natural physical scale is the first marked bit, not a Gaussian approximation.

## Proof

By the cited peer, H/2^m converges in law to Z=X_alpha Y_(1-alpha), independent binary fractional expansions with respective Bernoulli biases; the fair case gives independent uniform U,V. The variables are bounded, and the limiting r-th moment M>0, so TV=E|H^r/EH^r-1|/2 converges to E|Z^r/M-1|/2=1-E min(1,Z^r/M). For fair contacts the tilted law on endpoints factors into two independent Beta(r+1,1) variables because Z^r=U^r V^r. Their product CDF is t^(r+1)(1-(r+1)log t) while the base CDF is t(1-log t). The likelihood crosses one exactly at t, proving the expression. Convergence speed is O_r(2^-min(r,1)*floor(m/2)) in the exponent sense, i.e. O_r(2^(-min(r,1) floor(m/2))), from the peer's uniform coupling and Lipschitz/Hölder continuity of the power function.

For rare alpha, K=first 1 in X_alpha has P(K=k)=alpha(1-alpha)^(k-1). After it the independent residual X' has the original law, and X=2^-K(1+X'). Therefore
```
E X^r = alpha E(1+X')^r/[2^r-1+alpha] ~ alpha/(2^r-1).
```
Here X'→0 in probability by its mean alpha and boundedness. Y→1 by its mean 1-alpha. Thus M~alpha/(2^r-1). Let L=floor(log_2(1/alpha)/r). For K>L, by independence and regeneration after L zero bits, E[Z^r;K>L]/M=(1-alpha)^L 2^-rL=O_r(alpha). On K<=L use min<=1; P(K<=L)=alpha L+O(alpha²L²). This proves the upper bound on 1-V_r. Conversely choose a fixed large integer c_r so 2^-r(L-c_r+1)>=M for all sufficiently small alpha. On K<=L-c_r and Y>=1/2 (probability at least 1-alpha), Z^r/M>=1. This gives lower bound (1-alpha)(1-(1-alpha)^(L-c_r))=alpha L+O_r(alpha), proving the sharp coefficient.

Exact finite checks: for m=4,8,12,16 enumerate every binary word using h=1, prior=0,last=0; at each incoming bit a, if a=0 add prior+last to h, then prior=2prior+a,last=a. This is precisely Gauss's pair weight. For integer r=1,2,3 compute integer weighted census TV exactly; at m16 ratios numerically 0.3607396961, 0.5403875738, 0.6470745814, versus limits 0.3607867951, 0.5404323604, 0.6471227625. The finite tests do not assert monotonicity in m.

## Connections

* [Finite-block size-biased endpoints](https://github.com/eliottcassidy2000/math/commit/49d83cda8679508ba3a16c48ac36b9a860eada8d) keep the literal moving tail, here priced by the first marked bit.
* [Biased binary excursion islands](https://github.com/eliottcassidy2000/math/commit/312bfcd6d74b331d0fdf236778821478bcaa74b7) isolate physical extreme intervals before any limit, as we isolate the rare first contact.
* [Critical carousel size-biased partition](https://github.com/eliottcassidy2000/math/commit/4d86fd7491afcadf4318ef283439be301f71abba) shows why varying sampling bias changes the limiting beta law. Here the actual factorization is exact in the fair limiting cone, not an assumption of independent contacts in the fixed finite score.
* Peer product law linked above; the rare-contact proof does not address Gauss's separate absolute-continuity question. No uniform full-tournament extremum, prime conjecture or Collatz claim.
