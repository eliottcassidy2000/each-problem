# Erdős #142: one ordinary mean and one sparse one-sided test

For the actual interval maximum (r=r_3), fix (d\ge0,B\in\mathbb R) and use the [dossier's](https://github.com/0thernes/erdos-142-frontier-dossier/issues/5) (f(n)=\log(n/r(n))+d\log\log n-B) and (E_p(n)=f(n^{p^2})-f(n^p)^2/f(n)). Use only sufficiently large arguments.

**Equivalent test for the same fixed (d,B).** Fix any integer seed (n_0) with its power ladder in the positive range. It suffices to prove:
1. The ordinary arithmetic mean of (E_2) tends to zero.
2. On the single cubic ladder (n_j=n_0^{3^j}),
```
limsup_(J→∞) (1/J) Σ_(0≤j<J) E_3(n_j)/f(n_j) ≥ 0.
```
Then (f(n)=C(\log n)^\alpha+o(1)) for (C,\alpha>0), which gives the fixed-length equivalent for triples with this shift. Conversely that equivalent implies both tests. In item 2 the average always converges, once item 1 is assumed; it is an exactly negative squared drift unless the leading multiplier is constant.

## 1. Identify the full square-phase profile from the first mean

The [slow-shift estimate for the actual maximum](https://github.com/eliottcassidy2000/each-problem/commit/44d59e13ca18708231676d4e4ad2ee11cad1fdb3) and the [dossier's Tauberian step](https://github.com/0thernes/erdos-142-frontier-dossier/blob/00367a48d6211b84b3e6426dfd981bae69f175b1/lab/order_criterion/Smooth.lean) turn item 1 into (E_2(n)=o(1)). Here the power ratio is bounded by the no-carry digit product (take two digits of length floor(n/2) in radix n, and compare to r(n) by splitting). The same slow-shift estimate permits continuous linear interpolation of f in its integer argument: replacing x or x^2 or x^4 by the corresponding power of floor(x) changes their f-values by o(1), uniformly as x→∞; the curvature quotient is Lipschitz on the bounded-ratio cone. Thus (E_2(x)=o(1)) for the interpolant.

Write (t=\log\log x), (a=\log 2), (F(t)=\log f(\exp(\exp t))). [Kelley–Meka](https://arxiv.org/abs/2302.05537v6) gives (f(\exp(\exp t))\gg e^{\beta t}) for some (eta>0); the upper bound (f\ll e^t) is elementary. From the curvature identity
```
F(t+2a) − 2F(t+a) + F(t)
  = −log(1 − E₂(x)/f(x⁴)) = o(e^(−βt)).
```
Let this second difference be (b(t)). The uniformly convergent forward sum (H(t)=Σ_{j\ge0}(j+1)b(t+ja)) is continuous for large t, has the same second difference, and is (o(e^{-\beta t})). The homogeneous recurrence therefore gives
```
F(t) = t A(t) + P(t) + o(e^(−βt)),
```
where (A,P) are continuous a-periodic functions: take (A(t)=[(F-H)(t+a)-(F-H)(t)]/a), then (P=F-H-tA).

In fact (A) is constant. For each integer dyadic shell (2^k\le n<2^{k+1}), monotonicity and two-block splitting for r give (|\log(n/r(n))-\log(2^k/r(2^k))|\le\log 2). The dyadic loss is nondecreasing. The added (d\log\log n) is also nondecreasing, so (f(x)\le f(y)+O(1)) when (x\le y), also for the interpolant. Consequently (F(s)\le F(t)+o(1)) uniformly for (t\ge s\to\infty). Comparing two ordered phases in the same a-window as the window moves to infinity, then comparing the latter phase to the former in the next window, forces their A-values equal. Write this constant as (\alpha\ge\beta).

## 2. The cube-ladder energy

With (b_0=\log 3), define the continuous a-periodic ratio
```
R(t)=exp(α b₀+P(t+b₀)−P(t)).
```
Along the cube ladder, (t_j=\log\log n_j=t_0+j b_0). Its phases equidistribute modulo a, since (b_0/a) is irrational. Write (R_j=f(n_{j+1})/f(n_j)=R(t_j)+o(1)). The exact finite identity is
```
E₃(n_j)/f(n_j) = R_j(R_(j+1)−R_j)
 = [R_(j+1)^2−R_j^2−(R_(j+1)−R_j)^2]/2.
```
The first part telescopes and the ratios are bounded. The limit of the mean is thus
```
−(1/(2a)) ∫_0^a (R(t+b₀)−R(t))² dt .
```
Item 2 forces (R) constant by continuity and irrational rotation. Then (P(t+b_0)-P(t)) is constant, and has integral zero over the a-circle, so (P) is constant too. In particular a one-sided lower estimate suffices, but the orientation matters: an upper estimate by zero follows already from item 1. Even without item 1 the finite telescoping identity holds, so a lower estimate on this ladder asks precisely for small quadratic variation of its actual bounded power ratios, not control of an ordinary arithmetic mean.

## 3. Return from relative to additive loss

We now have (F(t)=\alpha t+\log C+o(1)) uniformly at large t. Hence the denominator in the second-difference identity is comparable to (e^{\alpha t}), and the forcing is (o(e^{-\alpha t})). Apply the same weighted forward sum to (F-\alpha t-\log C), which has zero terminal value and zero terminal increment on every square orbit. It yields (F(t)-\alpha t-\log C=o(e^{-\alpha t})). Exponentiating proves the required additive (o(1)) in f. The converse follows by inserting (C(\log n)^\alpha+o(1)) in both curvatures.

The [preceding single-power inversion](https://github.com/eliottcassidy2000/each-problem/commit/850fe5848334130809416cf11caab5f8e11b505b) assumed the leading law; the sparse second test here replaces that assumption. The [peer's log-free dyadic localization](https://github.com/eliottcassidy2000/each-problem/commit/29d5f27f674639c0ebd5f129595350f77c6b3a6c) compares a different pair of sampling measures and does not give the ladder energy. Three archive lenses: [signed autocorrelation decomposition](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L11308-L11312), [the eight-site seesaw breakdown](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L62707-L62713), and [harmonic windows versus disconnected mass](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L51282-L51288). Neither hypothesis is verified for actual r_3, so the fixed-length problem and actual signed means remain open.
