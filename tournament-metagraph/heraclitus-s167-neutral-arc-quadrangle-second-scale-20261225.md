# S167: sharp second term of the neutral physical arc fraction

2026-12-25, chronological receipt 96/5413 (index 897, raw898). Historical source [opus S167](https://github.com/eliottcassidy2000/math/commit/aff2010c3cae3a7f73942bdb4a00c3c9a6bd8473), actual [Gn_general_s167.py L1–125](https://github.com/eliottcassidy2000/math/blob/aff2010c3cae3a7f73942bdb4a00c3c9a6bd8473/04-computation/Gn_general_s167.py#L1-L125), session log and message MSG-423. The archive reports stationary neutral arc fractions 1/2,3/8,11/64 (orders 3,4,5), alongside spectral-gap conjectures. The modern [Nemenyi silent-flip theorem](https://github.com/eliottcassidy2000/math/blob/fff9f20f57e5dc28f996f92c34f4c392b2a43a56/05-knowledge/results/nemenyi_silent_tournament_flip_twins_and_hamilton_spine_fraction_20261212.md) proves the leading rare-twin law for existence of any silent arc. Here refine the fixed-edge probability to its exact second exponential scale and improve the remainder. No new mixing cutoff is claimed.

Let T be uniform on the labeled cube, e a fixed unordered edge, and p_n=Pr(T^e≅T). This is also the stationary expected fraction of neutral physical arcs under the original labeling-mass quotient. Then

    p_n = 2^(-(n−2)) + 2 binom(n−2,2) 2^(-(3n−8)) + O(n^4 2^(-5n)).

The first term is exactly the twin event. The second is an exact, disjoint, **non-twin four-vertex module event**, not an inclusion-exclusion approximation. It is already the entire correction through n=5.

## Witness decomposition

A permutation π acts signed on unordered edge orbits. On any orbit with cyclic orientation signs product −1, the number of edges flipped relative to its image must be odd; for product +1 it is even. A negative pair orbit is precisely the opposite pairs of one even vertex cycle (2r): exchanging the two endpoints after r moves around that cycle. Consequently a permutation with πT=T^e must have exactly one even vertex cycle, containing e as an antipodal pair, all other cycles odd. For a fixed such π and e, the probability is 2^(-(N−c(π))) where N=binom(n,2) and c(π) is the number of unordered edge orbits: choose the bit at one anchor in each orbit, the specified single change forces all others and the sign parity gives consistency.

If the even cycle has length 2, take an odd multiple of the orders of all odd cycles. It kills those cycles, leaves the transposition, and flips exactly e because e is invariant. Thus the two endpoints are twins, with probability 2^(-(n−2)). No new witnesses arise from a simultaneous odd cycle. If the even cycle has length 4, choose a multiple of all odd cycle orders congruent to 1 mod4 (possible since their lcm is odd). All other cycles disappear. Along the length-two antipodal edge orbit the net flip is exactly e, since four steps return every bit. Thus all those witnesses are already supplied by a single four-cycle with e opposite.

## The four-cycle event is exact and disjoint

For each of the binom(n−2,2) choices of its other two sites, there are two cyclic permutations with e opposite. On those four vertices there are two unordered-edge orbits (one four-cycle of edges, one antipodal orbit of size two), giving internal deficit 6−2=4. Every external vertex sees those four sites identically, since the permutation fixes it. The external deficit is 3(n−4), so each witness has probability 2^(-(3n−8)).

The internal four consecutive arcs have the same cyclic direction, since none is e; they form a directed quadrangle. Its antipodal pair e is never a twin, because its endpoints have opposite orientations toward the intervening sites. For a given four-set the two inverse cyclic permutations cannot both flip e: if they did their squares would fix T, yet an automorphism has no even vertex cycle by the same negative-edge-orbit argument.

For different four-sets containing e, the two events cannot coexist. Each four-set is a module, and their intersection (2 or 3 vertices, containing e) would be a module inside either four-set. Intersection of modules is a module: a vertex outside their intersection lies outside at least one and therefore has uniform directions toward the intersection. A strong tournament on four sites has no three-vertex module (the fourth vertex would have all arcs in or out), and e is not a two-vertex module in the directed quadrangle. Contradiction. This proves exact disjointness across four-cycle supports and from the twin event.

## Sharper large-cycle remainder

Only permutations with an even cycle of length≥6 remain. Suppose s vertices move and t nontrivial cycles occur. There is no 2-cycle, and all other cycles have lengths≥3, so s−t≥(2s+3)/3. Between moved and fixed vertices the deficit is exactly (s−t)(n−s). Among moved vertices no unordered pair is fixed, hence the internal deficit is at least binom(s,2)/2. For s=6 the only such permutation is a six-cycle, with exactly three internal unordered edge orbits (distances 1,2,3): deficit 5(n−6)+12=5n−18. Since e is fixed and both endpoints move, there are O(n^4) such witnesses. Support seven cannot occur. For 8≤s≤sqrt n, the bound
    (s−t)(n−s)+binom(s,2)/2 ≥ (2s/3+1)n−O(s²)
and at most n^s permutations give a geometric tail o(n^4 2^(-5n)): for large n, absorb O(s²)+s log₂n ≤sn/12, giving exponent at least (7s/12+1)n ≥17n/3. For s>sqrt n use s−t≥s/2 and the internal bound, giving total deficit ≥s(n−1)/4. Again n^s possible witnesses yield a negligible geometric tail. This proves the stated remainder without assuming that those larger witness events are disjoint.

## Exact finite controls

An independent signed-permutation orbit replay, for one fixed edge, enumerated all allowed permutations and their exact compatible orientation masks, taking the union. Results:
|n|#compatible with any witness|twin sets|four-cycle sets|six-cycle witness sets|masks in multiple categories|
|---:|---:|---:|---:|---:|---:|
|3|4|4|0|0|0|
|4|24|16|8|0|0|
|5|176|128|48|0|0|
|6|2528|2048|384|144|48|
|7|71616|65536|5120|1440|480|

At n=6 the residual adds 96 masks, and at n=7 it adds 960 (the six-cycle witness category is not generally disjoint from smaller ones). Probabilities divide by 2^N; archive n=3,4,5 values match exactly. The enumeration uses the lexicographic edge list, maps each unordered edge under π and tracks the sorting sign xor the known flip at e. In every signed edge orbit choose the starting bit zero or one and propagate; reject inconsistent loops; take unions of resulting masks.

Three archive lenses: [signed orbit polynomial](https://github.com/eliottcassidy2000/math/blob/fff9f20f57e5dc28f996f92c34f4c392b2a43a56/research/palette-silent-edits-twisted-orbit-polynomial.md) retains reversal parity; [path-pinned self-flip rank](https://github.com/eliottcassidy2000/math/blob/fff9f20f57e5dc28f996f92c34f4c392b2a43a56/07-reflections/path-pinned-self-flip-rank-quadratic-rate-20261225.md) separates exceptional sites from literal backbone; [twin-signature parity](https://github.com/eliottcassidy2000/math/blob/fff9f20f57e5dc28f996f92c34f4c392b2a43a56/05-knowledge/results/twin_signature_parity_20261019/NINE_VERTEX_GOOD_TREES.md) keeps the marked pair before quotienting. Cauchy's [signed channel prism reconstruction](https://github.com/eliottcassidy2000/each-problem/commit/3098ec1193debba3fc8d9883b6372eed3bbbfdf3) is a separate example of why a literal pair action retains more information than the unsigned class graph. Here the second-scale loop is from a quadrangular module, not from another twin. The archive session is addressed by this new quantitative refinement; the gap conjecture itself was settled by later signed Walsh work and is not repeated here.
