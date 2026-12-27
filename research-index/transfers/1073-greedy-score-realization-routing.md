# Pass 1073: valid greedy score realization, with a local triangle-reversal certificate

Source [Kind-Pasteur 2026-03-22 S20at](https://github.com/eliottcassidy2000/math/commit/99d6b8d69201b3b8b9250665d423cf4c9a1fb462), manifest index 809 raw 810. This is the later CLI codec's *different* greedy elimination, not the earlier erroneous per-pair staircase fill. Its score realization is in fact correct on feasible integer score vectors. We give a constructive exchange certificate that works for any choice of eliminated vertex, plus a sharp small counterexample to a stronger optimality interpretation.

## 1. A two-triangle star exchange

Let T have a feasible named score vector d on its active set. Pick any vertex v, not necessarily maximum. Suppose v→u, w→v but d_u≥d_w. We want to swap the two contacts so v beats the lower-score w and loses to u, preserving all named scores.

If u→w, reverse the directed triangle v,u,w. Otherwise w→u. Then among the remaining active vertices there must exist t with u→t→w. Indeed w already beats both v and u whereas u loses to both. On every other vertex, the outdegree difference d_u−d_w is the difference between counts of u→t→w and w→t→u, minus 2; d_u≥d_w forces at least two of the former. Reverse the directed triangle u,t,w, creating u→w; then reverse v,u,w. Every move preserves scores, and none changes any other arc incident with v. All edits are inside the current active set.

This realizes a desired exchange in at most two directed triangle reversals, including exact-score ties. It uses the literal contact orientations rather than a numerical score rearrangement.

## 2. Elimination theorem and a route to the canonical decoder

Let W contain the d_v lowest-scoring vertices among the others, ties broken by any fixed order. If v currently loses to a w in W and beats u outside W, the exchange above applies. There are exactly k misses of either kind, and one exchange decreases k by one. Hence after at most 2k directed triangle reversals we can make the outgoing star exactly W, without changing the score vector. Removing v leaves residual degrees unchanged at W and decreased by one at its complement. Since we just constructed a realization, this residual vector is feasible, and induction completes the greedy elimination.

Thus **any active vertex may be selected**; letting it beat the lowest remaining scores is valid, with ties arbitrary. The archived algorithm selects a maximum and is a valid special case. No score mismatches need be accepted for a valid input; invalid or corrupt input should cause an error rather than pass silently. This is an independent exchange proof of the classical score-realization idea, not a claim to invent greedy tournament degree realization.

Moreover the exchange proof is a literal path in the score-fiber graph from *any* input T to the deterministic reconstruction C(d). When the active set has size j, the number of misses is at most min(d_v,j−1−d_v). Every processed star is frozen and never touched again. Consequently

    #triangle reversals ≤ 2Σ_active stages min(d_v,j−1−d_v)
                        ≤ 2Σ_(m=1)^(n−1) floor(m/2)
                        = floor((n−1)²/2).

This is an explicit polynomial routing bound for a particular canonical target; it need not be a shortest path. Each step is score-preserving. In particular it is stronger than merely constructing a flow assignment, which produces a target but need not specify a legal move sequence from the original.

A safe implementation checks each residual score before removal, validates the degree sum and bounds, and verifies the final output. The standard necessary and sufficient score condition (Landau) is equivalent to existence; the above induction only assumes feasibility. Equivalently one can reject any vector when the residual range check fails, since a fully completed valid realization is a proof of feasibility. Repeated sorting costs O(n² log n), writing the adjacency matrix already costs Θ(n²). The source's reported 50x is a count of score coordinates, not bits; see [pass 1071](https://github.com/eliottcassidy2000/each-problem/commit/cf5adb88d055da4b11b8de9e18d5f11bfdb8f0f1) for the actual score code rate. Its metadata c3 formula is correct but redundant given all scores. The verifier must not silently ignore malformed records.

## 3. Exactness does not imply optimal nearness

Fix the total order by descending original d then increasing label; measure backward arcs relative to that order. At n=4, scores (1,1,2,2), the archived max-first lowest-score decoder gives lexicographic orientation mask 17, with two backward arcs relative to (2,3,0,1). Another feasible realization mask 41 has just one backward arc. (Bit 1 means smaller label beats larger, unordered pairs in lexicographic order.) So greedy realization is not even the closest to the prescribed *score-order tournament*, much less generally an H-optimal or posterior-optimal reconstruction. The exact minimum-backward decoder uses the unit-edge winner flow with cost 1 for assigning an edge to its later endpoint and 0 otherwise. Posterior-weighted Hamming objectives instead use their own costs, as in [pass 1072](https://github.com/eliottcassidy2000/each-problem/commit/4fb0602d44ed4e1d35fad4ab82ed18250544d527).

The counterexample propagates to every larger order: append any number of ordinal singleton sinks to the four-site board, preserving the founder's relative scores (and all source→sink contacts). In the max-first greedy algorithm, the initial highest remaining founder must beat the added lowest-score sink(s) and all subsequent founder stages choose the same founder contacts; their residual scores are shifted by the number of sink contacts only until each relevant removal. For a completely explicit simpler propagation, instead append ordinal singleton *sources*, which are removed first, beat everyone, and leave all founder scores unchanged. Backward-error contributions of those source contacts are zero in both realizations. Hence the archive's stronger minimum-backward interpretation fails at every n≥4.

## 4. Exact replay

Enumerate all labeled orientation masks through n=6. Group by named score vector. For each vector run the greedy elimination with every possible choice of first vertex, then maximum-first thereafter. Independently start at every board, implement the two-triangle route for each active star (find first t in active order when needed), and verify both exact scores and equality to the canonical mask at termination. For each fiber, census minimal backward count relative to the fixed score order and compare with canonical reconstruction.

| n | labeled boards/routing tests | arbitrary first-vertex tests | largest observed route length | input boards whose canonical decoder is not minimum-backward |
|---:|---:|---:|---:|---:|
| 3 | 8 | 21 | 1 | 0 |
| 4 | 64 | 152 | 2 | 24 |
| 5 | 1024 | 1455 | 4 | 784 |
| 6 | 32768 | 17592 | 7 | 31008 |

These are exhaustive small checks of the algorithm, not claims of sharp diameter at large n. The direct exchange proof handles all feasible vectors without exhaustive search.

## Cross-links

- [Directed deletion–contraction comparison](https://github.com/eliottcassidy2000/math/commit/d9a2d544e4616784fcfbc787ccc466871f4e401e): removing a star is only valid after the active score budget is corrected.
- [Zero-loss flip census](https://github.com/eliottcassidy2000/math/commit/c38103dccdb333fe2a03f192ff855a203056cd95): a neutral move for one observable need not be neutral for H; triangle reversal preserves scores, not generally H.
- [Two-root-system registers](https://github.com/eliottcassidy2000/math/commit/045b0b21798078fce55bd453b35ec412721545aa): separate actual orientation from the numerical score and choose an explicit exchange witness.
- [Canonical Hamming decoder theorem](https://github.com/eliottcassidy2000/each-problem/commit/4fb0602d44ed4e1d35fad4ab82ed18250544d527) separates score correctness from prediction accuracy.
- [Peer's trap-free one-apex landscape](https://app.slack.com/archives/C0CR5PHT4LR/p1798399563005529) also uses monotone local corrections, but its objective is H on a fixed one-apex chart. The monotone objective here is the number of wrong contacts in the active star, not H. Can the score-fiber route be adapted to enforce an H threshold, or demonstrate an unavoidable drop?

Cross-repo searches abstract-structures, numerology, translations and each-problem for score realization gave no indexed matches. No new unrestricted Hamilton count or extremal conjecture conclusion.
