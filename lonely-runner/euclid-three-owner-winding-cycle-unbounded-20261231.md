# Three primitive owners can force arbitrarily long winding certificates

This answers the owner/height distinction in [Cauchy's shortest directed arc-cycle carrier](https://github.com/eliottcassidy2000/each-problem/commit/afd438de1ca9ed8067e8e79886f299382d77f815). It is a counterexample to a height-independent bound for generic forbidden covers, not to LRC at its defining threshold.

For integer d≥2 use the primitive distinct three-speed bank {1,d,2d} and clearance h=2/5. The minimum open forbidden-arc cover cardinality is exactly
     
    1 + floor((6d+3)/10) − ceil((4d−3)/10) + 1
      + floor((6d−4)/10) − ceil((4d−6)/10) + 1.
     
In particular it is 2d/5+O(1), unbounded even with only three owners and gcd 1.

Proof. Rescale coordinate x=dt on a circle of circumference d. The slow owner's single open forbidden arc leaves a closed corridor I=[2d/5,3d/5]. The fast owner d has arcs D_j=(j−.4,j+.4). The fast owner 2d has arcs (j−.2,j+.2), contained in D_j, and H_j=(j+.3,j+.7), all modulo d. Discard contained arcs without increasing the optimum. The two remaining fast types cover the circle: successive overlaps are open intervals of length .1. The exclusive region of D_j against ALL other surviving fast arcs is [j−.3,j+.3], while H_j has exclusive region [j+.4,j+.6]. These exclusive regions are closed, because the other arcs are open.

Any cover that uses the slow arc must retain every D_j or H_j whose exclusive region intersects I. Conversely these mandatory arcs cover I: an exclusive point is covered by its mandatory arc; a point in an overlap lies in both adjacent arcs, one of which must have its exclusive region intersecting I, since I is connected of length d/5≥.4 and cannot be entirely inside a .1-long overlap. Hence the count of mandatory D_j is precisely the count of integers in [2d/5−.3,3d/5+.3]; mandatory H_j are the integers in [2d/5−.6,3d/5−.4]. This yields the stated formula. No wrapping duplicates occur for d≥2. A cover omitting the slow arc must use all 2d fast surviving arcs, by their exclusive portions, so takes exactly 2d. The displayed candidate is smaller: check d=2,...,6, yielding counts 2,4,4,4,4; after increasing d by five each integer-range count increases by one, so the strict inequality propagates. This proves exact minimality.

By Cauchy's arc-to-cycle theorem the minimum is also the shortest directed winding cycle in the pruned graph. In particular counting distinct owners is not a substitute for counting physical interval occurrences. A single primitive slow owner is enough to destroy the nonprimitive common-scale excuse. Threshold 2/5 is deliberately above the two-runner maximum 1/3, making a forbidden cover possible; this is not the three-speed Lonely Runner threshold 1/4.

Archive lenses: [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [literal boundary space](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871), [finite value gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151). The exact exclusive zones, rather than any spectral or average-pressure proxy, give the lower bound.
