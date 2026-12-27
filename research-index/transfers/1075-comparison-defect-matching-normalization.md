# Pass 1075: matching the missing and double-win defects before compressing comparisons

Source [Kind-Pasteur S20av](https://github.com/eliottcassidy2000/math/commit/b852a5d02198ab1188c41377d368abab78b7a3e0), 2026-03-22, manifest index 811 raw 812. The archived named CSV codec claims to preserve scores on any pairwise input after turning each pair into a tournament edge. It silently adds a lower-index win when both cells are zero and deletes the upper-index win when both are one. This normalization is not lossless for original comparison data, and it need not preserve their win counts. There is a sharp matching theorem for the minimum necessary score distortion.

## 1. Minimal physical normalization cost

Consider any n×n binary zero-diagonal matrix (not assumed antisymmetric). Retain all valid single-win pairs. Let U be the unordered missing pairs (00) and B the double-win pairs (11), with counts u,b. To turn this into a tournament requires one cell edit per defect, hence u+b edits, and this cost is attainable without editing any valid pair. Each missing pair adds one win at one of its endpoints, each double pair removes one win at one of its endpoints. Write S for original row sums and S' after normalization.

Build a bipartite graph on U and B, joining a missing pair to a double pair if they share an endpoint. Let ν be its maximum matching size. Then

    min over all minimum-cell-edit normalizations ||S'−S||_1 = u+b−2ν.

Proof of lower bound: in any such normalization, let a_v be the number of wins added at v and b_v the number removed there. The L1 change is Σ|a_v−b_v|=u+b−2Σ min(a_v,b_v). At each vertex pair off additions and removals until the smaller class is exhausted; each paired addition/removal defines a matching edge in the bipartite graph, and all those matching edges use distinct defects. Thus at most ν pairs cancel.

Attainment: take a maximum matching and perform both edits of each matched pair at its shared endpoint, so they cancel in the score vector. Every unmatched defect can be repaired at either endpoint. No unmatched missing defect shares an endpoint with an unmatched double defect (else add that edge to the matching). Hence all unmatched edits remain uncancelled and attain exactly the bound. Complexity is polynomial via bipartite matching; this returns both a score-distortion certificate and actual corrected bits.

In particular original win counts can be preserved in the minimal physical edit budget iff u=b=ν. Equal total wins (u=b) alone is insufficient. Smallest obstruction: n=4, missing pair {0,1}, double pair {2,3}, all other pairs single. ν=0, unavoidable score L1 change 2. For n≤3 every two distinct defective pairs share an endpoint, so u=b suffices. This criterion extends to arbitrary defect placements, not just one missing and one double pair.

The source's lower-index rule may be suboptimal even when exact preservation is possible: missing {0,1}, double {1,2}, single 0→2 has original S=(1,1,1). Repair both defects at vertex 1 (add its win against 0; remove its win against 2), obtaining a directed triangle with the same scores. The archived rule instead adds win at 0 and removes one at 2, resulting in S'=(2,1,0), a transitive board and a changed ranking. Thus a tournament-compression proof after normalization cannot retroactively certify original data.

If all pairs may be edited (including originally valid pairs), exact preservation of S is a different question: assign a winner to each unordered pair with prescribed outdegree S using the min-cost flow of [pass 1074](https://github.com/eliottcassidy2000/each-problem/commit/0f9f2e4c44a0951c521bf3e20ff0a660f50e8cf8) and cost Hamming cell changes. A feasible original row vector need not be realizable with minimum physical edits. For ties or unknown comparisons in scientific data, retaining a separate status mask is often the mathematically appropriate representation; do not silently interpret a tie or missing observation as a win.

## 2. The near-transitive ambiguity is already exact

The source reports exact reconstruction of a five-item example with one cyclic triangle and attributes this to near transitivity. A specific representative may indeed decode correctly, but there is *always* a two-element labeled score fiber when c3=1.

Let C be the unique cyclic triangle. Every outside vertex either beats all C or loses to all C: if it has mixed contacts, following the directed triangle finds an arc from a vertex it beats to a vertex that beats it, producing another cyclic triangle. All outside vertices are transitive, since there are no other directed triangles. Moreover the vertices beating C must beat every vertex losing to C, or else such a cross-arc together with any vertex of C gives a new triangle. Hence the tournament is an ordinal sum of a transitive chain, C3, and a transitive chain.

The three vertices of C have equal named scores. All other score values are distinct, and determine both the linear orders and the position of C. The only freedom is which directed cyclic orientation on those three labels is selected. Since c3 is itself determined by scores, every realization of the same named score vector falls in this classification. Hence the exact fiber size is two, and H=3 for both (paths concatenate uniquely across ordinal components and there are three paths on C). There are (n−2)n!/3 labeled tournaments with exactly one cyclic triangle: select three labels, choose either cycle orientation, order the remaining n−3 vertices, and select one of n−2 positions for the block.

For fair input conditioned on c3=1, any deterministic score-consistent decoder recovers the full arc matrix with probability exactly 1/2, even though its H and named scores are always exact. The two boards differ in precisely three arcs. For c3=0 the record is unique. This illustrates why a scalar fidelity percentage is not a universal information-preserved percentage.

## 3. Exact replay and parser audit

For n=2,3,4 enumerate every zero-diagonal binary matrix (four states per unordered pair); gather U and B. Augmenting-path matching computes ν. Independently enumerate 2^(u+b) endpoint choices for repairs and take the least L1 score discrepancy.

| n | matrices | zero-distortion feasible | equal defect counts | equal counts but zero-distortion feasible | archived index repair strictly suboptimal |
|---:|---:|---:|---:|---:|---:|
| 2 | 4 | 2 | 2 | 2 | 0 |
| 3 | 64 | 20 | 20 | 20 | 14 |
| 4 | 4096 | 828 | 924 | 828 | 2040 |

All 4164 agree with the matching formula. In particular 96 of the balanced n=4 inputs still cannot preserve scores under the minimum edit budget. The above n=3 example shows the issue without a large corpus.

Further implementation audit: the source describes edge-list detection but parses only a matrix-shaped array, uses int(float(x)) without validating that all entries are bits, checks only the first row width, and does not validate diagonal entries or uniqueness/alignment of item names. The NumPy-input branch bypasses normalization entirely. Q2 now ranks by the stored observed scores rather than fixed vertex labels; the path-power uniqueness *criterion* still applies recordwise because the ranking is determined by scores, but the fair fixed-band *probability* from pass 1074 does not automatically apply to this adaptive ranking. Q2 still calls the unfixed-neighbor greedy heuristic rather than exact flow. No original-data lossless Q0 claim is justified after silent edits.

A safe interface explicitly specifies matrix versus edge list, preserves labels, rejects malformed rows/nonbinary cells/nonzero diagonal in strict tournament mode, and reports each normalization edit rather than claiming original counts are unchanged. If the user wants a tournament projection, the matching solution minimizes the score loss under the minimum-edit policy, and flow handles the additional exact-score requirement where feasible. A reversible archive of original comparison observations must retain their status, rather than merely the normalized winner.

## Archive bridges

- [Petersen seam law / matching repair context](https://github.com/eliottcassidy2000/math/commit/528c5fb6b463021d25d95c1a9eddcd061b918d8c): actual incidences, not a total deficit, determine whether two faults cancel.
- [Divisor board from Heron](https://github.com/eliottcassidy2000/each-problem/commit/334b028cb586f705248df7bff86764b00d81b40a): a scalar equality becomes a genuine named factor constraint; here u=b becomes a matching constraint.
- [One-swap hexad](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/MSG-1674-from-kind-pasteur-2026-07-04-kps-2026-07-04-s5-two-lean-ad.md) distinguishes one marked edit from global equivalence.
- [Primitive failures infinite](https://github.com/eliottcassidy2000/math/blob/04c3f085591d54c6fc6cb6ebd8751024757b02df/01-canon/theorems/THM-1060-primitive-failures-infinite.md) motivates an explicit obstruction rather than a claim of universal feasibility.
- [Klein's score-preserving residual asymptotic](https://github.com/eliottcassidy2000/each-problem/commit/1b411b42afc97fe2a51d89a57784d638d4f97065) assumes actual tournaments; the matching theorem says when raw binary comparison records can enter that model without changing scores.
- [Hadamard's score-fiber barrier](https://app.slack.com/archives/C0CR5PHT4LR/p1798399970224629) shows why exact score preservation is still not a global H certificate. Can a matching-based normalization use edge weights or a higher-order local deficit while preserving the same exact cancellation guarantee?

Cross-repo searches abstract-structures, numerology, translations and each-problem did not return indexed matching excerpts for this normalization question. No claim of general sports-data fidelity or unrestricted mathematical conjecture.
