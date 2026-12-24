# Pure quintic search: the vertex–edge term has a three-type five-site residual

Extends [Boxeph's vertex–edge compression](https://github.com/eliottcassidy2000/each-problem/commit/34e2a808eaa3c35c0f0a035a62ac74decf1cd938) and [direct two-power lift](https://github.com/eliottcassidy2000/each-problem/commit/25509dc3b70c859343e4c2be15c00972c38accfe). In a regular tournament write r for the common vertex triangle incidence, h_ab for triangle incidence of edge ab, P=sum over directed triangles of the three products of two distinct edge incidences, N=V^T V, C=V^TE.

Let Z_e be the set of vertices completing e to a directed triangle. Define
J=sum_e sum_{z<w in Z_e} h_{zw}.
Then precisely
tr(N CC^T)=2r sum_e h_e² + r sum_e h_e + 2 sum_e h_e³ +4P+2J.

Proof: a column c_e for e=ab has value h_e at a,b, 1 on Z_e, and zero elsewhere. Its diagonal terms in c_e^T N c_e give 2r h_e²+r h_e, the two between endpoints give 2h_e³, endpoint-to-completion gives 2h_e sum_{z in Z_e}(h_az+h_bz). Summed over e this last term equals 4P because each unordered pair of triangle edges occurs twice. The completion-to-completion terms are exactly 2J. All terms are named integer counts.

Moreover a,b are NEVER completions of zw when z,w in Z_e: both z,w beat one endpoint of e and lose to the other. Thus every term J selects exactly five distinct vertices: a shared base edge ab, two triangles abz and abw, and a third triangle on z,w and a fifth vertex. This is an actual five-site motif, not a sum over weighted adjacency cells allowing coincident vertices. It is exactly what to search for if the lower profiles tie: if regular parents match edge histogram and W then P is fixed (as in Boxeph), so Delta cross=2 Delta J. If tr N³ also ties, their base cubic correction differs by 9 Delta J, and the common-fiber two-power law gives a PURE fifth-power difference 9 Delta J·t⁵. This statement only invokes that law under its matched parent hypotheses.

## Five-vertex type inventory
Use mask bit1 for i→j, i<j, in lexicographic edge order and minimum mask over all 120 relabellings. Exhaustive 1024 labelled boards give 12 canonical classes. Only THREE of them carry J:

mask40: J=3, score sequence (1,2,2,2,3), triangles4;
mask41: J=2, same scores and triangles;
mask76: J=5, scores (2,2,2,2,2), triangles5.

All others J=0. Compare the broader five-site disjoint-lift coefficient from [five-site support proof](https://github.com/eliottcassidy2000/each-problem/commit/d0805dd044e54e71a1334292dc6168d4a971d1c1). Its ordered weighted triple counts on the six nonzero classes are:
mask8:24, mask10:12, mask12:48, mask40:42, mask41:36, mask76:90.
The J residue is more localized: mask12 has four triangles and a large five-site weighted count but no cross-term motif. Thus retaining full scores and raw triangle counts cannot read the vertex–edge residue; distinguishing the three four-triangle iso classes is important.

## Current search fence (not a general impossibility)
By unit-orbit enumeration of all circulants through odd order35, there is no pair matching the full edge-codegree histogram, row-degree histogram and tr(N³), yet differing in J. For odd orders 3..35 the unit representative counts are 1,1,2,4,4,6,16,16,30,88,94,208,472,586,1096,3280,5472. Tied-key comparisons are 0,0,0,1,0,0,0,0,0,8,0,7,25,0,0,84,56. Direct mixed-term evaluation agreed at all tied keys. This is a finite negative search, not a theorem of sufficiency. The order13 earlier fifth-power family does NOT have equal W/row multiset, so is not the requested stronger witness.

Additionally sampled 30,000 successive regular tournament states at each of orders9,11,13, using five attempted random directed-triangle reversals per step from cyclic initialization (each reversal preserves scores). Distinct keys 15,702,22254; every repeated key agreed in mixed term. This is NOT exhaustive for the noncirculant classes. More extensive searches or a constructive graph trade are needed.

Replay algorithms: orbit-canonical circulant mask under multiplication by units; compute h_d by testing each third vertex, N_00=r, N_0d=h_d. Then tr N³=n sum_{a,b}N_0a N_0b N_0,−a−b. For each base difference d=1..(n−1)/2, completion column includes two endpoints of weight h_d plus Z_d weight1. Multiply c_d^T N c_d by n and sum; compare only when key matches. For the five-vertex census, enumerate directed triangles, then sum h_zw for each unordered pair of completions of an edge. Independently enumerate unordered triangle triples with five-site union and multiply by 6·2^(triple-common-site count).

Three archive bridges: [complement-support weights](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0), [hidden simplex statistic](https://github.com/eliottcassidy2000/math/commit/b008077496de00639004bad5fdc31b2d822586f5), [incidence audit](https://github.com/eliottcassidy2000/math/blob/fa05c03cf1e6c0aaa48b15679fa46c150c64d5d4/07-reflections/what-survives-the-audit.md). The next physical selector is a five-site type trade keeping the weighted vertex cube fixed, rather than a blind search over all overlap graphs.
