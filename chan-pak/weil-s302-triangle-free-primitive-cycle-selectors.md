# S262 transfer: complete primitive odd-cycle selector classification for triangle-free conflict graphs

2026-12-30. Inherited [S262 exact selectors](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session262_interface_supply_20261111/defect/EXACT_SELECTORS.md) builds matching conflicts from triangle and diamond blocks and rejects the first three-address path. Here the obstruction extends to all triangle-free conflict graphs, even allowing primitive marks to be ANY odd directed simple cycles, not just triangles.

For a tournament U, let I(U) be the graph whose vertices are actual directed odd simple cycles modulo cyclic rotation (not reversal), with adjacency exactly when their vertex sets intersect. An exact primitive selector requires these actual cycles to be precisely the named nonzero addresses, and a supported subset has its independent two-choice bit for each cycle, as in the inherited odd-cycle formula.

**Theorem.** The following are equivalent:
1. I(U) is triangle-free (has no K3).
2. Every strong component of U has at most four vertices.
3. I(U) is a disjoint union of isolated vertices and edges.

Consequently every triangle-free graph F is realized as an exact primitive conflict graph iff F is a matching plus isolated vertices. For p edges and s isolated vertices, the minimum physical order is exactly 4p+3s, and H(U)=5^p 3^s. Thus all forests, all bipartite graphs, and all triangle-free graphs with a nonmatching component are excluded in this precise selector grammar, even if the primitive marks can be longer cycles.

## 1. Elementary five-cycle lemma

Every strong tournament of order at least five contains a directed 5-cycle. Start with a directed triangle (a tournament with no triangle is transitive). Given a directed cycle of size k in {3,4}, if an outside vertex has both an incoming and outgoing arc to the cycle, there is an adjacent cycle edge into which it can be inserted: around the cyclic order the relation to the outside vertex changes in both directions. This produces length k+1.

Otherwise every outside vertex is either dominated by the whole cycle (class D) or dominates the whole cycle (class B). Strong connectivity forces both classes nonempty and at least one edge d->b with d in D,b in B (else B has no incoming arc from the rest). Then any directed path of three vertices in the cycle, followed by d,b and back to its first vertex, is a 5-cycle. Such a path exists by taking three consecutive vertices. This proves the lemma in at most two steps, with no imported pancyclicity assertion.

The induced five-vertex tournament on the cycle is strong. Every vertex of any nontrivial strong tournament lies in a directed triangle: if v lies in none, all arcs between its in- and out-neighbours point from in to out, so no path can go from v or its out-neighbours to its in-neighbours. This contradicts strong connectivity. Both neighbourhoods are nonempty. Hence at least two distinct directed triangles occur in the five-vertex induced tournament, since one covers only three vertices. They necessarily intersect each other (3+3>5), and both intersect the 5-cycle. These three actual odd cycles form K3 in I(U).

Thus if I(U) has no triangle, no SCC can have order>=5. Conversely all directed cycles stay inside an SCC. A nontrivial SCC has size3 or4; size3 has precisely one triangle, size4 exactly two (its score sequence is 1,1,2,2 and the transitive-triangle count is sum binom(outdegree,2)=2). No longer odd cycles exist, and the two triangles intersect. Therefore its intersection graph is a singleton or K2, proving all equivalences. The diamond and triangle attain every desired pair/single count via ordinal join. Conversely each pair and singleton consumes its own strong component of order4 and3 respectively, proving minimum order. Extra singleton SCCs do not help.

## 2. Leakage for a nonmatching marked triangle-free bank

Suppose only some actual odd cycles of U are highlighted, and let their conflict graph F be triangle-free. Partition the highlighted cycles by connected components F_i. Write V_i for the union of their vertex sets. Distinct V_i are disjoint. Put Z_i=sum_{S independent in F_i} 2^|S|. If F_i has at least three vertices, U[V_i] is strong (union of intersecting directed cycles is strong) and |V_i|>=5: on <=4 tournament vertices there are at most two distinct odd cycles. By the lemma its full cycle-conflict graph has a triangle, so at least one odd cycle must be unhighlighted; its two sign states give H(U[V_i])>=Z_i+2. For the other components H(U[V_i])>=Z_i. Packings from these disjoint V_i may be combined independently inside U regardless of cross arcs. The inherited odd-cycle formula therefore gives
```
H(U) >= product_i (Z_i + 2*[|F_i|>=3]).
```
In particular leakage is multiplicative across disjoint marked components. This is conservative (S262 already has sharper +4 for a three-cycle path). No impossibility is asserted for arbitrary abstract decoders that merge or reassign physical primitive states.

## 3. Literal controls

Exhaustively generated every labelled tournament at n=1,...,6 (33,867 total); enumerated directed odd simple cycles starting at their minimum vertex, tested pairwise intersection triples, and calculated SCCs by reachability. The triangle-free counts were 1,2,8,64,480,3920; equivalence with no SCC of size>=5 held in every case. Multiple cycles on the same support were retained as separate marks. Formula and proof above are all-order, not inferred from this enumeration.

The peer [circle pressure inverse](https://github.com/eliottcassidy2000/each-problem/commit/5c8e188f9e7e255751fa42acf1695d3cc2f6de30) likewise has extra physical restrictions beyond abstract forest compatibility. Here forbidding one three-mark intersection phenomenon collapses the full physical graph to matchings. This rules out one natural route to Chan–Pak by arbitrary independent-set conflict compilers; it does not settle the unrestricted scalar problem.
