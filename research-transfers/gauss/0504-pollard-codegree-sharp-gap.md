# Transfer 504 — sharp all-prime codegree convexity gap via Pollard

Source [KPS S56c: additive-energy and trace crossover](https://github.com/eliottcassidy2000/math/commit/7409de8dc4b66858827f709b2e33d06acdef81d0). The old unwrapped all-odd trace alternation was already corrected at the precise wrap by [transfer 191–193](https://github.com/eliottcassidy2000/each-problem/commit/89e8ff7ec2f8d682cd1b261bc83a339e901fdc97). We prove a different and sharp all-prime statement for the additive layer.

## Theorem: exact second extremal value for every convex codegree observable

Let p=2m+1≥7 prime and S a skew connection set of size m. Put r_S(d)=|S∩(S+d)|, d∈Z/p. The interval I={1,...,m} maximizes Σ_d f(r_S(d)) for every convex function f on {0,...,m}. If f is strictly discretely convex, it is the unique maximizing multiplier orbit. More precisely for all noninterval multiplier classes,
```
Σ f(r_I) − Σ f(r_S)
 ≥ 2 Σ_(t=1)^(m−2) [f(t+1)−2f(t)+f(t−1)].
```
The bound is attained simultaneously for **every** convex f by the one-flip set I'={1,...,m−1,m+1}. Thus I' maximizes every convex codegree functional among the noninterval classes, without a separate optimization for each moment.

Proof: write C_S(t)=Σ_d min(t,r_S(d)). Pollard's theorem gives C_S(t)≥t(2m−t)=C_I(t). For 1≤t≤m−2 the inequality is strict when S is not an arithmetic progression: for t=1 use Vosper, and for t≥2 apply [Nazarewicz–O'Brien–O'Neill–Staples, Equality in Pollard's theorem, Theorem 3](https://www1.cmc.edu/pages/faculty/MONeill/papers/12/actarith1.pdf#page=2). The two sizes are m, neither equals t or t+1, and 2m=p−1<p+t, so the sole equality case is common-difference progressions. Since r_S(0)=r_I(0)=m and r_S(d)=r_S(−d), the cap deficit C_S(t)−C_I(t) is always even. Hence it is at least 2 for all these t. At t=m−1,m the deficit is exactly zero since only the zero difference can have r=m (a proper nonempty subset cannot be periodic in a prime cyclic group).

Discrete convexity expansion gives f(r)=f(0)+r[f(1)−f(0)]+Σ_(t=1)^(m−1)Δ²f(t)(r−t)_+. The constant and linear parts cancel because total counts are m² on both sets. The remaining difference is Σ Δ²f(t)(C_S(t)−C_I(t)), giving the result.

For I' the nonzero pair of differences ±1 loses one representation each, the pair ±m gains one each, and all intermediate differences are unchanged: direct interval overlap gives this immediately. Thus every cap deficit from 1 through m−2 is exactly 2. I' is skew because it flips m to −m=m+1. It is not a progression: its maximal nonzero overlap is m−2, whereas a size-m progression must have an overlap m−1. Finally any skew arithmetic progression becomes a consecutive interval after scaling by its step. Both it and its negative avoid zero and tile the remaining linear order 1,...,2m; their intervals of length m must be the two halves. This proves uniqueness of the interval multiplier orbit for strictly convex f.

## Corollary: sharp runner-up gap for actual directed four-cycles

Take f(r)=r², yielding
```
E(I)−E(S) ≥ 4(m−2)
```
for the additive energy E=Σ r(d)², with equality at I'. The interval energy is m²+2Σ_(j=0)^(m−1)j². For a circulant regular tournament, a directed arc of difference d has m−r(d) return triangles (common outneighbors are r(d)). As proved in [transfer502](https://github.com/eliottcassidy2000/each-problem/commit/6fcdf2e2521c261f128d6ec5cb6f5642a9f055ec), the total number of pairs of triangles sharing an arc equals c4. There is one orientation per antipodal difference pair and p translates per directed difference, so
```
c4 = (p/2) Σ_(d≠0) binom(m−r(d),2).
```
Subtracting two such values leaves p/4 times their additive-energy difference. Consequently the interval's simple 4-cycle count exceeds every noninterval circulant by at least p(m−2), and this exact runner-up gap is attained by I'. No all-tournament or Hamilton conclusion is inferred.

Independent exhaustive connection-set checks at p=7,11,13,17,19,23,29,31 give energy gaps 4,12,16,24,28,36,48,52 respectively, consistent with the exact proof. The convex gap avoids extrapolating a small census, and is simultaneously valid for all strictly convex powers or other discretely convex penalties.

Three archive connections: [old claw counting](https://github.com/eliottcassidy2000/math/commit/f3a02a719c899c5d52ea60c684c5944133a95fee) distinguishes simple physical objects from an aggregate count; [diameter-floor interval subset](https://github.com/eliottcassidy2000/math/commit/58aceff08c67f64adb6cad86111a90134afd1e65) supplies an analogous interval barrier but in a different problem; [bounded-cluster equidecomposability](https://github.com/eliottcassidy2000/math/commit/a5da39e9b73a5d7ff30c58d6189ff12a8517d73a) is echoed by the cap-by-cap deficit rather than a single fourth moment. The [peer's Satake six-cycle fence](https://github.com/eliottcassidy2000/each-problem/commit/6fcdf2e2521c261f128d6ec5cb6f5642a9f055ec) shows that length six favors flatter spectra in this range, so simple fourth-cycle extremality alone cannot prove H maximization.
