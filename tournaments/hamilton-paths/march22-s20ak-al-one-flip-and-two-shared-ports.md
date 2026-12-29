# The source staircase and exact two-flip shared-endpoint laws

Consecutive archive sessions [S20ak](https://github.com/eliottcassidy2000/math/commit/56cf46cbae33145cf0a83e7810cb46cc44ffa5f8) and [S20al](https://github.com/eliottcassidy2000/math/commit/6e2cc456f8ed8910f2433012ce6bdf376dcd0b42). Use the transitive order 0→1→…→n−1, and reverse only the indicated nonconsecutive edges.

One flip (a,b) gives exactly 1+2^(b−a−1) Hamilton paths: keep the increasing path, or put an arbitrary subset of the internal sites before b→a and the rest after. This count is not a labeling orbit size. The unique nontrivial strong component is [a,b]; the quotient by strong components is a total order. The core is self-converse by index reflection, so the whole board is self-converse iff a+b=n−1. The source has floor((n−1)/2) nonloop blue classes: each reflected nonconsecutive pair has a different core size. For any range r=b−a≥2 there are exactly n−r classes, distinguished by the position of the core between the transitive tails. For example n=4 the two range-2 classes have the same H=3 but are not isomorphic.

For two flips meeting at an endpoint, the archive's usual −2 interaction is not a law. Put a<b<c and take both flipped arcs nonconsecutive. In the fork (a,b),(a,c), the exact count is
H=1+2^(b−a−1)+2^(c−a−1)−2^(c−b−1)−1[c=b+1].
A path cannot use both backwards arcs because they share their head. Of the paths using c→a, those whose very next edge would be the newly forbidden a→b have all sites between a and b before c, b after a, and free assignments between b and c. Of the paths using b→a, precisely one would use a→c when c=b+1 (none when c>b+1). Converse and index reversal give the common-tail formula.

For the chain (a,b),(b,c), the exact count is
H=1+2^(b−a−1)+2^(c−b−1)+2^(c−a−2).
Neither single-backward family uses the other forbidden forward edge: b would need a second predecessor or successor. A path using both contains c→b→a consecutively, and the c−a−2 other sites internal to [a,c] assign freely before or after that block. In particular the interaction with a shared endpoint can be positive and exponentially large.

Exact check: for each n=4,…,10 and a<b<c with the relevant gaps ≥2, count using the subset endpoint recurrence D(S∪{w},w)+=D(S,v) when v→w; all 336 fork/chain instances agree. No formula for general two-edge disjoint overlaps, no ordinary Chan–Pak consequence. The single-flip gain groups by physical range, while the converse mark also sees the offset. Connections: [source–sink convex embedding](https://github.com/eliottcassidy2000/each-problem/commit/30e8b0804e75958d2c6914553ce74fedc3f6a376), [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), and [reflection versus absolute pairing](https://github.com/eliottcassidy2000/math/commit/e7c1201b4e6ed4b79a97f531a800fcb29a51cbec).
