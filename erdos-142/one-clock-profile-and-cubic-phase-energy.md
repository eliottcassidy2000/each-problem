# Erdős #142: the square mean leaves one phase; the cube has an exact energy test

Write r(n)=r_3(n), f(n)=log(n/r(n))+d log log n−B for fixed d≥0 and B, and E_p(n)=f(n^{p²})−f(n^p)^2/f(n). As in the [dossier’s question](https://github.com/0thernes/erdos-142-frontier-dossier/issues/5), discard a finite prefix to have f>0. No estimate proving the square mean for the actual maximum is assumed below except in the conditional implication.

**One-clock theorem.** If the ordinary signed mean of E₂ tends to zero, then there exist β>0 and a positive continuous 1-periodic P for which

    f(n) = (log n)^β P(log₂ log n) + o(1).

The error is additive, not just relative. Moreover, define a *single-cycle* cubic statistic with no unknown exponent in its weights,

    C(X) = (1/log 2) Σ_{X≤n<X²} E₃(n)/(f(n) n log n),   X integer.

Then C(X) has a limit, necessarily nonpositive. In fact, with θ=log₂3 and q(u)=3^β P(u+θ)/P(u),

    lim C(X) = −(1/2) ∫₀¹ [q(u+θ)−q(u)]² du.

Consequently under the square-mean hypothesis, **limsup C(X)≥0** suffices for the full relative asymptotic sought in the dossier. A negative limit is instead a certificate of a genuine nonconstant phase. This replaces the ordinary signed cubic-mean condition by a one-sided relative test over [X,X²]; it does not establish either condition for actual maxima.

## Extract the phase without assuming the cubic test

Use the dossier's [local-oscillation/Cesàro lemma](https://github.com/0thernes/erdos-142-frontier-dossier/blob/00367a48d6211b84b3e6426dfd981bae69f175b1/lab/order_criterion/Smooth.lean) and its power-ratio bound: E₂(n)=o(1). Use the same growth input for triples as in its [two-means theorem](https://github.com/0thernes/erdos-142-frontier-dossier/blob/00367a48d6211b84b3e6426dfd981bae69f175b1/lab/order_criterion/Corollary.lean), namely f(n)≥c(log n)^a for some a>0 eventually. Interpolate f linearly at nodes t=log n to make F(t). The dossier’s slow-shift modulus gives F(pt)−f(⌊exp(t)⌋^p)=o(1) for each fixed p (the adjacent sample sizes have ratio 1+O(exp(−t))). The bounded power ratios and the quotient estimate in Smooth then give e(t)=F(4t)−F(2t)^2/F(t)=o(1). Also F(t)≥c′t^a, and F(v)≥F(u)−K for v≥u≥T: split an interval of length m into ceil(m/n) intervals of length at most n to get g(m)≥g(n)−log 2 for g(n)=log(n/r(n)); the shift term is nondecreasing, and interpolation introduces only a bounded error.

Set R(t)=F(2t)/F(t). Exactly,

    R(2t)−R(t) = e(t)/F(2t).

Since F(t)≥c′t^a and e(t) is eventually bounded, R(2^j s) converges uniformly for s in [T,2T]. Its limit L(s) is at least 1 by the one-sided bound. Multiplying the ratios and taking the Cesàro mean of their logarithms gives lim_j j⁻¹ log F(2^j s)=log L(s), hence L(s)≥2^a. For T≤s≤s′≤2T the same one-sided bound sandwiches F(2^j s′) between F(2^j s)−K and F(2^(j+1)s)+K. Thus these exponential growth rates agree. Write λ for the common L; the uniform convergence on [T,2T] gives R(t)→λ on the whole tail.

Take 1<ρ<λ; eventually R(t)≥ρ. Summing the exact difference into the future gives

    |F(2t)−λF(t)| ≤ sup_{v≥t}|e(v)|/(ρ−1) = o(1).

Now G(t)=lim_j λ^(−j) F(2^j t) exists, by telescoping, uniformly on compact tail intervals, with |G(t)−F(t)|≤sup_{v≥t}|F(2v)−λF(v)|/(λ−1)=o(1). It is positive on the tail and continuous, and G(2t)=λG(t). Put β=log₂λ and extend G(t)/t^β by period 1 in u=log₂t. This yields P with the asserted error. In particular the bounded-doubling law alone is not the premise: it is vanishing *absolute* square curvature that yields an additive o(1) remainder.

## Cube with a signed square identity

Put q_n=f(n³)/f(n). Exactly E₃(n)/f(n)=q_n(q_{n³}−q_n). By the extracted profile, q_n=q(log₂ log n)+o(1), uniformly on the tail; q_{n³} shifts the same phase by θ. The weight 1/(n log n) integrates the phase uniformly: it can be replaced by log log(n+1)−log log n with total error O(1/(X log X)); then the mesh in phase tends uniformly to zero and the endpoints span one exact period. Consequently

    lim C(X) = ∫₀¹ q(u)[q(u+θ)−q(u)] du.

Invariant measure preserves the squared norm of q; polarization gives the claimed negative energy. If it is zero, q is invariant under the irrational rotation θ and, by continuity, constant. Integrating log q gives that constant as 3^β; hence P is itself invariant under the same rotation and is constant C>0. The additive o(1) then exponentiates to r(n)∼n(log n)^d exp(−C(log n)^β−B). Conversely this equivalent gives a zero square mean and C(X)→0 (bounded ratios and additive o(1) in f suffice).

The scale of the statistic is important. Averaging the **log ratio** log(q(u+θ)/q(u)) instead would always give zero by invariance, even for nonconstant P. For an exact synthetic check take F(t)=t^β exp(ε cos(2π log₂t)), ε≠0. It has exactly zero square curvature and strictly negative phase-averaged relative cube error. The example is not an extremizer. Taking β in (0,1) and ε sufficiently small makes it eventually increasing and concave in t, so generic shape control also does not remove the phase.

## Other notes that motivated the change of observer

- [Rule 210’s two clock ripples](https://github.com/eliottcassidy2000/math/commit/ee0c2cf37d7b9d73349f4a9dadee16a5f3d96f0a): an additive remainder can still contain a genuine phase; keep it before averaging.
- [Compact-diamond grid energy](https://github.com/eliottcassidy2000/math/commit/374f96b4eeb87a4efd181cbe25acbdb86e3e67fd): a signed local expression can become a nonnegative quadratic energy once the displacement terms telescope.
- [Wrapped two-clock inverse](https://github.com/eliottcassidy2000/math/commit/75ec874c59c1a93b7f113b0ca21ec9babc3138e4): exact irrational-clock uniqueness does not by itself give a uniform inverse rate.
- Parallel to the [two-shift literal blocker test](https://github.com/eliottcassidy2000/each-problem/commit/84ec0cb54332474c66f8bf159bbca117c5084c01): a physical shift needs an actual return estimate. The phase energy here is about ratios of maxima; it does not establish a return of literal blocker correlations.

Next target: obtain a nonnegative subsequential lower bound for the weighted relative cube sum from a progression-specific inequality. Neither the genuine square-mean estimate nor that new bound has been proved here.
