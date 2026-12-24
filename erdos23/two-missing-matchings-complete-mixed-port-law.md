# Two deleted matchings: complete marked-port classification for m≥9

Let G be K_{m,m} minus two perfect matchings, allowed to overlap. Use the [port-to-every-vertex metric convention](https://github.com/eliottcassidy2000/each-problem/commit/0d8269e573eb2707841184a652173d3b8b55863e). Same-shore distinct pairs have graph distance 2, missing cross pairs have 3, and edges have 1. This closes the mixed cases left by the [same-shore six-cycle theorem](https://github.com/eliottcassidy2000/each-problem/commit/ec437196ce1447a097d6cc588915893c9fc51ee8) and specializes the [threshold LP](https://github.com/eliottcassidy2000/math/commit/06e2ecc0ad4debccf7cebd76a0aa93684d3cdc12) to an explicit small deleted-neighborhood test.

Any set of at most two ports works. If either shore has three or more ports, the complete criterion is the previous theorem: the entire set must be contained in one deleted C6, with no more than three on either shore. Otherwise, after exchanging shores if needed, let a₁,a₂ be the exact two A ports. Define D to be the B vertices missing both and L the B vertices missing exactly one. Write L=L₁∪L₂ according to which is missing. Define I to consist of unmarked A vertices missing every member of L; set I empty when L is empty.

The opposite ports may be **any subset of**:
1. every member of D;
2. a vertex b∈Lᵢ only if |Lᵢ|=1 and every unmarked A vertex missing b belongs to I.

No unbounded metric optimization or extra pairwise condition is needed. The test reads only deleted edges incident to the two marks and to their deleted neighbors.

## Necessity

A prospective B port missing neither A port is impossible by the five-point hypermetric. Choose a third A vertex adjacent to that B port, and a second B vertex adjacent to all three A vertices (the at most six forbidden labels leave a distinct choice). All within-shore distances among these five are fixed at 2 and all cross distances are at most 1. The weighted sum with coefficients (+1,+1,+1,−1,−1) is positive, but each cut has value t(1−t)≤0.

Choose a B root adjacent to both A ports and orient cuts away from it. The A ports have disjoint sets U₁,U₂ of mass 1. Each vertex b∈Lᵢ is at distance ≤2 from the root, distance 3 from aᵢ, and distance 1 from the other mark. Its set is therefore U_(3−i) ∪ C_b, where C_b has mass 1 disjoint from both U's. Any unmarked A vertex adjacent to the root has norm 1 and is disjoint from both U's, by distance 2 to the marked A vertices. If it is adjacent to b it must have set equal to C_b (the edge bound), modulo null coordinates.

For any two b,b′∈L, there is an unmarked A neighbor common to b,b′ and the root (avoid at most 2+6 labels), so C_b=C_b′. Thus two members of Lᵢ have distance zero, impossible if either is a port. If a* is unmarked and misses a port b∈L but is adjacent to another b′∈L, choose the root adjacent also to a* (avoid at most six B labels). This forces a*'s set to equal the common C, putting it at distance 1 rather than 3 from b. This proves convergence to the stated exact test, with no restriction needed on the opposite ports in D.

## Sufficiency

Use distinct unit coordinates 1,2,c, and new unit coordinates as below. Map the two A marks to {1},{2}, A vertices in I to {x}, and the other A vertices to {c}. Map B outside L∪D to ∅ and map Lᵢ to {3−i,c}. For each b∈D use {c,x_b}, with distinct x_b. If I is nonempty use x_b=x for the (at most one) b∈D: indeed L nonempty implies |D|≤1 because each A mark has missing degree at most two.

Every actual edge has distance 1. In particular I has no edge to L, and D is adjacent to all unmarked A; if I is nonempty its coordinate x is present in the D set. Every distance from each A port has its advertised value. From a B port in D all opposite nonedges are exactly the two missing marks, and every other B vertex is at distance 2. From an allowed B port in Lᵢ its unmarked missing A neighbors are in I, giving cross distance 3 exactly at its missing edges; the only potentially collapsed same-shore distances would be to another member of its own Lᵢ, excluded by the singleton test. Thus the map handles all admissible B ports at once.

Verified the displayed maps for 11,132 choices of an A pair on representatives of every deleted-cycle partition for m=9,10,11,12. The common B port candidate counts 0,1,2,3 occur 5676,3900,1220,336 times respectively. The constructions and obstructions are general, not inferred from this census.

## Erdős 23 and archive transfer 248–250

These eligible blocks can now all be used in the existing maximum-cut gluing argument: block edges have distance ≤1, all attachment-to-vertex distances are exact, and an uncut edge cannot be wholly internal because any two same-shore vertices have a common neighbor. Therefore under the preceding hypotheses on all the other blocks the weighted bound β≤W²/25 holds. No claim for arbitrary triangle-free graphs.

- [S79: finite entropy of Hamilton-count fibers](https://github.com/eliottcassidy2000/math/blob/c6cd7a20784600770d69ceaf1b3b750076ce883f/agents/broadcast/MSG-205-from-kind-pasteur-2026-03-14-kind-pasteur-2026-03-14-s79-i.md). The same coarse count can lose the mark; here |D| and |L| cannot distinguish a common deleted unmarked neighbor from two different ones. No entropy asymptotic is invoked.
- [S80: reverse-path indicator](https://github.com/eliottcassidy2000/math/blob/b70fe974facbb0bf51a7ac12044c124eabf0642f/agents/broadcast/MSG-206-from-kind-pasteur-2026-03-14-kind-pasteur-2026-03-14-s80-2.md). A single designated ordering, not the existence of some path, specifies its extreme coefficient. Here Lᵢ is indexed by the actual missing A mark, not merely by the number of missing marks.
- [S81: two-site lexicographic product](https://github.com/eliottcassidy2000/math/blob/2b50eaca19ddb36afd2e4b6ec8e313125bd619e2/agents/broadcast/MSG-207-from-kind-pasteur-2026-03-14-kind-pasteur-2026-03-14-s81-l.md). The one-way seam forces concatenation of the two fiber paths, exactly; the archive's cyclic three-site example loses this rigidity. Our common-root unit-set proof is another explicit seam-forcing argument, not a claim that lex products preserve port metrics.
