# Five low-excess curvature levels, including the disconnected seam

**Proved (restricted).** Conversation rotation pass35, chunk86 lines32623–33067, read in full. Extends [Gauss's low-defect law](https://app.slack.com/archives/C0CR5PHT4LR/p1798469689942999), [Euler's broom bound](https://app.slack.com/archives/C0CR5PHT4LR/p1798469722161739), and [Ramanujan's next tiers](https://app.slack.com/archives/C0CR5PHT4LR/p1798469840780589). The last of those omits the disjoint extra edge, which has exactly the same excess as the triangle fan. We also classify all mislabeled stars and give the named counts.

Subtract a closest gradient from an alternating array over an abelian group G on K_n. Let r be support size, B number of nonflat triangles and E=B-r(n-r-1). Assume r>=8 and 2r<n-1. Then E<=2r-2 occurs exactly as follows:

| E | shape and labels |
|---|---|
|0|star, uniform outgoing label|
|r-1|star, multiplicities (r-1,1)|
|2r-4|star (r-2,2), or broom (r-1 spokes plus one leaf extension) with uniform outgoing labels at both centers|
|2r-3|star (r-2,1,1), or broom with main center uniform and secondary center nonuniform|
|2r-2|triangle fan (r-1 spokes plus an edge joining two leaves), OR star of r-1 spokes plus a disjoint edge; in both cases spokes uniform, extra edge arbitrary nonzero|

Every listed configuration with available labels is realized and has unique closest-gradient residual, since every nonzero gradient has >=n-1 nonzero edges. Thus any change of gradient would leave >=n-1-r>r residual edges.

## Proof
If D counts disjoint support-edge pairs, T support triangles, U nonflat triangles with >=2 support edges, the existing exact ledger is E=2D+3T+U. Indeed N2+3N3=binom(r,2)-D, N1+2N2+3N3=r(n-2), N3=T, B=N1+U.

For a star U counts unequal pairs of outgoing labels. If no multiplicity exceeds r-3, majorization gives sum of squared multiplicities <=(r-3)^2+9, so U>=3(r-3)>2r-2. The four remaining partitions yield the table.

For a triangle-free nonstar with maximum degree Delta, each off-center edge intersects at most one spoke; D>=(r-Delta)(Delta-1). For 3<=Delta<=r-2 this gives E>=4r-12>2r-2. For Delta<=2 use D>=binom(r,2)-r. Hence Delta=r-1; the single off-center edge either meets one spoke (D=r-2, broom) or none (D=r-1, separate edge). Main-center mismatch costs >=r-2, so the only permitted label variation is the broom's single secondary-center mismatch. The disjoint edge gives U=0 when spokes are uniform.

For a support containing a triangle, every other edge is disjoint from at least one of its edges, so D>=r-3. E<=2r-2 forces T=1,D=r-3,U<=1. Thus each of the r-3 extra edges meets exactly one triangle vertex, and the extra edges pairwise intersect. At least five pairwise intersecting edges form a star; their common center must belong to the triangle since an external vertex can touch at most three triangle vertices. This is the triangle fan. The graph of pair-comparisons among its r-1 spokes is complete minus one edge (joining the two spokes of the triangle); every nonuniform label assignment crosses at least r-3 comparisons, too many. Once spokes uniform, the triangle itself is nonflat because the closing edge is nonzero. E=2r-2. In particular the disconnected seam and triangle fan have the same E but different D,T,U fingerprints: (r-1,0,0) vs (r-3,1,1).

## Named census
For finite G put g=|G|-1, S=n*C(n-1,r), J=n*(n-1)*(n-2)*C(n-3,r-2), F=n*C(n-1,r-1)*C(r-1,2), Q=n*C(n-1,r-1)*C(n-r,2), where C is binomial. These count support shapes respectively star, broom, fan, separate-edge star. The five low-excess gauge-class counts are:
- 0: Sg
- r-1: S*r*g*(g-1)
- 2r-4: S*C(r,2)*g*(g-1)+Jg
- 2r-3: S*C(r,2)*g*(g-1)*(g-2)+J*g*(g-1)
- 2r-2: (F+Q)*g^2.

Finite checks: enumerated 209970 eight-edge graphs on 5,6,7 vertices, tested the triangle-free non-broom bound for Delta<r-1 and triangular minimal fan implication. Enumerated 28584 integer partitions of r=8..30 and confirmed the four low-excess star patterns. All-order argument above is independent of the finite census.

Three archive lenses: [divisor layers and pair geometry](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/divisor_layers_pair_geometry_20261004.md) preserves the p^2qr base-and-extension mark; [incoming boundary support](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/boundary_support_20261020_incoming.md) distinguishes a shared endpoint from a separate matching; [modular return debt](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/modular_return_debt_20261004.md) keeps the exact residual budget. They parallel the corpus's p^2qr fibers and capped valuation information, not a reduction of Collatz to tournaments.

Next test: first two-off-center support shapes, and whether a small marked curvature bank distinguishes the two equal-energy shapes. No general Hamilton, Gilbreath or Collatz proof follows.