# A cyclic-core decoder counts optimal moves, but an arbitrary score slice can be hard on isolates

The [width-based cyclic-core optimizer](https://github.com/eliottcassidy2000/math/blob/3e815959510f5f238b974adbcfbd96b3562ff4b7/research/erdos600_unit_resize_cycle_core_treewidth_exact_decoder_20261214.md) computes the maximum balanced gain in 3^(w+1) poly(input size) with a supplied width-w skeleton decomposition. In the same time it also counts all maximizing moves and supports exact uniform sampling of them. In contrast, on the decision language of marked objectives with binary-encoded integer scores, merely asking whether a specified score occurs is NP-complete even when there are no eligible edges. Counting at that score is #P-complete. The hardness statement is for compact marks, not for explicitly expanded lifts with exponentially large degrees.

## Optimal count: retain ties, not the entire score distribution

Store a pair (v,c) at each state, where v is its best score and c its number of realizing assignments. To merge alternatives take the higher score, adding their counts on a tie. To compose disjoint pieces add the scores and multiply their counts. At a join, bag signs are fixed in the named state; they are not choices on either child, so the product counts the choices off the bag once. The original decomposition assigns each vertex and edge contribution to one place, and each complete sign vector determines exactly one allocation of internal net totals and one state on each named boundary. Thus neither alternative counts nor products introduce duplicate realizations. The operations also apply inside the peeled-tree and suppressed-path tables. Counts are at most 3^n, so carry O(n) bits. At the root require net total zero. To sample exactly, backtrack, choosing among tied alternatives with probability proportional to their recorded counts and independently sampling child witnesses once their states are chosen.

## Exact-score hardness without an edge

Reduce indexed Subset Sum on positive integers a_i, target T, with 0<=T<=Σa_i. For item i use two isolated signed sites x_i,y_i. Use n additional isolated sites z_i. Give x_i marked weight a_i+B^i and y_i weight B^i, while z_i has marked weight B^(n+i). Here B is an integer greater than 6+2Σa_i. Prescribe the exact score

    T + Σ_(i=1)^n B^i − Σ_(i=1)^n B^(n+i).

An equality of signed scores is equivalent to the separate digit equations

    Σ_i a_i x_i=T,       x_i+y_i=1,       z_i=−1.

Indeed the constant discrepancy has magnitude <B, so vanishes by reduction modulo B. Divide out by B and repeat; each successive coefficient discrepancy has magnitude <B, so is zero. The only ternary pairs with x_i+y_i=1 are (1,0) and (0,1). Balance is automatic: each pair supplies one and the n fixed sites each supply −1. Thus there is exactly one balanced sign vector for each indexed subset solution. All marks have polynomial bit length and are nonnegative. An out-of-range T can be treated separately. Both decision and counting membership follow by evaluating a sign vector; hardness uses the standard [parsimonious exact Subset Sum reduction](https://proceedings.neurips.cc/paper_files/paper/2020/file/b1adda14824f50ef24ff1c05bb66faf3-Supplemental.pdf#page=11).

There is no conflict with polynomial maximum gain on isolates: sorting finds the extreme score, but its distribution can contain a hard arithmetic subset-sum slice. Tracking all scores would make the core decoder only pseudopolynomial in the score range. This separates a maximum together with its multiplicity from the apparently similar task of retaining every attained score.
