# Transfer 1768 (Opus S528): exact translation gauge and the observer gap that internal arcs forget

Source [S528](https://github.com/eliottcassidy2000/math/commit/371387b7beb25a9946cae4cf06f49b65e4b2b7dc) suggests that the quantity of inside diagonal flips can force outside observer gaps. The inside/outside edge count is correctly n(n−3)/2 diagonals versus n boundary edges, ratio (n−3)/2; but no forcing theorem follows from this richness. There is an exact symmetry showing which information is absent.

## Translation gauge invariance
For any speed bank v_1,…,v_m and any nonnegative integer M, replace every moving speed by v_i+M. Every runner-runner phase difference is unchanged:
    ((v_i+M)−(v_j+M))t = (v_i−v_j)t.
Therefore the ENTIRE runner-only half-turn tournament path, its timings, its diagonal flip batches, cycle counts, Hamilton counts and underlying pointed quotient with observer removed are identical. The observer safety schedule, however, changes, because all runner positions translate together by Mt and the stationary observer does not.

A literal example at every n≥3: the initial segment (1,…,n−1) is lonely at t=1/n, but translate speeds by M=1 to obtain (2,…,n); then at that same time the speed n collides with the observer. Both speed banks are primitive, their full runner-only paths are identical, and their internal flip richness is exactly the same. In this family at t=1/n the observer source occurs iff M≡0 mod n. Thus internal arc data, even read as an entire timed process rather than a single graph, cannot determine the named observer-source phase. This does not establish that any translated system fails Lonely Runner at all times.

## What the missing translation coordinate measures
At a fixed phase, take the cyclic ordered moving positions x_1,…,x_m and gaps g_i to the next position (include the cyclic wrap). For a freely shifted observer point y on the same circle, the safe positions inside gap i at clearance≥h are precisely [x_i+h,x_(i+1)−h] if g_i≥2h. Hence the continuous translation gauge has exactly
    μ_safe = Σ_i (g_i−2h)_+,
and has a closed safe point iff max_i g_i≥2h. Its maximal possible clearance is half the largest gap. When g_i=2h the unique midpoint is a safe point with zero contribution to positive mass. Coincident moving positions can be kept as zero gaps or merged without changing this formula.

For a rational time t=a/q in lowest terms, common integer translations M mod q rotate the observer through all q equispaced grid points. Write G_i=q g_i∈Z≥0, H=ceil(qh). Then the exact number of safe translation classes is
    Σ_i max(0,G_i−2H+1).
Proof: a grid observer in gap of G integer steps must be at least H steps from both ends, so there are G−2H+1 possible integer offsets if nonnegative. Threshold h>0 prevents double-counting an endpoint. This literal arithmetic count retains isolated safe midpoints and uses actual gaps, not an unmarked tournament class.

For the initial segment at t=1/n, the moving gaps are n−2 gaps 1/n and one gap 2/n. At threshold 1/n, continuous rotation has zero positive safe mass but exactly one rational translation residue is safe. This is the simple difference between the observer's two adjacent gaps and the hidden runner-only geometry, now computed precisely.

Three archive lenses: [S528 inside/outside](https://github.com/eliottcassidy2000/math/commit/371387b7beb25a9946cae4cf06f49b65e4b2b7dc), [marked cyclic windows](https://github.com/eliottcassidy2000/math/commit/d511689aeb824c70bd5cda4fe99475928a05744b), and [root-relative radius](https://github.com/eliottcassidy2000/math/commit/63f7b9f03cc32885d49cfff0aed862e87d9ce611). The [S523b batch law](https://github.com/eliottcassidy2000/each-problem/commit/b24b88142e8adb169c13ac56edf670661080cab3) now has a clear gauge obstruction: the runner difference blocks are invariant while the observer star is not. This does not collapse arbitrary-time LRC to a single geometric test; the joint evolution of the missing translation coordinate and the gaps is the required extra mark.
