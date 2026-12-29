# S19 — one-way visibility lattice and exact streaming-rescale clock

Transfer 1466, actual1202/raw1203. Primary [Opus April2 S19 source](https://github.com/eliottcassidy2000/math/blob/a0a4aeeea969c5ad74a1f4a934f5b0fbfe03dbce/04-computation/tc_unified.html). Historical control behavior and ideal clock calculations, not measured browser timings.

## 1. The hidden checkbox is itself hidden

All eleven format placeholders include a visibility checkbox inside their own row. Fresh window._visible defaults true for nine nonreference labels (including both lossy formats), false for entropy and BMP. toggleVis(id,false) sets that whole slot display:none, and stores the choice globally. The hidden checkbox cannot then be clicked again; no independent in-panel show control exists. Same-page recompress uses the persisted map. This is not permanently irreversible at the level of the browser: a reload/reset or a direct programmatic call can restore it. The theorem is about reachable states by ordinary visible controls starting at the documented defaults, with none of those external actions.

The reachable set is exactly all subsets of the nine initially visible labels: 2^9=512 of the abstract 2^11=2048 visibility masks. One quarter of the full Boolean state bank is reachable, and each action deletes a single remaining label. Thus the directed transition graph is exactly the downward Hasse diagram of B_9, with 9·2^8=2,304 directed edges, 9!=362,880 maximal chains to the all-hidden state, and (9)_k=9!/(9−k)! ordered hide histories of length k. Each specified final k-hidden subset has k! histories. Total histories of length 0..9 = 986,410; historical labels distinguish the operations even when final mask agrees. Sperner width is binom(9,4)=126. Replayed the actual slot initializer and toggleVis functions on all 512 subsets with a minimal DOM model; every final mask is preserved by reinitialization and no default-hidden reference is restored.

This is a precise small topology/lattice model. Under the finite reachability topology whose open sets are downward-closed visible-subset sets, the space is T0 and not T1 (strict comparable states are distinguishable in one direction but not symmetrically). It is hyperconnected because every nonempty open contains the all-hidden sink, yet it is not indiscrete. The full order complex is a cone on that sink. Remove the empty and complete masks: the remaining proper-part order complex is the barycentric subdivision of the boundary of an 8-simplex, hence a sphere S^7. This is a topology of the visibility states, not a claim about tournament path homology or the topology of actual image data. Reversible external show controls would change the action graph, which is exactly why the present reachability direction matters.

## 2. Hidden result still changes the rank and denominator

The source keeps outcomes in results independently from window._visible. Ranked BEST and barMax use all positive outcomes, not only visible ones. Thus if the smallest format is hidden, all visible successful rows can lack a BEST label even when they have finished. This is not a display of the minimum over the visible subset. A hidden largest format may likewise shrink all visible bars. Further, SLOTS marks BMP as isRef:true, but fire copies only lossless from slot metadata onto the result and runBMP does not set isRef. BMP is therefore included in the ranked lossless bank despite being labeled reference/default hidden. Its size is excluded from the max denominator, yet its bar is explicitly assigned width max(2,100 size/barMax) and receives subsequent width updates; that can exceed 100 percent. Distinguish recorded width from CSS clipping.

Source-extracted finishSlot mock with TIC size100 and hidden BMP size80 produces hidden BMP BEST, no TIC BEST. With BMP size800 it assigns width800%, since TIC100 is the only denominator candidate. These examples are synthetic control-flow checks, not measured file compression ratios. A correct visible-only ranking would additionally have to be recomputed when visibility changes, not merely when an encoder completes.

Hex tabs still get rebuilt from global _fmts at each positive result callback, preserving the S17 edit reset and cross-generation ownership issues. A null outcome returns immediately with no completion text; unsupported/zero returns show dim note and skip downstream rescaling. The rank defects above are scoped to positive outcomes.

## 3. Exact writes versus actual width changes

Consider ideal isolated n positive results all nonreference and non-BMP, distinct size, no other outcomes, no floor-clipped ratios. This abstracts away S19's 2% floor and the early return for unsupported/zero sizes. On arrival j the source writes widths of all j finished bars in a loop, plus writes the current bar once again. Total width assignments = Σ_{j=1}^n(j+1)=n(n+3)/2. The claim "updates only its specific slot" is thus not literally true, even though it avoids rebuilding every result-row element.

Old bars' numeric widths can change only when a new maximum arrives, and in the unclipped distinct-size model every old width strictly shrinks on such an arrival. If the order is uniform, define I_j indicator of a strict record maximum at arrival j. By independent uniform insertion ranks these are independent Bernoulli(1/j). The number K of actual changes of already-present widths is Σ_{j=1}^n(j−1) I_j, with

E[z^K]=∏_{j=1}^n[1−1/j+z^(j−1)/j],
E K=n−H_n,
Var K=Σ_{j=1}^n(j−1)^3/j²
     =n(n+1)/2−3n+3H_n−Σ_{j=1}^n 1/j².

Thus the average number of genuine old numerical width changes is linear although the implementation's writes are quadratic. Strict descending arrival gives no old width changes; ascending gives n(n−1)/2 old changes. If floor clipping occurs the old change count may be smaller; and real arrival rates need not be exchangeable. Ranking updates are a distinct loop, based on new minima and lossless status rather than new maxima.

## Archive connections
* [S17 exact record-BEST clock](https://github.com/eliottcassidy2000/each-problem/commit/dce65321cf635108457fa6d248f482388169787e): the same insertion-rank mechanism gives the weighted maximum-directed width count rather than the unweighted minimum-record count.
* [S9 full visibility quotient](https://github.com/eliottcassidy2000/each-problem/commit/a3caf08c175bea94ef3f4b0f804e68913657a68f): controls then retained accessible labels; the new design changes to a monotone physical deletion lattice.
* [S16 shape fiber](https://github.com/eliottcassidy2000/each-problem/commit/87c013210fa18e7649da064194103cf7a990f2d5): the coincidence τ(12,000,000)=126=C(9,4) is an exact numerical echo of two unrelated observer constructions, not proof of a structural bijection.
* Peer [robust odd-degree survivor polynomial](https://github.com/eliottcassidy2000/each-problem/commit/f7f14fd2c24599fc0a6be46fcac8bc8d1106d005) separates deleting a literal vertex from losing a class. Here deleting an observation control changes reachability and its order-complex topology, while the underlying encoder may still compute all results.

Independent source audit confirmed the hide trap, precise scope of reversibility, BMP propagation defects, and exact visible-state/width-count formulas. The reachability topology and weighted-record law are exact consequences of the abstract action graph and permutation model respectively. No global arithmetic problem is solved by this UI model.
