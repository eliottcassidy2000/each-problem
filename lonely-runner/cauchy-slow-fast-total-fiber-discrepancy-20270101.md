# Transfer 2218: exact fiber-measure slow/fast discrepancy and critical-density floor

Actual renumbering source [kind-pasteur S5](https://github.com/eliottcassidy2000/math/commit/172ce5925293f3841a5a59d75c4b9203fe9bb316), [THM-527 lonely-density hub](https://github.com/eliottcassidy2000/math/blob/172ce5925293f3841a5a59d75c4b9203fe9bb316/01-canon/theorems/THM-527-lrc-lonely-density-reformulation-and-the-bounded-spread-compact-reduction.md) and [THM-529 constructive form](https://github.com/eliottcassidy2000/math/blob/172ce5925293f3841a5a59d75c4b9203fe9bb316/01-canon/theorems/THM-529-lrc-fixed-small-part-cluster-closure.md) read. The numerical compactness claim is not a rigorous bounded-spread reduction; here we make the finite-scale discrepancy explicit for the **total physical safe measure** (not the distinct good-period count). This also distinguishes a fiber's largest gap from its entire measure.

Let P be a finite positive integer slow core, E={d_i} nonnegative integer offsets including 0, V a positive integer, 0<h<1/2. Write μ_V for the exact measure of times safe for P and all V+d_i at h; at each t let g_j(t) be the circular gaps between the multiset of offset phases {−d_i t} (cyclic sorted, with repeated marks giving zero gaps). Then the full fast safe fiber has measure

    F(t)= Σ_j (g_j(t)-2h)_+ ,
    μbar=∫_{t∈G_h(P)} F(t) dt .

The largest fiber component is instead (max_j g_j−2h)_+. In particular the source formula max(0,6/7−circ_width) for h=1/14 gives the largest component, not necessarily total length. E={0,1}, t=1/2 gives two gaps 1/2 each and total 5/7, maximum component 5/14. The positive/nonpositive existence test from either formula is the same.

## Exact uniform finite-scale estimate
For all V,

    |μ_V - μbar| <= [2 Σ_{p∈P}p + 4 Σ_{d∈E}d]/V.

Proof: sample J uniformly from {0,...,V−1}, and independent uniform phases θ,η on [0,1). Put t=(J+θ)/V, s=(J+η)/V. The physical indicator is 1_{G(P)}(t) times ∏_d 1_{||θ+dt||>=h}. The limiting indicator is 1_{G(P)}(s) times ∏_d 1_{||θ+ds||>=h}; it has expectation μbar since s,θ independent. The two slow indicators can disagree only when the same V-cell contains a slow boundary, with at most 2Σp such cells (boundaries at cell endpoints have zero chance to cause disagreement). For each d, since |t−s|≤1/V, the two fast indicators can disagree only if θ+ds lies within d/V of either level-h boundary on the circle. Conditional on s, θ is uniform, so this event costs at most min(1,4d/V). Union bound on actual disagreement proves the estimate. No false tooth mass or uniformity assumption. A positive μbar gives an explicit finite physical threshold V> (2Σp+4Σd)/μbar for positive safe measure. This is not a bound on unbounded offset spread or the source's good-period count.

## Critical cluster density floor
Now |E|=m>=2, h=1/(2m), D=max E>0. Take any slow safe interval I of width W. The preceding [transfer 2217](https://github.com/eliottcassidy2000/each-problem/commit/caa458db7cbd9dd65002ff1fa7f17bc54f706523) proves gap surplus >=dist(Dt,(1/m)Z)/(m−1). Since F≥that surplus, integrate the distance tent on I. Put p=1/m and write DW=qp+r with q nonnegative integer and 0<=r<p. The integral of distance-to-grid over any interval of q periods plus residue length r is at least q p²/4+r²/4: each period's integral is p²/4, and the minimum residue integral occurs centered at a tent zero (equivalently use the tent's distribution on a period). Therefore

    μbar >= (q p²+r²)/(4D(m−1))
          >= min(W²/4, W/[8m(m−1)]).

For the second inequality, if DW<p then D>=m−1 by distinct integer offsets; if DW>=p then qp>=DW/2. This is a uniform positive **fiber-measure** floor in the critical size m (seven at h=1/14), independent of integer offset spread, for any positive slow width W. It complements 2217's stronger explicit linear existence bound. It is NOT a uniform positive floor for max-gap >2/7, nor for eight or more offsets at h=1/14, nor for arbitrary coordinated-growth physical scales.

Exact replay: for 120 deterministic small cores/offset shapes (2–7 offsets, diameter <=10), exact piecewise-linear integration of all cyclic gap excesses via rational collision/threshold breakpoint refinement, and exact safe-interval clipping at V=13,37,101. All 360 finite discrepancy inequalities passed; every sample had positive μbar. The maximum observed absolute discrepancy divided by the proved bound was <0.010133 (bound deliberately coarse). No numerical integration. The critical measure-floor deduction is a separate elementary tent integral.

Three archive lenses: [shift-averaged surcharge](https://github.com/eliottcassidy2000/math/commit/5de87a2ccc46624e6033c9945558d6cb1bffe32c), [physical prefix volume](https://github.com/eliottcassidy2000/math/commit/4c9911244a2b7719d85dbb146c7c62867bf8b75a), [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943). These preserve the actual coupled variables rather than replacing them by independent clocks without an error estimate.
