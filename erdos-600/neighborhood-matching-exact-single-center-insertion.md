# A single-center insertion is exactly a boundary-constrained induced matching

A [live-slot donor](https://github.com/eliottcassidy2000/math/blob/7cb640dc4f978d8d4bc56135d49fad584de98fdd/research/erdos600_exact_local_clone_matching_with_live_slots_20261214.md) insists that each chosen new neighbor bring along its partner from a second link. Removing the donor constraint gives an exact larger host, and its genuinely hard part is already present even when the old center is isolated.

Fix a vertex v of a cap-one graph G: every old edge has exactly one triangular page. Put B=N_G(v). For a vertex x outside B∪{v}, set S(x)=N_G(x)∩B. Permit only inserting edges from v. The exact maximum number of legal inserts at cap two is obtained as follows:

1. Discard x with |S(x)|≥3. For selected vertices with |S(x)|=2, require that they be isolated in the induced subgraph on the selected vertices.
2. All selected slots S(x) must be pairwise disjoint.
3. After attachment to B, every selected vertex has degree one or two inside the resulting link. Equivalently among selected vertices, |S(x)|=1 vertices permit degree zero or one, and |S(x)|=0 vertices require degree one or two.

This follows because B starts as a perfect matching, every newly formed triangle contains v, and an old edge not meeting v can gain at most that one page. In particular if no single insertion is legal at v, then no S(x) has size one or two. Only zero-slot candidates remain, and the exact optimizer is the largest subset of G[V\N[v]] inducing a disjoint union of paths of at least two vertices and cycles.

## Quantitative certificate from triangle pages

In any induced subgraph Q of a cap-one graph, the induced subgraph on the neighbors of a vertex is a partial matching. Hence a greedy induced matching gains at least 2 ceil(e(Q)/(2D²)) spokes at v when Q lies in its zero-slot candidates and D=Δ(Q)≥1: choosing xy removes at most 2D vertices in N_Q[x]∪N_Q[y], since x,y are adjacent, and thereby at most 2D² edges. The matching endpoints form an induced disjoint union of edges. A better density-based route uses the bounded-degree-2 optimizer above; this lower bound is just an elementary certificate.

## A cap-one host already encodes hard independent selection

There is a sharper exact obstruction to trying to replace all single-center repairs by a matching on old slots. Given a triangle-free graph R, replace each edge xy by the triangle {x,y,z_xy}, keeping all original edges and using a private vertex z_xy for each edge. The resulting graph is cap one. Add an isolated center v. Suppose only a named set of candidate inserts is allowed, consisting of all original vertices and one designated private attachment per original vertex, as follows: for each x add a private triangle {x,a_x,b_x} and allow x,a_x (but not b_x) as candidates. Do not allow the z_xy as candidates. All candidates have zero slots.

For a subset X of original vertices, select both x and a_x for every x∈X and no others. The chosen induced link has each a_x of degree one and each x of degree 1+d_R[X](x). Thus paired insertion is legal exactly when Δ(R[X])≤1. This is an exact representation of the maximum induced degree-one-subgraph problem for triangle-free R, not a hardness claim about the unpaired optimizer. Even though the old candidate slots are empty, the backbone R controls the simultaneous operation. The [remote matching construction](https://github.com/eliottcassidy2000/math/blob/2428948b41c13bf572a1641b7934eda7756ce418/research/erdos600_remote_triangle_matching_batched_same_order_gain_20261214.md) avoids this by preselecting donor edges and explicitly charging conflicts.

The high-degree target for Erdős #600 remains finding a growing same-order gain in actual cap-one extremizers, not merely exhibiting a large menu of individual nonremote candidates.
