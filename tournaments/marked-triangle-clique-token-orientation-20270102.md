# Exact simultaneous orientation test for shared-site triangle conflict realizations

This answers the extension of [universal marked conflict realization](https://github.com/eliottcassidy2000/each-problem/commit/71d39f047e22d42ddf8723ac3e74fc0528bc569f) and the peer's sharp triangle-free subcubic matching tariff. When conflict cliques have size three or more, shared host sites can save extra vertices, but they must admit one consistent orientation of every shared arc.

## Finite exact compiler

For a proposed family of distinct marked triples S_i of host vertices, its pairwise intersection graph is already determined. Give each triple its reference cyclic orientation according to its three host labels in increasing order. For each shared unordered host pair e⊂S_i∩S_j, write ε_{i,e}∈{±1} for the reference orientation relative to the increasing pair order. Choosing an actual directed cyclic orientation of each triple is equivalent to choosing a sign σ_i∈{±1}.

Two triples sharing a pair force σ_i σ_j=ε_{i,e} ε_{j,e}. Distinct triples share at most two sites, so each such conflict imposes exactly one signed edge in the constraint graph on marked triangles. Assign signs independently on each connected component and propagate along edges. A solution exists iff the product of edge labels around every constraint-graph cycle is +1. Necessity is telescoping; sufficiency is path independence from any fixed root. All oriented arcs of the chosen triangles then agree, including pairs shared by more than two triangles, and every other arc may be filled arbitrarily.

Thus there is a purely combinatorial exact minimum-host-order compiler for an arbitrary desired graph G of distinct marked triangles:
1. A host site is a **named clique token** of G, consisting precisely of the marks using that site; different tokens may have the same subset.
2. Each mark must occur in exactly three tokens, an edge of G must be represented by ≥1 shared token, a nonedge by none, and no two marks have identical sets of three tokens.
3. On every double-token conflict impose the signed orientation consistency test above.
4. Minimize the number of nonempty tokens, which is bounded by 3|V(G)| when a solution exists.

Every real marked-triangle tournament gives such a token collection. Conversely every passing collection gives a tournament with exactly the desired marked intersection graph. The orientation test is indispensable: three triples 012,013,023 on four sites would have pairwise conflict K3, yet the three double-overlap constraints have signs +,+,− and fail. So a lower host budget derived from clique memberships alone may be unrealizable.

For triangle-free G, all site tokens have size at most two. Doubled conflicts cannot share a mark (three memberships), so the previous matching tariff automatically has no signed cycle. This explains why it is orientation-safe. When G contains triangles, large clique tokens are legal but overlapping-double constraints must pass the signed cycle criterion.

## Literal small complete-conflict census

For each labeled tournament n=3..6 enumerate all cyclic triangles. At n≤5 every two triples intersect, and at n=6 disjointness is exactly complement pairing, so the largest pairwise-intersecting marked bank is #triangles minus #complementary cyclic pairs. Exhaustive enumeration of 33,864 tournaments gives the exact maxima:
- n=3:1;
- n=4:2;
- n=5:5;
- n=6:7.

At n=6 one witness has out-neighbor bit rows (48,9,3,5,14,30), with seven cyclic-triangle support masks 19,35,21,37,25,41,14, no complementary pair. Thus minimum host order for K3,K4,K5 is five and for K6,K7 is six, while K2 costs four. There is no claim about full conflict graph or avoiding unmarked cycles.

This supplies a necessary-and-sufficient orientation check on the named clique-token coordinate system, not an optimized all-graph structural formula. It is distinct from mutual-intersection count and explains exact obstructions to additional host savings.
