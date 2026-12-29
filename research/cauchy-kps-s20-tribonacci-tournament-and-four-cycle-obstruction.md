# S20 transfer: a literal Fibonacci–tribonacci bridge and the first 4-cycle obstruction

Source [kind-pasteur S20](https://github.com/eliottcassidy2000/math/commit/0122f009b1252dfe0c203671b382728d7b611476). It associates edge, directed triangle, and bipartite 4-cycle atoms with {2,∞},{3,∞},{4,∞} and their respective p-nacci roots, without a specified complexity notion. We can realize the first two roots on actual marked objects, and identify a precise obstruction at the third.

## Actual graph and tournament atoms

For a path graph on n labeled consecutive vertices, independent vertex sets are binary words avoiding 11; their count satisfies the Fibonacci recurrence and has exponential rate φ. Define the tournament T_n on 1,...,n by reversing *only* adjacent forward arcs: j→i for j=i+1 and i→j for j≥i+2.

Claim: its directed triangles are exactly the consecutive triples {i,i+1,i+2}. On i<j<k, the two short arcs are reversed simultaneously iff j=i+1,k=j+1; the long arc always points forward, producing a cycle exactly in that case. With zero or one reversed short arc the triangle is transitive.

Therefore transitive induced subtournaments of T_n correspond exactly to binary words avoiding 111. (A tournament is transitive iff it has no directed triangle.) Their number satisfies the tribonacci recurrence with initial counts 1,2,4 for lengths 0,1,2 and genuine exponential rate τ. This is a marked hypergraph realization of the first transition: forbidding a selected adjacent pair versus a selected adjacent triple. It does not assert equal complexity of every graph or tournament at a fugacity.

In fact T_n is uniquely determined up to global converse by this *named triangle family* once n≥5. On n=5 a direct exact census of all 1024 labeled orientations gives only two boards; on n=3,4 the counts are 2,4. Inductively take the orientation T_(n−1). The last required consecutive triangle forces the two arcs from the new vertex n to n−2,n−1. For i≤n−4, the forbidden triangle (i,n−2,n) then forces i→n. Finally, for i=n−3 the arc (i−1)→n is already forced and i→i−1 is reversed: avoiding triangle (i−1,i,n) forces i→n. This gives T_n and completes the induction. Global converse preserves the named cyclic triangles.

## Same tribonacci root for Hamilton counts, with a different initial numerator

Every Hamilton path of T_n consists of maximal decreasing runs of contiguous integer intervals written in descending order; a descending step is necessarily a step of size one. Different run intervals partition [n]. A possible transition between runs must be forward and strictly increasing by at least two, so their intervals appear in increasing order. Thus the runs are an ordered composition of n, and the transition jump between successive block sizes a,b is a+b−1. Exactly the forbidden case is a=b=1. Conversely every composition of n with no adjacent singleton parts determines one Hamilton path by reversing each block.

Let L(z)=z²/(1−z) mark a part of size at least two. A sequence of these parts has optional singletons before/after each such part in the nonconsecutive-singleton pattern. Including the empty composition, its ordinary generating function is
Σ_{n≥0} H(T_n) z^n = (1+z)/(1−L(z)(1+z)) = (1−z²)/(1−z−z²−z³).
Hence H(T_n) begins 1,1,1,3,5,9,17,31,57,105,193,355 (including n=0) and grows at the exact same dominant rate τ as the induced-transitive-subset count. The two enumerations are different languages sharing a denominator, not identical partition functions. In the induced-subset p-nacci picture the root marks exponential growth; weighted length z=1/x gives a convergent sum iff x>ρ_p. This is a precise boundary with no claim about a uniform computational complexity transition.

## Why the obvious p=4 extension fails

In an ordinary simple bipartite graph, if two distinct 4-cycles have supports sharing three vertices, their common induced subgraph is the same length-two path (three vertices of a bipartite 4-cycle). The two extra vertices lie in the same bipartition side, each adjacent to both endpoints of that shared path. These two extra vertices and the two shared path endpoints necessarily form a third 4-cycle. In particular consecutive quadruples {1,2,3,4} and {2,3,4,5} force another four-vertex cycle support, not a consecutive quadruple. No simple bipartite graph on n≥5 can have as its entire set of 4-cycle supports exactly all consecutive quadruples. The 4-nacci forbidden-word language is still realized by the interval 4-uniform hypergraph, but the bipartite graph carrier does not preserve it. This is an explicit overlap law, not a metaphoric comparison of Platonic solids and tilings.

## Checks and archive connections

Exact orientation enumeration for n=3,...,7 returned counts 2,4,2,2,2; a separate Hamilton DP through n=11 gave the displayed tribonacci sequence. For the n=5 base enumerate masks 0..1023 and compare the directed-triangle supports to {123,234,345}, which leaves the two converse boards. The inductive proof above extends beyond enumeration.

Three archive links: [root-gap pole ladders](https://github.com/eliottcassidy2000/each-problem/commit/20aaf03e0913f758995be16b7db4df97dc097003), which distinguish the individual k-nacci deficits; [even-graph cut/cycle chart](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md), retaining the specific carrier; [named triangle codegrees](https://github.com/eliottcassidy2000/each-problem/commit/7ed34357f743a7bdf061f7b78d270eafa3f80447), where joint overlapping triples matter. Compare [peer's exact Petersen repair](https://github.com/eliottcassidy2000/proven-conjectures/commit/c72cdfb0a4ce173f28963575c5b2202fd9b10457), another place where preserving a literal cycle support imposes missing edges that a scalar graph analogy misses. No general equivalence with degree-3 Moore or fixed curvature theory follows.
