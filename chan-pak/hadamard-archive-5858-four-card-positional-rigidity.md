# Archive pass 1: rigidity of the four-card cancellation inside the one-backward tournament

**Status:** new all-order scoped theorem for sparse tournament family; Chan–Pak remains open. Historical input: [four-card forced-loss lift](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/four_card_forced_loss_lift_20261208/README.md), with preceding [Ford/Ferrers repunit](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/ford_ferrers_ternary_repunit_20261208/README.md) and following [four-card fractal seam](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/four_card_fractal_seam_20261208/README.md). Chronological source index 5858 (zero-based), Dec 8.

## New theorem: the mixed-zero seam is unique in this whole positional family

Take increasing order 0,…,N, N≥4, with the only initial backward edge N→0. Fix 2≤a<b<N. Boolean edit x reverses 0→a; edit y reverses b→N. Write H_xy for Hamilton path count. The four-card induced square on {0,a,b,N} is identical for every such choice (all four isomorphism classes), yet

H_11−H_01−H_10+H_00
=2^(a+N−b−2)−[b=a+1]−[b=N−1]·2^(a−1)+2^(b−a−1).

In particular the mixed difference is zero **if and only if** a=N−2, b=N−1. It is strictly positive at every other position: for b<N−1 the first positive term already exceeds the possible unit correction, and for b=N−1 the first and third terms cancel, leaving 2^(b−a−1)−[b=a+1]. Thus the historical lift is not just one elegant example; it is forced within the complete two-parameter family. The ambient size still need not be six.

## Proof by literal gain/loss path language

An x-gain uses the newly reversed arc a→0, and an x-loss uses the deleted arc 0→a. In either case it cannot use the other backward arc N→0 simultaneously with a→0.

At y=0, the gains are exactly the paths with sole descent a→0. Choose freely which of 1,…,a−1 lie before a; the rest, including everything above a, follow 0 in increasing order. Count 2^(a−1). No 0→N issue arises because b>a and b<N supplies an intermediate vertex. The losses use sole descent N→0, with 0 immediately followed by a. All 1,…,a−1 must appear before N, a after; each of the N−1−a later interior vertices independently chooses a shore. Loss count 2^(N−1−a). The increasing path itself is not a loss, since a≥2.

Switch on y. Old gain paths using b→N disappear exactly when b=N−1, losing 2^(a−1). New gain paths can use two descents, necessarily a→0 followed later by N→b (the opposite order is impossible since a<b). Split the smaller a−1 vertices between the first two runs; split the N−b−1 open upper vertices between the second and third runs; all a+1,…,b−1 are in the middle run. The independently chosen subsets give 2^(a+N−b−2) words. Exactly one is forbidden when b=a+1: the middle run would consist solely of 0,N and require the absent 0→N. These are all new gain paths. The new sole-descent N→b path family cannot use 0→a since 0,1,…,b−1 already precede N. The old x-loss paths are removed by y exactly when b is the last vertex before N, forcing b before N and all b+1,…,N−1 after, with any subset of a+1,…,b−1 before. So the loss count falls by 2^(b−a−1).

Subtract loss change from gain change to obtain the formula. This is exact path language, not a numerical independence assumption.

## Consequence for transfer

The induced four-card observer records the switching pattern but not the marked spacing a,b,N. Its class square cannot certify a vanishing second Boolean derivative of H. Within this terminal one-backward construction, the exact repair is the geometric terminal boundary (a,b)=(N−2,N−1); moving even one endpoint loses cancellation. To construct equal step changes at two different slots for Chan–Pak, a genuine separator must retain these counted path-language conditions in each child rather than only four card types. The new formula is a necessary filter on this family, not a global obstruction to other architectures.

Supporting routes consulted:
- [Anonymous score seam / marked equality contraction](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/anonymous-score-seam-and-equality-contraction-budget.md): keep the marked seam rather than the anonymous score.
- [64-tiling weighted gluing](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/64-tiling-sudoku-shadow-weighted-gluing.md): independent arc bits do not mean independent physical responses.
- [Numerology 17](https://github.com/eliottcassidy2000/numerology/blob/main/17/README.md): square-sum 17 endpoint and original 17 Hamilton paths are independent occurrences, not evidence of equality.
- [Triangle-circulation translation](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/triangle-circulation.md): the difference, not separately bounded unsigned quantities, is the actual invariant. Here gains and losses must remain separate before cancellation.

Verification: independent subset dynamic program over literal tournaments for all 84 choices 4≤N≤10, 2≤a<b<N, all four signings; all mixed differences match. The seven zero cases were exactly the terminal pairs. This finite replay supplements the all-order argument.

Next falsifiable test: allow the second reversed edge to terminate at c<N and derive its exact mixed response with the same counted runs. 
