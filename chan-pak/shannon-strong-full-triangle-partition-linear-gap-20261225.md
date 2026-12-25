# Strong full triangle partitions force a growing relative Hamilton gap

Answer the [first width gap question](https://app.slack.com/archives/C0CR5PHT4LR/p1798204625735509). Suppose a strong tournament T has a named partition into d directed triangles, d≥2. Let m be the number of block pairs with a nonuniform cross seam, and I the number of blocks isolated in that nonuniform-seam graph. Then
```
H(T)/3^d ≥ 1 + 8m/9 + 2I/9
          ≥ 1 + 4(d−I)/9 + 2I/9
          ≥ 1 + 2d/9.
```
In particular strongness forces an unbounded multiplicative gap above the ordinal minimum, not just a different constant. If every seam is uniform, the stronger 1+2d/3 bound holds.

Proof uses the odd-cycle pack identity H=P(2), counting bicolored cycles. The baseline consists of arbitrary subsets of the d named triangles, of total weight 3^d.

For each nonuniform pair of blocks, the six-site induced tournament has H≥17 by the peer's exact first width gap (independent replay of all 510 nonuniform cross masks confirms minimum 17, attained at 18 masks). Its packings beyond the baseline weight 9 each contain a cycle meeting both blocks. Combine with any subset and color choices of the other named triangles; this adds at least 8·3^(d−2) distinct weighted configurations per nonuniform pair. Different seams cannot give the same configuration because each has a unique pair of blocks supporting all nonbaseline cycles.

Now any isolated block B has a uniform direction to each outside block. Strength implies its out- and in-shores are nonempty and at least one edge points from an out-shore site to an in-shore site: otherwise no path can go from the out-shore back to B. These two sites must lie in distinct old blocks A,C. Every vertex of B closes a directed mixed triangle, meeting three distinct blocks. Choose one supporting triple for each isolated block, and group isolated blocks choosing the same triple. If a triple contains just one such isolated block, at least 3 named triangles are obtained, adding weight 2·3·3^(d−3)=2/9·3^d. If a triple is chosen for two or three isolated blocks, all three cross seams are uniform and cyclic, so all 27 possible triples of sites are directed triangles. Their weight is 2·3^d, at least 2/9 times the number of isolated blocks in that group, times 3^d. Here count configurations with exactly one new mixed triangle on a particular triple and arbitrary named baseline triangles elsewhere. These cannot duplicate any previous two-block configuration or another triple group. This pays 2I/9 times baseline in addition to the nonuniform seam contribution. Since nonisolated blocks number at most twice the number of nonuniform seams, m≥(d−I)/2, yielding the displayed bound. When every seam is uniform every chosen triple supplies 27 and can be shared by at most three isolated blocks, giving the stronger 2d/3 extra.

This is not asserted to be sharp; long mixed cycles may give substantially stronger growth. The named gap rules out uniformly bounded relative excess for strong full triangle partitions, not existence of arbitrary strong tournaments with prescribed Hamilton counts. In particular it is not a proof of the full Chan–Pak conjecture.

Independent six-site replay: initialize two directed triangles, enumerate all 9 cross bits except the two uniform directions; Hamilton subset DP yields histogram H:count 17:18,23:36,27:12,29:90,31:36,33:72,37:144,41:36,43:36,45:30. This corroborates the sole finite input to the all-d proof.
