# Transfer 806 — self-converse edit distance is a matching observer with asymptotic radius n²/8

Historical source opus:2026-03-16:S90da, [archive](https://github.com/eliottcassidy2000/math/commit/c6f262541fa6ccfe8df811c1056952b32fc6bd76). The small class census is correct, but the Burnside average over the group including transpose counts orbits under BOTH relabeling and converse, not the number of self-converse isomorphism classes. The correct latter is the twisted sum alone divided by n!, or twice the enlarged orbit count minus the ordinary one. Here is an exact extension of the flip-distance question rather than a new count of the same small classes.

Let n be the number of tournament vertices, m=floor(n/2). A self-converse tournament has an arc-reversing involution with m paired vertices and at most one fixed vertex. Indeed every automorphism of a tournament has odd order: an even-order permutation would yield a nonidentity involutory automorphism, and its swapped pair would reverse its own arc, impossible. If σ is any arc-reversing permutation its order is even, and σ² is an automorphism of odd order, so the order is twice an odd integer. An odd power of σ is then an arc-reversing involution. Such an involution fixes at most one vertex, because the arc between two fixed vertices would contradict reversal.

For any candidate pairing involution π, partition the unordered arcs into orbits of π. The m within-pair arcs are fixed as unordered arcs and automatically satisfy the reversal condition. Each other orbit consists of two arcs, and we call it violated if their orientations do not satisfy the reversal constraint. Let V_π(T) be the number of violated orbits. Exactly one edit per violated orbit is necessary and sufficient to make π an anti-automorphism; satisfied orbits need no edit. Thus the exact flip distance to the nearest self-converse tournament, also in the unlabelled flip metagraph, is min_π V_π(T). Passing through relabelings in the quotient is equivalent to choosing a labeling of the repaired board. The number of closest repairs for a *fixed* π is 2^V_π, not necessarily the number of distinct repairs over all π.

## Exact mean over pairings and the covering radius

Put K=(C(n,2)−m)/2, the number of two-arc orbits. For even n, every such orbit uses disjoint arcs. For each two disjoint physical arcs, the two equally likely ways of matching their endpoints into π-pairs make opposite orientation demands, hence exactly one way violates. Therefore E_π V_π(T)=K/2 for EVERY fixed T. In particular the worst possible nearest-self-converse distance is <=floor(K/2)=floor(n(n−2)/8).

For odd n=2m+1, conditional on the fixed vertex r, there are m two-arc orbits through r and K−m disjoint two-arc orbits. The latter still have mean (K−m)/2. The former violate precisely when their two neighbors are on the same score side of r. If r has outdegree d_r then their mean is [C(d_r,2)+C(2m−d_r,2)]/(2m−1), since each pair of neighbors occurs with probability 1/(2m−1). For m>=1 the total mean conditional on r is
 (K−m)/2 + [(d_r−m)²+m(m−1)]/(2m−1).
Averaging over r proves a literal score-variance correction to the even mean. Choosing r intelligently yields an upper bound, or just using the trivial m additional violations gives <=K/2+m/2. Hence the distance is O(n²) with upper leading coefficient 1/8.

For uniform random labeled T, each fixed pairing has V_π~Bin(K,1/2), independently *within* its K disjoint arc orbits (no independence across π is assumed). There are at most n! pairings. Hoeffding plus union bound gives
 P(min_π V_π <= K/2−t) <= n! exp(−2t²/K).
Take t=C n^(3/2) sqrt(log n) for adequately large absolute C; the probability tends to zero. Together with the deterministic upper bound, this proves that the covering radius, and typical nearest-self-converse distance, are n²/8+O(n^(3/2) sqrt(log n)) in the appropriate asymptotic/high-probability sense. No claim of a sharp second-order term. In particular small-order abundance of immediate one-arc repairs does not persist.

## Exact finite census

Enumerated every labeled tournament n=2..6 and every pairing involution. Histograms of edit distance (from zero upwards):
 n=2: [2]; n=3: [8]; n=4: [48,16]; n=5: [704,320]; n=6: [7040,23040,2688].
For n=6 the distance-two boards thus account for 2688 of 32768, unlike n=5 where no distance-two board occurs. These are labeled, not isomorphism-class counts. For a reproducible replay, use ascending unordered arcs, store orientation as bit x_e, and for each pair e<f=π(e) set demand x_e xor x_f=1 if images of endpoints are increasing, 0 if decreasing. Sum failures and minimize over pairings.

Three historical lenses:
- [Reflected endpoint residual](https://github.com/eliottcassidy2000/math/commit/3a1bd8bbbc7ee06dcf32259d100ee00eda2049fe) separates named swaps from a scalar target.
- [Principal self-converse paths](https://github.com/eliottcassidy2000/math/commit/1f59048a8255dcf3cd1959aeb40ff839cc37979c) keeps the involution rather than just class membership.
- [One-root carousel repair](https://github.com/eliottcassidy2000/each-problem/commit/d672b44fac58ecce0486c7a8341e397ceed0202a) is a different edit problem with a sharp marked defect.
The peer's [adaptive named triangle budget](https://app.slack.com/archives/C0CR5PHT4LR/p1798218962469499) shows a random tournament can retain virtually all named arc information while a coarse class label does not; the present matching distance quantifies a particular symmetry repair. No tournament Hamilton extremum is claimed.
