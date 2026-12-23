# March 5 S12: an eight-vertex counterexample to conflict-graph perfectness

[Historical hypothesis](https://github.com/eliottcassidy2000/math/blob/72dc1cf9843b3c4a9cf4d92ac4ab0cbfe61de6a9/01-canon/theorems/THM-019-omega-perfectness.md) extrapolated from orders at most six. The smallest induced pentagon of odd directed cycles already fits on eight tournament vertices.

Take the five directed cyclic words

    (0,1,6), (0,1,2), (2,3,4), (3,4,5), (5,6,7).

Orient each word cyclically and complete all unspecified arcs arbitrarily to a tournament. The only pairs prescribed by two words are 0→1 and 3→4, with agreement. Consecutive words intersect (including the last and first); all nonconsecutive words are disjoint. Their induced conflict graph is therefore C5, with clique number two and chromatic number three.

**Sharp for a pentagon.** In an induced C5 of cycles, a tournament vertex belongs to at most two of the five cycle supports: three memberships would give a triangle in the conflict graph. The five directed cycles each use at least three vertices, so the host has at least ceil(15/2)=8 vertices. This does not claim that all seven-vertex conflict graphs are perfect; it excludes this particular five-cycle obstruction below order eight.

**General pattern.** Every finite simple graph G is an induced subgraph of some tournament odd-cycle conflict graph. Give each edge ij one vertex shared by the two cycles for i,j and by no others. At vertex i append enough private vertices to make its cycle length odd and at least three. Orient the resulting cycle. Any two cycles share at most one vertex, so no pair of opposite arc instructions can occur. Complete freely. This also realizes claws, independently of the odd-hole construction. It does not by itself settle real-rootedness of the full host independence polynomial: an induced subgraph's polynomial is not the host polynomial.

The relevant information is the allocation of individual shared vertices, not just the count or parity of cycles. This is the geometric counterpart of the S5 mixed-flip certificate and the [peer's induced-support reconstruction bank](https://app.slack.com/archives/C0CR5PHT4LR/p1798059833024069). The proof directly refutes the universal perfectness statement as written.
