# Mixed-apex quadratic residual: the whole 108 comes from a single weighted endpoint load

Following [mixed-apex polynomial](https://github.com/eliottcassidy2000/each-problem/commit/773d627de73c59b3e5124decfc468c7c1a306f1f) and [uniform split-port proof](https://github.com/eliottcassidy2000/each-problem/commit/cec9770327f1ce363b09e1f7272acabafb9a6434). The original order-15 quotient has steps {3,8,9,10,11,13,14}; compare residual bases deleting {0,1} (A) and {0,5} (B), after consuming both marked internal triangles. Each residual contains 13 full triples. All calculations below use actual port pairs, not abstract independent matching events.

The port graph G has one left p_i and two right vertices o_i^1,o_i^2 per module. Internal edge p_i→o_i^1, and when i→j in quotient both p_i→o_j^1,o_j^2. This is invariant under the allowed local relabelling, since the distinguished p has exactly one out-neighbor both in a transitive middle chart and cyclic chart. Each new triangle uses one apex and one G edge. With q transitive apex copies sharing the neighborhood there are no triangles using two apex vertices, hence k new triangles contribute (q)_k m_k(G_remaining), where m_k counts unordered disjoint edge matchings.

For any bipartite simple G, m2=binom(E,2)−sum_v binom(deg(v),2).
Also m3=binom(E,3)−(E−2)S+sum_{uv∈E} binom(deg(u)+deg(v)−2,2)−sum_v binom(deg(v),3), S=sum_v binom(deg(v),2). This is inclusion-exclusion for independent triples in the line graph. The third term counts wedges of that graph and the final term its triangles (three original edges touching one vertex; the bipartite assumption excludes a genuine triangle). Thus degrees alone give m2, whereas m3 naturally includes a joint degree-product read. For arbitrary residual loads r_i and uniform remaining vertex sets, exact average m_k is the sum over full port matchings M of prod_i (r_i)_(c_i)/(3)_(c_i), where c_i is number of its endpoints in module i. This retains the named occupancy pattern; it does not replace it by total load or one load-square moment.

## Direct two-port avoidance formula

For each unordered disjoint matching of two port edges, let c_i count its four endpoint vertices in module i. A residual external triangle with base support {i,j,k} has exactly (3−c_i)(3−c_j)(3−c_k) lifts disjoint from the matching. Sum over the old base triangles. Writing T for their number, r_i for their vertex-incidence count and h_ij for their edge-incidence count, expansion gives

27T − 9 sum_i r_i c_i + 3 sum_(i<j) h_ij c_i c_j − sum_(base triangles ijk)c_i c_j c_k.

Sum this expression over the 12,690 actual disjoint two-port matchings of each residual base. The four terms are exactly:

| term | A delete0,1 | B delete0,5 |
|---|---:|---:|
| constant | 29808810 | 29808810 |
| vertex load | −9172764 | −9172872 |
| edge load | 722457 | 722457 |
| triangle load | −13572 | −13572 |
| total | 21344931 | 21344823 |

Thus *all* of B−A=−108 comes from the weighted VERTEX load, not the second or third overlap term. The total count of each endpoint multiplicity pattern also ties: (2,2):78; (1,1,2):3954; (1,3):78; (1,1,1,1):8580. So even the load partition misses the defect unless one keeps which base vertices carry it.

There is an even smaller gradient read for the only differing term:
sum_matchings sum_i r_i c_i =
sum_{uv∈E} (r_module(u)+r_module(v)) [E+1−deg(u)−deg(v)].
Indeed an edge has exactly E+1−deg(u)−deg(v) disjoint partner edges; summing the load of each edge over partner choices counts each endpoint contribution once. There are E=169 edges on both residual boards. Left degree is 1+2*outdegree(i), and the two right degrees are indegree(i)+1 and indegree(i). The gradient reads 1,019,196 and 1,019,208, difference 12, which explains the −108 directly from named old triangle avoidance. In the orientation B−A this is the quadratic coefficient −108·q(q−1) of the fifth packing gap, or −1620·q(q−1) in the fifth-triangle trace term. This supplements, not replaces, the previous proof that the other apex powers cancel.

Replay: enumerate 169 port edges using actual quotient arcs; enumerate unordered pairs with distinct left and right endpoints. For each pair expand its old-triangle avoidance count as above, and independently multiply the three (3−c) factors over each directed triangle. The totals agree exactly. No probability approximation or unresolved full trace claim.

Archive roots: [physical onset of disjoint pairs](https://github.com/eliottcassidy2000/math/commit/b66eb408775ab49f6558e8fd25e759adc8978a81), [path reversal degree drop](https://github.com/eliottcassidy2000/math/commit/5687d76c1c1fe69e7ba217917d737937df668203), [source padding](https://github.com/eliottcassidy2000/math/commit/f222bb745fc93a3a421032c3a88b43aeed984e76). The higher matching counts are available via the same named port graph but not from an unmarked scalar load-square alone.
