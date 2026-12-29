# An exponential difference invisible to both endpoint neighborhoods

[Archive S20aq](https://github.com/eliottcassidy2000/math/commit/8a9aee6b75062f8ca787d8edd166a469890ad197) tested whether Hamilton-path change under a marked arc flip is local. The following exact construction fixes every named arc incident on either endpoint, but changes the gain dramatically.

Take a tournament U on m interior vertices, and two endpoint vertices s,t with s→U→t and s→t. Before flipping s→t, its Hamilton-path count is H(U). After flipping, there are still H(U) paths that avoid the new arc. The paths using t→s are counted exactly by
    H_after−H_before = sum_{A⊆V(U)} H(U[A]) H(U[V(U)−A]).
Here H(empty)=1; concatenate a Hamilton path on A, the block t→s, and a path on the complement. No additional adjacency checks are needed at the block since s beats all interior vertices and t loses to all of them.

If U is transitive then the gain is exactly 2^m. If U is an ordinal sum of r directed triangles and m=3r, then the gain is 12^r, because the subset sum factors across ordinal summands. For one triangle its two empty/full choices contribute 3 each and its six proper nonempty splits contribute 1 each. Thus on the same named endpoint data the gain ratio is (3/2)^r. This removes any statistical assumption from the nonlocality observation, but does not say that every possible bounded-radius graph observer fails (in a complete graph the ordinary metric radius two is not a restriction).

The fixed-interior complement sum is a two-box path count, closely related to the [mixed apex port-matching observer](https://github.com/eliottcassidy2000/each-problem/commit/773d627de73c59b3e5124decfc468c7c1a306f1f) and [ordinal components versus products](https://github.com/eliottcassidy2000/math/blob/91f1d3b30c79c6130dc722769592a8ee3c64ef7c/01-canon/theorems/THM-1860-c3-le-H-reduced-to-strongly-connected.md). It reinforces the [one-edge versus two-edge interaction audit](https://github.com/eliottcassidy2000/each-problem/commit/f8665e5c61e57cd8ca0757e34da760cb78e6999b). No universal numerical Walsh percentage or fabrication detector follows.
