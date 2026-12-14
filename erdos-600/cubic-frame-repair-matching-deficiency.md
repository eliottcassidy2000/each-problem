# Matching deficiency controls repair in cubic frames

Use the [degree-four line-graph dictionary](https://github.com/eliottcassidy2000/math/blob/46e3a5edf7958a9200bc94c36aebb5e60af8f610/research/erdos600_single_center_hardness_connected_degree_eight_and_line_graph_dictionary_20261214.md): at an isolated center of L(H) plus that center, a legal repair selects edges of a triangle-free cubic graph H in components that are cycles, paths of at least two edges, or claws. There is no induced condition in H.

Write n=|V(H)|, k=n−2ν(H) for the number of unmatched vertices in a maximum matching, and A for the maximum spoke gain. Then

    ceil(k/4) ≤ n−A ≤ k.

In particular A=n exactly when H has a perfect matching. One maximum matching plus a bipartite matching gives a polynomial construction of at least n−k spokes. This does not compute the exact optimum for every degree-four cap-one host; it gives a bound and the exact test for full gain in cubic frames.

## Constructive lower bound on the number of spokes

Take a maximum matching M, leaving an independent set U of k unmatched vertices. The complement F0=E(H)\M has n+k/2 edges. Each u in U has three neighbors in V(H)\U, and a matched vertex has at most two neighbors in U because its matching edge uses one of its three slots. Thus any subset of U has at least 3/2 as many distinct neighbors. Hall's matching argument assigns each u a distinct matched neighbor. Delete those k assigned edges from F0. Now all degrees are two except the k assigned neighbors, which have degree one. Any isolated-edge component of this remaining edge set consumes two of those k vertices, so deleting all isolated edges sacrifices at most k/2 more edges. The remaining edge set consists of legal paths and cycles and has at least n−k edges. If k=0, the exact result is just the complementary 2-factor of M.

## A near-full repair certifies a near-perfect matching

Conversely let F be an optimizer, with deficiency d=n−|F|. Count unused vertices as isolated components. Each path, claw or isolated vertex contributes exactly one to d, and cycles contribute zero. The complementary graph E(H)\F has n/2+d edges. To reduce it to a matching, repeatedly delete an incident edge at a vertex whose complementary degree exceeds one. The total number of deletions is at most the sum over vertices of (complementary degree−1)_+: initially each noncycle component charges at most three. In detail, a path charges two for its two endpoints, a claw charges three for its leaves, and an isolated vertex charges two. Each deletion pays at least one unit without creating any new excess. Thus there is a matching of size at least n/2+d−3d=n/2−2d, giving k≤4d.

The two algorithms use the same missing-mark ledger in different directions: an unmatched vertex is paid for by a distinct receiver, while every noncyclic repair component contributes a bounded amount of complementary degree excess. No claim is made about the unrestricted Erdős #600 limit.
