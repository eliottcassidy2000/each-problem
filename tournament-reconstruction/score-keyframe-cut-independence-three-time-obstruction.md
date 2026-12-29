# Score-slice keyframes: exact cut test for one mark time, and a five-vertex obstruction for three edit times

Two named tournaments A and B with equal score vectors differ on the arcs of a balanced oriented graph D, oriented as in A. On a Hamming-optimal timeline (total moves equal to the endpoint Hamming distance), each arc of D reverses once and no other arc reverses. At a single intermediate keyframe the reversed subset is a 0/1 circulation, since preserving the score is exactly conservation at each vertex. For several steps the color classes of the flip times must separately be circulations (take differences of successive prefix circulations); conversely such a partition gives a legal score-slice timeline.

This is the minimum-total-Hamming specialization of the [two-keyframe transfer](https://github.com/eliottcassidy2000/each-problem/commit/313cb8545f62c40fda4a50044162a29236d9ab33), with intermediate scores imposed.

## An exact universal bank test

Let S⊂E(D) be a set of arcs whose 0/1 reversal statuses are to be marked at one intermediate keyframe. All 2^|S| assignments are possible iff every vertex cut has

    |S ∩ δ(U)| ≤ c(U),  c(U)=|δ⁺_D(U)|=|δ⁻_D(U)|.

For a fixed assignment the minimum required outgoing flow is the number of forced ones on the outgoing cut. The maximum permissible incoming flow is c(U) minus the number of forced zeros on the incoming cut. The resulting inequalities for all U are the bounded-circulation cut criterion (reduce to integral max flow by subtracting lower bounds and routing the resulting imbalances through a super-source and super-sink). Maximizing the sum of the two forced counts gives exactly |S∩δ(U)|. Thus the theorem is about attainability, not an assertion of uniformity of the marked bits. In particular two different arcs are forced to agree at all geodesic intermediate score-slice boards iff they form an underlying two-edge cut, where balancedness makes their directions opposite. The one-coordinate cases follow from the all-zero/all-one states, and complementation exchanges the two potentially missing mixed patterns.

## Three edit times are genuinely different

For q≥|S|, every assignment of the arcs of S to q edit times is possible iff D has pairwise edge-disjoint directed simple cycles each containing precisely its own designated arc of S. Necessity: assign the arcs different times and decompose each balanced color class into cycles. Sufficiency: assign each designated cycle the desired time and put the unused balanced complement at any time.

Take the regular tournament D on {0,1,2,3,4} with arc roster

    01 02 30 40 12 13 41 23 24 34

and let B be the converse of A=D. Mark S={01,30,23}. For U with bitmask 1,...,15 (other nontrivial cuts are complements), c(U)−|S∩δ(U)| is

    0,1,2,1,0,1,1,0,1,0,2,2,2,1,2.

So every single intermediate assignment exists. A cycle through 30 but neither other mark has to follow 30,02,24,41,13, in that order. A cycle through 01 with neither other mark must use either 24 (if it continues 12) or 13 (if it continues 13). Hence those two designated cycles cannot be disjoint. In particular three distinct prescribed edit times are impossible even though every binary pin pattern can be chosen. This is minimal in vertex order: a balanced oriented graph on at most four vertices has indegree and outdegree at most one and is a disjoint union of directed cycles. The cut test then forbids two marks on the same cycle, so assigning all times is immediate.

Replay: enumerate ternary arc states (absent, ascending, descending) on the ten unordered pairs, retain oriented graphs with zero imbalance, and enumerate their balanced edge subsets. The cut test agreed with all 6,560 tested three-mark binary projection checks through the five-vertex carrier. The displayed regular tournament has 24 balanced subsets.

The concept atlas's [coupled seam flow](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/marked-register-cross-topic-index.md) distinguishes one shared state from independently glued observers. Three archival comparisons: [nonuniform compactness bounds](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L27123-L27130), [Tanner check/atom carriers](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L51688-L51702), and [isolated grid versus positive mass](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L72816-L72823).

These are Hamming-optimal timelines allowing simultaneous arc reversals. They do not count shortest sequential triangle-flip timelines, which can use transient chords absent from the endpoint disagreement.
