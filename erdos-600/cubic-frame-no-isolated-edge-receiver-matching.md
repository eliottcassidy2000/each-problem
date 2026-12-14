# Pairing receivers saves half the cubic-frame repair deficit

In the [cubic-frame repair bound](https://github.com/eliottcassidy2000/each-problem/blob/bcc995ac4b294ae4407c1e3b2bbb696b55064a94/erdos-600/cubic-frame-repair-matching-deficiency.md), let k be the number of unmatched vertices of a maximum matching M of the triangle-free cubic frame H on n vertices. The gain A from inserting spokes at an isolated center of L(H) satisfies the improved bound

    ceil(k/4) ≤ n−A ≤ k/2.

The upper bound on deficiency has a direct polynomial construction. It does not need to discard any isolated edges after assigning receivers.

Let U be the unmatched set. It is independent. In the complement F0=E(H) minus M, unmatched vertices have degree three and matched vertices have degree two. A candidate receiver is a matched vertex adjacent to U. A receiver with two U neighbors has no matched neighbor in F0. A receiver with one U neighbor has exactly one matched neighbor in F0. Hence all edges of F0 joining two candidate receivers form a matching. Use each such pair as a single resource, and each remaining receiver as a singleton resource.

Every resource has at most two incidence edges to U: paired receivers have one apiece, and any singleton has at most two. Each u in U has three such edges. Therefore every subset X of U meets at least 3|X|/2 resources by counting incidence edges, even when two edges meet the same resource. Hall assigns distinct resources to all u. Within an assigned resource choose a receiver adjacent to u, and delete the corresponding edge u–receiver in F0.

The resulting edge set has degree two at every vertex except the chosen receivers, which have degree one. No two receivers chosen can be adjacent in F0, because all such adjacencies are pairs within a single resource. An isolated edge would join two degree-one vertices, which is thus impossible. All components are legal paths or cycles. There were n+k/2 edges in F0 and exactly k were deleted, so n−k/2 spokes can be added. The matching-deficiency lower bound from the earlier result is unchanged.

The extra repair mark is not another vertex or an assumption about the center: it identifies the pairs of receivers that would create an isolated edge if both were assigned. This result is for cubic frames and does not settle the unrestricted Erdős #600 gap.
