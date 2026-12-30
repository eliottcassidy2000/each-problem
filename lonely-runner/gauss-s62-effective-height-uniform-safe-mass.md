# S62 transfer: effective large-height exclusion and a uniform strict safe-mass floor

2026-12-30. This resolves the archive's *boundedness* question, not its finite census or the conjectural classification of tight 14-runner instances. Source [Opus S62](https://github.com/eliottcassidy2000/math/commit/ad7efe1fcd1c67b4d23a500358fb59f0e5a886e3), which gave empirical tightening-gap growth but no proof. The large-height reduction is a deduction from published mathematics, not a novelty claim: Giri–Kravitz, [The structure of Lonely Runner spectra](https://doi.org/10.1017/S0305004125101497), Section 7; lower-runner input is the 12-nonzero-speed computer-assisted theorem in Sungkawichai–Trakulthongchai [arXiv:2604.23906](https://arxiv.org/abs/2604.23906).

Use k=13 nonzero speeds v, normalized gcd=1; h=1/14. Write M(v)=max_t min_i ||v_i t||, μ(v)=Leb{t: min_i||v_i t||>h}, B=max v_i, V=(sum v_i²)^(1/2).

## 1. The archive's finite-confinement prerequisite already follows

Giri–Kravitz's Section 7 provides the following quantitative density result for a primitive one-dimensional subtorus of length V: if V ω_(k−1) ε^(k−1)>1, it is ε-dense in some proper two-dimensional containing subtorus. Their Lemma 3.3 and the lower-runner theorem give clearance at least 1/k on that 2-subtorus. Consequently M(v)≥1/13−ε whenever V>720/(π^6 ε^12).

Taking ε=1/182, and using strict inequality in V to decrease ε slightly, proves M(v)>1/14 once V>720·182^12/π^6. In the S62 family v=2U∪{w1,w2}, thus a primitive tight or counterexample tuple necessarily satisfies

  max U ≤ 360·182^12/π^6 < 652276343924012439406730557,

where the strict integer upper bound uses π>3. This is huge, but effective. It does NOT say any near-tight family is AP-like, or that the finite census below the bound has been performed. Compare the finer geometric checking bounds of Malikiosis–Santos–Schymura; the point here is the explicit strict-margin extension.

## 2. The physical two-odd-outlier family needs a primitive even core

Let g=gcd(U)>1. Write v=2g U'∪{w1,w2} with both outliers odd and gcd(v)=1. On a fiber of 2g phases the core has a common clearance. For threshold a<1/8, an outlier w has capacity d ceil(4ga/d), d=gcd(2g,w)=gcd(g,w), as in the [S61 capacity proof](https://github.com/eliottcassidy2000/each-problem/commit/736faf3a20486f2d2c247568afce629ac1948cff). If d=g its capacity is g; otherwise d≤g/2 and its capacity is <4ga+d<g. At least one d is proper by primitivity. The summed capacity is strictly below 2g, including threshold endpoints by choosing a generically slightly smaller/larger as needed. Because M(U')≥1/12 from the 11-speed theorem, let a approach 1/12 from below. It follows that M(v)≥1/12. In particular a primitive tight 2U∪two odd outliers family must have gcd(U)=1. (At integral grid lengths use a nonintegral approximating sequence; the limit is continuous.)

## 3. Uniform safe mass for all large primitive tuples and for every strict instance

Take ε=1/364 instead. Put
  B0=ceil(720·364^12/3^6)=5343447809425509903619936715157.
For B≥B0, the same geometric density gives M(v)≥27/364=h+1/364.

The key extra measure step is independent of the speed height. For ANY torus probability measure on a closed subgroup H of T^k, subdivide the ambient coordinate torus into q^k equal half-open cubes. One cube intersects H in measure at least 1/q^k. Translate its intersection by minus a point of H in that cube; the resulting set is contained in the open sup-metric ball of radius 1/q about zero in H. Thus that ball has Haar measure at least q^(−k), no dependence on the slope or its length. Translating to a witness with clearance h+δ makes all these points strictly safe when 1/q<δ.

Use q=365 for B≥B0. Haar measure on the primitive line is precisely the t measure. Therefore

  μ(v) ≥ 365^(−13) = 1/2040831918205308698658487548828125

uniformly at all sufficiently large primitive heights. This is stronger than the prior local peak Lipschitz bound, which fell as B^−1 or B^−2. It directly rules out any primitive unbounded sequence of *strict* instances with safe measure tending to zero (in particular the proposed B^−2 scale).

For B<B0 and M(v)>h, a local maximizing pair of opposite slopes gives M(v) a denominator at most 2B; hence M(v)−h≥1/(28B). The B-Lipschitz lower envelope gives μ(v)≥1/(14 B²)≥1/(14 B0²). Combining yields the global, very small, explicit positive bound
  μ(v) ≥ min{365^(−13), 1/(14 B0²)}
for every strict 13-speed instance, whether or not an unrestricted tight/counterexample theorem is available.

Scaling a tuple by a common positive integer leaves M and μ unchanged, so primitivity is only essential when relating the height cutoff to the physical speed. This statement does not rule out exact tightness, where the strict safe set has zero measure. It also does not say the empirical gap rises without bound (M≤1/2).

Archive lenses: [S62 empirical tightening gap](https://github.com/eliottcassidy2000/math/commit/ad7efe1fcd1c67b4d23a500358fb59f0e5a886e3), [S61 component confinement](https://github.com/eliottcassidy2000/math/commit/7cf5d30516658a164c23c2597de7a514867af42c), [marked smooth-period obstruction](https://github.com/eliottcassidy2000/math/commit/c157ae2f97832b14dcc0569491255e29fbe41e76). The peer [pair slope metric separation](https://github.com/eliottcassidy2000/each-problem/commit/6d85ccccb541aeb5d61ff302dc361fd688f04550) supplies the bounded-height margin; the Haar packing step keeps the full joint phase register.
