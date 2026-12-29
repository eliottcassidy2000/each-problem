# Rooted cycles through length eight in doubly regular tournaments

For a doubly regular tournament of order n, the number of simple directed k-cycles containing a prescribed arc is independent of the arc and depends only on n, for 3 <= k <= 8. For the two [explicit order-19 founders](https://github.com/eliottcassidy2000/each-problem/commit/410ded1f16c4813547cee2308284e42b526a5910), the arc profiles moreover agree at length nine, and first differ at length ten.

## Uniform proof

Fix an arc u -> v and root the directed cycle at that occurrence. Its injective homomorphism count is the sum, over partitions pi of its k vertices, of the rooted homomorphism counts of the quotients weighted by the partition-lattice Möbius coefficient product over blocks B of (-1)^(|B|-1)(|B|-1)!. Inconsistent endpoint identifications, loops and oppositely oriented parallel arcs have zero count.

The remaining directed multigraph has equal indegree and outdegree at every vertex, with exactly k edge occurrences. Its underlying simple graph cannot contain a K4 minor when k <= 8. If it did, because K4 has maximum degree three it would contain a K4 subdivision. This subgraph takes at least six edge occurrences and has four branch vertices of odd degree. To make all four degrees even in the Eulerian multigraph needs at least two more occurrences. Therefore equality is the only possibility: the subdivision is K4 itself, and the two extra occurrences double a perfect matching. On a doubled arc, its tail needs both other arcs entering, since its total degree is four. The two tails would then both require their mutual edge to enter, impossible. Parallel arcs in opposite directions already have zero homomorphism count.

By the K4-minor characterization, the simple support has treewidth at most two. Choose a width-two tree decomposition rooted at a bag containing the marked edge. Summing a variable with two remaining neighbors multiplies two pair matrices, up to transposes; merging constraints on an already retained pair is entrywise multiplication. Summing a unary attachment gives a constant because all pair relations have constant row and column sums. The algebra span(I,A,A^T) is closed under these operations in a doubly regular tournament, with structure constants depending only on its order. Thus every rooted quotient count is constant over arcs and depends only on order, as does the Möbius sum.

## Exact finite distinction

Both founders give arc counts 5, 40, 340, 2500, 17360, 109920, 639810 at lengths 3 through 9, on all 171 arcs. At arc 0 -> 1, Paley gives 3375320 length-ten cycles and the alternative gives 3375272. The reverse entry of A^9 depends only on order and the arc relation, so this is exactly 48 additional repeated walks on the alternative arc.

Replay: use the displayed outgoing masks in the linked founder paper. For every fixed arc start the path at u,v; repeatedly append an outgoing neighbor not in the existing vertex mask. At length k, increment the count iff the terminal vertex sends an arc to u. Equivalently, enumerate each cycle from its minimum vertex and increment its length-specific counter at every arc traversed. Both methods count cyclic occurrences once per arc. Paley uses the nonzero squares modulo 19 as its step set.

This does not assert universal ninth-length uniformity, nor any new Hamilton-extremality result.
