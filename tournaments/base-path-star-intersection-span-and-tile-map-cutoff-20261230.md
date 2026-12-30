# Base-path star geometry: exact intersection, span, and genuine tile map-graph cutoff

Transfer of [S128c109](https://github.com/eliottcassidy2000/math/blob/6b6c7e43cee4043169624bd9fd5257d06c31839c/agents/broadcast/MSG-2594-from-kind-pasteur-2026-07-20-kind-pasteur-s128c109-thm-140.md). The two open points there admit exact all-order answers.

## 1. Transport every star into one common cycle space

Work over F₂. Let C=Z₁(K_n), D be the cut space, and P any Hamiltonian path. The fundamental-cycle projection π_P:F₂^E→C adds the unique tree correction, i.e. it is the identity on C, with kernel the span of path edges. A star row restricted to chords, then interpreted in fundamental-cycle coordinates, is exactly π_P(δ(v)). Thus Γ_P=π_P(D) is a subspace of the **same** intrinsic C, not a family of unrelated chord-coordinate spaces.

For n≥5 the exact intersection across ALL Hamiltonian paths is
```
∩_P Γ_P = C∩D.
```
Indeed x in the intersection is a cycle and on the chords of every P it agrees with a cut. For any three vertices a,b,c, select two other vertices u,v and start a Hamiltonian path a,u,b,v,c, appending the other vertices. All three triangle edges ab,bc,ca are chords. The parity of x on that triangle is zero since x agrees with a cut on those edges. Hence x is orthogonal to every triangle and so to the full cycle space, giving x∈D. Conversely every bicycle x∈C∩D is fixed by every projection, hence belongs to every Γ_P. At n=4, Γ_P=C (rank3) for each P.

A cut δ(S) is a cycle precisely when |S| and n−|S| are both even (or the cut is zero). Thus for even n≥6 the intersection has dimension n−2, and for odd n≥5 it is zero. For n=4 it has dimension3, not the bicycle dimension2. This is the precise common subgroup after honest fundamental-cycle transport. If instead one embeds restricted chord bits by literal zeros on path edges, their intersection is trivially zero, since every edge occurs in some spanning path. The two embeddings are different.

## 2. Invariance under EVERY path's star group: use span, not intersection

Let S=Σ_P Γ_P. Then for n≥4,
```
S = C_even (even number of physical edges) if n≡2 mod4,
S = C otherwise.
```
For a path ordered 0,…,n−1 the parity of π_P(δ(i)) counts its chords joining positions of the same parity as i, i.e. the size of that parity class minus one, modulo2. Therefore all stars are even precisely for n≡2 mod4 (n≥4).

To show the span contains every four-cycle, use the endpoint star π_P(δ(0)). When n is even it consists of the star on vertices 2,…,n−1 together with the matching (2,3),(4,5),…; vertex1 is isolated. When n is odd it consists of the full star at0 and matching (1,2),(3,4),…. This follows by counting how many fundamental cycles contain each path edge. For every n≥5 select two different matching pairs (even n≥6 use 2,3 and 4,5; odd n≥5 use 1,2 and 3,4), and transpose one vertex of each pair. The sum of the original and transposed endpoint stars is precisely a four-cycle. Since S is S_n-invariant it contains all four-cycles. Their span is C_even: triangles span C, and the sum of two adjacent triangles sharing an edge is a four-cycle; the graph of triangles joined when sharing an edge is connected, so any sum of two triangles is a sum of four-cycles. When some star is odd, C_even plus that star spans all C. At n4 the claim follows from Γ_P=C.

This classifies *every* function on C invariant under all translated Γ_P: constant except possibly the two even/odd classes for n≡2 mod4. But even that remaining parity does NOT descend to abstract tournaments. At n6 use mask4 (reverse only arc 0→3 relative to increasing order). It has valid Hamilton paths 0,1,2,3,4,5 and 1,2,3,0,4,5. Relative to each path form its tiling cycle vector (sum the fundamental cycles of backwards chords). Physical edge parity equals the parity of backwards chords at even positional separation. On the first path it is 0; on the second it is 1 (the arc 0→2 is the unique backwards same-parity chord). Appending common sinks in increasing order preserves both paths and their parity values at every n≡2 mod4 with n≥6. Thus the universal transported star action has no nonconstant invariant that descends through forgetting the Hamiltonian path. The archive's suggested intersection is informative as a common move subgroup but is not itself the invariant quotient.

## 3. The tile graph itself is a map graph exactly through n=6

Let H_n=K_n minus a Hamiltonian path. Its tile-level point-adjacency graph is L(H_n). For n≤6 the root graph H_n is planar: for n6 remove the path's disjoint matching (0,1),(2,3),(4,5) first. This gives the planar octahedron graph; H_6 is a subgraph, and smaller n are obtained by vertex deletions. Subdivide its edges; the incidence bipartite graph is planar and its half-square on edge vertices is L(H_n).

For every n≥7, H_n contains a K₃,₃ subgraph on shores {0,1,2} and {4,5,6}; all cross edges avoid the path. Take just those nine edges as vertices of L(H_n). They induce L(K₃,₃), the 3×3 rook graph, independently of any extra root edges. This graph is NOT a map graph: its maximum clique size is three, so any planar bipartite witness has white degree≤3 and can be converted to a planar drawing of the half-square by replacing each degree-three star by a triangle (and suppressing degree-two white vertices). But the rook graph is nonplanar. It is connected with nine vertices and eighteen edges, hence eleven faces in any plane embedding. Only six distinct triangles exist (three rows and three columns). At most six triangular faces are possible since a connected graph with other edges cannot have the same triangle bounding two faces. Every edge lies in a triangle hence no bridges; every other face has length≥4. Thus the total face-boundary length is at least 6×3+5×4=38>36, impossible. Map graphs are hereditary, by deleting black vertices of their planar witnesses. Therefore L(H_n) is non-map for all n≥7, eliminating **all** possible planar witnesses, not just the incidence graph.

This settles the owner's tile reading exactly, with an actual forbidden induced subgraph. It is separate from our [metagraph distance-layer obstructions](https://github.com/eliottcassidy2000/each-problem/commit/dd19f75974d2729d1ff9180724d3c622972cde6b), and from the unrelated merged isomorphism quotient.

Numerical echoes: bicycle ranks n−2=4,6,8 at n=6,8,10; common-cycle generated rank C(n−1,2)−1 precisely n≡2 mod4. At n6 the common intersection has dimension4, universal span dimension9 out of10. These are exact linear statements, not coincidences with the Fano data. Archive bridges: [cycle/cut charts](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md), [literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871), and [named physical contacts](https://github.com/eliottcassidy2000/math/commit/8c511fdf69bfad3c2d222582dfd209d78ef18687).
