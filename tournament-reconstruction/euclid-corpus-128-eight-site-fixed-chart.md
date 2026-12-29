# Fixed forward tournament staircase charts: exact order eight and a local strip theorem

Corpus revisit 128, actual missing range chunk32, lines10655–11010: Petersen tree-code selection, conditional corner rewrite, Hamilton-spine coordinate compression, aliquot mixed difference 12, and the 16→12 class chart. A chart fixes some chord directions while other chord bits are free, with a fixed forward Hamilton spine on positions 1,...,n.

## Exact order-eight result

The minimum fixed-coordinate universal chart at n=8 has 17 free bits (21 spine-chord bits minus four fixed). Exactly five maximal-size fixed sets attain it:

```json
[[[1,4],[1,8],[2,7],[5,8]],[[1,4],[1,8],[3,6],[5,8]],[[1,4],[2,5],[3,6],[5,8]],[[1,4],[2,5],[4,7],[5,8]],[[1,4],[3,6],[4,7],[5,8]]]
```

All fixed arcs must be forward, since the transitive tournament has a unique oriented Hamilton spine and all its chords forward. All length-two and length-four chords must be free at every n where they exist. To see the first, place one isolated ordinal strong component C3 at the desired consecutive three positions, with the rest transitive singleton components. All paths respect SCC order. For length four, put a cyclic composition A→C→B→A on five sites, with A,B singletons and C a directed triangle. Every Hamilton path closes. If A occurs before B, A must be first and B last. If B occurs first in the A/B subsequence, they form a consecutive B→A block; paths with their remaining sites split into two C runs close by the triangle orientation, and paths with all C sites on one side close by the cross arcs. Thus the first-to-last arc of this five-site component is backward in every spine. Padding by ordered singleton sites transplants this obstruction to any length-four chord.

This reduces order eight to 11 possibly fixed chords of lengths 3,5,6,7. Exact number of universal charts by fixed count 0,1,2,3,4:

    1, 11, 41, 50, 5.

No size 5 or larger universal set exists. Thus the unrestricted 13-bit address bound (ceil(log2 6880)) is separated by four bits from this independent-coordinate model. This does not rule out conditional corner elimination.

## New eight-site obstruction local windows miss

The four fixed chords {14,17,28,58} pass *every* proper consecutive interval's universal-chart test through order seven, but fail at n=8. The witness is the tournament on increasing spine reversing exactly {16,17,18,26,35}. Its H=279. The histogram of backward masks on the four requested chords in the stated order, over all Hamilton paths, is

    masks 0,...,15:
    0,27,36,27,9,12,15,33,18,12,39,9,9,9,6,18.

So every nonzero mask occurs and zero never does in this witness. The global census also finds every proper subset of the four fixed chords universal at n=8, despite the entire set failing. This is an actual cross-window obstruction, not a dimension estimate.

## Finite replay and local-to-global theorem

For each n=4,...,8, enumerate fixed spine-chord masks in increasing order, skipping masks already assigned to an isomorphism class. Decode the tournament and DFS its Hamilton paths. Every spine encoding equivalent to the representative is obtained this way: an isomorphism to a fixed-spine tournament is precisely a listing of the representative along such a path. Mark all those masks. Thus disjoint orbit lists are complete. For each class project its backward masks to the permitted fixed-chord bank and take their upward Boolean closure (elementary subset zeta OR transform). A fixed-forward set F succeeds iff the complement of F belongs to that class's upward closure. Intersect across the classes. This uses no probabilistic isomorphism detector.

The replay visits 2,097,152 spine masks at n=8, finds exactly 6,880 classes, tests all 2,048 candidate fixed sets after lengths 2/4 are excluded. At n=4,5,6,7 the independent full bank gives class counts 4,12,56,456 and universal forward-chart fixed-count histograms respectively (1,1), (1,2,1), (1,4,4,1), (1,7,13,4). The first 7-window failure matches corpus, but the n8 obstruction is not a translate of a previous one.

The following 39 minimal forbidden sets at n8 (after length2/4 exclusion) include witness masks in the full lex-ordered list of n8 chords, a one means reversed. All smaller proper subsets survive the full class bank.

