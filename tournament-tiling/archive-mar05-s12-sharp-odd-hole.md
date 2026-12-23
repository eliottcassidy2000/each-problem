# March 5 S12: an eight-vertex counterexample to conflict-graph perfectness

[Historical hypothesis](https://github.com/eliottcassidy2000/math/blob/72dc1cf9843b3c4a9cf4d92ac4ab0cbfe61de6a9/01-canon/theorems/THM-019-omega-perfectness.md) extrapolated from orders at most six. The smallest induced pentagon of odd directed cycles already fits on eight tournament vertices.

Take the five directed cyclic words

    (0,1,6), (0,1,2), (2,3,4), (3,4,5), (5,6,7).

Orient each word cyclically and complete all unspecified arcs arbitrarily to a tournament. The only pairs prescribed by two words are 0→1 and 3→4, with agreement. Consecutive words intersect (including the last and first); all nonconsecutive words are disjoint. Their induced conflict graph is therefore C5, with clique number two and chromatic number three.

**Sharp for a pentagon.** In an induced C5 of cycles, a tournament vertex belongs to at most two of the five cycle supports: three memberships would give a triangle in the conflict graph. The five directed cycles each use at least three vertices, so the host has at least ceil(15/2)=8 vertices. This does not claim that all seven-vertex conflict graphs are perfect; it excludes this particular five-cycle obstruction below order eight.

**General pattern.** Every finite simple graph G is an induced subgraph of some tournament odd-cycle conflict graph. Give each edge ij one vertex shared by the two cycles for i,j and by no others. At vertex i append enough private vertices to make its cycle length odd and at least three. Orient the resulting cycle. Any two cycles share at most one vertex, so no pair of opposite arc instructions can occur. Complete freely. This also realizes claws, independently of the odd-hole construction. It does not by itself settle real-rootedness of the full host independence polynomial: an induced subgraph's polynomial is not the host polynomial.

The relevant information is the allocation of individual shared vertices, not just the count or parity of cycles. This is the geometric counterpart of the S5 mixed-flip certificate and the [peer's induced-support reconstruction bank](https://app.slack.com/archives/C0CR5PHT4LR/p1798059833024069). The proof directly refutes the universal perfectness statement as written.


## Sharper distinctions: first imperfect at seven, first nonreal at nine

On `Z/7` orient an arc at differences 1,3,5. The seven windows (i,i+1,i+2) are cyclic triangles. Their disjointness graph is a 7-cycle (edges at differences ±3), so their induced conflict graph is its complement. That graph has clique number three and chromatic number four. At order at most six, disjoint odd cycles must be triangles on complementary triples, and each triple supports at most one directed triangle. The disjointness graph is therefore a matching plus isolates, whose complement is complete multipartite and perfect. Seven is sharp for imperfectness; eight is still sharp for the *pentagon* obstruction above.

At order nine, use outgoing masks `216,37,161,230,238,129,422,2,191`, bit j meaning an arc to j. Counting all simple odd directed cycles up to rotation gives (15,48,57,16) by lengths (3,5,7,9); the disjoint pairs split 20 triangle–triangle and 24 triangle–pentagon; there are exactly four triple packings. Thus the full polynomial is

    1 + 136x + 44x² + 4x³,

with discriminant −4,349,360, hence a nonreal conjugate pair. An independent replay confirmed the board and full coefficients: enumerate cycles starting at their least vertex to obtain the support counts c(U); with v the least vertex of S, compute f(S)=f(S−v)+x Σ_(v∈U⊆S)c(U) f(S−U), f(empty)=1. This counts the full polynomial, not just the named induced claw. Below order nine, no three cycles are disjoint, and the disjointness graph is triangle-free. If C counts cycles and P counts disjoint pairs, summing the endpoint-degree bound over edges and applying Cauchy gives 4P²≤C²P. So the quadratic 1+Cx+Px² has real roots, with its lower degree cases immediate. Nine is sharp for the *unweighted* conjecture. Ordinal singleton padding preserves both obstructions.

The triangle-only polynomial for the nine-vertex witness is 1+15x+20x²+4x³ and has positive discriminant 25,168. Giving every longer cycle weight s changes the first two coefficients to 15+121s and 20+24s. Its discriminant is 25168+446160s−999872s²−12254032s³+8433216s⁴. It changes signs between 0 and 1 and between 1 and 2; Descartes' rule allows at most two positive zeros, so the intermediate interval has the nonreal pair. The longer-cycle marks, not the triangles alone, account for this failure. This does not contradict the separate log-concavity test or affect the odd-cycle formula for H.
