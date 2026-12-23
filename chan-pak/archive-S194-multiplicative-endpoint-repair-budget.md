# S194: multiplicative endpoint repair and weighted block insertion

[Old endpoint floor](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session194/endpoint-floor/PROOF.md) forbids rearming a unit endpoint while retaining a strong core whose minimum endpoint count is >1, even if the surrounding arcs are changed. Here we combine several surviving cores, retaining weighted cross-edge data instead of reading each floor separately.

## Merge lemma

Two disjoint directed words in a tournament can be merged while preserving the relative order of each. Compare the two currently first unused names; emit the one beating the other. It beats its own next name and the other current head, so the resulting concatenation is a directed word. The reverse procedure compares the last unused names instead and emits the one losing to the other (then reverses output). In particular if the tail of the first word beats the tail of the second, the merged word retains the second tail as its endpoint.

## Weighted partition theorem

Partition a tournament T into nonempty induced strong blocks B_i, treating all remaining names as singleton blocks. For each u in B_i let e_i(u) be the number of Hamilton words of that block ending at u, and q_i=min e_i(u)>0. Fix x in B_r with e_x(T)>0. For a nonempty set of block labels J, let W_J be their vertex union and put
```
w(i,J)=Σ {e_i(a): a∈B_i, a beats at least one vertex of W_J}.
D({r})=e_r(x)
D(J∪{i}) = max over previous J of D(J) w(i,J).
```
Precisely, for each set K containing r with |K|>1, take max over i∈K−{r} of D(K−{i}) w(i,K−{i}). Then e_x(T)≥D(all blocks)≥∏ q_i.

Proof: for any old directed word on W_J ending at x, and any directed block word on B_i ending at an eligible a, choose w∈W_J with a→w deterministically by its name. Merge the block word with the prefix of the old word ending at w, using reverse greedy merge with w last, then append the old suffix. This preserves the induced word on W_J, and the word on B_i. Deleting the two disjoint name sets recovers both inputs, so all pairs of input words give distinct outputs, including pairs with different a. This is the factor w(i,J). Choose the maximizing growth order once, independently of the words. Since every vertex reaches x, whenever W_J is proper a directed path to x crosses into W_J from an unchosen block; some w(i,J)>0. That weight is at least q_i. Starting with e_r(x)≥q_r completes the bound. No module or uniform incidence hypothesis is used. If no endpoint exists the statement is deliberately silent. Arc reversal supplies the starting version.

If the blocks are the SCCs in their unique transitive order, equality holds for x in the terminal SCC: the DP may add preceding SCCs one at a time, each weight equals its entire H, and Hamilton words concatenate by SCC order. Thus the weighted theorem recovers the exact SCC product and remains sound across mixed cuts. The simpler unrooted version H(T)≥∏ H(B_i) holds for arbitrary disjoint induced blocks by ordinary greedy merge and does not require strongness.

## Exact repair tariff

Suppose the retained bank has m pairwise disjoint induced strong copies of minimum endpoint AND starting count at least q>1. Delete d old vertices and change f old arcs, with arbitrary exterior births and arbitrary exterior incidences. At least max(m−d−f,0) copies survive induced: a deleted name can damage at most one disjoint block, as can one changed arc. The theorem forces every positive endpoint and start count in the resulting tournament to be at least q^(m−d−f) when m≥d+f. To reach any positive count ≤E requires d+f≥m−floor(log_q E). In particular m copies of the S194 regular five-tournament require at least m internal repairs to restore a unit endpoint. With varying block floors replace q^m by the product of surviving q_i; the logarithmic lower bound becomes a weighted damage budget. Overlapping banks instead give a weighted packing lower bound by choosing any disjoint subfamily. This is a necessary repair tariff, not a proof that meeting it suffices or that all Chan–Pak counts are attainable.

## Exact controls

Directed regular five core has outgoing masks [24,9,3,20,6] and each endpoint count 3. Verified the weighted bound for 2,710 positive endpoints across 250 two-core and 15 three-core tournaments with independently varied binary cross-cut incidences, including transitive block order. Counts by subset DP (dp[mask,v]=Σ_{u in mask−v, u→v} dp[mask−v,u], initial singleton 1). Weighted DP as above; all comparisons passed. Exact integer values within double-integer precision in these instances (at most 15!<2^53). Transitive controls at 10 and 15 vertices give terminal endpoint counts 45=3·15 and 675=3·15², respectively, exactly matching weighted DP.

## Crosswalk and next route

- [Cayley/rapidity gate (March17 S91c)](https://github.com/eliottcassidy2000/math/commit/8116d71fde0779d5c2d518fffce9bd4d7fd02e78): multiplication turns into additive logarithmic price; here log_q of the endpoint count measures surviving independent core capacity, not spectral rapidity.
- [12/24 vs 7/21 rigidity (July4 S3)](https://github.com/eliottcassidy2000/math/commit/e9c4fbf8b242f97c19373a8f0c14d81b983710c7): decomposition blocking supplies a template for forcing small exceptions. The damage tariff supplies a weighted necessary obstruction on actual core-retaining rearmings rather than a scalar congruence.
- [NC2 integral face seed descent (July21 S97)](https://github.com/eliottcassidy2000/math/commit/11830abaec15b78ed41558648819943ddbec87a6): preserve the nonzero marked lowest-face seed under reduction. The analogue is preserving each actual block word under a merge; restrictions recover it exactly, so no multiplication of correlated counts without injection.
- [Shannon S151 chord-span Smith/Boolean](https://app.slack.com/archives/C0CR5PHT4LR/p1798063019655239): keep mixed incidences as a sidecar. The weights here read precisely which exits cross the already assembled shore.

Next: strengthen the tariff for overlapping cores by exploiting partial compatible orders instead of insisting on vertex-disjoint blocks.
