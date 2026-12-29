# S353 transfer: exact sampled brush coverage and a Cassidy-scale discretization tariff

Source [Opus S353](https://github.com/eliottcassidy2000/math/commit/61817796bfd016b57730dc4c34ee11b80b3c92d5), pinned [tc.html](https://github.com/eliottcassidy2000/math/blob/61817796bfd016b57730dc4c34ee11b80b3c92d5/04-computation/tc.html).

The drawing update switches pointer handlers to property assignments; drawAt stamps a radius-4 circular disk at the event coordinate. There is no interpolation between consecutive mouse/touch event positions. We can price that geometric sampling exactly, in a center-sampled ideal lattice model rather than browser antialiasing.

## Continuous capsule versus stamped disks

Let disks of radius R>0 have centers sampled along a straight segment in increasing order, spacings d_i≥0, total segment length L=Σ d_i. The continuously swept brush is the capsule of area πR²+2RL. Define
g_R(d)=2R² arcsin(d/(2R))+(d/2)√(4R²−d²) for 0≤d≤2R,
and g_R(d)=πR² for d≥2R.
This is the area of one disk outside its immediately preceding disk, by the circle-lens formula.

**Theorem.** The sampled union has area πR²+Σ_i g_R(d_i), exactly. Its deficit from the continuous capsule is Σ_i δ_R(d_i), δ_R(d)=2Rd−g_R(d). Among m spacings of fixed total length L, equal spacing minimizes deficit; at fixed L,R as m→∞ the optimal deficit is L³/(12Rm²)+O(L⁵/(R³m⁴)).

Proof: any point belonging to the newest disk and some earlier disk belongs to the disk at the immediately preceding center, since the set of possible centers whose disk covers that point is convex, and the preceding center lies on the segment between those centers. Therefore the newly added area is exactly g_R(d_i). For d≤2R, g'_R(d)=√(4R²−d²), and afterwards g'_R(d)=0. Thus δ'_R(d)=2R−g'_R(d) is monotone nondecreasing and δ is convex. Jensen yields the equal spacing optimum. Taylor expansion gives δ_R(d)=d³/(12R)+d⁵/(320R³)+O(d⁷/R⁵), hence the displayed asymptotic. ∎

Pointwise, if max spacing d≤2R, the sampled union contains the swept capsule of the same segment with radius sqrt(R²−d²/4). For an interior point above a gap, the nearest endpoint center is horizontally at most d/2 away; the half-width at mid-gap for the maximum gap attains this bound. End caps are covered by the actual endpoint disks. This supplies a sharp uniform transverse guarantee, not a statement that the larger capsule is fully covered.

## Exact translated lattice mean and epsilon

For a uniform common translation of the entire stroke relative to the unit lattice, the expected number of lattice centers in either union equals its area (periodized indicator integrated over the unit square). Consequently the exact expected count deficit is the same Σδ_R(d_i). This is the center-sampled model; real canvas antialiasing, clipping to a finite image, curved pointer paths and composite colors require additional analysis. It is not a centered Gauss-circle error estimate.

The relative lost strip area per gap is δ_R(d)/(2Rd) = (d/R)²/24+O((d/R)^4). This gives a concrete location for the user’s proposed numerical epsilon 0.00306086045: solving the exact equation δ_R(d)/(2Rd)=epsilon gives d/R≈0.2706622797, or d≈1.082649119 image samples at source radius4. The leading approximation sqrt(24 epsilon)=0.2710362537 is close. This is a conditional sampling choice using the supplied approximate epsilon, not a characterization or proof of the transcendence of Cassidy's constant, nor Hardy's conjecture.

## Source audit of brush coordinates

canvasXY maps client coordinates by the entire getBoundingClientRect width and height. The CSS has 1px canvas borders and border-box sizing. In the ideal axis-aligned case with content width cw, left/right border widths b_l,b_r, and raster width w, if true raster coordinate is x, the mapped coordinate error is
x_wrong−x=[w b_l−(b_l+b_r)x]/(cw+b_l+b_r).
It vanishes at the weighted center but not throughout the content. For w=640,cw=320,b_l=b_r=1, its magnitude approaches1.98758 raster units at either content edge, about a quarter of the brush diameter8. This is a geometry calculation, not a live browser measurement; transforms/padding change the appropriate coordinate map. A content-box calculation that excludes the borders would remove this idealized bias.

The archive's mouse/touch handlers stamp each event separately and reencode on release/leave. The asynchronous PNG-size callback also reads mutable global ticData after the encoding that scheduled the callback, so a later edit can mix a newer TIC size into an earlier PNG comparison unless both are captured at the same revision. Source-level audit only, no browser test.

Independent review checked the disk lens, convexity, exact area and coordinate formulas. Three cross-links: [translated disk-count variance](https://github.com/eliottcassidy2000/each-problem/commit/9f4ccd4325e4d0d01e7591360167ee29d6c9b1b5) separates a translation average from centered discrepancy; [five scan-family tomography](https://github.com/eliottcassidy2000/each-problem/commit/63e334034b06b70b483605d891f79a0bb29c52f2) keeps physical geometric directions; [Gaussian quincunx fourth-order obstruction](https://github.com/eliottcassidy2000/each-problem/commit/df907c9a8fea076d42fb88ad7a86d047e3ca59e2) distinguishes finite angular samples from the continuous circle. The brush tariff is an exact intermediate finite-to-continuous law.
