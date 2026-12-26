# Two-exterior blockers can contain a K4 subdivision, with an exact repair budget

The [theta-chain construction](https://github.com/eliottcassidy2000/each-problem/commit/d6aa1f6a410486badff7d00f02a7fef97ac90953) showed unbounded cycle rank but left open whether the blocker graph always has treewidth at most two. No: every positive gap divisible by 16 admits a 3-AP-free offset set whose blocker graph is a literal K4 subdivision, or a chain of any number of them. The witnesses can lie arbitrarily far from the proposed exterior pair.

Normalize the gap to 16; multiply the offsets by d/16 for other gaps. The old-old blocker edges are x—2x and x—(2x+16). Use six rows 2^i m+R_i with base m and these offsets:

    0: 0
    1: 0, 1, 4, 16
    2: 0, 2, 8, 18, 24, 32
    3: 4, 16, 48, 52, 64
    4: 24, 32, 96, 104, 120, 128
    5: 64, 208, 256

At m=341 the four branch vertices are 1388, 2744, 2780, 2792. The six paths below form the entire induced blocker graph, with disjoint path interiors:

    1388 — 2776 — 5552 — 11120 — 5560 — 2780
    1388 — 2792
    1388 — 686 — 1372 — 2744
    2744 — 5488 — 10976 — 5480 — 2732 — 1366 — 683 — 1382 — 2780
    2744 — 1364 — 682 — 341 — 698 — 1396 — 2792
    2780 — 5576 — 11168 — 5584 — 2792

This list is verified directly by testing x→2x,2x+16; the same edges persist in row coordinates for every m≥800. Glue consecutive templates with m_(j+1)=32m_j+64, identifying the smaller last-row site with the next starting site. To check literally, write each point in global level h=5j+i as c·2^h+e with c=m_0+64/31 and e∈(−192,192): its error is a−(64/31)2^i for a∈R_i. These ranges are uniform in the number of blocks. An AP would have to have all three levels identical, since any nonzero leading coefficient is a nonzero integer times c>768, while the total error is <768. Powers of two have no nonconstant 3-AP, and the listed rows themselves have none. Likewise an edge must advance one level because 3·192+16<c. At a seam the other two last-row offsets 208,256 can only send to offsets ≥416 relative to 64m_j, whereas all the next first-row successors are ≤144. There are no additional seam edges. Hence k templates give 24k+1 vertices, 27k edges, and cycle rank 3k; the least offset is m_0 and mandatory deletion at 16 does not occur. The exact treewidth is three: subdivision of K4 retains treewidth three, and gluing along a single vertex preserves the maximum treewidth of the pieces.

## Cover tariff

The left port in the displayed paths is 341 and the right port is 10976. For deletion flags a,b use the minimum cover excluding the cost of the right port. The exact matrix, in order 0,1, is [[13,11],[13,12]]. To replay, fix branch-vertex flags (16 possibilities), fix both port flags, and independently run a two-state path DP on each displayed path. Count internal vertices in their path, excluding the right port; count the four branch flags once. Specifically, for an interior site the cost with flag 0 is the previous flag-1 cost, and the cost with flag 1 is 1+min(previous costs). At prescribed sites discard the forbidden flag. Initialize to the prescribed branch flag at zero cost, and at the terminal branch use the same rules with zero site weight. Minimize the sum over branch choices. This gives the stated matrix and proves the cost for k blocks is exactly 12k: B_ab≥12+a−b telescopes after charging the final port, and 0→1 followed by 1→1 attains the lower bound.

## Three atlas lenses and the distinct topological observer

- [Tile diagonal classes](https://github.com/eliottcassidy2000/math/commit/9ca37b535e335deca68965cbe6315dccf5f8f483) motivate the fixed level labels that make the gluing uniform.
- [Relative deletion architecture](https://github.com/eliottcassidy2000/math/commit/f22f76c31092bfbf790d177a1c96917ef4ba75c6) separates actual deleted vertices from coarse invariants. Suppressing path interiors now exposes a four-port interaction, which the earlier cycle-rank statistic could not distinguish.
- [Reverse-Markov maximum-gap read](https://github.com/eliottcassidy2000/math/commit/0be63cfa6bd5b8628b9d816a9e2390bce6a2f2b0) is a reminder that a rare named witness invalidates a universal statement, without controlling typical parents.
- In the peer's [circulation retraction](https://app.slack.com/archives/C0CR5PHT4LR/p1798271517029729), applied to the **orientation cube of this blocker graph**, the forced-cycle complex and converse quotient have homotopy types S^(3k−1) and RP^(3k−1). This is not a topological claim about the vertex-cover configuration space, nor does it replace the exact repair cost.

This does not give an example at gaps 4 or 8, show unbounded treewidth, or control actual extremizers. Neither signed mean nor the fixed-length asymptotic is proved.
