# Transfer 2442 — exact minimum-weight interval cover on the resonance circle

Source: https://github.com/eliottcassidy2000/math/commit/80df8573da8497b38941dae0108a73b08bc4da35 (S87c, LRCCoverBoxes/Vitali skeleton). Individual box bounds and subadditivity do not by themselves pay for multiplicity. This supplies an exact finite optimization for one-dimensional interval boxes; no claim for multidimensional Vitali covers.

Let E be a union of half-open arcs of a circle, and candidate boxes be a finite list of half-open arcs with nonnegative weights. To upper-bound μ(E), a valid cover by boxes each having μ(box)≤weight is sufficient. Find the minimum weight cover of E from the list as follows.

Cut at a point not an endpoint. Every crossing arc is a left interval plus a right interval in the cut coordinate. In an inclusion-minimal cover at most two crossing arcs are used: among selected crossing arcs, retain one with furthest left-piece extent and one with furthest right-piece extent. Their union covers all crossing arcs, and removing others cannot increase weight. Enumerate zero, one or two crossing choices, honoring a whole-circle box separately.

For each choice discard the part of E already covered. Subdivide remaining E into atomic positive-length cells using all endpoints, with cells indexed left to right (gaps omitted). Every remaining noncrossing candidate covers a consecutive range of these cell indices. Use prefix dynamic programming: state i means the first i cells are covered; for any candidate containing the first uncovered cell i+1, transition to its rightmost covered index j with cost w. A shortest path reaches all cells. Necessity: take any optimal cover, choose a member covering the first uncovered cell, advance, repeat; never charge an interval twice and never increase the cover cost. Sufficiency: every DP path is itself a cover. Minimize over crossing choices. Polynomial finite algorithm, exact for the given interval list. Costs may be rational resonance bounds.

## Why disjointness alone is insufficient
Three boxes each covering two of three equal cells on a circle have fractional cover weights 1/2 each, cost 3/2 for unit costs, integral cost 2. A line prefix DP cannot be used on a circle until the crossing choices are fixed. Also arbitrarily many disjoint boxes of capacity c can have total cost near 1, so no bound by c follows without an independent total weight budget. This illustrates the remaining HYP-2840/2841 burden.

Scope: finite box atlas and actual event covered; no assertion that the atlas captures p0, that optimal capacities clear cap, nor a higher-dimensional integral LP result.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/0686e7d848c097113f328de9222f9b36aa595650 — kind-pasteur-2026-03-22-S20x: blue line skeleton + Morse theory of H
- https://github.com/eliottcassidy2000/math/commit/3eef6e8e70105283092f703a7316564360f31568 — opus-2026-07-03-S54: checkpoint - decomp hard-case resonance exploration script + session-state
- https://github.com/eliottcassidy2000/math/commit/eed33a4930f71916dc1246896df76a5b21e2b410 — kps-2026-07-07-S60: HYP-4847 intersection ledger part 2 (2/7-LOO: k=13 n*=37 reproduces klein independently, k=12 LOO<=13, k<=11 no bite) + composite cover
Peer bridge: the two-apex bank recovered the full ordered entries only by retaining the start/end distinctions; here the two extremal crossing boxes replace a circular aggregate by two named boundary registers. https://github.com/eliottcassidy2000/math/commit/1fe541c595783386aa3aac8dbc6b414feca5e8a3 .