```json
[{"edges":[[1,4],[1,6]],"w":396},{"edges":[[1,6],[1,7]],"w":43795},{"edges":[[1,4],[1,7],[1,8]],"w":2848},{"edges":[[1,7],[2,5]],"w":43795},{"edges":[[1,4],[1,8],[2,5]],"w":13088},{"edges":[[1,7],[2,7]],"w":43795},{"edges":[[1,6],[1,8],[2,7]],"w":2592},{"edges":[[2,5],[2,7]],"w":13056},{"edges":[[1,7],[1,8],[2,8]],"w":43808},{"edges":[[1,6],[1,8],[2,5],[2,8]],"w":13088},{"edges":[[2,7],[2,8]],"w":451776},{"edges":[[1,6],[3,6]],"w":396},{"edges":[[1,7],[3,6]],"w":43795},{"edges":[[1,4],[2,7],[3,6]],"w":30},{"edges":[[2,8],[3,6]],"w":451776},{"edges":[[1,4],[1,8],[3,8]],"w":58926},{"edges":[[1,8],[2,5],[3,8]],"w":13088},{"edges":[[1,8],[2,7],[3,8]],"w":15072},{"edges":[[2,8],[3,8]],"w":451776},{"edges":[[3,6],[3,8]],"w":221184},{"edges":[[1,4],[1,7],[4,7]],"w":2320},{"edges":[[1,6],[1,8],[4,7]],"w":13088},{"edges":[[1,6],[2,5],[4,7]],"w":24},{"edges":[[2,7],[4,7]],"w":13056},{"edges":[[2,8],[4,7]],"w":451776},{"edges":[[1,4],[1,8],[3,6],[4,7]],"w":124},{"edges":[[1,4],[2,5],[3,6],[4,7]],"w":26},{"edges":[[1,8],[2,5],[3,6],[4,7]],"w":32},{"edges":[[1,7],[1,8],[3,8],[4,7]],"w":2336},{"edges":[[2,5],[3,8],[4,7]],"w":1920},{"edges":[[1,6],[1,8],[5,8]],"w":58926},{"edges":[[1,4],[1,7],[2,8],[5,8]],"w":2360},{"edges":[[1,8],[2,8],[5,8]],"w":13024},{"edges":[[2,5],[2,8],[5,8]],"w":41984},{"edges":[[1,8],[2,5],[3,6],[5,8]],"w":1583},{"edges":[[2,7],[3,6],[5,8]],"w":1536},{"edges":[[3,8],[5,8]],"w":221184},{"edges":[[1,8],[4,7],[5,8]],"w":13088},{"edges":[[2,5],[3,6],[4,7],[5,8]],"w":1664}]
```

Minimal obstructions of any order persist on consecutive intervals at all larger orders, since ordinal padding forces the designated positions. This gives the following analytic bound for all n≥7, even if additional, longer chords are fixed: *at most n−4 of the length 3,5,6 chords can be fixed*. Here are the needed finite forbidden patterns from n≤7, with A_i=(i,i+3), B_i=(i,i+5), C_i=(i,i+6) indicating the arc fixed forward:

    A_i B_i=0, B_i C_i=0;
    C_i A_(i+1)=C_i B_(i+1)=C_i A_(i+2)=0;
    B_i A_(i+2)=0;
    A_i A_(i+1) A_(i+2) A_(i+3)=0.

Each is present in the minimal forbidden list at n6 or n7. To verify without a chart census, their witnesses can be obtained by the DFS above stopping when the specified pair/quartet has no simultaneous forward spine. Ordinal-padding proof ensures they apply at all indices.

There are n−3 possible A slots. Within each slot count its chosen A,B,C; at most one except for A+C. Any consecutive run of C slots can have A+C only at its first site. Each C run is followed by an empty slot (both A and B forbidden there); such a slot exists because C indices end at n−6. Charge one empty slot to each double. This shows total ≤n−3. Equality would force every empty slot to be charged. If there are no C runs, the last two slots have A, and B_i A_(i+2)=0 recursively forces every slot to have A, impossible by four consecutive A. If there are C runs, let r be the last C index. The slots after r+1 must all be occupied, since the last empty charge is at r+1. The last two A slots again force all these to be A, in particular r+2≤n−4. But C_r forbids A_(r+2), contradiction. Thus ≤n−4.

That bound is sharp as a relaxation of all n≤7 consecutive-window conditions. For n≥9 set C1,...,C_(n−7), A1, B_(n−5), A_(n−4) fixed, others free. The n≤7 minimal forbidden patterns do not occur (check all seven-window translates by the finite list). For n7 fix three consecutive A, for n8 fix A1,C1,C2,A5. This sharpness is *not* a proof of universality at n>8; indeed independent n8 conditions add more guards. The strip alone cannot support a near-information-optimal n log n compression, which would have to use long chords or conditional rewrites.

## Historical and peer lenses

- [Perpendicular staircase matching fibers](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/05-knowledge/results/ramanujan_perpendicular_staircase_tournament_seam_matching_fibers_20261212.md): named seams survive where unmarked geometry merges.
- [Cube / Zeckendorf Ferrers packing](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/05-knowledge/results/tournament_cube_zeckendorf_ferrers_packing_20261209.md): literal missing cells matter; here marked forbidden sets are upward closed.
- [Three-to-five universal fold ledger](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/05-knowledge/results/three_to_five_universal_fold_ledger_20261208.md): equal local costs can fail on a joint context.
- [Hardy's guarded Fredkin circuit tariff](https://github.com/eliottcassidy2000/each-problem/commit/274c434744f433642601a13612fc1113e513f005) clarifies why class-preserving conditional transformations cannot be substituted for fixed independent coordinates. The new four-chord obstruction can be used to test dynamic guards. Neither unrestricted encoding locality nor Chan–Pak is solved.

Future: add the order-eight window constraints to the strip automaton, or seek minimal forbidden families with unbounded chord length. The numerical aliquot mixed difference 12 matches the small chart but supplies no implication for the n8 count 6880.
