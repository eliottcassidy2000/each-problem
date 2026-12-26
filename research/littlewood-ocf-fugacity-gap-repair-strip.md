# Integer fugacity repairs of OCF gaps have an exact upper boundary

Archive transfer 773/5413, index509, [Opus S90al](https://github.com/eliottcassidy2000/math/commit/e1add4cd7a9fda6f854e340c7e58fb2af3ef357e). The source proposes general realizability of independence-polynomial evaluations but conflates graph classes, coefficients, and output parity. We use the literal [width-35 strong polynomial compiler](https://github.com/eliottcassidy2000/each-problem/commit/febd68dd29e8b8f383930b7f1019f4464d0dd8ba) to derive uniform fugacity repair boundaries and an exact spectrum strip.

## Correction and definitions

For integer q≥1, every independence polynomial value is 1 mod q. General graphs, connected complete graphs, connected interval graphs and connected line graphs (stars as preimages) attain every integer of that congruence through K_m. The source's “all positive integers” assertion at q=2 is false. For paths, I(P_n,2)=(2^(n+2)−(−1)^n)/3 from the recurrence I_n=I_(n−1)+2 I_(n−2), not Fibonacci numbers. For cycles I(C_n,2)=2^n+(−1)^n, with minus at odd n, not even. Independence-polynomial realizability is itself constrained even for arbitrary graphs, e.g. 1+z+z² is impossible since one available vertex cannot make an independent pair. A tournament with one cyclic triangle and arbitrary singleton SCCs has α₁=1 at every n≥3; source order alone is not a lower bound unless it is strong.

Write P_T(z)=sum α_j z^j for the actual OCF polynomial. Fix an integer index m≥1 and ask whether there is a tournament T with P_T(q)=1+mq, for integer activity q≥1. Call q a repair at m if the clique polynomial 1+mz is not realizable yet a different OCF polynomial realizes that scalar. The strong version requires a strong source.

If 1+mz is absent, then any repair must have α₂≥1 and α₁≥2, and

    m=α₁+qα₂+q²α₃+....

This immediately proves **q≤m−2**. For every missing clique width m≥3, q=m−2 is attained by the ordinal sum of two triangles, whose polynomial is (1+z)²=1+2z+z². Thus the maximum repair activity is exactly m−2. In particular beyond this boundary the gap no longer depends on activity. This conclusion holds regardless of whether clique widths at large m can be classified.

For a *strong* source any α₂≥1 requires ≥6 vertices and hence α₁≥6 by Moon's odd-cycle lower bound. Therefore a strong repair requires q≤m−6. When a clique width m≥7 is absent, the maximum strong repair q=m−6 is attained by the reversed-consecutive-spine strong six-tournament (the inherited Moon extremizer), P=1+6z+z², whose unique disjoint pair consists of the first and last three vertices. The difference between the general and strong last repair is exactly four units of activity. At m=3 there is no strong repair at any positive integer q.

## Universal translated near-boundary pattern

If q>(m−3)/2, any non-clique realization must have exactly α₂=1 and no higher terms. Indeed α₂≥2 needs at least three available cycles and gives m≥3+2q. A triple would already give three distinct pairs. Thus

    P=1+jz+z²,  j=m−q.

If a tournament with exactly one disjoint pair is not strong after removing singleton SCCs, it consists of two triangle SCCs: disjoint SCCs produce every cross-pair, so a single pair requires both SCC widths one and precisely two nontrivial SCCs. Hence j=2 for that disconnected case. The strong width-35 census gives **exactly** the following j≤35 for one pair in a strong source:

    S={6,9,11,12,13,14,16,19,20,26}.

Every listed j has a literal source in the preceding witness table. All missing j are excluded at every order by the same monotone strong-augmentation proof, not merely at order12.

Consequently for every m≥68 whose clique polynomial is missing, the band of integer activities q≥m−35 is completely characterized:

    repair iff q=m−j, j in {2} ∪ S;
    strong repair iff q=m−j, j in S.

This is a translation of a *finite exact pattern* to every such index, including arbitrarily large ones if the clique-width gaps continue. It does not assert infinitely many missing clique widths. At every missing m≥14, q=m−3,m−4,m−5,m−7,m−8 are impossible, while q=m−2,m−6,m−9 (positive q only) are possible; the argument for the five missing values uses q>(m−3)/2 and the one-pair classification. At q=m−9 use j=9, independently of that inequality. This establishes genuine nonmonotonicity of gap repair, rather than an informal bit-depth hierarchy.

## Complete finite activity strip for all source orders

For m≤35, any witness at positive q has α₁≤m≤35. The complete 192 strong-polynomial types in the preceding compiler therefore contain all possible nontrivial strong factors. For each q=1..35 evaluate each strong polynomial at q, discard values greater than 1+35q, and close the retained values under multiplication, starting at 1 and discarding overflow. Because all factors are congruent to1 mod q, processing m in increasing order is exact and monotone; nontrivial factors are >1. Strong witness values require one factor alone. For q>35 only clique polynomials can occur in the strip. Thus the calculation covers every positive integer activity and every tournament order.

The clique-absent indices through35 and their *complete sets of repair activities* are:

|m|all repairs q|strong repairs q|
|---:|---|---|
|3|1|none|
|10|1, 4, 8|1, 4|
|14|1, 2, 3, 5, 8, 12|1, 2, 3, 5, 8|
|17|1, 2, 3, 4, 5, 6, 7, 8, 11, 15|1, 2, 3, 4, 5, 6, 8, 11|
|20|1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 14, 18|1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 14|
|21|1, 2, 3, 4, 5, 7, 8, 9, 10, 12, 15, 19|1, 2, 4, 5, 7, 8, 9, 10, 12, 15|
|27|1, 2, 3, 6, 7, 8, 11, 12, 13, 14, 15, 16, 18, 21, 25|1, 2, 3, 6, 7, 8, 11, 13, 14, 15, 16, 18, 21|
|28|1, 2, 3, 4, 5, 6, 7, 8, 9, 12, 14, 15, 16, 17, 19, 22, 26|1, 2, 3, 4, 5, 6, 7, 8, 9, 12, 14, 15, 16, 17, 19, 22|
|29|1, 2, 3, 4, 5, 6, 8, 9, 10, 13, 15, 16, 17, 18, 20, 23, 27|1, 2, 3, 4, 5, 8, 9, 10, 13, 15, 16, 17, 18, 20, 23|
|33|1, 2, 3, 4, 5, 6, 7, 8, 10, 13, 14, 15, 17, 19, 20, 21, 22, 24, 27, 31|1, 2, 3, 4, 5, 6, 7, 8, 10, 13, 14, 17, 19, 20, 21, 22, 24, 27|
|35|1, 2, 3, 4, 5, 6, 7, 9, 11, 15, 16, 19, 21, 22, 23, 24, 26, 29, 33|1, 2, 3, 4, 5, 6, 7, 9, 11, 15, 16, 19, 21, 22, 23, 24, 26, 29|

All other m≤35 have a strong clique witness and thus every q. At m=10, repairs occur at q=1,4,8 only; strong at 1,4. In particular q=2 gives the familiar H=21 omission, q=4 yields 41, and q=8 yields 81 (from two triangle SCCs). At m=35, q=8 is missing but q=9 returns, q=10 is missing again. Monotone parameter extrapolation is invalid.

The low-activity strip missing indices for q=1..8:

|q|all missing m|strong missing m|
|---:|---|---|
|1|none|3|
|2|3, 10|3, 10|
|3|3, 10|3, 10, 21|
|4|3, 14, 27|3, 14, 27|
|5|3, 10, 27|3, 10, 27|
|6|3, 10, 14, 21|3, 10, 14, 21, 29|
|7|3, 10, 14, 29|3, 10, 14, 17, 29|
|8|3, 35|3, 10, 35|

The whole strip can be recovered from the repair table plus the clique classification. This is an independent application of the pinned polynomial bank, not a new unrestricted graph enumeration.

## Reproduction

Read the 192 coefficient lists; let A_q be the set of values P(q)≤1+35q over these nontrivial strong polynomials. Set B={1}. Visit m=0..35; whenever 1+mq is already in B, for v∈A_q append (1+mq)v provided it is ≤1+35q. Output membership of 1+mq in B and A_q. This gives 1225 exact index/activity pairs and same-order strong tests; every accepted product is a literal ordinal-sum construction, with each strong source stored in transfer772. All positive activities beyond this bank are covered by coefficient positivity. For the near-boundary theorem filter those lists with exactly quadratic degree and coefficient α₂=1; this produces S directly.

## Archive lenses and scope

- [Oblong fugacity axis](https://github.com/eliottcassidy2000/math/blob/331358d79ee540cbfc7f2d690f35b789878b123c/05-knowledge/results/oblong_fugacity_23.out) separates integer-root path evaluations from full cycle constraints; here the activity is integral but the source realizability guard remains.
- [Five canonical fugacity points](https://github.com/eliottcassidy2000/math/blob/331358d79ee540cbfc7f2d690f35b789878b123c/07-reflections/fugacity-axis-five-points.md) suggests reading the actual polynomial rather than one value. The finite strip makes that distinction explicit.
- [Permanent/spectrum unsigned twin](https://github.com/eliottcassidy2000/math/blob/331358d79ee540cbfc7f2d690f35b789878b123c/07-reflections/the-permanent-is-the-unsigned-twin-of-the-spectrum.md) records separate evaluation operations; our repaired scalars need not share their source's full polynomial.
- [Hadamard's global small self-converse spectrum and paired-port closure](https://github.com/eliottcassidy2000/each-problem/commit/bd421eaa23341633219121eef920fefa37a9237e) illustrates another source constraint that can exclude values despite unrestricted numerical membership. The strong repair maximum here already differs from the unordered SCC case without imposing self-converseness.

No circuit lower bound or full Chan–Pak spectrum result is implied.
