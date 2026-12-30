# S492: summed-neighbor and deficit pressure cannot have a strict cycle

2026-12-30. Read the [actual S492 source](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc_n14_n18_tournament_pingpong_s492.py), particularly nearest_sum, k_relief_metrics and deficit_relief_metrics. S492 proposed searching perturbations for a nontrivial k2 or deficit SCC. **Neither can occur.** The kth order-statistic-only deletion observer is different from the actual source's sum of the first k distances; the former does admit genuine cycles as peers found.

## Exact cutoff representation

Fix n≥k+2 labeled vertices with any finite symmetric real dissimilarities d_ij. Let f be any nondecreasing scalar function, identical for all vertices. At i take the sum of f of its k smallest incident distances, counting ties with multiplicity. Denote the (k+1)st distance by a_i and c_i=f(a_i). Deleting j raises the sum by exactly
    R_i(j) = max(0, c_i−f(d_ij)).
Proof: if deletion is within the first k entries, its replacement is precisely the (k+1)st entry; otherwise no change. Boundary ties cause zero difference independently of ordering.

For a pair i,j set x=f(d_ij). Its strict pressure orientation j→i iff R_i(j)>R_j(i) is equivalent to
    c_i>c_j and x<c_i.
Both directions follow because max(0,c−x) is nondecreasing in c, strictly increasing after x. Hence every strict arc increases the single scalar c_i. This proves acyclicity, zero directed triangles and singleton SCCs for ALL k and ALL symmetric dissimilarities (including collisions). At most k strict arcs enter each vertex because x<c_i implies the deleted point lies among at most k strictly smaller incident distances.

### Literal S492 consequences

The function nearest_sum uses f(d)=d. It is a scalar cutoff DAG for k=1,2 and every k, not just the selected 46 initial samples. The threshold-deficit score uses sum max(0,threshold−d) on the first two distances, and the code defines relief as original deficit minus post-deletion deficit. This is exactly the same formula for the nondecreasing f(d)=min(d,threshold), since the constant 2·threshold cancels. Its scalar potential is min(a_i,threshold), giving another universal DAG.

For an explicit difference from the kth-only observer, take circular positions (0,2,5,8)/15. The second-distance-only deletion relief can cycle on this four-point founder, as the peer computation observed; summed second-neighbor relief does not cycle, because its cutoff is the third distance, not the difference of second and third values. Thus the first-neighbor forest result is not contradicted; there are two distinct definitions and only one matches the actual archived code.

### A genuine search direction

Nonnegative additive mixtures of order-statistic sums with *different k* produce weighted sums of clipped cutoff differences; they need not be controlled by one scalar potential if the cutoffs change order. Different per-vertex functions, independently chosen threshold radii, and second-distance-only deletion all likewise lie outside the theorem. Do not spend computation on finding strict SCCs under the two literal S492 gauges.

The result is exact for arbitrary n, including the actual n=14 and n=18 shapes. It does not certify that a stationary runner becomes lonely, nor that all other pressure variants are DAGs.

Cross-index: [S490 single-nearest forest](https://github.com/eliottcassidy2000/each-problem/commit/4fcfea35ceeaa9c9b72bdc292147a7b242b5e912) follows as k=1, with stronger forest structure; [S491 peel width and random component law](https://github.com/eliottcassidy2000/each-problem/commit/455ea41b44662a980ccde1b0965275c79b89b65f) gives meaningful statistics beyond SCC; [S471 Euclidean switchboard universality](https://github.com/eliottcassidy2000/each-problem/commit/4a3edacbdde0e610a579cfd081c380c87c27b596) shows exactly why the specific gauge, not mere metric geometry, determines the loss of cyclic structure.
