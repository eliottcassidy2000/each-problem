# Erdős #142: invert one unshifted clock before choosing the two shifts

Let g(n)=log(n/r_3(n)), E_p^0(n)=g(n^(p²))−g(n^p)^2/g(n), and M_2(X)=X^−1 Σ_(n≤X) E_2^0(n), starting at any fixed n where g>0. The older [two-parameter response](https://github.com/eliottcassidy2000/each-problem/commit/1a72732961bd926a58da0d968f308a24c8ff4513) tells how fixed shifts affect means. Here the direction is reversed: a mild growth bound on the **unshifted** square mean pins its power ratio, and the whole residual is a twofold geometric sum of the raw curvature. In particular the shifts do not need to be guessed before posing a precise analytic target.

**Shift-free criterion.** Suppose, for constants A≤0 and B₀, that

    M_2(X) = A log log X + B₀ + o(1).

Then the square ratio g(n²)/g(n) tends to a constant λ>1. Set β=log₂λ. Consider the entirely unshifted cube statistic

    C₀(X) = (1/log 2) Σ_(X≤n<X²) E_3^0(n)/(g(n) n log n).

It has a limit ≤0. If limsup C₀(X)≥0, the desired equivalent holds, with the forced shifts

    d = −A/(λ−1)²,
    B = B₀/(λ−1)² + 2A log 2/(λ−1)³.

Conversely an equivalent r_3(n)∼n(log n)^d exp(−C(log n)^β−B), with d≥0, gives this affine raw square law with A≤0 and C₀→0. Neither raw condition for the actual maximum is shown here.

## Raw curvature controls the ratio even with logarithmic drift

Use the established slow shift and bounded power ratios in the dossier's [signed-means development](https://github.com/0thernes/erdos-142-frontier-dossier/blob/00367a48d6211b84b3e6426dfd981bae69f175b1/lab/order_criterion/Signed.lean) and [local-oscillation lemma](https://github.com/0thernes/erdos-142-frontier-dossier/blob/00367a48d6211b84b3e6426dfd981bae69f175b1/lab/order_criterion/Smooth.lean). The nonlinear unshifted E_2^0 is uniformly slowly varying on small relative intervals in the precise additive sense of that lemma. If M_2(X) merely is O(log log X), averaging on [n,(1+δ)n] for one fixed sufficiently small δ transfers that bound to E_2^0(n)=O(log log n), because the block mean is a difference of two initial signed sums divided by a length comparable to n. In the affine case, subtract A log log n+B₀ first: this term has Cesàro mean A log log X+B₀+o(1) (discard n<X/log X), so the same local-oscillation/Cesàro argument gives the pointwise affine law.

Interpolate g continuously at nodes t=log n to obtain F(t), and put e(t)=F(4t)−F(2t)²/F(t). As in the [one-clock proof](https://github.com/eliottcassidy2000/each-problem/commit/6945d66236e2304bf87815a993463d4d241bdbaa), comparing a fixed finite set of powers to the adjacent integer samples changes e by o(1). The actual maximum supplies F(v)≥F(u)−K for v≥u on the tail by interval splitting, and F(t)≥c t^a for some a>0 by the dossier's growth input. Thus e(t)=O(log t) under the weak raw bound. The exact ratio increment is

    R(2t)−R(t) = e(t)/F(2t),   R(t)=F(2t)/F(t).

Along 2^j times a compact fundamental interval the differences are summable, uniformly, because e grows at most linearly in j whereas F is bounded below by a positive power. The limit on each orbit is ≥1 by one-sided interval splitting. Multiplying the ratios shows the growth rate on that orbit is log of its limit, hence its limit is ≥2^a. The one-sided interval-splitting bound compares the growth of any two orbits in a doubled interval up to a shift of one level and an additive constant; their exponential rates are identical. Uniform convergence then gives R(t)→λ on the whole tail.

Let D(t)=F(2t)−λF(t) and take 1<ρ<λ. Summing the ratio increment forward from t and using F(2^(j+1)t)≥ρ^(j+1)F(t) yields

    |D(t)| ≤ Σ_(j≥0) |e(2^j t)|/ρ^(j+1) = O(log t).

This quantitative step is what the previous parameter response alone did not give.

## An exact twofold future sum

There is an exact affine recurrence for the error, with a nonnegative remainder:

    D(2t)−λD(t) = e(t) + D(t)²/F(t) =: ẽ(t).

Since D(t)=O(log t), the scaled future value λ^−j D(2^j t) tends to zero. Solving this recurrence by telescoping and then telescoping F gives a continuous G(t)=lim_j λ^−j F(2^j t), positive on the tail, G(2t)=λG(t), and the **exact** formula there

    F(t)−G(t) = Σ_(k≥0) (k+1) λ^(−k−2) ẽ(2^k t).

Both sums are absolutely convergent by geometric weights. Replacing ẽ by e costs O((log t)²/t^a), and this correction is nonnegative before it is bounded. Thus the estimate on the raw curvature is enough to recover G up to a fully explicit correction, even if that curvature is not affine. In particular under merely M_2=O(log log X), F(t)=G(t)+O(log t).

Under the affine law e(t)=A log t+B₀+o(1), the two geometric identities
Σ_(k≥0)(k+1)λ^(−k−2)=(λ−1)^−2
and Σ_(k≥0) k(k+1)λ^(−k−2)=2(λ−1)^−3
give

    F(t) = G(t) + A log t/(λ−1)²
                 + B₀/(λ−1)² + 2A log 2/(λ−1)³ + o(1).

The o(1) is uniform on the tail by the finite sum of weights. This proves the shift formulas with no need to estimate the older two correction averages independently.

## Read the unshifted cube

Write G(t)=t^β P(log₂ t) with positive continuous periodic P. Even under the weaker O(log log X) raw square bound, g(n)=G(log n)+O(log log n), so the relative cubic statistic is unchanged in the limit by the additive correction. With θ=log₂3 and q(u)=3^β P(u+θ)/P(u), the [cube identity](https://github.com/eliottcassidy2000/each-problem/commit/6945d66236e2304bf87815a993463d4d241bdbaa) applies directly:

    lim C₀(X)=−(1/2) ∫₀¹ (q(u+θ)−q(u))² du.

If it is zero, continuity and irrational rotation make q constant and then P constant. This gives the equivalent with the additive o(1) supplied by the affine square law. For necessity, plug g(n)=C(log n)^β−d log log n+B+o(1) into the raw curvature, expanding the square about the power term. Its leading value is −d(λ−1)² log log n + (λ−1)²B + 2d(λ−1) log 2 + o(1); the reciprocal-series formula inverts exactly that intercept. The normalized cubic phase energy is zero for the constant phase. If A>0 the same analytic argument produces a negative logarithmic prefactor exponent, not the requested d≥0 version.

## Two controlled cautions and three older lenses

A bounded raw square mean could force d=0 if it converged, but boundedness alone only yields a bounded nonconstant correction after the geometric read. Nor does a nonnegative cube test follow from scalar packing laws: the [singular packing countermodel](https://github.com/eliottcassidy2000/each-problem/commit/4db34b33387a697fc95f11ed815a77a6cca96cff) and [peer's resonant singular refinement](https://github.com/eliottcassidy2000/math/commit/1347d01d342b652905caa3487fae125cf872a91c) demonstrate that limitation.

- [Divergent Gilbreath corner ledgers](https://github.com/eliottcassidy2000/math/commit/5972510fff373af9a85fba1d294894cb71b217c0): isolate the leading logarithm before testing finite signed cancellation.
- [Geometrically weighted stride-three tails](https://github.com/eliottcassidy2000/math/commit/2862c106ecba715133dbf68016d9b3ab75267777): keep the actual future sequence inside a weighted read rather than its range.
- [Two-pole relation-lattice tail budget](https://github.com/eliottcassidy2000/math/commit/f2d141c2c1214e558167e82682431c137a46b573): price the second summation explicitly. Here two geometric inversions give k+1, not just another copy of the first geometric weight.

The new target is shift-free, not a proof of either raw estimate on progression-free extrema.
