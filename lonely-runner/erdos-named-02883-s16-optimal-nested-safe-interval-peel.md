# S16 transfer: sharp one-runner dilation and an optimal nested-interval peel

[Source S16](https://github.com/eliottcassidy2000/math/commit/3a1b24f0b89da8c6ba59178a929a722f32219c4e), actual 79-line FarElementRate.lean: its constructive ceil formula supplies an antipode in [t,t+1/w]. The second theorem takes stability on that entire interval as a hypothesis. Here we strengthen physical margin transport using the actual safe comb rather than its antipode, and preserve an interval instead of spending its full margin. This is an independent mathematical proof, not a Lean replay.

## Exact local clearance distance

For threshold 0<h<1/2 and arbitrary phase, the safe comb of speed w has closed components of length s_w=(1-2h)/w separated by open gaps of length g_w=2h/w. For any t, nearest safe time is at distance at most h/w (sharp at the center of a gap); nearest forward safe time at distance at most 2h/w (sharp supremum). Thus a core witness with all clearances ≥h+ε, core max speed V, extends to one extra speed whenever w≥hV/ε using two-sided Lipschitz transport. Forward-only requires w≥2hV/ε. The antipode condition in S16 was sufficient but unnecessarily strong for threshold h.

## Sharp interval transport

For any closed interval I of length L, the maximum length of a contained safe subinterval for the new speed is at least
 f_w(L)=max(0,min(s_w,(L-g_w)/2)).
 This bound is sharp over placements of I relative to the comb: if L≤g_w fit I in a gap (zero length, possibly endpoint); if g_w<L<g_w+2s_w center I about a complete gap with equal safe end pieces; above this range every I contains an entire safe component. For the lower bound, if I contains no entire safe component it meets at most two partial ones (else the middle one is entire); if two, their combined length is L-g_w. If one, it either fills I or I includes a piece of a gap on at most one side unless the whole safe component is contained, so the lower bound holds.

Iterating, any core-safe interval of length L admits a nested interval of length at least f_{w_k}∘...∘f_{w_1}(L) safe for every added runner, provided the bound is positive. This retains a genuine interval of physical times, not an averaged phase. The zero bound alone is not a no-witness statement.

## Optimal peel order for this length guarantee

If a≤b, then f_b∘f_a≥f_a∘f_b pointwise. Indeed the first side equals the positive part of the minimum of
 s_b, (s_a-g_b)/2, (L-g_a-2g_b)/4.
 For the reverse exchange a,b in this list. Since s_a≥s_b and g_a≥g_b, the first two ascending-order terms dominate the reverse second term (s_b-g_a)/2, and the third dominates the reverse third term. This proves the inequality even when some terms are negative. Monotonicity of the maps implies pairwise swapping any inversion can only increase the final certificate; ascending speeds are optimal among all orders for this guaranteed LENGTH, not necessarily actual optimal selection of subintervals.

Unrolling this max-min recurrence gives exactly
 L_k = max(0,min( (L-Σ_{j=1}^k 2^(j-1)g_j)/2^k,
          min_{i=1,...,k} (s_i-Σ_{j=i+1}^k 2^(j-i-1)g_j)/2^(k-i) )).
 So all these numerators positive suffices for a nondegenerate joint interval. If successive ordered speeds satisfy w_{j+1}/w_j≥R>2, then
 Σ_{j>i} 2^(j-i-1)g_j ≤ g_i/(R-2),
 Σ_{j≥1} 2^(j-1)g_j ≤ 2h/[w_1(1-2/R)].
 Hence R>2+2h/(1-2h) and L>2h/[w_1(1-2/R)] certify any number of such additional runners. With h=1/14 and R=3, the ratio condition is met (13/6<3); the core with margin ε gives L=2ε/V, and w_1>3V/(14ε) suffices. No claim covers clustered, unseparated, or zero-margin cores.

## Replay

Integer endpoint tests at h=j/14 for j=1,...,6, on a period-28 grid with half-unit phases and lengths 0,...,56, verify all 342 sharp single-step length envelopes. On integer scaling D=5600ab test h=j/14, speeds 1≤a≤b≤20, L=i/100 for i=0,...,100: all 127,260 adjacent-exchange comparisons hold exactly, using D to clear every denominator of both maps. The proof holds at arbitrary real lengths and rational/real phases.

Archive lenses:
- [Nested optimal Ferrers interval spans](https://github.com/eliottcassidy2000/math/commit/252b28ce157e115c135196e14d8f21d4d309c826): retain physical containment when composing local optimizers.
- [Saturated deep-well far peel correction](https://github.com/eliottcassidy2000/math/commit/3e2daea6ef925fe8cff7bd21aadbdef1b670540d): a saturated bank need not share the same margin; a valid single-scale margin must be established first.
- [Lucas window carry-free margin generators](https://github.com/eliottcassidy2000/math/commit/b40225d4d19e4a1d1e6fa0037f564089e2140181): exact residual width rather than nominal depth controls another discrete window.

This is complementary to Parmenides' [two-/three-added scaled AP peak preservation](https://github.com/eliottcassidy2000/each-problem/commit/8df742ed792e9d15136099cb99cfeecbbc814f23): that result preserves equality ticks, whereas the interval peel uses strict margin and produces positive remaining width. Neither is a substitute for the other at a zero-margin tight core.
