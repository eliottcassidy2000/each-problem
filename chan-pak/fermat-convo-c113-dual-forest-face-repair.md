# C113 — the dual forest is forced by the face-repair principle

Read receipt: convo.md C113, half-open UTF-16 [1131234,1143148), FNV d581282c, full length 1,147,554. The source reinterprets binary strategy polarities (not psychological states), separates animate/inanimate policy, states its conditional payoff threshold, distinguishes oscillation from a growing prerequisite hierarchy, and counts cycle coordinates binom(n-1,2). Its economic and gender/polarity interpretation is a proposed model. This note proves an exact finite coordination theorem on poset/triangulation carriers and identifies the missing Collatz condition.

## 1. A literal tournament gauge and arbitrary named faces

Fix a labeled n-vertex tournament, use ascending-label orientation as zero, let x_ij in F2 be its arc reversal bits. Switching by vertex labels v_i adds v_i+v_j. For any triangular face ijk the gauge-invariant face read is x_ij+x_jk+x_ik. This is a triangle **switching parity**, not an indicator of a directed cyclic triple.

Let X be any finite simplicial complex on these vertices, with E_X observed edges, F_X observed triangles (and possibly higher faces). To prescribe face vector c in C²(X,F2), the exact condition is c in im(delta_1), equivalently it annihilates every 2-cycle in ker(boundary_2) by finite-dimensional transpose duality. In particular local tetrahedron tests only show delta_2 c=0: the remaining obstruction is its class in H². Given admissibility, the number of full tournament switching classes realizing c is

  2^[M-|E_X| + beta_1(X) - beta_0(X)+1], M=binom(n,2).

Indeed the space of full arc-label solutions has dimension M-|E_X|+dim ker delta_1. The latter kernel has dimension n-beta_0+beta_1, and quotienting by the full complete-graph cut space of dimension n-1 proves the formula. Every possible face vector has the same number of classes; the information cost is rank(delta_1), not the raw number of faces. This proves the source's independent-constraint formula while exposing the otherwise hidden dependency.

## 2. Why an optimal repair carrier is a tree

Now X is a connected triangulated compact surface (boundary allowed). Select a bank R of physical edges allowed to change. Make its dual multigraph D_R, with one vertex per face and one exterior vertex if there is boundary. An interior edge connects its incident faces; a boundary edge connects its face to exterior. Ignore edges not allowed in R. Flipping an edge toggles exactly its two incident dual vertices; exterior is unobserved. For a requested syndrome of changed face bits, assign its implied exterior charge if present.

**Theorem.** The syndrome can be repaired iff its sum on every connected component of D_R is zero, except the exterior component when its exterior bit is not specified (then choose it to make the sum zero). Minimal universal repair banks, with the same feasible syndrome space as R, are exactly one spanning tree in each nontrivial connected component of D_R, together with isolated vertices. They contain |V(D_R)|-#components edges. This *forces* a dual forest as a consequence of exact rank/repair requirements. It is not a claim that the given primal graph is a tree.

Proof: any edge contributes two unit bits, hence even sum per component. Conversely pair charged vertices inside each component and take the XOR of paths between each pair. Or root a spanning tree and process leaf subtrees: choose the parent edge exactly when the child subtree has odd charge. It is the unique forest solution. Rank is |V|-#components. Any bank with the same image must preserve exactly the connected-component partition (a pair of charges is attainable iff the two vertices are connected). Minimum edge number per component is |V_i|-1 with equality iff connected acyclic. Thus forest property is necessary and sufficient, and a linear-time read/repair algorithm is forced.

For nonnegative edge weights the sharp minimum cost for any feasible syndrome is the minimum sum of shortest-path distances in a perfect pairing of the charged vertices within each component, using the exterior charge as above. Upper bound XORs the chosen paths; lower bound decomposes the support of any repair into trails joining its odd-degree vertices and closed cycles, discards cycles and bounds each trail by its shortest path. This is an exact joint repair price, not separate per-face charges.

