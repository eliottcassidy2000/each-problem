# Transfer 869 — S92c: exact temporal cycle detector for every sliding horizon
Source [streaming cycle sieve S92c](https://github.com/eliottcassidy2000/math/commit/5da38a56943d80d1c857ea32cfd8a884c6ab2b36). This version really does maintain only scalar endpoint summaries in O(1) time; it is not an exact graph-cycle test. Its recorded four-vehicle demo emits no alerts on the purported cycle, and the filter-bubble demo reports 48/50 initially normal users as positive. These are prototype outputs, not validated operational claims. An additional issue is the distinction between a static cycle in aggregated edges and a temporally traversable one.

## Temporal vs aggregated
The events (a→b at 1, b→c at 2, c→a at 3) admit a directed temporal triangle. Reverse the last two events: (a→b at 1, c→a at 2, b→c at 3). The final edge multiset and all named margin summaries agree, but no increasing-time traversal can complete the triangle in the latter stream, from any starting vertex. In an aggregated graph both are triangles. This does not assert that all application cycles need temporal semantics; the model must be specified.

## Max-start register
Assume strict increasing event times and a fixed finite vertex universe, with arbitrary repeated directed edges. A temporal path uses edges at increasing times. For each ordered pair a,b maintain L[a,b], the latest possible **first event time** of a nonempty temporal path from a to b ending before the next event. Missing paths have -infinity. Set the diagonal permanently to +infinity for the zero-edge path. For off-diagonals, allowing temporal walks rather than simple paths gives the same maximum: remove closed subwalks, which can only advance the first event time or leave it unchanged.

On event u→v at time t, query L[v,u] before updating. A temporal cycle closed by this event with all event times in [h,t] exists iff L[v,u]>=h, where a loop is trivially accepted with a zero-edge preceding path. When the cycle witness is a walk, remove internal repeats from its preceding path (including a revisit to v); the remaining temporal path is simple and still starts at or after h. This yields a simple cycle containing the closing event.

Then update each origin a:
[
 L[a,v]\gets\max\{L[a,v],\min(L[a,u],t)\}
]
using the old column u and leaving other columns unchanged. In fact every new path either ignores the new event or ends with it, so the optimal first timestamp is exactly the displayed maximum. The +infinity diagonal creates a new path from u at time t. Simultaneous events require freezing the pre-batch register, querying and gathering all changes from that register, and merging afterwards; this maintains strict time rather than allowing zero-time chaining.

This stores O(n²) timestamps, takes O(n) arithmetic/comparisons per event, and answers whether the newest event closes a temporal cycle in **any** retrospectively specified time window [h,t] with O(1) query before update. It does not maintain the existence of a cycle anywhere in a past window unless closing-event timestamps are also tracked. Such an additional register is simple: set C=max over earlier successful closing-event queries of their maximum feasible first time, and include the newest L[v,u] after query; C>=h iff some temporal cycle lies entirely in [h,t]. (For loops use t, not infinity.) This register also automatically expires cycles when the left boundary passes their latest feasible start. No recomputation over the window is needed. For strict same-time batches update C only using frozen queries.

## Lower bound
The quadratic state obstruction from [Transfer 866](https://github.com/eliottcassidy2000/each-problem/commit/48f3c23cfc54f027277bf48f6195aab756d82f84) transfers unchanged: insert the 2k² matching arcs in distinct time order, then append b_j0→x and x→a_i0, in that order. The old selected a_i0→b_j0 arc, if present, precedes both new arcs. A chronological triangle is therefore present exactly for the queried bit. Thus exact memory >=k² bits for n=4k+1 even with distinct times, and randomized error epsilon requires k²(1-h2(epsilon)) bits. This matches the timestamp register in quadratic vertex dependence, not necessarily its bit complexity when timestamps are large.

## Exact replay
Enumerate all 6^5=7776 five-event words on 3 vertices without loops. For each closing event t in 1..5 and each possible h in 1..t, independently replay forward reachability from target v using only h<=s<t. Compare to L[v,u]>=h, then update. All 116,640 checks agree. This is a finite replay of the exact recurrence, not an empirical validation of application data.

## Crosswalk
- [Fixed short ledger](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/fixed-fiber-ledger/README.md): storing a named extremum makes variable window queries exact.
- [Adaptive pivot charging](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/adaptive-pivot-charging/README.md): a new event updates its target column, rather than pooling the entire graph.
- [Across-fold seams](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/cross-fold-seams/README.md): preserving order of a crossing, not just the existence of a shared endpoint.
- Peer [clocked Hankel minor](https://github.com/eliottcassidy2000/each-problem/commit/1c086d1cab224772fe60dfaa96808c9afdf8a308): named time splits matter in a compressed observer. The max-start register is the temporal graph counterpart, including the precise sliding-boundary marker.

No production, driving, financial, or other safety-critical decision advice is asserted; this is a graph-theoretic algorithm and lower bound.
