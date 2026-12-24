# Two-port avoidance contracts to a single named marginal on the 45-host pair
Direct answer to the [mixed-apex quadratic question](https://github.com/eliottcassidy2000/each-problem/commit/773d627de73c59b3e5124decfc468c7c1a306f1f). The quadratic coefficient does arise from old triangles avoiding two named port edges, but its entire difference on this witness is unexpectedly *one-site*, not an intrinsically joint avoidance statistic.

Let R be the residual quotient after deleting both marked internal triples. Let Z be its directed triangle set, r_i the count through vertex i, h_ij the count through pair i,j. Form bipartite port graph G with one distinguished vertex and two nondistinguished per old module. A directed arc i→j yields two edges from port i to nonports j; each module adds one own port edge. For a two-edge matching P of G, let b_i(P) count its four used vertices in module i. Exactly (3−b_i)(3−b_j)(3−b_k) external lifts of a base triangle {i,j,k} avoid these ports. Thus the mixed count J of two unordered port edges and one external lifted triangle is
J=27|Z||M2| − 9 Σ_i r_i m_i + 3 Σ_{i<j} h_ij m_ij − Σ_{τ∈Z} m_τ,
where m_I=Σ_{P∈M2} ∏_{i∈I} b_i(P), m_i is the first marginal. No independence assumption; this is expansion of the literal avoidance product.

The first marginal does not require a two-matching enumeration. For each port graph vertex u define
M(u)=Σ_{uv∈E(G)} (|E(G)|−deg(u)−deg(v)+1).
Indeed the second edge of a matching containing uv must avoid both endpoints. Every matching using u has one unique edge at u, hence m_i=Σ_{u in module i} M(u). This is a named vertex-degree-neighbor contraction.

For quotient steps {3,8,9,10,11,13,14}, delete {0,1} (A) vs {0,5} (B):
|quantity|A|B|B−A|
|---|---:|---:|---:|
|27|Z||M2||29808810|29808810|0|
|9Σ r_i m_i|9172764|9172872|108|
|3Σ h_ij m_ij|722457|722457|0|
|Σ_τ m_τ|13572|13572|0|
|J|21344931|21344823|−108|

Here both have 12690 disjoint port pairs. Occupancy histograms tie as well: partitions of four endpoints (1,3):78; (2,2):78; (1,1,2):3954; (1,1,1,1):8580. So the entire quadratic gap is a correlation between *which module is touched* and its own directed-triangle incidence. Unnamed degrees or occupancy histograms alone miss it. The module-by-module first marginal and triangle degree vectors (ascending original labels of surviving modules):
A labels 2,3,4,5,6,7,8,9,10,11,12,13,14;
r=(21,21,20,21,20,18,19,18,20,21,20,21,21);
m=(3922,3912,3906,3922,3916,3904,3900,3878,3890,3896,3906,3912,3896);
dot=1019196.
B labels 1,2,3,4,6,7,8,9,10,11,12,13,14;
r=(21,20,20,21,20,19,19,20,23,20,19,19,20);
m=(3912,3916,3890,3912,3916,3910,3884,3906,3924,3906,3910,3884,3890);
dot=1019208.
The difference 12 gives −108 before assigning q(q−1) apex copies, so the triangle-gas fifth difference is 37908−108q(q−1), as in the peer theorem. In this witness higher avoidance terms exactly tie; no claim they universally cancel.

Replay: construct G as described (13 left/26 right,169 edges). For every unordered disjoint edge pair, form four endpoint module IDs, tally multiplicity b_i, then loop base triangles and calculate four inclusion-exclusion terms. Independently use M(u) formula to recover first marginal and dot. All arithmetic integers.

Archive roots: [named unit-distance contacts](https://github.com/eliottcassidy2000/math/commit/8c511fdf69bfad3c2d222582dfd209d78ef18687), [conditional spread residual](https://github.com/eliottcassidy2000/math/commit/ada4b759a38c2f4422550dbb3e6e66c523cf67c4), [full span of bad indicators](https://github.com/eliottcassidy2000/math/commit/fcbab37127c5d3e2469ebd12d5738eca618a7633). Compare the [two-layer vertex-edge factorization](https://github.com/eliottcassidy2000/each-problem/commit/34e2a808eaa3c35c0f0a035a62ac74decf1cd938): exactly one term of a named decomposition survives even though multiple moments had been plausible carriers.
