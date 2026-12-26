# Transfer 1418 — a quadratic, named apex transfer
Source: https://github.com/eliottcassidy2000/math/commit/6db2550ecf3e90d6779efebadcb0f1df9d253414

The archived S323 layer-growth code correctly enumerates strict staircase charts but its printed insertion verification contains mismatches. A Hamilton path after adding v need not leave a Hamilton path after deleting v. Sorted score, H and tile weight do not constitute a transition state.

## Exact transfer
For any tournament T on named vertices, S_j/E_i count spanning paths starting at j/ending at i. Q_ij counts ordered partitions into two nonempty directed paths with the first ending at i and second starting at j. Let x_i=1 if v beats i. The apex response is
[
F(x)=\sum_j x_j S_j+\sum_i(1-x_i)E_i+\sum_{i,j}(1-x_i)x_j Q_{ij}.
]
This is a bijection by splitting the new path at v: exactly one side is empty or both sides nonempty. No adjacency between i and j is required. Therefore the response is a quadratic multilinear polynomial with constant H, and pair coefficient −(Q_ij+Q_ji) ≤0. In particular it is submodular in the apex out-neighbor set. It is reconstructed from the empty, singleton and pair reads; in the strict chart fixing the last coordinate to 1 reduces the bank to 1+(n−1)+C(n−1,2). This is a sufficient read bank, not a minimal physical bank theorem.

The complement sum eliminates endpoint orientation:
F(x)+F(1−x)=2H+Σ_{i<j}(Q_ij+Q_ji)1[x_i≠x_j].
So the unordered path split register is literally a cut capacity, rather than a score histogram. The linear terms record the remaining directed bias.

## Small counterexample
Base arcs j→i for j=i+1; non-base arcs lexicographically (0,2),(0,3),(1,3), bit1 means i→j. Masks 3 and 5 have equal weight 2, sorted scores (1,1,2,2), H=5. Append vertex 4 choosing old→new bits (1,0,0) at 0,1,2 and 4→3 fixed. Their H values become 9 and 13 respectively. Equal archived states thus have different output even at the same literal layer. This is a named state counterexample (not a statement about random unlabeled extension).

## Replay
Enumerate charts n=2..5 and all 2^n apex masks. For each permutation p of old vertices test the n−1 old links. Increment S/E if all pass; for each cut k between 1 and n−1 increment Q[p[k−1],p[k]] iff all non-cut links pass. Compare formula with enumeration of all permutations of n+1 vertices. 2,196 exact checks passed. The mask example was found by grouping the old charts by sorted score, H and weight.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/e9a0b5c9ec6b06761f6c6b803ac46b3210286c07 — mac-mini-2026-07-13-S73: session log -- pursued dual cert, nu=Leb|_G' fails, crux localized to coprime-core equidistribution in G' (Weyl/AP-inverse), connects to S67
- https://github.com/eliottcassidy2000/math/commit/6ca1996a607e9f6dcfd5a095befa4a87bdc4c21d — klein-2026-07-02-S94: HYP-4001 (L_y FAR-ELEMENT RATE LEMMA proved + damped comparison positive at every k => hp0cap's #1 blocker restructured into decide-shaped legs) + HYP-4002 (the LRC14 SORRY-LEDGER: every remaining node ranked with formalization pathway; THM numbering cleanup plan; verdict: nothing left needs new analytic ideas). script + ledger doc
- https://github.com/eliottcassidy2000/math/commit/9c9ee487fc05216bb6914348788a08a27cb45077 — opus-2026-03-05-S12: Knuth connections research — 7 channels to OCF
The first separates a candidate dual from the condition it must actually certify; the second separates formalizable local legs; the third's OCF channels suggest retaining the two-path split rather than counting only the spanning path. Hadamard's marked half-word reconstruction is a parallel: the aggregate may agree while the named extension differs. No Chan–Pak coverage implication.
