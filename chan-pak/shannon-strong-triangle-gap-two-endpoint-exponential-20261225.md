# Strong triangle partitions: an improved exponential lower bound

Extend [Parmenides's exponential gap](https://github.com/eliottcassidy2000/each-problem/commit/b7194b25f8032a042a5578cd9293fa869aba438e), [the linear gap](https://github.com/eliottcassidy2000/each-problem/commit/d8947fec710302d9c5a2d85d2b51e5a49fb7775e), and [the exact optimal adjacent-return chain](https://github.com/eliottcassidy2000/each-problem/commit/09bd4b1b69c8c6d28eeedc6ec45700d678bbde5c). The last provides an upper construction; here we improve the general lower certificate by keeping both endpoint choices of every triangle on a quotient cycle.

**Theorem.** For any strong tournament partitioned into d≥2 directed triangles,
```
H(T)/3^d ≥ exp(κd),
κ = log(17/9)log3 / (log(17/9)+4log3+log(3/2)) > .1285.
```
Asymptotically liminf d^(-1)log(H/3^d)≥.138895..., and if all inter-block seams are uniform the much stronger H/3^d≥3^d−(−1)^d holds.

Proof. Let m be the maximum matching size of nonuniform block-pair seams. Disjoint six-site stocks give H/3^d≥(17/9)^m by the checked pair bound and OCF; unmatched triangles can choose their baseline independently.

Use the strong semicomplete block quotient (an arrow indicates existence of an actual directed cross-arc), which has a spanning directed cycle by the longest-cycle insertion argument in the cited proof. Let e be the number of nonuniform seams along that chosen cycle. For d≥3 the unoriented set of these seams is a subgraph of a d-cycle. Unless the whole odd cycle is nonuniform, its matching number is at least e/2, since each path component has a matching of size ceil(number of edges/2), or a full even cycle does. Thus e≤2m, except the full odd cycle with m≥(d−1)/2. For d=2 the two directed quotient edges require one nonuniform pair and e=2≤2m.

Fix one actual arc across each nonuniform seam on the spanning cycle. For every block whose incoming or outgoing quotient seam is uniform, that seam imposes no restriction on its corresponding physical endpoint. We now fill each triangle with an arbitrary nonempty directed path between prescribed endpoints, respecting the ports:
- No fixed endpoint: 9 paths (three each of lengths 1,2,3 counted in vertices).
- One fixed endpoint: 3 paths (one each of lengths 1,2,3).
- Both fixed: one simple directed path, including the singleton when the endpoints coincide.

Thus the product of choices, before checking oddness, is 9^d/3^(2e). Each nonuniform arc fixes exactly two endpoint slots; this accounting includes mixed seams between a marked and an unmatched block, rather than treating them as uniform. Any block with at most one fixed endpoint permits at least a 1/3 fraction of its choices of either parity, irrespective of all the other blocks. If such a block exists, at least a 1/3 fraction of the constructed cycles are odd. Each is a named simple directed physical cycle, of length≥3 (a two-cycle cannot occur in a tournament). Distinct choices have distinct physical directed cycles, since the spanning block traversal and internal paths are recoverable from the cycle up to its start. Giving each odd cycle weight 2, with no other selected cycles, yields H/3^d≥(2/3)3^(d−2e). If every block has both ports fixed, e=d; the target weakened bound (2/3)3^(d−4m)≤1 is already covered by baseline, using m≥floor(d/2). The same baseline handles the full odd exception to e≤2m. Hence in all cases
```
log(H/3^d)≥max(m log(17/9),(d−4m)log3−log(3/2)).
```
The second expression is obtained by dropping extra options, not by assuming nonuniform seams only link marked blocks. If m≥1 absorb log(3/2) into m log(3/2), then balance the two affine functions of m to get κ. Leaving the constant unabsorbed gives the asymptotic exponent .13889547699.... If m=0 all blocks have both endpoints free and the exact odd choice count, multiplied by two, is 9^d−(−3)^d. This gives H/3^d≥3^d−(−1)^d and also implies the displayed uniform theorem.

This lower bound is not sharp. The [adjacent chain construction](https://github.com/eliottcassidy2000/each-problem/commit/09bd4b1b69c8c6d28eeedc6ec45700d678bbde5c) has relative growth base (5+sqrt41)/6≈1.90052; I independently derived the three local cases and replayed the minimizing chain up to d=5 (3,17,97,553,3153), matching the peer. The main general gap is now between exp(.138895...) and that constructive upper base asymptotically. The proof requires a full directed-triangle partition and says nothing about exact unrestricted Hamilton-count coverage.
