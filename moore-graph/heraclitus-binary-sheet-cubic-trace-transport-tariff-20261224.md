# Cubic-trace transport tariff in the conditional binary-sheet Moore chart

Extends Fermat's [three-square-orbit bound](https://github.com/eliottcassidy2000/each-problem/commit/ca034ce913e2bc1104fccf28ffc61ead43e8c20c) and the [105 cusp cube source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/cusp105_cube_moore57_eight_sheet_20261130/README.md). Same assumptions: 57 branches, reciprocal perfect matchings with a common free binary sheet group of size q=2,4,8; exact unsigned quotient loads, triangle-free physical graph, fixed root and heads. **Not an unrestricted Moore-57 nonexistence result.**

## The new obstruction

For a nontrivial character let A be its symmetric signed leaf adjacency of dimension d=3192/q, with entries in {0,±1} and trace zero. Put E=A²+A−56I. Signed transport units contribute ±2 in symmetric off-diagonal pairs. If T units are detected in this block, the triangle inequality for the nuclear norm gives ||E||_*≤4T, while tr E=0 because the diagonal sums are 56. Also |tr AE|≤4T, directly from |A_ij|≤1. This last inequality uses the literal physical support, not just the eigenvalues of E.

For T≤28 every eigenvalue e of E satisfies |e|≤2T≤56, by trace zero and the nuclear bound. Simultaneously diagonalize A and E. No eigenvalue λ of A lies at −1/2. Write λ=r+δ where r=7 for λ>−1/2 and r=−8 otherwise, s=sign(2r+1). Thus e=15sδ+δ². The trace discrepancy D=Σδ=8d−15m, where m is the number of positive-root choices. Consequently |D|≥3 for d=399 or1596, and |D|≥6 for d=798.

Since tr E=0 and tr AE=Σ(r+δ)e, direct expansion yields
    tr AE=(225/2)D + Σ[(45/2)sδ²+δ³].
For e≥0 define p(e)=(sqrt(225+4e)−15)/2; for e≤0 define c(−e)=(15−sqrt(225−4|e|))/2. The absolute summand of the error is respectively
    R_+(u)=(45/2+p(u))p(u)²,
    R_−(u)=(45/2−c(u))c(u)².
Both vanish at zero, are increasing and convex: their derivatives are 3u/sqrt(225+4u) and 3u/sqrt(225−4u). Hence each is superadditive on its domain. The sums of positive and negative E-eigenvalue magnitudes coincide and are at most 2T. We obtain the exact scalar necessary inequality
    (225/2)|D| ≤ 4T + R_+(2T)+R_−(2T).
The right side is increasing for 0≤T≤28.

At T=17, p(34)=2 and c(34)<2784/1000; right side ≤318811933696/10^9 < 337.5. At T=24, p(48)<2711/1000 and c(48)<4628/1000; right side ≤664078132779/10^9 <675. These rational bounds follow by squaring; R_± are increasing in p,c over the stated domain. Thus T≥18 for q=2,8 and T≥25 for q=4. The bound is valid also when T>28 simply because those lower thresholds are already exceeded.

Each transported unit is visible to q/2 characters; every transport ledger must therefore contain at least ceil(2(q−1)T_min/q) units. Since that number is at most twice the number of square orbits, the physical-square lower bounds are:

| q | d | T_min | units | square orbits | physical squares |
|---|---:|---:|---:|---:|---:|
|2|1596|18|18|9|18|
|4|798|25|38|19|76|
|8|399|18|32|16|128|

In particular **three square orbits cannot survive the common spectrum; sixteen are necessary on eight sheets**, versus the previous three. These are lower bounds, not existence certificates at equality. Strengthening the threshold requires using constraints among the spectrum of E, the actual matching support of A, and the signed transport vectors, beyond the triangle inequality.

## Archive connections
- [49/64 square-rail palette](https://github.com/eliottcassidy2000/math/blob/897b1488ed9ee8e1822c06f9b0c691b646305e38/05-knowledge/results/square_sum_7_8_moore_palette_bounds_20261130/README.md): nuclear norm controls a contact palette, now used instead to price a physical discrepancy.
- [Harmonic-cochain tomography](https://github.com/eliottcassidy2000/math/blob/897b1488ed9ee8e1822c06f9b0c691b646305e38/05-knowledge/results/moore_harmonic_cochain_tomography_20261202/README.md): the named 49/64 shifted zero-Laplacian spectrum here reappears as 7/−8, with the defect kept rather than assumed zero.
- [Two nested flanks and joint trace](https://github.com/eliottcassidy2000/math/blob/897b1488ed9ee8e1822c06f9b0c691b646305e38/05-knowledge/results/moore_fixed_order_spectra_20261124/TRACE-LAYERS-AND-TWO-NESTED-FLANKS.md): bounding a single joint trace avoids paying independently for rectangles; here the new joint trace tr AE does exactly that.
