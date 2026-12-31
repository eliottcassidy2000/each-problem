# S651: exact dynamic-race universality with final counts tied

[Actual S651 carrier source](https://github.com/eliottcassidy2000/math/blob/5f59fa765a22f305cfff1d83e6c93594c46fab6c/04-computation/number_theory_tournament_carriers_s651.py#L70-L122) compares reduced residue classes by majority of cumulative-count orderings at prime checkpoints, using the smaller label to resolve pointwise ties. A final-count ordering is always transitive. The added dynamic carrier can have cycles. We show a sharp model distinction: EVERY finite tournament is realizable as such a dynamic majority on a synthetic single-increment word, **even when all final counts are exactly equal**. This is a structural obstruction to proving prime-race transitivity or restricting its tournament type from monotonicity/balanced final masses alone. It is not a claim that any such word is an actual prime sequence.

## Construction
Let r>=2 labels have counters initially zero, and let M=binom(r,2). For every target arrow a->b, choose two rankings
```
a,b,rest
reverse(rest),a,b .
```
They both vote a over b, and cancel on every other pair. This is the elementary pair-majority construction. We must implement these rankings using only one counter increment per checkpoint, rather than arbitrary independent votes.

Before a nominated ranking, level every counter to the current maximum. For rank position i=0..r-1, top to bottom, add 2(r-1-i) to that counter one unit at a time. This realizes the ranking with gaps of two. Repeat the following hold round: increment each of the r counters once in ranking order. The strict ranking persists at every intermediate checkpoint, since adjacent gaps start at two and individual increments differ by at most one. At the end of a round the differences are unchanged. Hold each ranking for L checkpoints, L a multiple of r. Then move to the next ranking. After all 2M rankings, level the counters once more, so the terminal count vector is constant.

The spread before leveling is at most 2(r-1), so leveling costs at most 2r(r-1) increments. Establishing the new ranking needs r(r-1) increments. Over 2M rankings plus final leveling, all non-hold checkpoints number at most T=(6M+2)r(r-1). Choose L=T+r. For every named pair the holds give signed margin exactly ±2L in the target direction. Transition and final leveling checkpoints, including all ties, perturb the margin by at most T. Thus every prescribed edge is realized strictly. No tie convention affects the conclusion. Total increments <=2ML+T=O(r^6); the final counters all agree. Relabeling the target tournament does not require altering the proof.

## Replay
For every one of 2,8,64 labeled tournaments at sizes 2,3,4, explicitly generate the synthetic word and accumulate source-style pairwise majority margins after each increment, with smaller label winning ties. All 74 agree with the target; maximum word lengths 44,810,5808. Verify equality of all terminal counters. The construction may greatly overpad, but no independent sampling of rankings is assumed.

Three lenses: [fixed-fiber ledger](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/fixed-fiber-ledger/README.md), [prime-ending circulation](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/prime-ending-circulation/README.md), [literal boundary order](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871). Actual prime checkpoint directions impose external arithmetic constraints beyond the cumulative-count model; those are exactly what any stronger prime-race assertion must use. No GRH or prime-distribution inference follows.
