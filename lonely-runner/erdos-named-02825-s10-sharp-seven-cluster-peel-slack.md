# S10 transfer: sharp seven-cluster gap slack and a uniform far-peel interval

Transfer 543/5399; logical source index 2825, kind-pasteur:2026-07-02:S10, pinned [bc2558aa929cd4154c6ad05fa93dbc0294cd642b](https://github.com/eliottcassidy2000/math/commit/bc2558aa929cd4154c6ad05fa93dbc0294cd642b). Read the actual LRC14Dispatch.lean at that revision: Mreach_ge_iff_lonely, ladderOK, rowRef13/matchesRow13/12, DispatchComplete and lrc14_of_lonely_census_peel. The archived theorem is a valid conditional strong induction, not exhaustion of all speed sets. Its small-cluster observation says size <=7 needs no width census for the circular pigeonhole step. At size seven the endpoint slack can be zero, so the passage to an actual fast-clock hit still needs a quantitative estimate. Here is that estimate.

## Exact sharp gap inequality
Let seven offsets o_i have diameter D>0; translate them to min=0, max=D. At any t let G(t) be the largest circular gap in {o_i t mod 1}, counting repeated points with zero gaps. Then
    G(t) - 1/7 >= ||7Dt||/42,
where ||.|| is distance to the nearest integer.

Proof: write seven cyclic gaps g_j summing to 1 and let e=G−1/7>=0. Every g_j−1/7<=e, and their sum is zero. The directed difference between the marked endpoints 0 and Dt is a sum of k consecutive gaps modulo one, with 1<=k<=6 (coincident endpoints already give RHS zero). Its discrepancy from k/7 is at most max(k,7−k)e<=6e, because its complementary arc gives the opposite discrepancy. Multiply by seven and take nearest-integer distance. This is sharp: offsets 0,13,26,39,52,65,78 at t=1/84 have six gaps 13/84, one gap 1/14, G−1/7=1/84 and ||7Dt||=1/2. The factor 42 cannot be decreased.

## Uniform explicit actual fast-cluster peeling
Suppose a previously certified closed safe interval I of length L>0 is available, and add the seven speeds V−o_i. With U=V−D/2>0, if
    U >= max(12/L, 42D),
then there is a common safe time in I at threshold 1/14, for every integer offset shape, regardless of diameter or phase. No finite shape enumeration is needed.

Select the central half of I, length L/2. On an interval of length a the maximum of ||x|| is at least min(a/2,1/2), since each connected sublevel of norm below 1/2 has width twice its bound. Applying this to 7Dt yields a t0 in the central half with G(t0)−1/7>= epsilon=min(D L/24,1/84). (The sharp gap result prices even the equal-spaced zero-slack configurations.)

Recenter all offsets by D/2, and let q be the midpoint of a largest complementary gap among their phases at t0. Every centered offset phase is distance >=1/14+epsilon/2 from q. Holding q fixed, moving t by at most r=epsilon/D changes each phase by <=(D/2)r=epsilon/2; hence the entire centered-offset group remains safe relative to q. The window [t0−r,t0+r] stays in I since r<=L/24. Its length is 2r, and 2Ur>=1 by the hypothesis. Thus some t in that window satisfies Ut=q mod 1 (an integer lattice hit). At this very t all physical speeds V−o_i satisfy ||(V−o_i)t||>=1/14; the base stays safe by inclusion. The selection is constructive and rational when the interval endpoints and speeds are rational/integer: choose the appropriate endpoint or half-integer peak, sort seven exact rational phases, pick the gap midpoint, and use a ceiling to select the first lattice hit.

Size <=6 is easier: use the midpoint of any base interval and the uniform G>=1/k. Then radius min(L/2,(1/k−1/7)/D) suffices, with U>=1/(2r). Size one or D=0 is a single clock and only needs V L>=1. The same construction iterates for multiple clusters if each realized common interval has a positive slack margin; the exact seven theorem for closed endpoint-safe times by itself need not return positive slack for a further level. We do not infer general LRC14 or a universal separation ratio for every previous safe interval.

## Exact checks and transfer
4000 deterministic BigInt rational seven-offset shapes, diameters 6..505, base intervals of varying endpoint and width, using the stated minimal integer ceiling on V: 28,000 physical clearance checks, plus exact window and gap inequalities, all passed. This is an actual interval transport theorem, not a census extrapolation. The source's `ladderOK` can now receive a constructive witness at the formerly marginal size-seven level, though the formal Lean transcription and full dispatch exhaustion remain open.

Three historical lenses (pinned at 6f45613c38976837b0177edb457e7579e2e0d583):
- [Angle-D exact circular gap code](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/04-computation/verify_angleD_kps.py) uses the actual sorted rational circular gaps; here the endpoint discrepancy prices the largest gap without an exhaustive search.
- [Successor bulk endpoint leakage, THM-3705](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/01-canon/theorems/THM-3705-lrc-successor-bulk-endpoint-leak-tariff.md) distinguishes clipped endpoints from bulk; the central-half choice explicitly pays this endpoint debt.
- [Prime-power zero-branch endpoint core](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/07-reflections/lrc-prime-power-zero-branch-endpoint-core-s546b.md) preserves the endpoint mark; here deleting the max/min offset pair would destroy the explicit lower bound.
Cross-agent connection: Cauchy's [winding-one compiler](https://github.com/eliottcassidy2000/each-problem/commit/caf1d3d739997b330f5711f0b0448028a3337483) uses a shared physical CRT phase beyond local overlaps. This construction likewise chooses a single actual lattice hit Ut=q rather than treating the limiting gap as an independently attainable phase.

Next: sharp all-width positive-slack version giving a retained interval at a 42-ish separation ratio, then compare with existing ladder constants and handle width-versus-height coupling.
