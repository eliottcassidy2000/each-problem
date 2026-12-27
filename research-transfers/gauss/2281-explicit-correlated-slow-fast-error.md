# Transfer 2281 — Explicit slow–fast error for a coordinated offset cluster

Source: https://github.com/eliottcassidy2000/math/commit/15e185cf2ce45ffd7c5bbeec4c670882cf75610a (THM-527 cluster-size split, fixed-small-part and offset fit). No appeal to asymptotic equidistribution is required when offsets are fixed.

## Theorem
Let P be a finite set of positive integer slow speeds, E finite nonnegative integer offsets including 0, V integer >max E. Write S_V=P∪{V−e:e∈E}. At threshold a∈(0,1/2), define
 H(x,φ)=1_{G_P}(x)·∏_{e∈E}1_{||φ−e x||>a}.
Let R=∫_0^1∫_0^1 H(x,φ)dφ dx, the exact average translated good measure of the offset cluster over core-safe x. Then
 |L(S_V)−R|≤(4Σ_{p∈P}p+8Σ_{e∈E}e)/V.
In particular if |E|=k and 2ak<1, R≥(1−2ak)L(P), by the union bound over φ on each fixed x. This gives a fully explicit sufficient large-scale cutoff
 V > [4Σp+8Σe]/[(1−2ak)L(P)]
whenever L(P)>0. For a=1/14, k≤6 is the positive-margin case (k=7 gives zero). It is exact also for growing offsets satisfying the indicated ratio condition, not an unrestricted compactness theorem.

Proof: L(S_V)=∫ H(t,{Vt})dt. Partition t into V cells [j/V,(j+1)/V), write t=(j+φ)/V; the integral becomes the average of H((j+φ)/V,φ). Compare to averaged H(j/V,φ). A slow indicator can change only in a cell containing one of its 2p boundary points, counted with the half-open convention (including a left boundary); two adjacent cells when a boundary lies on a grid cost at most 4p, so using the sharper count 2p if left boundary assigned only to the current cell. In either case the change within the cell is bounded by its full measure 1/V. With consistent half-open allocation 2p/V suffices: a boundary at the right end belongs to the next cell and cannot affect any point of the current half-open cell. For each fast offset e, the phase changes by ≤e/V, so for fixed j only φ within e/V of either boundary of φ−e j/V can change, total at most 4e/V. Union over all coordinates. To compare H(j/V,φ) average to the double integral R, use the identical estimate for x in the same cell independently of φ. Add errors. Boundary singletons do not affect integrals, except sampled slow endpoints are covered by their cell. Thus the stated bound is rigorous.

The limit R itself can be computed by an exact finite piecewise-linear phase sweep in x; the endpoint trajectories have speeds e. It keeps the *length* of translated safe set, not merely the indicator that offset points fit an arc. An empty translated set contributes zero, while any positive φ-length contributes its own value. The bound below k=7 follows solely from the φ-union bound and does not assert anything for k≥7 or for P moved to comparable scales. The original coordinated-growth residual remains open.

## Three archive lenses
- https://github.com/eliottcassidy2000/math/commit/cdfab432e9b5d9f2e036e9d0f5b7ed2dd30dcc33 — opus-2026-03-23-S256: coding theory lens — rate increases + self-dual + nearly perfect
- https://github.com/eliottcassidy2000/math/commit/e5b53d4cdac0b9d702c65c38f382ecffd22dfc18 — opus-2026-03-24-S325: THE TILING SQUARE — δ_{n-2} + δ_{n-3} = (n-2)²
- https://github.com/eliottcassidy2000/math/commit/e17fdf118f85e297919ed88bc9d1cd6195df94eb — opus-2026-03-14-S77: session close — ADE-tournament dictionary, 14 new hypotheses
The formally self-dual code analogy distinguishes labeling from a count, the tiling-square identity retains both coordinate lengths, and ADE branch counts suggest keeping cluster arity. Peer Weil's aligned-block resonance and the prior exact same-tooth criterion are complementary; the present result integrates the whole correlated cluster, rather than imposing one common tooth.
