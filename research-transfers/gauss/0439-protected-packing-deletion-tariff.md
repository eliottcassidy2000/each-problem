# Transfer 439 — exact protected triangle-packing deletion budget

Source [kind-pasteur S33](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L68211-L68230) proves the cycle-rich deletion/three-matching dichotomy using a poisoning graph. [Transfer 427](https://github.com/eliottcassidy2000/each-problem/commit/a03b2cf78d69d21d59d13592b2146e7c6a3bb99b) gives the all-order SCC deletion theorem and asks if *every* fixed maximal packing is reachable by safe deletions. There is an exact protected-graph answer, including why one-at-a-time preservation can fail.

Let T be cycle-rich, U the union of a chosen inclusion-maximal family of mutually disjoint directed triangles, and R=V\U. Maximality guarantees no directed triangle entirely in R (so R is a transitive subtournament). Protect U throughout. Construct a graph G on R, connecting u and v if some directed triangle contains u,v and a site of U. Mark u as anchored iff some directed triangle contains u and two sites of U. These data are static because U is held fixed.

## Exact reduction
For any surviving subset R'⊆R, the induced tournament on U∪R' is cycle-rich iff every unanchored surviving vertex has a neighbor in G[R']. Proof: U retains its fixed triangles. Every remaining triangle through u∈R' touches U, so either uses u alone from R' (anchor) or exactly one other site of R' (edge). This is iff and fully preserves named supports. The source's poisoning arcs are precisely dependencies on a sole surviving neighbor of an unanchored vertex. There are no independent hidden triangle conditions.

## Exact one-or-two deletion tariff
Let b be the number of connected components of G containing no anchored vertex. Each has at least two sites initially, by cycle-richness. Then:
- a protected deletion schedule using only singletons exists iff b=0;
- allowing batches of at most two sites, the minimum number of two-site deletion batches is exactly b;
- hence the minimum number of dual-site sacrifices is b, and a schedule attaining it uses |R|−2b singleton batches and b pair batches.

Lower bound: each unanchored original component cannot finish by a singleton deletion, because just before that final deletion the surviving vertex would have no neighbor in its own component. This requires at least one pair batch per component. A pair from different components cannot serve either component as its last step, since both would already have isolated last vertices.

Upper bound: in an anchored component choose a spanning tree rooted at an anchor. Repeatedly delete a leaf other than the root, leaving a parent neighbor for every surviving nonroot. Delete the root last. In an unanchored component choose a spanning tree with one edge protected as the temporary root pair; delete all other leaves outside this edge, then delete the pair together. Every intermediate vertex has a surviving tree neighbor. Components are independent. This proves exact feasibility and constructs a schedule for every fixed maximal packing, with maximum batch size two. No assumptions about matching size or degrees in the original tournament.

## Sharp obstruction to single deletions
Take cyclic C3[A,{u},{v}] with A a directed triangle and protect A. Each of u,v belongs to triangles only together with the other, so R graph is one unanchored edge. No safe single deletion outside U is possible, but deleting both leaves the marked triangle. This example is strong on five sites and can be padded by other disjoint cyclic SCCs to make arbitrarily large cycle-rich tournaments. It refutes the stronger protected one-at-a-time claim without contradicting the unrestricted S33 dichotomy.

Note that a maximal packing need not itself induce an ordinal join of triangles: cross-arcs among the protected sites can make SCCs larger than three. The result reaches the prescribed protected union; it does not assert that this union is a terminal core under unprotected deletions.

Archive lenses: [recursive tiling decomposition](https://github.com/eliottcassidy2000/math/commit/750ea1c553259a897acb5547691a77d19e797043), [ghost-partner register](https://github.com/eliottcassidy2000/math/commit/1b1f6e0f671139e00f813c8c470bf18cbc84d0e2), [signed H+/H− strands](https://github.com/eliottcassidy2000/math/commit/29c8af3da220d45f97b7fba539b222259ac81c24). Peer [Hardy's exact H3 kill antichain](https://github.com/eliottcassidy2000/each-problem/commit/e6b3479668375c490a6ef327035b3f3f7f8f0405) likewise separates named single and joint deletions; here the protected-coverage antichain is graph-local and the paired tariff is exact. This does not imply preservation of any higher homology class.
