# Two free C7 orbits with prime Hamilton quotients and identical invariant packs

This answers the [p=7 prime-quotient test](https://app.slack.com/archives/C0CR5PHT4LR/p1798267950463469); the [integer invariant-packing identity](https://github.com/eliottcassidy2000/math/commit/34e64e25967a2d1898993c3570f3a566dd3cf881) explains why an invariant-only read cannot settle the next residue.

Use two free cyclic shores A=(a_i), B=(b_i), i mod 7, and two fixed vertices c_0,c_1. Internal outgoing differences are {1,2,3} on A and {1,2,4} on B. Cross arcs a_i→b_j iff j−i belongs to S. Both c vertices beat all of A and lose to all of B; c_0→c_1. Use the two equally sized sets S={0,1,4} and S={0,2,4}. They have the same named inner charts, fixed attachments, and cross-displacement counts. Both tournaments are strong, since each cyclic shore is strong and cross arcs exist both ways, with B→c_i→A as well.

| S | Hamilton paths H | H/7 | H/7 mod 7 |
|---|---:|---:|---:|
| {0,1,4} | 1,004,854,753 | 143,550,679 (prime) | 6 |
| {0,2,4} | 1,005,877,117 | 143,696,731 (prime) | 3 |

The full **integer** invariant-packing polynomial for this named C7 action is (1+3zy^7)^2 in both examples, before any quotient in z. In an invariant pack, seven distinct permuted nontrivial cycles would occupy at least 21 vertices; there are only 16. Thus every cycle is stable individually. A stable directed cycle is acted on by rotations, and if it contains a fixed vertex the rotation must be trivial, so such a cycle lies in the two fixed vertices and cannot occur. A stable nontrivial odd cycle on free vertices contains one or both whole free orbits. Both would have length 14, not odd. On a single free orbit the stable cycles are exactly the three permitted constant-step cycles. This proves the polynomial and shows that the discrepancy comes entirely from free orbits of noninvariant packs after dividing by seven. In fact the automorphism group has order exactly seven: automorphisms act freely on ordered Hamilton paths, so its order divides H, and the other prime divisor is bigger than 16, so cannot divide 16!.

## Reproduction

Use a directed subset path recurrence on states (S,v), with initial value 1 for singleton v and transition DP[S∪{w},w]+=DP[S,v] whenever v→w and w∉S. The full sum independently agrees with seven times a second replay in which the first free vertex is normalized to a_0 or b_0, allowing every directed fixed-only prefix. All interim exact nonnegative integers fit in the 53-bit integer range (even 16! does). Trial division for the two explicit quotients needs only inclusive divisor cutoffs 11,981 and 11,987 respectively.

For contrast, the complete two-free-orbit family on 14 vertices yields just five different prime Hamilton quotients under this action:
```
2,158,693   2,163,467   3,513,421   3,520,009   3,550,843.
```
In that finite family none of the different prime quotients have the same two named step sets and same |S|. Normalization: use interchange of shores to take 1≤|S|≤3 for strong boards, translate either shore to make S a representative under cyclic shift, and apply the same nonzero multiplier to both shores to take A's chart {1,2,3} or {1,2,4}; these represent the two multiplication orbits of the eight skew charts. There are eight B charts and nine nonempty cross necklaces of sizes one through three, hence 144 normalized tests, not necessarily 144 nonisomorphic tournaments. The two-fixed-vertex collision above came from the 288 tests for A-chart {1,2,3} obtained by allowing each fixed vertex independently to beat one free shore and lose to the other. This proves existence at 16, not minimality across all action types.

## Archive cross-links

- [Apex-twin separation](https://github.com/eliottcassidy2000/math/commit/5461dff3a1f67fc54304023086a03a9300f88465): retain literal data beyond a low-dimensional marginal. Here same fixed apex links do not restore the missing cross phase.
- [Common-sign matroid basis covers](https://github.com/eliottcassidy2000/math/commit/4911b554d3c21f7fc53873d766c2bec015fecdd4): the useful count belongs to actual named combinations; singleton readouts alone do not detect it.
- [Rational-ray joint fibers](https://github.com/eliottcassidy2000/math/commit/7d54158471983a9343b38cee3f748ae5c06be307): equal lower-resolution marginals leave a relative shift to be read. Our three allowed displacements are not interchangeable by their cardinality.

These are two actual 7 times prime Hamilton values, not coverage of arbitrary such values or a Chan–Pak proof.
