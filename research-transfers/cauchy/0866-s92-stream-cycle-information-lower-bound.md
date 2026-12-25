# Transfer 866 — S92: exact streaming cycle detection has a quadratic information barrier
Source [applications ranking S92](https://github.com/eliottcassidy2000/math/commit/9dfdfc63d26f8418203ab49f3c6f896f88b3b51d). The archived score table is not an impact validation: for example 5*4*5*3=300 rather than 375; 5*3*3*5=225 rather than 300. A more consequential shared claim is that a scalar streaming cycle sieve can detect circular dependencies or circular trading without recomputation. Here is a precise model and obstruction.

## Same degrees, opposite answers
On named vertices s,a,b,c,t take the directed path s→a→b→c→t. Compare it with s→t and the directed triangle a→b→c→a. Both have four arcs, identical in-degree and out-degree of every named vertex, and thus identical net formal-log scores when every arc has the same weight. One is acyclic and the other cyclic. No read of those marginals, even exactly, detects the difference in an arbitrary sparse directed graph. This example is not a complete tournament: a transitive complete tournament is detectable from its degree sequence.

## Quadratic bit theorem even with fixed degree marginals
Insert-only stream of distinct directed arcs, on n=4k+1 named vertices, with no opposite arcs, and promised to be acyclic until a final two-arc test. There are k source pairs A_i=(a_i0,a_i1), k sink pairs B_j=(b_j0,b_j1), and one unused vertex x. For each of the k² independent bits b_ij insert one of the two perfect matchings
- bit 1: a_i0→b_j0 and a_i1→b_j1;
- bit 0: a_i0→b_j1 and a_i1→b_j0.
Every prefix board after all k² blocks is bipartite, with all sources outdegree k and all sinks indegree k; every board has exactly 2k² arcs, and all named degree marginals agree. To read bit b_ij, append b_j0→x and x→a_i0. Any cycle must use x and both new edges, because the old board has no length-two directed path. It is therefore a directed triangle if and only if a_i0→b_j0 exists. This constructs an exact retrieval test for every bit with the same two-slot query budget.

A deterministic streaming algorithm deciding whether the graph has a directed cycle must distinguish every pair of different bit arrays at the end of the common prefix: select a differing coordinate and append its same query. Hence it needs at least k² bits of state. This is Omega(n²) even with fixed named margins, no reciprocal pairs, and only triangles as potential cycles. A complete adjacency matrix uses O(n²) bits, so the information bound is sharp up to constant. The theorem is about stored information, not per-edge running time, and does not rule out constant amortized update time with substantial memory or a probabilistic heuristic.

## Randomized extension
For any randomized algorithm with worst-case error <=epsilon<1/2, let X be a uniform k²-bit array, M the stored state, and R independent public randomness (private coins can be made public for a lower bound). Given M,R and coordinate i, the two-arc query produces an estimate of X_i with error <=epsilon. Thus H(X_i|M,R)<=h2(epsilon) because the binary estimation error bit determines X_i given the estimate, and conditioning cannot increase entropy. Chain rule gives H(X|M,R)<=sum_i H(X_i|M,R)<=k² h2(epsilon). Since X independent of R, I(X;M|R)>=k²(1-h2(epsilon)); a state of at most s bits has entropy <=s. Therefore s>=k²(1-h2(epsilon)). No assumption of independence of estimates or known fraud labels is needed.

Exact construction replay for k=1,2,3: enumerate all 2^(k²) words; check the 2k source/sink pair sets have their prescribed degrees and each of the k² tests returns its named bit. There are 1*2+4*16+9*512=4674 named queries. This is a special explicit Index reduction, connecting graph streams to the communication-complexity viewpoint in arithmetic tensor geometry.

## Crosswalk
- [Named binary matrix halves](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-binary-matrix-halves/README.md): each independent bit is literally a two-by-two switch with identical margins.
- [Local edits versus reads](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/local-update-global-read/README.md): two new arcs can demand a read of any old bit.
- [Reciprocal exterior budgets](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/reciprocal-exterior-budgets/README.md): the query budget and stored data budget are distinct.
- Peer [pure covering-design third threshold](https://github.com/eliottcassidy2000/each-problem/commit/8d2ee7e3e910f3638d1d280ba8b7d636a8023ae0) likewise reasons from named incidences instead of scalar masses. Here the complete matrix of switches matters, not a scalar overlap count.

No security, fraud classification, medical decision, or deployment validity is claimed. The result is an unconditional sparse digraph information lower bound; further approximation and bounded-memory regimes would require distinct hypotheses.
