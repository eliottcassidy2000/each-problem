# S504 audit: strict nearest-deletion pressure is a path forest, not a nearly reduced DAG

Source [S504 actual code](https://github.com/eliottcassidy2000/math/blob/5f8768621ee47cf49a70b9e5bba8e5f7b47fa438/04-computation/lrc_pressure_private_overlap_s504.py), [S500 pressure arcs](https://github.com/eliottcassidy2000/math/blob/5f8768621ee47cf49a70b9e5bba8e5f7b47fa438/04-computation/lrc_pressure_dag_audit_s500.py), [sample output](https://github.com/eliottcassidy2000/math/blob/5f8768621ee47cf49a70b9e5bba8e5f7b47fa438/05-knowledge/results/lrc_pressure_private_overlap_s504.out), and [HYP-1968](https://github.com/eliottcassidy2000/math/blob/5f8768621ee47cf49a70b9e5bba8e5f7b47fa438/05-knowledge/hypotheses/HYP-1968-lrc-pressure-sink-private-overlap.md). The previous [S490 acyclicity proof](https://github.com/eliottcassidy2000/each-problem/commit/4fcfea35ceeaa9c9b72bdc292147a7b242b5e912) gives the general symmetric-distance forest. Here we use the actual circular geometry and independently replay the misleading reduction percentages.

## Exact structure

For each point i let R_i(j) be the increase in its nearest-neighbor distance on deleting another point j. Draw j→i iff R_i(j)>R_j(i), ties omitted. We assume at least three named points, so the deletion distances exist. No assumptions on rational phases or distinct positions are needed for the following claims.

1. Every vertex has indegree at most one: R_i(j)>0 implies j is its uniquely nearest point, and there can be only one such j. The graph is acyclic: a directed cycle of length ≥3 would force the distance to the incoming predecessor to be strictly smaller than the distance to the outgoing successor at each vertex, an impossible cyclic strict chain. Two-cycles are excluded by definition. Consequently every underlying component is a tree and **every pressure edge is already transitively reduced**. A transitive redundant edge would give a second incoming edge at the final vertex.
2. On a circle every coincident point is isolated in this strict graph. A point outside a coincident group cannot have a uniquely nearest member of that group; a point inside a group of at least three has zero deletion relief from every other point; for a group of exactly two, the only positive relief is between the twins and their reliefs are identical, so neither arc occurs. Every remaining edge links two singleton positions consecutive in the cyclic order of distinct occupied locations. Indeed the unique closest point must be one of the first occupied positions clockwise or counterclockwise. The underlying graph is therefore a subgraph of the cyclic contact graph, with no undirected cycle by (1). Every nontrivial component is a **path**, oriented away from its unique indegree-zero root. It has at most two sinks, the path endpoints other than a root endpoint. Isolated points are ignored by the archive's source/sink code.
3. There is an exact local edge rule for distinct positions, in terms of circular gaps. An edge can occur only between adjacent points. If i is the unique nearest of j but not conversely, i→j is present. For a mutual unique-nearest pair a,b, let g be their clockwise gap and L,R the immediately exterior counterclockwise and clockwise gaps respectively. The deletion reliefs are min(L,g+R)−g and min(R,g+L)−g. Their comparison has exactly the sign of L−R: if L<R, then min(L,g+R)=L and min(R,g+L)>L, and symmetrically for R<L. Thus the pressure edge points from the smaller exterior gap to the larger exterior gap, and ties disappear. The formula for n=3 remains valid: the exterior gaps lead to the same third point in the two directions. Nearest decisions themselves use the smaller adjacent gap; no nonadjacent matrix entry is necessary.

Thus the true transitive-reduction retention among nonempty pressure graphs is exactly 100%, and the whole pressure object can be reconstructed in O(n log n) from sorted circular phases, rather than an O(n²) distance bank followed by repeated reachability.

## Why the archive reported 97–99.8%

In S504 summarize_case, the ratio averaged over all samples is
```
Fraction(row.transitive_reduction_arcs, row.arcs) if row.arcs else Fraction(0)
```
which assigns zero, not one or missing, to a graph having no pressure arcs. The computed percentages therefore measure the fraction of sampled graphs that are **nonempty**. No actual edge is redundant.

We reconstructed the exact rational time banks for all five hard rows using the S470 candidate_times/S490 bounded_times rules: all endpoints for n=14, stride max(1,floor(number of distinct endpoints/36)) up to 40 retained endpoints for n=18, actual safe gap midpoints and endpoints, and 0,1/n,1/(2n),1/2 (plus the reported safe witness, already present). Then directly evaluated deletion relief using common integer time denominator 2n lcm(speeds), avoiding floating time comparisons. Sample totals reproduce the archived 4,284 exactly.

|Row|Samples|Empty graphs|Exact empty times|Total strict arcs|
|---|---:|---:|---|---:|
|n14-d7|1,177|5|0,1/14,1/28,1/2,13/14|7,102|
|n14-d14|2,349|5|0,1/14,1/28,1/2,13/14|14,262|
|n18-d3|100|3|0,1/18,1/2|746|
|n18-d9|233|4|0,1/18,1/36,1/2|1,715|
|n18-d18|425|4|0,1/18,1/36,1/2|3,140|

Every pressure indegree was checked ≤1. The reported percentages are exactly 1172/1177,2344/2349,97/100,229/233,421/425, rounded. All 26,965 actual directed edges are retained; the 21 empty samples explain every apparent reduction loss. They also explain 21 of the 40 archived sink/interval misses because source_sink_speeds explicitly excludes inactive vertices. Among nonempty samples the exact reported sink/interval hit is therefore 4244/4263, with 19 genuine misses rather than 40. Broken down by row the remaining misses are 6,12,1,0,0. The source/private and sink/private overlaps are not claimed to identify actual endpoint-core protectors.

## Structural consequences and archive bridges

- [S491 nearest deletion forest and hook lengths](https://github.com/eliottcassidy2000/each-problem/commit/455ea41b44662a980ccde1b0965275c79b89b65f): in actual circular geometry the abstract forest collapses to path components, so a component's rooted linear extension count is the binomial interleaving of its two arms, not a general branching tree. If the two arm lengths are a,b, the count is binom(a+b,a), times intercomponent multinomial on disjoint components; singleton factors equal 1.
- [S503 weighted cover girth](https://github.com/eliottcassidy2000/each-problem/commit/c3f84b9eb961b08f380a32c4e349ea178e9dbf1f): physical endpoint protection carries absolute arc winding, which the local nearest-gap path forest cannot realize if a full cover were present.
- [S502b all-scale alignment](https://github.com/eliottcassidy2000/each-problem/commit/2111a42b500976ce518ea27dd25880fd4e28e744): the coincidence/antipodal walls remain a separate phase clock. Empty pressure can occur at nonempty safe or forbidden phases, and the empty-graph sampling convention needs independent treatment.

In particular a proof of Lonely Runner cannot come from observing the universal acyclicity of this particular pressure gauge. One must prove an additional physical endpoint realization property (and it is not implied by the high sink overlap), or use a genuinely different cyclic register. The precise local path decomposition can make that missing information easier to isolate. No unrestricted LRC result.
