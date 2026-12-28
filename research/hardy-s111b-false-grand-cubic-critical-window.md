# S111b — the false grand Walsh formula manufactures a cubic critical window

Source: [S111b](https://github.com/eliottcassidy2000/math/commit/e4d6c94aad82d7fd647854606827a0798fa261bd), whole commit message/diff. The archived guess for degree 2k energy E_(2k)/E_0, k>=1, is 2(n-2k)^k/(n)_(2k); it fails by eight in D_8(2). The corrected numerator is A(m,k)=[u^k]((1+u)/(1-u))^m, m=n-2k; see [S110f](https://github.com/eliottcassidy2000/each-problem/commit/dae7669ef7dcc6ccc18f91ef5d5b9e96bb1fbdae). At fixed amplification nt, the corrected positive squared-energy partition tends to exp(2t) on compact t-disks. Here we analyze the *rejected* formula as a separate mathematical ensemble, to quantify how an apparently tiny finite error would manufacture a false phase transition.

Define r_(n,k)=n^k(n-2k)^k/(n)_(2k) for 1<=k<=floor((n-1)/2), and
```
G_n(t)=1+2 sum_k r_(n,k)t^k.
```
The case n even, k=n/2 gives zero and can be omitted. The constant shell is one, not two.

**Subcritical.** G_n(t) -> (1+t)/(1-t) uniformly on every closed disk |t|<=rho<1. Proof: pair the 2k falling-factor terms with indices i and 2k-1-i, 0<=i<k:
```
r_(n,k)= product_i n(n-2k)/[(n-i)(n-2k+1+i)].
denominator - numerator = n + i(2k-1-i).
```
Every factor is at most one, and at fixed k the product tends to one. Geometric domination proves the limit. The limiting law for K under the positive weights 2r_(n,k)t^k is therefore a zero-inflated geometric law (mass 1/G at zero, 2t^k/G otherwise), unlike the actual Poisson(2t).

**Critical.** Set a_n=n^(2/3), t_n=exp(theta/a_n), theta real fixed. Then
```
G_n(t_n)/a_n -> 2 integral_0^infty exp(theta x - 2x^3/3) dx.
K/a_n -> density proportional to exp(theta x - 2x^3/3), x>=0.
```
The false formula therefore predicts typical Walsh half-degree n^(2/3) at amplification n, whereas the true formula has bounded Poisson half-degree. At theta=0 the limiting normalization is (2/3)(3/2)^(1/3) Gamma(1/3) = 2.0444127304....

Proof: Taylor-expand the exact log product, using fixed x and k=floor(a_n x):
```
log r = k log(1-2k/n) - sum_(i=0)^(2k-1) log(1-i/n)
      = -k/n - [(2/3)k^3+k^2-k/6]/n^2 + O(k^4/n^3).
```
For bounded x the remainder tends uniformly to zero; only -2x^3/3 survives. For growing x, each paired denominator is <=n^2. From log(1-y)<=-y,
```
log r <= -k/n - k(k-1)(2k-1)/(3n^2).
```
For k>=2 this is <=-k^3/(4n^2) (indeed (k-1)(2k-1)/(3k^2)>=1/4). Hence the tilted exponential is bounded by the integrable envelope exp(|theta|x-x^3/4), apart from the first shell. The Riemann sums converge, with the mass at zero after normalization tending to zero. The same envelope applies to all polynomial moments. These statements concern the *surrogate*, not a real tournament statistic.

## Exact and numerical replays

3,540 exact pairs (n,k), n<=120: 3,249 differ from the rejected numerator, first at n=8,k=3, m=2: actual=12 vs guessed=16, times m! gives the report's eight. In particular the difference is a concrete polynomial counting error, not evidence of a universal mathematical discontinuity at eight.

At n=10^6, G_n(exp(theta/n^(2/3)))/n^(2/3), for theta=-2,0,2, gives 0.82741582, 2.01700045, 8.92806249; limiting integrals 0.83186163, 2.04441273, 9.26213585. The analytical envelope, not numerical extrapolation, establishes the limit.

## Structural connections
* [S110i actual extensive-amplification critical layer](https://github.com/eliottcassidy2000/each-problem/commit/6e628d05904146f6aad3dd77ed9f5495cafffbfb) has a square-root window for spare vertices. It is different both in observable and amplification scale.
* [Pascal boundary layers](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9) and [degree-dependent moment detection](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033) expose why a fixed-k extrapolation fails.
* [Three-step boundary walks](https://github.com/eliottcassidy2000/math/blob/e19c12415f1d902392224c9125b2396f275cf5f5/04-computation/lean/TournamentH7/TournamentH7/LRCPairWalk.lean) supply another named occurrence of length-three interaction; that is a mathematical lens, not equivalence.
* Riemann's recent Pfaffian shell comparison distinguishes prefactors at square-root scaling. Here an invalid coefficient law changes even the exponent. No Hamilton extremal theorem or deterministic high-degree estimate follows.
