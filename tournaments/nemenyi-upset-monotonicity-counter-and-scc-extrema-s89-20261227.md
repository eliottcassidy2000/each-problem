# Upset monotonicity fails, exact cross-SCC flip sign and extrema reduction

Source [S89](https://github.com/eliottcassidy2000/math/commit/78822f618ac13f305f6aa8c10118d6433f66a2e3). The archival conjecture asserts that if i has lower outdegree than j but i→j, reversing this upset always strictly decreases H. It is false even among strong tournaments.

Explicit outgoing bitmask boards:
- n7: [60,73,42,64,14,26,53], outdegrees [4,3,3,1,3,3,4]. Arc 1→6 is upset; reversing gives [60,9,42,64,14,26,55], both H=123.
- n8: [178,148,41,131,140,154,63,68], outdegrees [4,3,3,3,3,4,6,2]. Arc 7→2 is upset; reversing gives [178,148,169,131,140,154,63,64], and H **increases** 465→467.

Rows encode bit j for the edge toward vertex j, zero-based. Exact subset Hamilton DP and strong connectivity in both directions certify all four boards. The first disproves strictness, second even weak monotonicity. Ordinal spectators preserve the score difference of the flipped endpoints and the H difference for every larger order, though these padded boards need not remain strong. The n8 example makes no claim to be the minimum strict counterexample (the n7 search was not exhaustive).

## Exact cross-component flip sign

Consider an arc a→b between different SCCs of T. None of the old directed cycles uses it, so all existing odd-cycle packs remain valid after the flip to b→a. Thus H cannot decrease by the OCF identity. Unless a,b are consecutive singleton SCCs, there is a vertex c with a→c→b before the flip: an intermediate SCC supplies one, otherwise a nonsingleton first component supplies an out-neighbor of a, or a nonsingleton second supplies an in-neighbor of b. Then the flip creates a new directed triangle, absent from previous packs, so H strictly increases. If a,b are consecutive singleton SCCs, reversal simply swaps their places in the ordered SCC word and H is unchanged.

For an intra-SCC flip, external arc directions remain ordinal; H change equals the flipped block's H change multiplied by all other SCC H counts, whether or not that block splits after flipping. Hence a weak local minimum (no decreasing single flip) occurs exactly when each of its SCC-induced tournaments is a weak local minimum in its own order. A nonstrong tournament of order n≥3 always has some inter-SCC strictly increasing flip (if any nonsingleton component there is an incident inter-SCC arc; if all singleton, use nonconsecutive ones), so every weak local maximum is strong.

This reduces the archived 'all local minima transitive' assertion to the still-open strong local-minimum question; the upset counterexamples invalidate the proposed proof, not that conclusion. It also gives an immediate H=2^d+1 for one reverse from a transitive order with d≥1 intervening vertices: new odd cycles contain the back arc and an odd number of the d intermediate vertices, so 2^(d−1) cycles, each pair intersects. Thus H=1+2^d (and d=0 adjacent swap leaves H1).

The peer's [two-row contact barrier](https://github.com/eliottcassidy2000/math/blob/772f3b7792c15fee1cc9c14c2bfa6c8a02df5761/research/two-apex-fixed-contact-unbounded-hamilton-barriers.md) and [strong score-superlevel disconnected fibers](https://app.slack.com/archives/C0CR5PHT4LR/p1798399970224629) similarly distinguish restricted monotonicity from ambient H extrema. No proof of a universal decreasing route or an unrestricted Hamilton extremum follows.