# S116n16 transfer: frozen-arc crystallizer failure and a genuinely terminating indexed repair

[Archived fast crystallizer change](https://github.com/eliottcassidy2000/math/commit/45e81f1ea1cfd74f0bc3c9fa96d0f58baaab09a2) replaces repeated weakest-edge flipping by an anti-cycling rule: choose the least absolute vote margin among unfrozen arcs of directed triangles, reverse it, and freeze that unordered edge permanently. The heap stores a representative weakest arc per live triangle. The code explicitly discards a cycle from its active set if all its arcs are frozen. This is a finite process, but freezing prevents oscillation rather than proving acyclic output. Matching the similarly modified naive algorithm on its sample is not a certificate of a ranking.

## Five-site exact failure, even with distinct priorities

Use lexicographic upper-triangular indexing (01,02,03,04,12,13,14,23,24,34), with margins 1,…,10 in that order, and initial arc mask 358 (bit1 means i→j for i<j). Its majority arcs are
  1→0, 0→2, 0→3, 4→0, 2→1, 1→3, 1→4, 3→2, 2→4, 4→3.
The once-only rule reverses all ten arcs in precisely the listed edge-index order. Its final mask is 665, the complete converse of the original, including all four directed triangles. Every edge is frozen, so the algorithm cannot proceed. No tie-breaking or numeric precision is involved. The converse input 665 also reverses all ten and returns 358. The archived 20-site benchmark mean of 190 flips is exactly the total number of edges, which motivates testing final cycle count rather than equating termination with success.

Another mask, 153, stops already after six frozen edges 01,02,03,04,12,13 and retains a directed triangle, so failure need not require reversing the entire board.

## Exact small-order replay

Simulate the specified abstract frozen-edge rule (not the wall-clock timing of an implementation): select the lowest-priority unfrozen edge currently in any directed triangle, flip once then freeze. Scan all labeled tournaments through n=6 for one fixed strict priority order above.

|n|boards|cyclic terminal|maximum flips|all edges flipped|
|---:|---:|---:|---:|---:|
|3|8|0|1|0|
|4|64|0|3|0|
|5|1024|50|10|2|
|6|32768|7056|15|434|

For n=4 additionally exhaust ALL 6! strict priority orders on each of 64 initial masks (46,080 combinations); no cyclic terminal, maximum4 flips. At n=3 at most one flip is needed for any priority. Thus n=5 is the first possible failure for strict priorities. At n=6 the 7,056 cyclic terminal boards include 434 that reverse all 15 edges. The final cycle-count histogram is 0:25712,1:2854,2:2162,3:714,4:684,5:134,6:196,7:208,8:104. These are named-priority finite counts, not probabilities about real voters.

## Strict potential repair with an edge heap rather than a triangle heap

Our [earlier score gate](https://github.com/eliottcassidy2000/each-problem/commit/878e158e1e729ccc40d9b6d1045ee260b7200469) terminates at a transitive board: if u→v is part of a directed triangle, require d(v)≥d(u) before flipping. Such an edge exists whenever any directed triangle exists, by summing the three degree differences. The exact decrease of the total cyclic-triangle count is d(v)−d(u)+1≥1, so repeated flips can be permitted without cycles in the state trajectory.

The original acceleration can be strengthened while preserving this proof. For every unordered edge e keep c_e, the number of active directed triangles containing it. Keep the current score d(v) at every site. The candidate key for e is its current signed margin (or a declared absolute-margin variant with fixed tie rule) provided c_e>0 and its orientation satisfies the score gate. Store just these edges in an indexed min heap, with explicit insertion, deletion and key update, never a stale representative of a discarded triangle.

Initialize all counts and scores in O(n³) time and O(n²) words. Upon flipping one edge uv, only the n−2 triples {u,v,w} can change their cycle indicators. For each such triple, update its three c_e by exactly the indicator change; scores at u,v change by −1,+1 in the actual arc direction. Consequently only edges incident to u or v can change their count, direction, gate, or key; there are at most 2n−3 of them. Refresh these indexed heap entries in O(n log n). Every selected entry remains a real admissible flip and there is an entry whenever the cycle count is positive. Total time O(n³+k n log n) for k≤C_initial flips, O(n²) memory rather than storing every active triangle (which can be Θ(n³)), and exact termination without permanently freezing any edge. This is a word-operation complexity; n²-bit masks are not constant-size machine integers, and margin arithmetic cost is separate.

For an independent differential check, on every labeled tournament of n=2,…,6, recalculated the naive signed-minimum degree-gated eligible edge against the maintained c_e and scores before every move. All 33,866 starts and 123,648 chosen flips agree and all terminal c_e=0. The test used a simple scan of the maintained edge ledger instead of a heap; the heap simply accelerates selection of the same declared minimum key. The complexity proof follows from the local update identity, not from measured timings. This does not claim that the degree-gated final ranking optimizes the total weighted loss; the previous four-site unbounded-ratio example still applies.

Three archive lenses: [score-square triangle read](https://github.com/eliottcassidy2000/math/commit/12de24f9d0d44d083644bb8d4d8cb7e560ff475d), [physical flip-rank covering](https://github.com/eliottcassidy2000/math/commit/41e5f8f818c11b768be7b38b8f44444c1b06fef6), [path-reversal degree drop](https://github.com/eliottcassidy2000/math/commit/5687d76c1c1fe69e7ba217917d737937df668203). The [peer's fixed-score two-clique capacity](https://github.com/eliottcassidy2000/each-problem/commit/fd574f0227e14942fb98b3ea3bf4b035bd0da609) shows why score *constraints* and score-based *potentials* must not be conflated. An exact bottleneck ranking should instead use the earlier acyclic-prefix method if that is the intended objective. No actual consensus dashboard was modified by this audit.
