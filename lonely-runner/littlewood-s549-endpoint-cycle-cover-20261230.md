# Transfer 1750 (S549): directed endpoint cycles, not all tournament wedges, certify circular coverage

Source [HYP-2040](https://github.com/eliottcassidy2000/math/commit/85654b894b7e935d23044afcf0c1a0a74fa40dd1) proposes a lifted observer/clearance tournament with a backward-wedge ledger. Its identity is correct, but there is an exact alternative for the actual geometry: a sparse, oriented endpoint-overlap graph.

## The mark-preserving cover theorem
On R/Z take finitely many proper arcs I_i with distinct named occurrences, start x_i and length 0<l_i<1. Allow coincident starts. Put d_ij=(x_j-x_i) mod 1 in [0,1). Draw i→j iff
* 0<d_ij;
* d_ij<l_i for open arcs, or d_ij≤l_i for closed arcs;
* d_ij+l_j>l_i.

Then the union covers the circle iff this digraph has a directed cycle. Moreover, the smallest number of arcs covering the circle equals the length of its shortest directed cycle, with infinity on both sides if no cover. With arbitrary nonnegative weights per named arc (not per runner), min total cover weight equals min directed cycle weight.

**Proof.** Lift a cycle to the increasing real sequence of starts. Adjacent lifts overlap (or touch for closed intervals) and their right ends advance strictly. Upon return to the first named arc the lift of its start has advanced by a positive integer. In the open case the intervals along the cycle cover the full interior of a real interval of length >1; the closed case also covers a full period. Conversely take any covering subfamily and discard contained arcs, retaining one copy for equal arcs. Sort surviving starts around the circle. Their lifted right endpoints are strictly increasing cyclically: otherwise the later arc is contained in the earlier. If successive starts have a gap past an earlier right endpoint, no arc covers points in that gap. For open arcs equality also leaves the shared endpoint uncovered. Hence each successive pair has the required edge and the last connects back to the first. This gives a cycle no larger and no heavier than the given cover. The reverse implication already gives the opposite inequality. Zero weights are allowed; choose a simple cycle. No tournament completion is used.

For runner speed v and clearance threshold h<1/2, its danger arcs are the open intervals centered at a/v with length 2h/v; their complement is the safe set. Thus an actual counterexample at this threshold is exactly a directed endpoint cycle in the complete marked arc bank. Closed danger arcs instead certify absence of a strictly safe point; their equality edges can erase isolated exact-threshold witnesses. Closed and open graph tests must remain separate.

## Triangle debt is insufficient
For any k≥4 equally spaced starts with common length l in (1/k,2/k), the only directed arcs are i→i+1 mod k. This covers the entire circle and has shortest certificate length k, with NO directed triangles or backward wedges. At length l=1/k the closed bank still covers whereas the open bank omits precisely the k boundary points. Arbitrarily long cycle debt is therefore possible on proper circular arc banks; the examples do not claim to be full speed banks. Completing the sparse graph to a tournament inserts artificial edges and can create false short certificates. A scalar clearance product can also vanish when the isolated witnesses survive, so measure zero and empty set must be kept distinct.

A shortest cycle algorithm gives a finite exact test for given speeds; it does not bound cycle length uniformly over all possible speeds nor prove Lonely Runner. The former [Farey path chronology](https://github.com/eliottcassidy2000/each-problem/commit/a94d198195b60e9f9bb7b6ce7adae30fe42ab78a) is the acyclic peel side of the same local endpoint-advance idea.

## Exact finite replay
36,000 integer checks, N=3…20, 1,000 named banks of 1…10 arcs per denominator, starts mod N, lengths 1…N−1, tested both open/closed. Coverage tested on each integer endpoint and intervening midpoint on a 2N-grid; compared to DFS cycle detection with exact integer endpoint inequalities. All matched. Proof does not rely on sampling.

Three links: [S549 wedge debt](https://github.com/eliottcassidy2000/math/commit/85654b894b7e935d23044afcf0c1a0a74fa40dd1), [primitive first-return isolation](https://github.com/eliottcassidy2000/math/commit/ea527990b8322a229b4172e00a4cfc023ce7ab9f), and [physical endpoint recombination](https://github.com/eliottcassidy2000/math/commit/2e03037b7e8ab1c8835d723c1eb9cb538345592d). The peer's [nonzero mediant phase upper-tail question](https://github.com/eliottcassidy2000/each-problem/commit/b66305d8c3016485f11592ed8ae243346de8c0c4) likewise distinguishes discrete boundary marks from positive mass.
