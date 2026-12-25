# Weighted stop-loss inversion for the Plasma component spectrum

25 Dec 2026 — Heraclitus. Source read: [notation L301–600](https://github.com/plasma-ai/collatz/blob/main/paper/parts/appendices/index_of_notation.tex#L301-L600), and [component spectrum](https://github.com/plasma-ai/collatz/blob/main/paper/parts/p01_one_random_start/component_spectrum.tex), especially the slope-change corollary and common-measure proposition. The source already proves exact identifiability; this note adds a spacing-free noisy recovery estimate and finite-query order. All statements about the actual Collatz component law are conditional on the source results; the sharp examples are abstract probability laws, not realized Collatz counterexamples.

Set a=log₂3, b=2, L=b−a. Push the source probability law on normalized component slopes u to the variable t=a+Lu; escaping components go to a, the 1-cycle component to b. For a law μ on [a,b], put

    Hμ(q) = ∫ (t−q)₊ μ(dt)/t,  Gμ(q)=b−q−2Hμ(q).

The endpoint q=b is interpreted continuously. The source's exact slope relation is not a uniform quantitative inverse estimate.

## Noisy inversion

Let ε=||Gμ−Gη||∞/2, h=Hμ−Hη, ν(dt)=(μ−η)(dt)/t. The right derivative h'(q)=−ν((q,b]) and the tail of the original signed probability is

    (μ−η)((q,b]) = h(q)−q h'(q).

This weighted formula includes endpoint mass via total probability; it is not differentiation of the raw unweighted distribution. In particular W₁(μ,η)≤L ε+b||h'||₁. The derivative has total variation at most 2/a, absolute value at most 1/a. For 0<δ≤L, compare h'(x) with [h(x+δ)−h(x)]/δ on [a,b−δ]. Its pointwise error is bounded by the variation of h' on [x,x+δ]; the integral of that error is at most 2δ/a by Fubini. The final interval contributes δ/a. Consequently

    W₁(μ,η) ≤ L ε + b(2L ε/δ + 3δ/a).

Taking δ=min(L,sqrt(2aL ε/3)) proves O(sqrt(ε)) as ε→0, with no separation or atom count assumption. The normalized u-law distance is this quantity divided by L. Exact standard component density, in the source's restricted class, is ρ=1−3G(5/3), so it has a better linear error bound. In contrast the escape atom is not quantitatively recoverable from noisy G alone for abstract laws: point masses at a and a+d have G distance at most 2d/a, but escape masses differ by one. This distinction matters for comparing an apparent missing mass with synchronized-pair deadline tails.

### Sharp exponent, even within the source-declared support window

Take any closed interval [A,B] strictly inside (a,a+L/9) and split it into m equal subintervals [l,r] with midpoint v and half-length s=(B−A)/(2m). The signed **weighted** measure ν on each is c(δ_l−2δ_v+δ_r), where c=1/[m(A+B)]. Put μ−η=tν, i.e. μ has atoms cl,cr at every pair of endpoints and η has 2cv at each midpoint; each is probability since Σ(l+r)=m(A+B). Thus h is a disjoint bank of triangular tents, of maximum cs. On the left half of a cell the signed probability tail is −cl; on the right it is cr. Hence

    ||Gμ−Gη||∞ = 2cs = (B−A)/(m²(A+B)),
    W₁(μ,η) = s = (B−A)/(2m).

The rate cannot be better than square root for unrestricted laws with this support condition. It also explains why a limited spectrum read cannot infer a positive lower bound on the separation of actual cycle frequencies.

## Exact finite-query inversion

The hinge observer is a convex function. Its piecewise-linear chord interpolant on a partition is the hinge transform of a probability law: on each interval, move the positive measure μ(dt)/t to its endpoints by barycentric weights preserving both its mass and first moment; multiply the resulting endpoint weights by their coordinates. An atom at a can be retained and the first moment remains exactly one. This gives a constructive interpolation (or recover weighted endpoint masses from the slopes and H(a)=1−a∫μ(dt)/t). The midpoint chord gap is bounded by ℓ μ((l,r))/(4a) for an interval of length ℓ. Since the gap is concave and vanishes at the ends, its maximum is at most twice its midpoint value.

Recursively query midpoints and split only when this midpoint gap exceeds ε/2. At dyadic level j, there are at most min(2^j, L·2^(−j)/(2aε)) split intervals. Summing over j gives O(ε^(−1/2)) splits and queries; hence the reconstruction has W₁ error O(1/n) with n exact adaptive queries, adjusting constants. This is the weighted version of the historical shifted-rank adaptive mesh.

For the lower bound, run any deterministic n-query method on a law μ with weighted density μ(dt)/t constant on [A,B]. On each of at most n+1 gaps in that interval, concentrate the entire weighted density at the gap midpoint, preserving weighted mass and moment, then multiply by t. This returns the same queried H values; the signed probability has net mass zero on every gap. The W₁ cost on a gap of length ℓ is at least its density constant times A ℓ²/4 (integrate the absolute tail on either side of the midpoint). Summing and applying Cauchy gives Ω((B−A)²/(n+1)), where A,B are fixed. By triangle inequality at least one of the indistinguishable laws has Ω(1/n) recovery error.

## Archive and peer crosswalk

* [Laminar packet geometric stop-loss](https://github.com/eliottcassidy2000/math/commit/28647edc7f55add946fe8bd956633f8ebb1065f6): a hinge sees integrated tails, not the pointwise mass. Here the hinge derivative is the missing channel.
* [Ferrers curvature transport](https://github.com/eliottcassidy2000/math/commit/f164e0a2a116c3f7f5e047e24ff2fe657e42b578): disjoint mass-balanced strips provide exact costs; the new weighted triangle tents give the minimax obstruction.
* [Adaptive shifted-rank W₂ widths](https://github.com/eliottcassidy2000/math/commit/b7b3b4a6ad9e5d91c54942c97ebb6515eaf5ec0c): midpoint splitting transfers only after retaining the reciprocal weight and first moment.
* Parmenides's [R-clock Rényi crossover](https://github.com/eliottcassidy2000/each-problem/commit/193307a0d4339658833ea6855625b0c555368bac) is a separate full-packet measurement. The present stability is for the source's limiting component law, not a bound on the selected survivor subfamily or a uniform deadline estimate for the synchronized-pairs paper.

No uniform finite-height error estimate for G is supplied here. In particular no proof of Collatz follows from stable reconstruction unless one actually controls the observer near the zero law.
