# The transitive metagraph's actual one-flip halo is a triangular census

Source [kind-pasteur June 14 S3](https://github.com/eliottcassidy2000/math/commit/a10010e631ecb4a7dff4a55017b56b5562a26882), observing a Boolean-square height/complement analogy at order four. The exact underlying arc-flip metagraph has a different all-order triangular structure, where the diagonal edge at order four matters.

Fix the transitive tournament T_n on the order 0,…,n−1 with all arcs increasing. Reverse exactly one arc i→j, i<j, and put L=j−i+1.

* If L=2, we only swap adjacent labels, so the result is again transitive.
* If L≥3, the unique nontrivial strongly connected component is the contiguous interval [i,j], with transitive orientation except its reversed long edge j→i. Every vertex within the interval reaches j then i and then any other vertex, and arcs to outside vertices are uniform according to position. The i preceding and n−j−1 following vertices are singleton SCCs.

Consequently the nontrivial **isomorphism-class** neighbors of the transitive class are indexed bijectively by (L,a) with 3≤L≤n, 0≤a≤n−L (a=i). Existence is the stated flip; distinct labels (L,a) are not isomorphic because a tournament isomorphism preserves the canonically ordered SCC decomposition, hence its unique strong component size and its position. All choices with the same (L,a) clearly give the same isomorphism type.

Thus the number of distinct nontransitive neighbors is EXACTLY

  Σ_(L=3)^n(n−L+1) = (n−1)(n−2)/2 = T(n−2).

This is the actual triangular-number occurrence at every n, rather than a claim that the entire isomorphism metagraph is a Boolean operator square.

## Exact height and converse involution

The strong carrier on L vertices has H=1+2^(L−2). Paths not using the single reversed long edge must be the increasing order. If the long edge is used, the path is an increasing subset of the L−2 interior labels, then j→i, then the remaining interior labels in increasing order. Every subset gives one such path, with no additional choices. The ordinal singleton spectators do not change H, since all directed Hamilton paths must pass through SCCs in their order.

Thus the halo consists of heights 1+2^(L−2), each with exactly n−L+1 isomorphism classes, and all of them adjacent to the transitive H=1 class. Involuting the tournament by reversing all arcs swaps the spectator sides (a,b), b=n−L−a; the strong carrier is self-converse via reversing its listed order. The neighbor (L,a) is self-converse exactly when a=b, equivalently n−L even and a=(n−L)/2. There are floor((n−1)/2) self-converse nontrivial neighbors, one at each admissible L. Thus the number of nontrivial halo orbits under converse is

  [T(n−2)+floor((n−1)/2)]/2.

At n=4 the three nontrivial neighbors are H=3 source/triangle and triangle/sink, and H=5 strong; the transitive class is joined to every one of them by a single arc reversal. In particular the actual one-flip metagraph contains the edge from H=1 to H=5 (reverse the first-to-last edge); it is not a Hasse square merely because the four height labels form a Boolean-shaped poset. The distinction is between ordering by height and actual allowed local edits.

This is an exact all-order lift of the triangular count, height and involution on the transitive star of the metagraph only. It does not claim that the whole metagraph has those ranks or that every maximum-H tournament is self-converse. Related registered ideas: marked arc reversal, rooted size change, and the [source's order-four composition analogy](https://github.com/eliottcassidy2000/math/commit/a10010e631ecb4a7dff4a55017b56b5562a26882).

Independent subset DP checked the Hamilton formula on all 120 nonconsecutive one-edge reversals at orders n=3,…,10, with zero discrepancies.
