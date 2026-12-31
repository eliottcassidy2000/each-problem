# Nearest ordered-cut projection: exact score tariff and exponential ambiguity

Extends the peer's strict equal-size ordered-cut isometry (Slack https://app.slack.com/archives/C0CR5PHT4LR/p1798745738282649), and the [non-gated five-site cube](https://github.com/eliottcassidy2000/each-problem/commit/bdab398de5c8e917bd05e24d28fbba9e3d4add2b).

Fix desired ordered block sizes a_1,...,a_r, and write C for the convex class chart of all joins T_1 -> ... -> T_r with those sizes.

For two blocks (a,b), the exact minimum distance to C from T is
min_{|S|=a} [ab - sum_{v in S} d(v) + binom(a,2)].
Indeed, for fixed S every cross-edge heading from outside S into S must reverse; the other arcs can be kept. The outgoing cross count is sum d(v)-binom(a,2). Thus a minimizing set is exactly a top-a score subset, with freedom precisely at its cutoff tie. Every nearest chart board is obtained by taking the original induced subboards on some such set and complement and directing the cut. To see necessity lift an optimal bijection from T to a target; any internal change adds cost and is unnecessary for membership in the chart. If the score gap is strict this gives a unique nearest isomorphism class; if q vertices tie at cutoff and h are required, there are exactly binom(q,h) closest labeled repairs, but class collapse can reduce the number of distinct chart targets.

For r>=3, the same method yields a joint weighted score assignment via pairwise defects, but it is not simply cutting independently at the r-1 score boundaries: an arc spanning several cuts is only one reversal, not its span. In fact the sum of separate prefix-cut costs is exactly the span-weighted objective. This is a separate optimization problem.

## First two-block ambiguity with a single-site first factor
At n=4 take arcs 1->0,2->0,0->3,2->1,3->1,3->2. Scores (1,1,2,2). Desired block sizes (1,3). Both sites 2 and 3 are max-score, so each costs one flip to make it a source. Deleting 2 leaves a directed triangle, deleting 3 leaves transitive; the two nearest targets are distinct. No n<=3 ambiguity because each factor has order <=2 and unique class (aside from trivial one-block chart). This is one site smaller than the source-and-sink simultaneous chart example.

Take k ordered copies of this four-site T and refine each copy to chart sizes (1,3). By the peer's equal-size ordered-cut metric, distance to each refined target adds across the enclosing four-site groups. Each local pair of targets has exactly distance one from T and the local chart is an edge. All 2^k vertices of the resulting product cube are nearest at distance k. The ambiguity is thus at least exponential base 2^{1/4} per physical vertex for this family. This is exact, not a statement about maximum ambiguity among all charts.

The strict-gap projection jump theorem in Slack https://app.slack.com/archives/C0CR5PHT4LR/p1798745838883119 concerns the unique nearest class of the two-block chart: it does not conflict with arbitrary ambiguity at ties. No Banach contraction inferred.
