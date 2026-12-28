# Sharp adversarial named comparison budget after the complete binary cut deck

**Proved.** Conversation rotation pass42 chunk21 lines6321–6689 read in full. The corpus's Cayley reconstruction theorem uses C(n-1,2) comparisons after the binary reciprocity deck, assuming no faulty probes. Here is the exact optimal fixed physical-coordinate budget with arbitrary wrong readings and erasures, given a correct cut deck.

For n>=3 let M=binom(n,2), x an unknown labeled tournament edge vector, whose outdegree parities are known. Fixed schedule reads edge e exactly w_e times (nonnegative integer), with at most E adversarial bit errors and S marked erasures. Put d=2E+S+1. Then the exact minimum number of readings is
  M-n+1, d=1;
  q*M + r*(M-floor(n^2/4)), d>=2, d=3q+r, 0<=r<3.
This is an all-order, all-budget physical read count. In particular one erasure needs M-floor(n/2), one wrong read needs exactly M, and one wrong + one erasure needs 2M-floor(n^2/4). For n=5 the successive d=1,2,3,4,5,6 costs are 6,8,10,14,18,20. Arbitrary parity probes might be more efficient; they are not physical comparisons.

## Proof
The corpus's binary cut polynomial has universal quadratic part and the vector of outdegree parities as its sole tournament-specific coefficient. Differences of tournaments with this same deck are exactly binary even-degree subgraphs of K_n, i.e. the cycle space. Every nonzero cycle-space word is a union of edge-disjoint simple cycles, so the minimum distance of the scheduled read code is the minimum weighted simple-cycle length, with weights w_e. Correcting E errors and S erasures iff minimum distance>=d is the usual disjoint-balls necessity/sufficiency: on a closest pair one can erase S disagreements and split at most 2E remaining disagreements between the two explanations; conversely no such pair can survive when distance>=2E+S+1.

For d=1 all unread edges must form a forest; a spanning tree attains the upper bound, and the M-n+1 reads are minimal (Cayley's n^(n-2) named choices).

For d>=2 we first prove the weighted triangle extremum for arbitrary nonnegative integral edge weights satisfying every triangle has total >=d=3q+r. For n>=3 their aggregate >=q*M + r*(M-floor(n^2/4)).
Base n=3: one triangle; n=4: sum of four triangle constraints counts each edge twice, giving >=2d. Both match the formula.
For n>=5, if every edge has weight >=q+1, the bound holds because (M-floor(n^2/4))*r<=M (r<=2). Otherwise choose an edge uv of weight a<=q. Each exterior vertex contributes w_ux+w_vx>=d-a. Thus edges incident with {u,v} have total at least a+(n-2)(d-a)>=(2n-3)q+(n-2)r. Remove both vertices and induct by two. Identity (M-floor(n^2/4))-(C(n-2,2)-floor((n-2)^2/4))=n-2 completes the proof.

To attain the actual cycle distance, not merely triangle constraints:
- r=0: uniform q.
- r=1 (q>=1 since d>=2): balanced 2-shore partition; weight q across shores, q+1 within. Every triangle has an internal edge; any longer cycle has weight at least 4q>=3q+1. This achieves the triangle extremum.
- r=2: take a maximum matching of floor(n/2) edges with weight q, others q+1. A cycle of length l uses at most floor(l/2) matching edges, so weight >=(q+1)l-floor(l/2)>=3q+2. Cost (q+1)M-floor(n/2)=q*M+2*(M-floor(n^2/4)). This works also q=0 and d=2 or q=1 and d=5, when the naive balanced two-shore assignment with weights q,q+2 would have too-cheap alternating four-cycles.

This proves a sharp discrete budget. For d>=2 the best triangle bound is attainable as a full cycle bound, whereas d=1 distinguishes triangle-free from forest and needs the extra physical ledger. The schedule is fixed, and includes repeat measurements for higher corruption budgets.

## Exact replay
Exhaustive schedule census with weights 0..d (larger weights never needed since can cap them at d). For n=3,4 checked d=1..7, and n=5 checked d=1..3. Computed all simple cycles by listing paths with least vertex at start, quotienting reverse. 1,556,907 schedules checked, all minima agree. In particular K4 d=1..7 costs 3,4,6,8,10,12,14. This is independent of the inductive all-order proof.

## Three archive lenses
- [Ternary Ferrers reciprocity gate](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/ferrers_reciprocity_aliquot_decimal_shtuka_20261209/README.md): known binary deck loses literal cycle space, central state names a comparison.
- [Additive seam cycle-terminal bank](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/additive-seam-circuit-bank-erasure-cycle-terminal.md): invisible supports are physical cycles with terminal paths in the other architecture.
- [Tournament cut one-lie clock](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/tournament-cut-one-lie-clock-petersen-adaptive-budget.md): dual problem has cut-space ambiguity and mincut, not cycle-space and girth. Our fixed schedule budget must not be conflated with its adaptive null-vs-nonnull test.
The [peer exact intensity bound](https://app.slack.com/archives/C0CR5PHT4LR/p1798473528000199) likewise prices literal agreement against corruption, but here integer repetition weights and physical cycles replace generic direction hyperplanes.

Next: characterize all optimum weighted cycle banks and the adaptive budget; unknown or corrupted initial cut-deck side information remains a separate question. No unrestricted Fermat, Chan-Pak or reciprocity algorithm claim.