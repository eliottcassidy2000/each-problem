# A port-capacity graft beyond a clean two-ball

**Target.** For [Erdős #600](https://www.erdosproblems.com/600), write F_j(n) for the maximum edge count of an n-vertex graph in which every edge lies in between 1 and j triangles. The first adjacent difference F₂(n)−F₁(n), equivalently e(n,3)−e(n,2), is asked to diverge. This note gives same-order inequalities, not a proof of divergence.

**Atlas intake.** The [neighborhood graft](same-order-neighborhood-graft.md) deletes a donor pair if a donor endpoint is within distance two of the recipient. The [witness–spoke capacity card](unique-witness-capacity.md) says that one such contact can be spent without deleting anything. Combine them: in a cap-one donor the link is a matching, so touching one old spoke need not invalidate an entire donated triangle. This is not the three-join progression construction and does not use an oriented host.

## Exact optimum for the one-port graft

Let G have every edge in exactly one triangle. Choose nonadjacent u,v. Write A=N(u), B=N(v). The induced link of u on A is a perfect matching (each vertex has its unique mate in its triangle through u). Discard its pairs meeting B; exactly |A∩B| pairs are discarded, because two common neighbors cannot be joined by an edge, or that edge has two witnesses u and v. Work on the remaining pairs xy. A candidate x has k_x=|N(x)∩B| old witnesses of a proposed new edge vx. Restrict the graft to endpoints with k_x≤1, and do not delete anything old.

Let m₀ be the number of remaining pairs having witness counts (0,0). For each z∈B give it value w_z equal to the largest of:
- 2 if a pair (0,1) has unique witness z on its one-witness endpoint;
- 1 if some eligible one-witness endpoint has witness z;
- 0 if there is no such endpoint.

Then **the exact optimum of this restricted graft is**
     
    2 m₀ + Σ_{z∈B} w_z .
     
Neither the rooted graph nor the bound requires the original graph to be tripartite.

**Proof.** An old edge vz can gain at most one page, so z can support at most one chosen endpoint. A zero-witness endpoint must come with its donor mate; if its mate is not eligible, it cannot be used. In a (0,1) pair, choosing the mate with witness z permits adding both for free at that one old spoke. A pair with two one-witness endpoints has distinct witnesses, since a common witness would create a second old triangle on xy. Its two endpoints can be chosen independently under the per-spoke limit. This accounts for all allowed endpoints and proves the upper bound. For attainment choose both vertices of each (0,0) pair and one best option per spoke z. Every option charges only that spoke. Choices on a (1,1) pair are compatible, and no other pair can be chosen by two different spokes. Every new edge sees at most its mate plus its one old witness, and every old edge not incident to v gains at most the triangle through v. This proves the exact bound. Endpoints with two old witnesses are outside this formula, not asserted to be useless.

**A connected distance-three witness where the clean bound gives nothing.** For i=1,…,k take distinct x_i,y_i,z_i,w_i,t_i and make the only triangles u x_i y_i, v z_i w_i, x_i z_i t_i, with exactly the edges from that list. All edges have one page. Every donor pair hits the two-ball of v because x_i sees z_i. Consequently the clean two-ball algorithm deletes every pair. But witnesses z_i are all distinct and k(x_i)=1,k(y_i)=0, so the same-order graft adds all **2k** donor edges. The witness is a control for the method, not an extremal graph.

A bounded-gap sequence of cap-one extremizers must now have, for each nonadjacent u,v, a bounded number of zero-zero donor pairs *and* a bounded number of different usable unique recipient spokes. This is sharper than requiring every high-degree donor link to meet every recipient's two-ball. It does not force a contradiction when all positive cross-codegrees are large or when the admissible contacts are concentrated.

## A separate cheap overwrite forces a near-regularity barrier

Let u have degree Δ and let v have degree δ (maximum and minimum degrees). Remove every triangle through v, deleting all three edges of each. This preserves all other triangles because each edge is in exactly one. The cost is 3δ/2, and v becomes isolated. In G−v the matching of the donor u is unchanged if u was nonadjacent to v: no link edge between two neighbors of u can also belong to a triangle with v. If u was adjacent to v, exactly one link pair (the pair in the triangle uvw) is lost. Now clone the remaining matching onto the isolated v; the only extra pages are one per old donor link edge. This yields
     
    F₂(n)−F₁(n) ≥ Δ−3δ/2−2
     
for every cap-one extremizer (the −2 disappears at a nonadjacent maximum/minimum pair). Thus on a bounded-gap subsequence such an extremizer must have minimum degree at least (2/3)Δ−O(1), simultaneously with the spoke bottleneck above. This is a necessary structural test, not an assumption that degree regularity will produce a graft.

## Replay and next unresolved step

Enumerate each subset of the designated k≤1 donor endpoints, add its recipient edges, and test every remaining edge's actual triangle count. This independently checked the port formula on 1,808 choices of (host,u,v) across the three-triangle family k=1,…,4 and the cyclic progression cap-one hosts with offsets {0,1} in groups of sizes 5,7,9. The two inequalities are proved without any finite cutoff. Next proof task: either force a large usable-spoke support in near-regular extremizers, or allow bounded deletions and two-witness endpoints to get past that bottleneck. Neither adjacent-gap divergence nor the ratio claim is settled.
