# S67: sharp adversarial gap capacity replaces approximate near-AP density factorization

**Source:** [mac-mini S67](https://github.com/eliottcassidy2000/math/commit/116563c936a4e24c045d2b442b0e159d19fbbf6a), chronological index 3702. Source computes μ_m and an approximate d-independent density for E=d{0,...,9} plus one outlier. S66 already established explicit affine ruler witnesses for four p examples and proved the grid and continuum limiting densities can differ. Here the stronger **continuous joint density** statement holds uniformly against every possible outlier phase, including an adversary that varies it with t. No Weyl approximation of the outlier is needed.

## 1. Exact disruption capacity for arbitrary circular gaps

For occupied points R with circular gap lengths g₁,...,g_s>0, threshold δ∈(0,1), define
$$C_\delta(R)=\sum_i(\lceil g_i/\delta\rceil-1).$$
This is the **minimum number of new freely placed points needed to make every resulting gap at most δ**. In each gap g_i, q_i inserted points create q_i+1 pieces; unless q_i≥ceil(g_i/δ)−1 at least one exceeds δ. Conversely divide each gap into exactly ceil(g_i/δ) equal pieces. This proves the exact minimum, including integer ties. Hence after ANY j inserted points (even if adversarially chosen at each t) the maximum gap is guaranteed >δ iff Cδ>j. Counting only the number of gaps >δ misses the case where one long gap needs two or three insertions.

Since ceil(x)−1<x for x>0, Cδ<1/δ. For δ=2/7 the integer capacity is at most3, and it reaches3 when the original occupied set is concentrated near one point. Thus a phase-agnostic robust gap certificate can resist one or two insertions but NEVER three. At δ=1/7 analogous ceiling is6. This is a precise limit of the pointwise capacity method, not a limit on actual arithmetic runners.

## 2. Exact capacity distributions for Steinhaus blocks

Let R_m(s)={0,s,...,(m−1)s} modulo1. Define H_(m,j)={s:C_(2/7)(R_m(s))>j}, ν_(m,j)=measure H. For j=0 this is the archived μ_m. For j=1,2 the following new robust measures are exact:

|m|μ_m|ν_(m,1)|ν_(m,2)|
|---:|---:|---:|---:|
|3|1|6/7|2/7|
|4|19/21|4/7|5/21|
|5|9/14|1/2|1/7|
|6|4/7|23/70|1/10|
|7|83/210|19/70|19/210|
|8|163/490|111/490|18/245|
|9|277/980|197/980|3/49|
|10|557/2205|33/196|101/1764|
|11|127/588|467/2940|1/20|
|12|1313/6468|213/1540|17/385|
|13|829/4620|9/70|97/2310|

Exact computation: in [0,1] include every solution of k s≡0 or ±hδ mod1, 1≤k<m, 1≤h≤floor(1/δ). On each rational open cell, sort the actual phases at its midpoint; every cyclic gap is affine until a collision, and every capacity transition occurs when the gap crosses a multiple of δ. Therefore checking the midpoint gives capacity of the whole open cell. Sum lengths, merging consecutive good intervals for integration (measure-zero endpoints irrelevant). This reproduces all source μ_m, including the floor 829/4620.

For comparison the weaker "two big gaps" measure at m10 is only 43/588, vs 33/196 for the true one-outlier capacity. Both large gaps and one very large gap contribute. The full capacity threshold is sharp against unconstrained extra points, whereas an actual integer outlier may be far less destructive.

## 3. Uniform quantitative density theorem — all d, all outliers in the stated regimes

Let P⊂{1,...,13} and G_P={t:||pt||≥1/14 for p∈P}. Write E=d{0,...,m−1}∪Q, where d is ANY positive integer and Q consists of any j extra offsets. Assume |P|≤13−m−j. No bound on the extra offsets, no independence or primitivity assumption. In fact Q can be arbitrary phase functions of t, not necessarily linear.

For every t∈G_P with {dt}∈H_(m,j), the enlarged configuration has maxgap>2/7. Thus its joint density ρ is at least |G_P∩d⁻¹H|. We certify:

| m | j | size P at most | d range | uniform proved lower bound ρ |
|---:|---:|---:|---|---:|
|10|1|2|all d≥1|1/42|
|11|1|1|all d≥1|39/980|
|12|1|0|all d≥1|213/1540|
|8|2|3|d≥5|8/735|
|9|2|2|d≥5|5/392|
|10|2|1|d≥5|101/4116|

The first row answers S67's density half **uniformly in the integer p and all eligible parked sets**, not just p=1,2,7,11 and P={1,2}. It also makes precise why the source's written ≥meas(G_P)μ_m is in the wrong direction for the post-insertion density: adding a phase can only shrink the greater-than-threshold gap event. The independent-limit product is an upper bound before insertion; the capacity measure yields an actual lower bound after insertion.

### Exact finite-height proof and reproducible certificate

For H a union of intervals and ν=|H|, let F(x)=∫₀ˣ(1_H−ν), periodic. Its osc ω=max F−min F is obtained exactly at interval boundaries plus0,1. For any parked safe interval [a,b],
$$|[a,b]\cap d^{-1}H|=\nu(b-a)+[F(db)-F(da)]/d.$$
For G_P with K connected interval pieces and measure σ, lower bound σν−Kω/d. This is the exact primitive-deficit method (cf. Klein S333), now on the **adversarial capacity** set rather than on a sampled one-point occupation event. For d>floor(2Kω/(σν))+1 the guaranteed lower bound is σν/2. Check all smaller d directly. It suffices to enumerate P of the maximum specified size; smaller sets have larger safe sets.

| m,j | ν | exact ω | minimum σν | maximum finite cutoff | exact finite checks | min finite after last zero | zero-card counts by d |
|---|---:|---:|---:|---:|---:|---:|---|
|10,1|33/196|163/2058|1089/8918|29|1203|1/42|none|
|11,1|467/2940|2473/34300|467/3430|14|104|39/980|none|
|12,1|213/1540|3981/59290|213/1540|1|1|213/1540|none|
|8,2|18/245|454/12005|198/4459|47|7257|8/735|85,85,66,66 at d=1,2,3,4|
|9,2|3/49|23/686|198/4459|33|1389|5/392|18,15,12,12 at d=1,2,3,4|
|10,2|101/1764|1663/55566|101/2058|16|117|5/196|1 each at d=1,2,3,4|

The zero cards are for the **robust against arbitrary phase placement** bound, not necessarily zero physical density for fixed integer offsets. For m10,j2 use the smaller of finite 5/196 and analytical 101/4116, as in the theorem table. At m12,j1 no P: simply ν for all d by reparametrization. For m10,j1 finite worst P={1,6},d=1; m11,j1 worst P={2},d=1.

Replay pseudocode with exact rationals: generate H intervals by capacity midpoint partition above. Generate G_P using endpoints (14k+1)/(14p),(14k+13)/(14p) and midpoint tests. Set
C(t)=floor(dt)ν+Σ_(a,b in H) max(0,min({dt},b)−a).
Then the true robust intersection is Σ_(l,r in G_P)(C(r)−C(l))/d. Evaluate every d=1,...,floor(2Kω/(σν))+1. At the tail use σν/2. All tabulated tests use Fraction arithmetic; no grid estimation. (The primitive written above means its periodic extension when its argument db exceeds1.) The robust floor is attained in its own adversarial model at the reported finite minimizers; no claim it is the genuine minimum for fixed integer Q.

### Independent sharper control on the weaker two-gap gate

For m10,j1, requiring just two gaps >δ gives seven zero cards: d1 P=(2,3),(2,6),(2,9); d2 P=(4,6),(4,12); d3 P=(6,9); d4 P=(8,12). To verify this is an artifact of the weaker condition, a direct moving-gap calculation also closes all these cards for arbitrary integer p not already in E. On a cell of the AP/P partition with a unique gap (l(t),r(t)) of size g∈(δ,2δ], insertion at pt kills the gap iff pt lies modulo1 in [r−δ,l+δ]. This interval has moving affine endpoints L(t),U(t). Its measure equals the integral of floor(pt−L(t))−floor(pt−U(t)) a.e.; use
$$\int_a^b \lfloor c+kt\rfloor dt=(b-a)(c+k(a+b)/2-1/2)-[B(c+kb)-B(c+ka)]/k$$
for k≠0, B(x)=({x}²−{x})/2, and constant floor for k=0. Osc(B)=1/8. For p>9d, the total error from independent-phase mean over C such cells is ≤C/[4(p−9d)]. Thus tail cutoff 9d+floor(C/(2·limit))+1 guarantees ≥half the independent limit. All finite p up to cutoffs 86,86,96,172,172,258,343 checked; exact minima 1/21 in six cases and 16/315 in the remaining d1 P=(2,9), no zeros. This alternative reinforces the distinction: the apparent exceptional cards were merely a loss of capacity information. The robust theorem itself needed none of these extra checks.

## 4. Cross-archive routes
* [Orbit boundaries with capacity](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/orbit-boundaries-with-capacity.md): a signed boundary balance alone is not enough; its actual interior must fit. Here one long gap can pay two insertion slots, and the sharp capacity sums physical interior requirements.
* [14 seven maximal denominator obligations](https://github.com/eliottcassidy2000/numerology/blob/main/14/erdos-s45-seven-maximal-denominators-cover-budget.md): the resource budget in a divisor cover differs from count of teeth. The gap toll is another exact integer budget that distinguishes thirteen runners from thirteen independent obstructions.
* [S151 affine cover endpoint matching](https://github.com/eliottcassidy2000/translations/blob/main/lonely-runner/erdos-s151-critical-cover-to-boundary-matching.md): its signed boundary conservation gives exact contact arithmetic; our primitive is the integrated, nonzero-width counterpart and handles literal joint parked bands.
* Peer [S333](https://github.com/eliottcassidy2000/each-problem/commit/6178883b5902c6882442d5034f00588df78c8de9)'s sharp primitive oscillation is used directly. The live perfect-return homology result similarly separates a named path support constraint from merely counting returns; here named gap capacity, not number of gaps, is the sufficient invariant. The theories are distinct.

This is a true uniform density floor for specified near-AP families, even against arbitrary extra phase insertions. It does not itself supply a physical finite ruler hit for all P, all p, or all affine/nonaffine large-spread configurations; S66's separate exact ruler compiler closed four actual families without an unjustified continuous-to-grid limit.