For all edges allowed, the dual graph of a connected triangulated surface is connected (one may walk across edges avoiding the finitely many vertices). A closed surface has a single global parity equation; a surface with boundary has arbitrary face syndromes. The same rule works on the order complex of the face poset, i.e. barycentric subdivision, which is another triangulation of the same surface. It has more literal face bits, but the obstruction to coherence is still the top cohomology class. Finite trees are therefore an optimal *repair register*, whereas surface topology supplies the global compatibility relation.

For an oriented surface, assign opposite incidence signs to the two faces of an edge. The identical proof holds over every finite field F_p, replacing parity by signed total charge; a dual forest recovers unique flows by subtree sums. Thus the same all-charge rank principle holds at the Fermat primes 3,5,17,257,65537, without claiming their shared primality forces any graph or the existence of further Fermat primes. For a nonorientable closed surface over odd characteristic one cannot choose globally consistent opposite signs; the mod-2 claim still holds, but the odd-field top relation disappears. The duality/curvature pattern does not determine coefficient behavior.

## 3. Concrete three-to-five geometry

One triangle has one independent face mark. The four-face tetrahedron boundary has rank 3. A triangular bipyramid made of two tetrahedra glued along their common equatorial triangle has five vertices, six exterior faces, nine exterior edges, rank 5: the two halves must agree on the equatorial triangle's inferred parity, i.e. sum of six exterior face bits zero. Every valid exterior assignment leaves exactly two complete switching classes, distinguished by the unobserved polar edge relative to the chosen gauge. No separate choice of six local face signs guarantees this relation. The octahedron has six vertices, eight faces, twelve edges, rank 7, leaving eight full switching classes due to its three missing diameters. The dual forests have respectively 1 (disk including exterior), 3,5,7 edges. These are proved repair ranks; they are not Moore bound equalities or evidence that numerical 3→5 alone identifies a geometry.

Two triangles meeting at just a vertex on five vertices give rank 2, four realizable face assignments and sixteen switching classes per assignment; there is no six-face sphere closure. This contrasts fixed vertex count with the actual incidence structure.

Replay, exhaustive root-edge-zero switching representatives, all named triangle masks:
```
{"name":"triangle disk","n":3,"faces":1,"rank":1,"attained":2,"each":[1],"switches":2}
{"name":"tetra sphere","n":4,"faces":4,"rank":3,"attained":8,"each":[1],"switches":8}
{"name":"triangular bipyramid","n":5,"faces":6,"rank":5,"attained":32,"each":[2],"switches":64}
{"name":"octahedron","n":6,"faces":8,"rank":7,"attained":128,"each":[8],"switches":1024}
{"name":"two triangles meeting at vertex","n":5,"faces":2,"rank":2,"attained":4,"each":[16],"switches":64}
```
2+8+64+1024+64=1162 representatives.

## 4. Collatz poset boundary, exact conditional equivalence

For a deterministic successor map f on a set with a distinguished absorbing root r, discard its self-loop. The assertion every vertex reaches r is equivalent to the existence of a well-founded strict order with r its least element such that for every x≠r, f(x)<x. Necessity: choose integer height equal to the first hitting time and order by height (ties incomparable except equality). Sufficiency: otherwise an infinite trajectory avoiding r is an infinite strictly descending sequence. One can take the reachability partial order on the entire stopped graph exactly when there are no directed cycles outside r, but well-foundedness is an extra demand: an infinite ray gives a cycle-free functional graph and no descent ordinal. Having a canonical contraction of the known rooted tree only proves a statement about vertices already admitted. Likewise the mod-2 repair forest and independent face bits do not prove the reachability order is well-founded. This is the exact missing global premise for transferring the finite tree principle to ordinary Collatz; it does not claim Chan–Pak from it.

Related peer Euler's [twisted Euler obstruction](https://github.com/eliottcassidy2000/each-problem/commit/15dca519ea785a86b0af50c3799981c8d8ba6ff5) keeps the missing cohomological register; here even untwisted top homology supplies a concrete obstruction to local face gluing. Three archive leads: coordinatewise rooted multiplicities in the 8+9 bundle, PRIMEGAME's one-witness versus persistent lift, and sine-tap localization (conditional RH source) distinguish physical seams from mere aggregate information.
