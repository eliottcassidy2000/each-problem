# The exact indispensable move bank for any fixed-arc graph

Extend the [fixed-forest result](https://github.com/eliottcassidy2000/each-problem/commit/139186e6d7da0df542ff30659d1003c2d44334c7). Fix any orientations on a graph F of prescribed edges, and let G be the complementary free graph. The unique inclusion-minimal bank of supports for directed-cycle reversals that connects *every* named score fiber is the set of all individual induced cycles of G. This is support-by-support, not just a set of permitted lengths, and holds even if arbitrary longer cycle reversals are offered too.

Sufficiency: the difference arcs are balanced and split into directed cycles. A free chord allows two shorter directed reversals, restoring the chord while making the intended cycle reversal. Iterate until induced cycles.

Necessity: for an induced cycle C, orient it cyclically and put every outside vertex in a transitive free order above it (orient all free arcs crossing the cut from the outside into C). The only directed free cycle is then C. Its reversal preserves scores, so its move must occur in any universal bank. In fact the full score fiber has exactly two orientations of the free graph: the cut saturation forces all free cross arcs by summing outdegrees on C; the outside ordered orientation is forced by successively removing its free source; each vertex of C has remaining outdegree one, leaving exactly the two cyclic orientations. The orientations prescribed on F contribute a fixed named score vector and do not affect this argument.

Consequences:
- A universal length-L bank exists iff F has no induced anti-cycle (complement of a cycle) of length >L.
- If F is triangle-free, only 3,4,5 can be needed, since the complement of a cycle of length >=6 contains a triangle. Squares are needed exactly for an induced 2K2, pentagons exactly for an induced C5. In the bipartite case the pentagon never occurs. Both criteria remain true even if the other kind of move is allowed.
- Degeneracy d of F gives cap d+3, by the (k−3)-regular induced complement of a k-cycle. Clique number ω of F gives cap 2ω+1 by the cycle independence number. Each cap separately is sharp by taking F itself to be a suitable anti-cycle; the examples have a literal two-point fiber.
