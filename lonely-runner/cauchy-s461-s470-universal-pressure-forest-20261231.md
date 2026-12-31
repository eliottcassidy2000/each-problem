# The two-neighbor blocker-pressure graph is always a forest

Transfer source: [codex:2026-05-31:S461-S470](https://github.com/eliottcassidy2000/math/commit/940c531edd003aedfcbc8751d025fde67ca83c4e), especially `07-reflections/lrc-pairwise-distance-tournaments-s470.md` and the source's exact relief definition.

## Theorem (symmetric dissimilarity, no triangle inequality required)
Let n>=3, let D be any real symmetric off-diagonal dissimilarity matrix, and let d1(i),d2(i) be the two least entries in row i, with multiplicity. Write R_i(j)=min_{k != i,j} D(i,k)-d1(i). An arc j->i exists exactly when R_i(j)>R_j(i).

Every strict arc points into a vertex whose unique nearest neighbor is its source. Indeed R_i(j)>0 forces j to be that unique nearest neighbor, and then R_i(j)=d2(i)-d1(i). Thus every vertex has indegree <=1. No directed cycle of length >=3 exists: if consecutive directed edges are i_{k-1}->i_k->i_{k+1}, uniqueness gives D(i_{k-1},i_k)<D(i_k,i_{k+1}); cyclically these inequalities contradict one another. A 2-cycle is impossible by strict antisymmetric comparison. Any undirected cycle in a graph of indegree <=1 would have all its vertices receive exactly one edge from that cycle and hence be a directed cycle. Consequently the underlying graph is a forest, with each component oriented away from its unique source.

There is also an exact edge count. Let U count vertices with unique nearest neighbor, M count unordered mutually unique nearest pairs, and E count such pairs with equal relief values. A nonmutual unique nearest assignment yields one strict arc; a mutual pair yields one arc except when its reliefs tie. Therefore |arcs|=U-M-E and the number of roots is n-U+M+E. This requires neither genericity nor a specific metric.

## Circular strengthening
For points on a circle (with multiplicities) the forest is a disjoint union of paths and isolated vertices. Any unique nearest neighbor of a point at a distinct occupied site must be at an adjacent occupied site: a shortest arc to a nonadjacent site encounters a strictly closer point. The nearest site must also have multiplicity one, else uniqueness fails. A point at a multiply occupied site cannot have a unique nearest neighbor outside that site; multiplicity >=3 creates a tie, and multiplicity two makes the two coincident points have identical reliefs when deleting each other, hence no strict arc. Therefore all strict arcs join adjacent singleton sites, and degree <=2. Combining with the forest theorem proves the claim including collisions.

## Time is the missing label
This universally resolves the source's observed acyclicity, but weakens its proposed proof route: there is never a strict SCC to kill, even in arbitrary symmetric dissimilarities. A time-union can have cycles already for the speeds {0,1,3}. At t=6/31 the three scaled distances D01,D02,D12 equal 6,13,12, so deletion reliefs for (0,1) are 7,6, yielding 1->0. At t=7/31 they equal 7,10,14, and reliefs are 3,7, yielding 0->1. Both snapshots are forests, their union is not. These two times can be compared without invoking any LRC assertion. The actual endpoint residue, threshold, and chronological transitions must survive the quotient. A source of the pressure forest alone need not certify a lonely runner or a private endpoint.

## Reproducible checks
Enumerate all symmetric off-diagonal entries in {0,1,2} for n=3,4,5; independently build all directed edges from row minimum deletion, verify edge formula and union-find acyclicity. For n=3..7 and q=3..9 enumerate q^min(n-1,4) integer circular point tapes with first point zero and extra high digits zero; apply circular distance min(|a-b|,q-|a-b|), verify forest and degree<=2. The deterministic replay, including the search for a reversal on 31-grid with speeds 0<a<b<12, checked 108086 matrices. The proof is independent of this bank.

## Crosswalk
- [S461 exact endpoint handoff dominance](https://github.com/eliottcassidy2000/each-problem/commit/2e6323f6a7490d9b66b8dac665ffad6adc942070): two different static DAG shadows both forget the marked physical boundary.
- [S452 signed root-star reconstruction](https://github.com/eliottcassidy2000/each-problem/commit/48ae70140c284bcb54a27d2b256c20cb81447158): forest component count determines missing orientation bits in another marked reconstruction.
- [S451 Zeckendorf safe mask](https://github.com/eliottcassidy2000/each-problem/commit/29d578f50e56938cdaaf7c1b35228c559d1dd1bb): an independent set of safe gaps gives another circular path constraint, not an orbit-survival witness.
- Nemenyi's [score lumping](https://github.com/eliottcassidy2000/each-problem/commit/288a6f5a81ab9562ab424a6ea16733f00b4fd075): the named transitions, not just static scores, are essential.

Status: universal structural theorem for the archived pressure observer; no unrestricted Lonely Runner result.
