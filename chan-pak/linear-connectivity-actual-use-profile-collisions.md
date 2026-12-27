# Actual triangle–pentagon use collisions at linear vertex connectivity

The [eight-site joint arc-use collision](https://github.com/eliottcassidy2000/each-problem/commit/fb17b0e929f4c75ed15e0c5d2fdf1fbb6a93a32f) and [equal-transit wrapping theorem](https://app.slack.com/archives/C0CR5PHT4LR/p1798357843814689) extend to strong pairs at **every sufficiently large order N**, even or odd, with vertex connectivity N/3−O(1). They have equal complete joint (C₃,C₅) histograms on actual used arcs and different Hamilton counts. The full all-length observer on strong tournaments is not addressed.

## Palindromic amplification of the marked founder

Let A,B be the two eight-site founders. Keep the joint arc record

    (C₃(a→b), C₅(a→b), indeg(a)+outdeg(b))

and the pooled vertex record of (outdegree, number of directed 2-edge paths starting) together with its incoming analogue. These agree for the two founders by the cited lift; literal rechecking gives the same records. The ordered path-cover banks, where k is the number of nonempty runs, are

    A: (589,6926,35964,106536,194400,218880,141120,40320),
    B: (585,6918,35964,106536,194400,218880,141120,40320).

They can be computed by enumerating the 8! permutations and choosing k−1 cuts, including a cut at each reversed consecutive arc. Thus all cover differences are nonnegative and the one-run difference is strictly positive.

For even N take ordinal sums of k copies of A or B. For odd N take an even k and insert a common singleton at the center of the ordinal sum. The block-size list is palindromic. Every internal odd cycle lies within one block. If a block has W vertices to its right, its outgoing record (d,p) changes to

    (d+W, p+Wd+binom(W,2));

the incoming record obeys the same formula with the number to its left. Indeed the second step of an outgoing two-edge path either stays in the old block, follows an internal first edge outward, or is an edge of the later tournament. In mirror block positions the outgoing and incoming shifts match. Therefore the pooled marks survive. The joint arc mark also survives: for internal block arcs the third coordinate shifts by total outside size, and for between-block arcs the two short counts vanish while the third coordinate uses only separate degree multisets and the block sizes. Both founders have identical degree multisets. Singleton marks are the same on both sides.

All ordered cover counts of the amplified A-side dominate those of the B-side. To see this, label the global paths in order. Within any one block the set of labels present can be any subset, and their nonempty paths form a local ordered path cover (in label order). The union of the subsets across blocks must include every global label. Given these local covers and the subsets, concatenate each global path in block order; all necessary interblock edges are available. This is a nonnegative polynomial in the local cover-bank entries. In particular the one-run difference is strict, since the one-run count multiplies over the ordinal blocks.

## Wrap and connectivity

Call the amplified blocks U,U'. Add transitive blocks X,Y of the same size h, orienting U→X→Y→U and similarly for U'. Any crossing cycle of length three or five has just one run per block, since two sweeps would require at least six sites. For an old U arc the added C₅ equals

    2h binom(h,2) + h²(indeg(tail)+outdeg(head)),

and C₃ is unchanged. Crossing spokes incident to U read its starting and ending vertex records: the X position pairs with the reverse Y position, so the combined histogram uses precisely the preserved pooled records. Arcs internal to X/Y and arcs from X to Y use only |U| and the totals of directed paths of lengths at most two in U (also equal). Therefore the joint actual-use histogram survives, by the same named marks as in the equal-transit wrapper.

A Hamilton path compresses to a word on the three sectors following the directed 3-cycle whenever the sector changes. For any such word, count its expansions by a product of the sectors' ordered path-cover counts. All coefficients are nonnegative, and there are words with one run in each sector, so the strict one-run advantage of U gives a strict Hamilton gap after wrapping.

Deleting fewer than min(|U|,h) vertices leaves all three sectors nonempty, hence leaves the tournament strong; online routes between any two vertices in one sector may go round the other two. Deleting a whole smallest sector leaves just two one-way sectors and disconnects it strongly. Thus vertex connectivity is exactly min(|U|,h). Choose k within a bounded distance of N/24 (subject to even k in the odd case) and h=(N−|U|)/2. Both parameters are positive for sufficiently large N, and connectivity is N/3−O(1), including odd orders. This does not solve the separate small odd orders 9,11,13.

## Archive parallels

- [The clean single-killer partition](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L14023-L14030): an apparently uniform construction can depend sharply on its sector count. Here short crossing cycles cannot make a second sweep.
- [The complement-fold and T-join witness](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L32190-L32197): a mirrored placement is what preserves the named carrier. Here palindrome block sizes preserve pooled incoming/outgoing records.
- [The fixed-tail two-comb cutoff](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L54087-L54094): endpoint geometry must be kept when adding farther layers. Here polynomial domination uses ordered block restrictions, not an independent run count.
