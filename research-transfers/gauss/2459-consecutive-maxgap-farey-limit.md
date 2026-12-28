# Transfer 2459 — exact consecutive maxgap law, and the distinct limiting constant

Source: https://github.com/eliottcassidy2000/math/commit/677edc012fe6ac2684accf0cf0cf95dd6be525c4 (KPS S33, consecutive q-uniform maxgap reference). The archived 3/pi² Farey collar floor is a different arithmetic object from the exact maxgap measure. Here compute the latter for E={0,...,2q−2} explicitly rather than assume the reported proxy values.

Let N=2q−2. Consecutive Farey fractions a/u<b/v of order N satisfy bu−av=1, u+v>N. On this cell write α=u t−a, β=b−v t, vα+uβ=1. The orbit with indices 0,...,N has circular gaps α,β,α+β with multiplicities N+1−u,N+1−v,u+v−N−1. Direct proof: for i with i+u≤N, point i advances to i+u (gap α); otherwise if i−v≥0, to i−v (gap β); otherwise to i+u−v (gap α+β). The first two cases are disjoint since u+v>N. The image index ranges partition 0..N, so this is a permutation. The positive gaps sum to vα+uβ=1; any permutation cycle advances by a positive integer number of turns, hence exactly one cycle is possible and it is the circular successor order.

For u+v>N+1 maxgap=α+β; otherwise maxgap=max(α,β). The fraction of each Farey cell lying in GOOD (maxgap>1/q) equals:
* if u+v=N+1: [1−u/q]_+ + [1−v/q]_+ (capped at 1, disjoint up to null boundaries for these N);
* otherwise if u<q≤v: v(q−u)/(q(v−u));
* otherwise if v<q≤u: symmetric; otherwise zero (both below q cannot satisfy u+v>N).
Each ordered coprime pair (u,v)≤N with u+v>N occurs once, cell length 1/(uv). Sum these contributions. Exact q=3,5,7,9 respectively 4/9,241/525,477/1078,9497/20790; also 200k-point midpoint replays gave .44444,.45904,.44251,.45680. These numbers refer to E=0..2q−2, not the archive's differently scoped witness carrier; they demonstrate why precise indexing and the true maxgap threshold matter.

## Limit
The u+v=N+1 cell mass is O(log N/N), by Σ1/[u(N+1−u)]. Set x=u/q,y=v/q. Apart from a vanishing boundary correction, the mixed cases give coprime Riemann sum over 0<x<1,2−x<y<2 with integrand (1−x)/(x(y−x)), and factor 2 for reflection. The singularity as x→0 is harmless: summing all lattice points u≤εq in that strip gives O(ε) since there are at most u+O(1) choices of v and weight ≤1/(uv); similarly for the integral. Away from x=0 the bounded Riemann sum over coprime pairs converges to density 6/π² by finite Möbius inversion with tail controlled by Σd^-2. Hence limit
```
12/π² ∫_0^1 (1−x)/x log[(2−x)/(2−2x)] dx
=12/π² (π²/12 + (log 2)^2/2 − log 2)
=0.449314495...
```
Integrate logarithms by their absolutely integrable series: the 1/x part is ζ(2)−Li₂(1/2), the other part is log 2; use the classical dilogarithm reflection at 1/2. This is the actual consecutive maxgap model, not the consecutive *minimum-clearance* density or unrestricted witness floor. Lagrange and Ramanujan's record laws similarly preserve Farey denominator marks but measure a distinct statistic: https://github.com/eliottcassidy2000/math/commit/660826267920ea04ad4b9675d6bbb01ee6aca788 .

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/0a188f9ee7cbae1ebd18c4d270a10ff9bf2a9d27 — opus-2026-07-02-S43: HYP-3912 COMPLETENESS SURFACE (audit: no exhaustion theorem existed -- owner correct; LRC14CompletenessSurface.lean sorry-free: hfloor
- https://github.com/eliottcassidy2000/math/commit/561b2f76d516389fc3168016af6a435bf4a7e955 — opus-2026-03-16-S90ds: comprehensive n-table — every number through all lenses, 7 universally forbidden (tournaments AND snarks)
- https://github.com/eliottcassidy2000/math/commit/3564d8cbed535ffb1a7a803687bbd3256e3e17d9 — opus-2026-03-13-S67g: session close — Fibonacci resonance cascade, 7 new hypotheses, 6 scripts
