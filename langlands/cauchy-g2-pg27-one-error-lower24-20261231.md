# Rank-three Paley one-error receiver: lower bound 24 via affine energy

This strengthens the independently posted Hadamard bound 23 <= m <= 25 (Slack [exact bank](https://app.slack.com/archives/C0CR5PHT4LR/p1798677309601749)), and the earlier Hardy [two-generator fault theorem](https://github.com/eliottcassidy2000/each-problem/commit/fee7419160ff6500a1c50ced13bdf85341c7d98e). Here m counts physical probes, allowing repeated projective directions. For the rank-one family over F_7, the probe word for each projective kernel line is its binary incidence on the chosen multiset of points in PG(2,7). Correcting one arbitrary error requires every two distinct lines to have weighted symmetric difference >=3. This gives a lower bound for the full toral rank-three Weyl receiver as well.

**Theorem: m >=24.** By augmentation it is enough to rule out m=23.

Write w(P) for nonnegative integer multiplicity of point P and w(L) for its sum on a line. Fix any line L of weight h. Its affine complement has total e=23-h. For each of the eight points at infinity, the seven parallel affine lines partition e into seven nonnegative integer masses b_i. Distinct lines in this parallel class intersect only on L: their weighted symmetric difference is b_i+b_j. Thus all pair sums are >=3. In particular e>=13, and except for at most one bin of weight 1, every bin has at least 2 (a zero bin would force the other six to be >=3 and e>=18).

For 13<=e<=16, the largest possible sum of bin squares is
`21+(e-11)^2`.
Indeed with one bin 1, concentrate all excess over (1,2,2,2,2,2,2) into one of the other bins. With no bin 1, the corresponding maximum is 24+(e-12)^2, which is smaller. Summing over the eight parallel classes gives the affine incidence identity
`sum_(all affine lines) b_i^2 = e^2 +7 sum_(affine P) w(P)^2 >= e^2+7e`.
This identity counts a pair of distinct points once and each point eight times. The upper/lower values for e=13,14,15,16 are respectively (200,260), (240,294), (296,330), (368,368). Hence e<16 is impossible.

Equality at e=16 forces an unweighted exterior set of 16 points and one weight-five line in each of the eight directions (remaining bin masses 1,2,2,2,2,2). The eight heavy lines have 40 total point incidences in those 16 selected points. By discrete convexity their pairwise intersections counted at selected points number at least 8*binom(2,2)+8*binom(3,2)=32. But eight distinct lines have only binom(8,2)=28 pairs. Contradiction. Thus every projective line has h<=6.

On the full projective plane, the total line weight is 8m=184, and the sum of line squares is m^2+7 sum_P w(P)^2 >=690. For 3<=u<=6 we have u^2<=9+9(u-3); at u=2 the correction is +4.

* If an empty line exists, the other 56 lines have weights >=3. Their square sum is at most 56*9+9*(184-168)=648.
* If all lines have weight >=2, each selected point can belong to at most one weight-two line, since two such lines through that point differ on weight <=2. Therefore n_2<=floor(23/2)=11, even with multiplicities. The square sum is at most 57*9+9*(184-171)+4*11=674.
* Otherwise there is exactly one weight-one line (two would differ on weight <=2). Its unique selected point has multiplicity one. The seven other lines through it have weight >=4 by the distance condition, and their sum is 23-1+7=29. They therefore consist of six weight-four lines and one weight-five line. Including the weight-one line their square sum is 122. The 49 remaining lines have total weight 154, all at least 2; at most 11 have weight two by the same disjointness argument. Their squares sum to at most 49*9+9*(154-147)+4*11=548. Thus total <=670.

All three bounds contradict 690, proving m>=24. This establishes **24 <= m <=25** for the full rank-three fault receiver using Hadamard's 25-probe bank. It also holds for the Paley rank-one subclass. No claim of exact optimum or all-modulus fault correction.

Three repository lenses: [literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871) keeps the common line at infinity rather than treating intersections independently; [two-read Vandermonde extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95) suggests comparing exact first and second moments; [complement-support overlap weight](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0) emphasizes the named symmetric-difference constraint. The same marked affine identity is a separate constraint from the projective line histogram.