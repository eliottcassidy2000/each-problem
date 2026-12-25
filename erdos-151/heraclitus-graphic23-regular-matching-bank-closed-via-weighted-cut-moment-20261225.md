# Erdős 151: the graphic budget-23 all-matching branch is closed

2026-12-25. Extends [connected low-degree reduction](https://github.com/eliottcassidy2000/each-problem/commit/801df2bfe3b3a99b403d55de39c7b860568e3622) and [Ramanujan's disconnected core exclusion](https://github.com/eliottcassidy2000/math/commit/fcd13f2d4d4bc4515d4f9e18066b872949ddf13f). In the remaining connected 11-vertex, 33-edge graph with eleven edge-disjoint three-edge forests, if all menus are matchings then the earlier reduction forces degree six at every vertex. The following proof excludes **every 6-regular all-matching bank**. It also handles many 6-regular mixed banks. It does not settle unrestricted #151 or the remaining mixed nonregular cores.

## A weighted bad-cut moment

Let G be any simple 6-regular graph on 11 vertices whose 33 edges are partitioned into eleven three-edge matchings F_i. For each of the 462 five-subsets S, let X(S) count menus with NO crossing edge and e(S) count the actual host edges within S. If no cut serves all menus then X≥1 everywhere.

A three-edge matching fails exactly 46 five-cuts: coefficient of z^5 in (1+z²)^3(1+z)^5. Hence sum X=11·46=506 and sum(X−1)=44. Also sum e(S)=33·binom(9,3)=2772.

Fix menu F_i, its six touched vertices U and five untouched vertices W. Let a=e_G(W)≤10. Six-regularity gives e_G(U)=3+a and e_G(U,W)=30−2a. For a bad cut of F_i, the number of such cuts containing both ends of an actual host edge is:
    edge of F_i:                       20
    distinct matching pairs in U:       5
    one in U, one in W:                 8
    both in W:                          10.
These are coefficient reads on surviving whole matched pairs and singleton slots. Thus
    Σ_(S bad for F_i) e(S) = 3·20 + 5a+8(30−2a)+10a = 300−a.
Summing over the eleven named menus,
    Σ_S e(S)(X(S)−1) = 528−Σ_i a_i ≥ 418.

## At most two five-cliques

In a 6-regular simple 11-vertex graph there are at most two K5 subgraphs. If one exists on A, every vertex of A has exactly two external neighbors. Its complement B has six vertices and exactly 13 internal edges, i.e. K6 minus two edges. All B vertices have cross degree at most three and at most one has cross degree exactly three. A mixed K5 would need at least three A vertices because each A vertex has only two external neighbors. Four A vertices and one B vertex would force cross degree ≥4 in B; three A and two B would require two cross-degree-three vertices. Both impossible. The complement B contains at most one K5: deleting a single vertex must remove both missing edges, possible only at their common endpoint if any. Hence only the initial A and at most one B clique.

For any five-shore, cut size is 30−2e(S)≥10, so at most 23 internal edges remain; each missed menu consumes three disjoint internal edges, hence X≤7. At every shore except at most two cliques e≤9. If every X≥1,
    Σ e(S)(X−1) ≤9·44 + 2·6 = 408,
contradicting 418. Therefore some actual five-cut serves every menu. No computational enumeration of 6-regular graphs or color assignments is needed.

## Mixed 6-regular extension

Allow forest shapes 222 (matching), 32 (two adjacent edges plus disjoint edge), or 4 (tree on 4). Let R count shape32, T count shape4, 11−R−T count matching menus. Their bad-cut counts are respectively 46,42,28, so sum(X−1)=44−4R−18T if all X≥1. If this is already negative the union bound works.

For shape32 components A size3, B size2, W size6, write a=e_G(A)≥2, b=e_G(A,B)≤6; e_G(B)=1. Six-regularity implies cross A-W = 18−2a−b, B-W =10−b, e_G(W)=4+a+b. Among bad five-cuts, edge containment counts on A-A,B-B,A-B,A-W,B-W,W-W are 16,21,1,5,10,9 respectively. Thus the weighted moment for this menu is 247+15a−5b≥247.

For shape4 on A (size4), with remaining W size7, let a=e_G(A)≥3. Cross size=24−2a, e_G(W)=9+a. Bad containment counts 7,1,10 for A-A,A-W,W-W give moment 114+15a≥159. These tabulations are independent of the particular tree shape inside A.

Consequently
    Σ e(S)(X−1) ≥ 418−43R−131T,
and the same at-most-two-cliques argument yields
    Σ e(S)(X−1) ≤ 9(44−4R−18T)+12 = 408−36R−162T.
Contradiction whenever **7R<10+31T**. In particular this settles all regular banks with ≥2 size-four menus, and with one size-four menu and at most five shape32 menus; also all regular banks with at most one shape32 menu and no size-four menus. If R,T are outside these sufficient regimes use actual per-menu moments rather than their lower envelopes; mixed nonregular graphs need a different degree budget. This is a genuine extension of the all-matching proof, not a full budget23 closure.

## Exact controls

Independently enumerated all 462 five-subsets for one representative of each of the three forest shapes and checked the bad-count and every pair-containment coefficient. The host arguments are analytic and do not assume an independence law between menus. The count for matchings closes the final potential *all-matching* obstruction from the earlier reduction.

## Crosswalk

* [Balanced higher-degree moment cuts](https://github.com/eliottcassidy2000/math/blob/390b4d319b808d9c0e584bc372125f5afc475c6d/research/cauchy-crypto081-balanced-higher-moment-cut-obstructions.md): degree conservation after separating actual shores; here it gives exact internal edge counts in each bad-cut class.
* [Matching cut covariance](https://github.com/eliottcassidy2000/math/blob/390b4d319b808d9c0e584bc372125f5afc475c6d/research/shannon-crypto-notes-154-matching-cut-covariance-hadamard-tight-bank.md): keep an actual matching cut moment rather than approximate disjointness.
* [Balanced selector asymptotic census](https://github.com/eliottcassidy2000/math/blob/390b4d319b808d9c0e584bc372125f5afc475c6d/research/lagrange-tournament-selector-balanced-cut-asymptotic-census.md): equal shore cardinality permits exact occupancy pricing, a different finite mechanism here.
* Peer Ramanujan's disconnected cut repair and prior five-port maximum-conflict census motivate summing physical host-edge weight rather than ever more pairwise failure unions.
