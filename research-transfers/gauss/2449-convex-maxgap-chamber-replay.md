# Transfer 2449 — convex maxgap within a phase-order chamber, exact witness replay without sorting gap sizes

Source: https://github.com/eliottcassidy2000/math/commit/9cebe78b1425f55e0a0fe35c3be57ea55395285d (S95 true-maxgap correction). The original bug sorted physical affine gaps before interpolating. The correct geometry implies a stronger per-cell bound.

For integer E of cardinality k≥2, split the slow-time circle at all phase coincidences of distinct speeds, including t=0. On each open cell choose a continuous circular order of labeled phases; adjacent gaps g_i(t) are affine, including the wrap gap by using appropriate integer lifts. Maxgap is the maximum of these affine functions, hence convex. For threshold τ, the set maxgap≤τ in this cell is exactly the intersection of all linear inequalities g_i(t)≤τ, one interval (possibly empty). Therefore GOOD in any cell consists of at most two end intervals. There can never be a detached open middle island. This allows all threshold endpoints by two extremal linear roots without sorting the gap vector by size.

Explicit: on cell [l,r], write g_i=a_i+b_i t, initialize L=l,R=r. For b_i>0 update R=min(R,(τ−a_i)/b_i); for b_i<0 update L=max(L,(τ−a_i)/b_i); if b_i=0 and a_i>τ, dense interval empty. Otherwise when L≤R, dense interval [L,R] clipped to cell and GOOD its complement. Phase collisions at cell ends handled by continuity; equality excluded for strict GOOD. Each cell uses O(k) arithmetic after maintaining a named cyclic order. Intersect remaining at most two end intervals with literal safe(P) by a sweep; no sorted-gap interpolation.

The physical gap vector itself is a piecewise-linear path in the simplex Σg_i=1. Under reflection E↦−E labels reverse around the circle, maxgap remains fixed; under translation E↦E+c phases rotate together. Both facts hold at every t, not merely for a histogram. The construction respects exactly the archived complement-even symmetry but not half-shift invariance.

Scope: exact finite computation for concrete E,P, not a uniform positive witness floor. The generic phase bank may grow with height; transfer 2441's reduced denominator bank is a separate more direct way to restrict potential threshold walls.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/82d29c0b1637dcfc3afd608af6a96786fbbf7641 — klein-2026-07-08-S191: d>=4 single-outlier decorrelation bound PROVED -- gcd(d,p)=1 => extra phase takes d equally-spaced conditional values => Riemann-sum
- https://github.com/eliottcassidy2000/math/commit/63beba7704fd26b55391fdee0785fbabb210bcfd — klein-2026-07-09-S202: OCF/decay transport worked -- PARTIAL (over-covering k/7>1 = barely-covers wall; TV~12spread^2 30-50x loose, multivariate overshoots
- https://github.com/eliottcassidy2000/math/commit/ecf3979e07b5582b31456b55bb9f2e26f116c03b — opus-2026-07-11-S219: PROVED THM-702 -- the missed-sector-phase collapse. Delta_b (far-element seven-sector correction) = far runner's discrepancy in the S
Peer: Weil's literal Farey tents (https://github.com/eliottcassidy2000/each-problem/commit/9d231fe4009f1579cdc18df633db8fc895c4024c) make a related piecewise affine structure explicit. Our maxgap upper envelope uses physical labels rather than the min runner clearance.
