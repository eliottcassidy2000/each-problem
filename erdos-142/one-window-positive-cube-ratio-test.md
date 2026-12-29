# A nonnegative one-window cube test after the square mean

The [dossier](https://github.com/0thernes/erdos-142-frontier-dossier/issues/5) already replaces the cube second difference by one cubing-sequence limit. Here is a different scalar criterion: a positive energy on *one square period* of cubing ratios, with a finite-frequency stability bound. This does not establish either of the requested signed means.

Fix the dossier parameters d,B. Assume the arithmetic signed square mean vanishes. Write a=log 2, b=log 3, s=log log x, F(s)=f(exp(exp s)), u=log F. There is a growth exponent t>0 defined by 2^t=lim f(x²)/f(x). In terms of t, put
```
Q(s) = (1/a) integral_{s}^{s+a} [ F(v+b)/(3^t F(v)) - 1 ] dv .
```
Then lim Q(s)=Q exists and is nonnegative. The dossier asymptotic holds if and only if Q=0, so even liminf Q(s)<=0 suffices under the square hypothesis. This uses evaluations at x and x³, not x⁹, and no unknown common cube-ratio constant.

## Recovering the log-periodic shell

The [all-scale mean-to-pointwise bound](https://github.com/eliottcassidy2000/each-problem/commit/abbefd5b4fa4105b2f3f9569cebcb3e02257e475) gives E_2(x)=o(1); replacing integral x by real x is harmless by the same local modulus and rounding of the powers. By [Kelley–Meka](https://arxiv.org/abs/2302.05537), F(s) is at least a positive constant times exp(c s) for some c>0, even after the fixed logarithmic shift. The exact log-curvature identity therefore gives Delta_a²u(s)=o(exp(-cs)). Along each a-ray, Delta_a u converges by summing this geometric tail, uniformly on a fixed fundamental interval. Its limit is independent of the ray: the difference of u values at two boundedly separated late times is bounded by the partition and no-carry comparisons, so dividing their telescoping expansions along the two rays by the number of steps identifies their slopes. Denote the common slope in log-log time by t. It is positive by the lower bound on F.

A second summation now gives u(s)=ts+beta(s)+O(exp(-cs)), with beta bounded and a-periodic. Thus F(s) is comparable to exp(ts); rerun the two summations with that improved lower bound to get u(s)=ts+beta(s)+o(exp(-ts)), or F(s)=exp(ts+beta(s))+o(1). The interval partition bound also gives u(v)>=u(w)-o(1) for w<=v at bounded log-log separation, uniformly as w tends to infinity. Translate both times by many periods: ts+beta(s) is nondecreasing, and beta has total variation at most 2ta over a period. This argument permits jump discontinuities.

## Energy and stability

The definition of Q(s) and the uniform additive approximation give
```
Q = mean_period [exp(beta(v+b)-beta(v))-1].
```
The shift preserves the period average, so the linear term has exactly zero integral. Taylor on the bounded range gives Q comparable, with constants depending on ta, to the mean square of the shifted beta difference. Hence Q=0 iff beta is invariant almost everywhere under shift b. Since b/a is irrational, the Fourier expansion makes beta constant almost everywhere; monotonicity of ts+beta(s) then makes it constant everywhere. The additive o(1) expansion gives the relative r_3 asymptotic with exactly the dossier's d and B. The converse is immediate.

Quantitatively, set gamma_K=min_{1<=|j|<=K}|exp(2 pi i j b/a)-1|>0. Parseval bounds the low modes and the BV coefficient estimate bounds the omitted tail. In period-normalized L²,
```
||beta-mean beta||_2² <= C(ta) Q / gamma_K² + O((ta)²/K).
```
One can also control sup norm from this bound: beta may jump up but cannot fall faster than t, so a positive excess persists to its right at half size for at least its height divided by 2t; a negative excess persists to its left. Therefore ||beta-mean beta||_infty³ <= 8ta ||beta-mean beta||_2². This shows precisely which finite spectral resolution is needed to constrain the square-periodic coefficient. It supplies no unconditional bound on Q or the original square mean.

Three archive lenses: [BV-free Fourier aliasing](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L19718-L19724) motivates separating a finite mode bank from its tail; [pair-avoidance triangular ratio](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L48742-L48748) motivates using a first ratio rather than a second difference; [shadow charge packets](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L72136-L72142) keep the period mark instead of averaging over the wrong clock. The [two-log-log-curvature rigidity test](https://github.com/eliottcassidy2000/each-problem/commit/613f8ca9360e5506f6b6f744dec69d9a933c71f1) instead works with normalized square and cube curvature and does not give the additive o(1) shell.
