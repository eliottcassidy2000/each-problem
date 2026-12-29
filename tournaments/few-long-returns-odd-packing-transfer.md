# A bounded transfer for a staircase with a few long returns

Start with an arbitrary adjacent-return mask on a forward order, as in [the base-path recurrence](https://github.com/eliottcassidy2000/proven-conjectures/commit/418be83ce2a52493c13be381f6c22a9f371c3a4f). Now permit k additional reversals at arbitrary nonadjacent positions. There is an exact finite transfer for the entire odd-cycle packing polynomial with f(k) states independent of n and of the lengths of those returns. In particular evaluating at 2 gives the actual Hamilton count via the odd-cycle packing identity for tournaments. This is not a claim that a single order-independent scalar recurrence survives arbitrary placement of the k returns.

## The physical crossing bound

Any selected union of directed cycles has equal forward and backward crossing counts at every prefix cut, by summing indegree minus outdegree inside the prefix. Only k+1 backward arcs are available at any cut: the chosen exceptional arcs and the adjacent seam. Hence there are at most k+1 open forward stubs. Within the prefix a nonclosed component of the selected arcs is one directed path (a one-site path is permitted) with a scheduled incoming backward edge at one end and an open outgoing forward edge at the other. There cannot be an isolated active component with unscheduled degrees: each active vertex makes both degree decisions when it is scanned.

## Exact state and transitions

Give the k exceptional returns separate permanent slots and the currently live adjacent return one recyclable slot. Record each selected open backward slot, its paired outgoing forward stub, and the parity of the number of vertices of that directed path. The forward stub carries its tail's mark only if the tail is the immediately preceding vertex or the lower endpoint of a still pending exceptional return. These marks are needed because the forward arc to the corresponding upper endpoint does not exist. All other forward tails may be forgotten: stubs remain distinguishable by their paired backward slots, so selecting among equivalent old tails still contributes the correct integer multiplicity.

At vertex v:

- Skip it only when no scheduled backward edge requires it as a tail.
- If occupied, its entering arc is either an open forward stub with an allowed contact to v, or a new backward booking with head v and prescribed future tail. Its leaving arc is either its already scheduled backward edge, or a fresh forward stub. More than one scheduled outgoing edge due at v invalidates the state.
- Concatenate the touched paths through v, adding one to the vertex count modulo two. If the two stubs belong to the same path, close it; reject an even length and multiply by x for an odd length. Otherwise keep the new path's input slot, output stub, and parity. Expire marks after their final possible forbidden contact and recycle the adjacent slot.

Start and end with no stubs. There is a unique decision history for each packing and every complete accepted history is a packing. Given the input event stream of adjacency bits and the labeled endpoints of the exceptional slots, the state alphabet is bounded in k: at most k+1 paired paths, each parity binary and each forward label among a finite bank of lower-endpoint labels, previous vertex, or unmarked. Thus this is linear in n in transfer operations for fixed k; arithmetic size or polynomial coefficient cost is separate.

## Independent checks

For every adjacent mask through n=8, every choice of one nonadjacent return, and x=1 and 2, an implementation of the scan agreed with independent path DFS and least-vertex cycle-mask packing DP (8,184 exact comparisons). The proof allows arbitrary k, with no exhaustive claim beyond this replay.

Archive comparisons: the [directed deletion–contraction comparison](https://github.com/eliottcassidy2000/math/commit/d9a2d544e4616784fcfbc787ccc466871f4e401e) motivates retaining present versus absent arcs; [shared-endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943) distinguish literal attachment from coarse shape; [the gap-race wall ledger](https://github.com/eliottcassidy2000/math/blob/b432c9df5bfea9fa22b8f80a87c0b21303e083b4/05-knowledge/hypotheses/HYP-1995-lrc-exact-gap-race-wall-ledger.md) is a parallel for retaining the live boundary marks rather than all earlier data.
