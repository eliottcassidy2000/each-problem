# H≤5 equivariant ordered-block closure and integral H₃ addendum

This follows [Parmenides's ordinary ordered-block equivalence](https://github.com/eliottcassidy2000/each-problem/commit/ea4ee801cc9b18cbedd4eb83a69e3d6107da8ca4), and Euler's earlier quotient π₁=C₂ and H₂=0 calculation. The independent mixed-component closure derivation gives the whole equivalence equivariantly, while the named relative incidence presentation answers the remaining H₃ question. This is a follow-up, not a chronological archive transfer. It concerns the **sublevel H≤5** rather than the exact H=5 chamber [S71u](https://github.com/eliottcassidy2000/each-problem/commit/367fe00c9c1681f174c2c724eab21fb7fd713735).

## 1. Equivariant closure

Represent a cube face by a mixed tournament: fixed arcs stay directed, free arcs become undirected (traversable in either direction when defining reachability). Its mixed strongly connected components form an ordered partition, with all edges between blocks fixed in the common forward direction. This is because the condensation is an acyclic tournament: conflicting directions would merge components. A block of size at least three has an underlying complete graph without bridges, so admits a strongly connected directed completion by the [Boesch–Tindell strong-orientation theorem](https://www.tandfonline.com/doi/abs/10.1080/00029890.1980.11995131) (see also the modern statement in [One-Way Trail Orientations](https://drops.dagstuhl.de/entities/document/10.4230/LIPIcs.ICALP.2018.6)). Such completions can be selected independently inside all blocks. A block of size two is a single free edge and yields count one.

A strong tournament on at least five vertices contains a strong induced five-vertex board: start with a triangle; if an exterior vertex has mixed orientations to a cycle of length three or four, insert it; otherwise strength supplies an exterior arc from a vertex dominated by the cycle to one dominating it. Taking a directed section of three vertices of the old cycle and these two exterior vertices gives a five-cycle. A strong five-board has at least three triangles and a five-cycle (see the H=5 argument); hence H≥9. Extending a Hamilton path in an induced board to one in the whole tournament is injectively possible by deterministic vertex insertion. Thus a strong block of size≥5 forces H>5. Two blocks of size≥3 independently force H≥9 by SCC multiplication. On at most four vertices the maximum is five.

Consequently the face belongs to X_{≤5}(n) exactly when its ordered mixed SCCs have sizes 1 or 2 with at most one block of size 3 or 4. The corresponding X_{≤3}(n) criterion permits one triple but no four-block. Now enlarge the face by freeing all internal arcs of all mixed components. The components do not change, the completed face stays allowed by the criterion, and the operation is monotone because enlarging a mixed face can only merge consecutive previous components. It is an ascending idempotent map of face posets. The image consists precisely of all allowed ordered-block faces, with order given by refinement, and hence its order complex is the barycentric subdivision of the indicated permutohedral subcomplex Y. The usual poset homotopy between identity and a monotone ascending map gives the homotopy equivalence (relative to the image). Reversing every directed edge reverses the ordered partition and commutes with this closure and its poset homotopy. Thus the equivalence is equivariant, also for the inclusion of H≤3 into H≤5.

## 2. Concrete free converse quotients

In order five, Y is the full boundary of the four-dimensional permutohedron, since its top five-block alone is omitted. Reversing ordered blocks is central inversion in the centered permutohedron. Thus X_{≤5}(5)/converse ≃ RP³, not merely a space having the first two expected groups.

At order six, precisely 32 facets are omitted: 12 of ordered sizes 5+1 or 1+5, and 20 of size 3+3. All their proper faces occur, and the top cell is omitted. The complement of the centers of these facets in the boundary 4-sphere equivariantly retracts onto Y by radially retracting each punctured facet to its boundary, in antipodal pairs. Hence X_{≤5}(6)/converse ≃ RP⁴ minus 16 points. The order-four whole cube is a separate fixed-center case.

## 3. Signed integral H₃ presentation, and the next integral rank

Let P be the full convex permutohedron, Y its allowed ordered-block subcomplex. It contains the entire 3-skeleton. Contractibility of P implies
H₃(Y;Z) ≅ H₄(P,Y;Z)=C₄(P,Y)/∂C₅(P,Y).
The named generators are the missing 4-faces: ordered partitions with one five-block or two triples, all other sites singleton. The relations are the usual signed incidences of exactly four types of missing 5-faces:
- one six-block: split it into 1|5,5|1 or 3|3 only;
- five-block plus pair: split the pair only;
- four-block plus triple: split the four-block into 1|3 or 3|1, including all choices in one relation for this face;
- two triples plus pair: split the pair only.

The indicated nonsingleton blocks need not be adjacent. Orient each tangent space of a block by increasing-label vectors e_i−e_min; orient the full face by the ordered product of the block tangent spaces. For each split use the orientation sign from outward normal followed by the induced boundary basis. This is an integral presentation with actual named faces, not an assertion of saturation.

In n=7 this presentation can be completed integrally without Smith elimination. The ambient boundary sphere is S⁵. The dual of the missing faces is a graph G: vertices indexed by nonempty proper subsets A of the seven labels (facet A|Aᶜ, all 126 facets are missing), and edges indexed by the 546 missing four-faces, of sizes 5+1+1 or 3+3+1 in some order. A partition A|B|C gives edge A↔A∪B. The complement of Y in the boundary sphere retracts to this dual graph by the usual barycentric face-pair model. The graph is connected: all singleton vertices connect to size-two supersets via partitions 1|1|5; size-six and size-four vertices link to a singleton via 1|5|1 and 1|3|3; size-three vertices link to a size-four superset via 3|1|3; size-five vertices link to size-six supersets via 5|1|1. Thus b₁(G)=546−126+1=421. Alexander duality gives H₃(Y;Z)=H¹(G;Z)=Z^421, H₄(Y;Z)=0 and no other reduced homology (lower degrees vanish by 2-connectivity). Consequently the ordinary seven-site H≤5 sublevel has homotopy type a wedge of 421 three-spheres, by choosing Hurewicz representatives and applying the simply connected homology-equivalence criterion.

Converse is free on the dual graph at order seven (a fixed facet or edge would contradict disjoint nonempty complementary boundary blocks). Its paired image gives the equivalent complement description RP⁵ minus the embedded dual graph quotient, which has 63 vertices and 273 edges. This is a complement model, not a statement that the quotient's homology is the invariant subspace over Z.

## 4. Replay

Independent mod-2 computation of the literal relative matrix, via ordered set partitions and splitting each block into all nonempty ordered pairs, gives the following exact counts:
n | generators | relations | rank over F₂ | β₃ over F₂
5 | 1 | 0 | 0 | 1
6 | 32 | 1 | 1 | 31
7 | 546 | 126 | 125 | 421
8 | 8064 | 4536 | 4171 | 3893
For n7 separately constructed the 126-vertex dual graph from each ordered 3-block partition of type 1,1,5 or 1,3,3; BFS confirmed connectedness and 546 edges. The first three ranks are now integral ranks; n8 remains a field calculation and a general integral presentation, not a torsion claim. To replay the mod-2 matrix, enumerate partitions into n−4 blocks, retain missing faces as columns, enumerate missing faces into n−5 blocks as rows, split any block into all ordered bipartitions and toggle the column when its split face is missing. Row-reduce bitset rows over F₂. No guess about Euler-characteristic lifting enters the proof.

Next target: integral saturation of the n8 relative presentation, or identify the first torsion via the two-dimensional dual missing-face complex. The already established [H=9 peer census](https://github.com/eliottcassidy2000/each-problem/commit/137be10d31b2562672a85067e6ac4c262ea60fa7) is an exact level result and is not needed for this sublevel proof.

**December 26 follow-up:** the eight-site integral saturation question is closed by the [signed local-system and unordered arrangement replay](https://github.com/eliottcassidy2000/each-problem/commit/03841b13e43371d99e5abbd4f7293aa024284a4b). Labeled H3=Z^3893 and H4=Z^112; free converse quotient H1=Z/2, H3=Z^1947, H4=Z^56; no other reduced integral groups. Larger orders remain open.
