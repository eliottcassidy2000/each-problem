# Erdős #142: typical log-shell errors fix the leading law, not the additive residual

This separates the prior [dyadic shell-sampling estimate](https://github.com/eliottcassidy2000/each-problem/commit/8480b26a178873c1873c7b264463a2f35811443c) from the all-scale [signed-power criterion](https://github.com/0thernes/erdos-142-frontier-dossier/issues/5). For fixed d≥0 and B, let g(t)=f(exp t), with continuous interpolation of the actual interval loss, and e_p(t)=g(p²t)−g(pt)²/g(t), p=2,3. If the two nonnegative log-shell means
```
(1/T) integral_T^(2T) |e_p(t)| dt  -> 0,   p=2,3,
```
hold, then there exist C,α>0 such that
```
g(t)/(C t^α) -> 1 pointwise,
(1/T) integral_T^(2T) |g(t)−C t^α| dt -> 0.
```
So this weaker scale sampling suffices for the leading coefficient and exponent, and for additive convergence in shell mean, even without exceptional-shell control. It does not prove that either hypothesis holds for actual r₃ or that additive convergence is pointwise.

## Start from the actual elementary controls

Use [the earlier loss/phase reduction](https://github.com/eliottcassidy2000/each-problem/commit/b8c5411378dcfc2f6e0d5aa00a1a7b1acfe0d225): for some β>0, g(t)≫t^β and g(t)≪sqrt(t) at large t, g(pt)/g(t) bounded above and away from zero, and g(s)≤g(t)+O(1) uniformly for s≤t. The last inequality follows by partitioning a longer integer interval into lengths at most the shorter one, and the log-log shift is nondecreasing. The power ratio upper bound is the no-carry product. Passing to continuous interpolation does not change these controls. In what follows any positive scalar function satisfying these controls is enough.

Set u=log t, F(u)=log g(exp u), a=log 2, b=log 3. The exact curvature identity, and the bounded ratio cone, give
```
|F(u+2 log p)−2F(u+log p)+F(u)|
 <= C |e_p(exp u)| / g(p² exp u).
```
Indeed the logarithm is −log(1−e_p/g(p²t)), whose argument is g(pt)²/(g(t)g(p²t)) bounded away from zero. Since du=dt/t on each fixed-ratio interval, the hypothesis implies that both curvature forcings have L¹ norm o(exp(−βu)) on every interval [u,u+a]. The same holds on any fixed-width interval by a finite cover.

## Reconstruct square phase in L¹, then use irrational rotation

Let b₂ be the a-second difference of F. The forward sum H(u)=Σ_(j≥0)(j+1)b₂(u+ja) converges in L¹ on late strips, and Δ_a²H=b₂. Its L¹ norm on [u,u+a] is o(exp(−βu)). The homogeneous equation yields, almost everywhere, F(u)=u A(u)+P(u)+H(u) with a-periodic integrable A,P: take the one-step difference divided by a, then the intercept. On a full-measure set of phases, H(u+ma)→0 as m→∞ by summability on strips. Comparing two ordered phases on the same strip using F(s)≤F(t)+o(1), and then comparing them in reverse order across the next strip, shows A is an almost-everywhere constant α. The growth bounds force α≥β>0.

The b-second difference of F tends to zero in strip L¹. The affine part vanishes, the H part tends to zero, and Δ_b²P is a-periodic, so Δ_b²P=0 in L¹ on the a-circle. Its kth Fourier coefficient is multiplied by (exp(2πikb/a)−1)²; b/a is irrational, so P is constant almost everywhere. Write that constant log C. Then F(u)−αu−log C tends to zero in strip L¹. It also tends to zero pointwise: any fixed upward error forces an error of comparable size on a fixed-length interval just to its right, using quasi-monotonicity of F; a downward error does so on an interval just to its left. Both contradict the strip L¹ limit.

Now g(t) is uniformly comparable to C t^α, so the forcing bound improves to o(exp(−αu)) in strip L¹. Applying the same forward sum gives ||F−αu−log C||_1=o(exp(−αu)) on each strip (the residual homogeneous part vanishes because its value converges to zero). Exponentiating on the uniform bounded error band and returning to dt proves the claimed additive shell mean.

## Why additive pointwise still needs arithmetic

For any 0<α<1/2 the monotone scalar model
```
g(t)=t^α + sum_j max(0,1−|t−10^j|/(K·10^(j(1−α))))
```
has both absolute shell mean errors O(T^(-α)) for a sufficiently large fixed K and sufficiently late j. Each disjoint triangular bump has slope small enough not to reverse t^α. The nonzero e_p are confined to the bump intervals and their rescalings by p and p², with O(1) such intervals of total length O(T^(1−α)) per shell; the curvature map is uniformly Lipschitz there. Yet g(10^j)−10^(jα)=1 always. This is only an obstruction for scalar controls, not a model of actual progression-free maxima. It shows that the log-shell theorem can eliminate leading oscillation while missing an additive defect on a thin set. Neither mean has been established for r₃.

Three archive lenses: [coarse invariant versus the finer correlation tax](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L16854-L16863) motivates separating leading coefficient from additive accuracy; [even bulk and signed odd residual](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L36914-L36925) suggests keeping the phase until the second observer removes it; [the alternating sum read](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L64602-L64615) is another exact cancellation whose kernel is larger than the full object.
