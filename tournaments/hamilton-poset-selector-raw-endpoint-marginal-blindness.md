# A minimum-size loss of the Hamilton ideal selector at t=1

Use the exact [protected row-code construction](https://github.com/eliottcassidy2000/each-problem/blob/25c77e072f09a6915afec7912dbe56d9b5d719c5/tournaments/lagrange-exact-poset-protected-capacity.md) for the chain a<b. Label the protected cyclic triangle 0,1,2 and the pairs a=(3,4), b=(5,6), with the root 0 beating 3 and 5 and losing to 4 and 6. Both internal arcs point from plus to minus. On protected sites 1,2 the plus row of a is (−,−) and that of b is (−,+); minus rows are opposite. Vertices 3 and 4 see both b-sites with signs + and − respectively. This lists every arc. The scores are all zero. The only legal active pair initially is a, and b is then legal. In particular, deleting a is an ideal; deleting b is not.

Yet both five-vertex residuals have 15 Hamilton paths. Even the start and end count at each of the five sites is 3 in both cards; the reads agree on every protected label. The joint start/end matrices, taking the protected sites first and the surviving pair in plus/minus order, are

    legal                  illegal
    0 1 1 0 1              0 0 2 0 1
    1 0 0 1 1              2 0 0 0 1
    0 1 0 1 1              0 2 0 0 1
    1 1 1 0 0              1 1 1 0 0
    1 0 1 1 0              0 0 0 3 0

These matrices may be checked by enumerating the five-site orders, or by initializing D_x({x},x)=1 for each start x, then extending D_x(S,v) to D_x(S∪{w},w) exactly on arcs v→w with w outside S. The DP counts all paths, with up to three for a common ordered endpoint pair.

For any regular parent and any candidate pair, let b be the number of remaining sites seeing the pair identically. On the m-site deletion card the scores are the sums of the corresponding two old pair rows, so their squared norm is 4b. The normalized weighted Hamilton polynomial has quadratic coefficient 1−4b/[m(m−1)] for m≥3; only adjacent edges contribute after cancelling disjoint-edge terms. Thus the degree-two read tests the legality of every *single move* from a regular card, with no extra protected budget or sign restriction. Iterating this test from the regular parent reconstructs the ideal lattice even if coefficients on arbitrary nonreachable cards suffer cancellation. In the displayed cards the quadratic coefficients are 1 and 3/5. Path reversal makes the polynomial even, and the two t=1 values agree, so the quartic difference cancels the quadratic difference exactly.

A labeled chain with two active pairs needs at least three protected sites by the cited capacity theorem. Below total order seven a regular parent having at least three sites after pair deletion has order five, and its three-site cards have 3 paths if regular and 1 otherwise. This witness is therefore minimum-size for the regular-parent comparison with a nondegenerate residual. Among the nine row-code completions of this particular optimal-budget chain with fixed protected cycle and root colors, three have the raw-H collision and six have legal/illegal counts 15 versus 11. This is not a negative result about other specially engineered unweighted selectors or Chan–Pak realizability.
