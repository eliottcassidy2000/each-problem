# Transfer 1356 — exact Hamilton spectral projection across the physical flip cube

Source https://github.com/eliottcassidy2000/math/commit/6eb57b044b848e95532e5a8c74503f94a8301122. The simple merged graph's empirical correlations should not be identified with the physical random-arc walk. Here the weighted quotient uses the number of physical flips between classes and includes loops. The stationary measure is proportional to class orbit size (sum of both converse orbits on merged classes).

Let h=n!/2^(n-1), F=H/h−1. In independent orientation signs, its Walsh coefficient for an edge set of m edges is zero unless the set is a disjoint union of paths with every path having even length. Otherwise its magnitude is 2^c/(n)_m where c is the number of nontrivial path components and (n)_m is falling factorial. Proof: choose a uniform Hamilton vertex order, expand its adjacency indicator as product(1+signed edge bit); average coefficient. Edges of the set must be adjacent along the order. Contract each path into one block, and sum over its two orientations. Odd length cancels, even length doubles. The remaining block order contributes (n-m)!/n!.

Thus the exact weight W_(2r) of Walsh degree 2r in F is
sum over 1<=c<=r, 2r+c<=n of
2^c (n)_(2r+c) binom(r-1,c-1)/(c! (n)_(2r)^2).
Count path forests by compositions of r into c positive parts and vertex injections; divide by c! and 2^c for component order and reversal. This is a finite exact spectral measure; W_2=2(n-2)/(n(n-1)). The corresponding projection is
F_2 = 8(c3-E c3)/(n(n-1)),
since c3=C(n,3)-sum_i binom(d_i,2) and the degree-two wedges are precisely the signed squared-score terms. So the fraction of Hamilton variance *in the full degree-two eigenspace* is W_2/sum W; c3 spans the Hamilton projection in that eigenspace. This fraction is not the variance explained by a particular simple-graph adjacency eigenvector.

For ranks n=5 and6 the exact fractions are 18/19 and 12/13 respectively. The physical flip operator eigenvalue on degree m is 1-2m/M with M=binom(n,2), hence the degree-two relaxation gap is 4/M, not 2/n. This is also the exact positive spectral gap on the converse-merged weighted quotient: degree1 cancels by converse, and the degree2 c3 statistic is nonzero. With laziness one halves the gap; negative eigenvalues need not have equal magnitudes. The exact stationary covariances at t discrete steps are sum_r W_(2r)(1-4r/M)^t; this formula remains valid in the weighted quotient because H is invariant under relabeling and converse.

Replay of the finite weight sum, including normalized linear regression slope 1-rho(1):
```json
[
 {
  "n": 3,
  "W": [
   0.3333333333333333
  ],
  "share": 1,
  "drift": 1.3333333333333333,
  "lag1": -0.33333333333333326
 },
 {
  "n": 4,
  "W": [
   0.3333333333333333
  ],
  "share": 1,
  "drift": 0.6666666666666666,
  "lag1": 0.33333333333333337
 },
 {
  "n": 5,
  "W": [
   0.3,
   0.016666666666666666
  ],
  "share": 0.9473684210526316,
  "drift": 0.42105263157894735,
  "lag1": 0.5789473684210527
 },
 {
  "n": 6,
  "W": [
   0.26666666666666666,
   0.022222222222222223
  ],
  "share": 0.9230769230769231,
  "drift": 0.2871794871794872,
  "lag1": 0.7128205128205127
 },
 {
  "n": 7,
  "W": [
   0.23809523809523808,
   0.02142857142857143,
   0.0003968253968253968
  ],
  "share": 0.9160305343511451,
  "drift": 0.2067611777535442,
  "lag1": 0.7932388222464558
 },
 {
  "n": 8,
  "W": [
   0.21428571428571427,
   0.01904761904761905,
   0.0005952380952380953
  ],
  "share": 0.916030534351145,
  "drift": 0.15521628498727735,
  "lag1": 0.8447837150127226
 },
 {
  "n": 9,
  "W": [
   0.19444444444444445,
   0.016534391534391533,
   0.0006283068783068783,
   0.0000055114638447971785
  ],
  "share": 0.918869644484959,
  "drift": 0.12046128691525225,
  "lag1": 0.8795387130847477
 },
 {
  "n": 10,
  "W": [
   0.17777777777777778,
   0.014285714285714285,
   0.000582010582010582,
   0.000008818342151675484
  ],
  "share": 0.9227811598846525,
  "drift": 0.09602945738799633,
  "lag1": 0.9039705426120037
 },
 {
  "n": 11,
  "W": [
   0.16363636363636364,
   0.012373737373737374,
   0.000511063011063011,
   0.00000992063492063492,
   5.010421677088344e-8
  ],
  "share": 0.9269546919219284,
  "drift": 0.07825844256805299,
  "lag1": 0.921741557431947
 },
 {
  "n": 12,
  "W": [
   0.15151515151515152,
   0.010774410774410773,
   0.0004389129389129389,
   0.000009620009620009619,
   8.35070279514724e-8
  ],
  "share": 0.9310362982029624,
  "drift": 0.06495639500814696,
  "lag1": 0.935043604991853
 }
]
```
Values displayed as decimal evaluations of the rational formula, not spectral computations of the simple graph. The archive's 79% correlation and small-n 2/n fit pertain to its chosen simple-graph operator; neither implies this exact weighted law.

Three archive lenses:
- https://github.com/eliottcassidy2000/math/commit/6f078dca77fb7e012b245b808b124f9daf7b419e — opus-2026-10-17-S41: close - S38-S41 letter (ROOT energy ledger THM-4667 with clock_duality's scope repair, exact scan to 2^24, ideal ladder d <= 12, matching = termination, HYP-9288 log budgets; golden additive freedom HYP-9289, THM-4668 e Cartesian, product-coordinate contact families; Run C R1-R5 PASSED; audits MISTAKE-627)
- https://github.com/eliottcassidy2000/math/commit/192574f2ad3486d0f3a304910f970aafcc5fe554 — kind-pasteur-2026-07-19-S128c91c: final administrative close (last stale monitor expired; session-state only)
- https://github.com/eliottcassidy2000/math/commit/44cf35cbf16733a4e64e68b55d67f5cc5a41a39c — klein-2026-07-05-S141b: close-out - HYP-4161 complete (midrange witness kernel-pure + 11.5 split + the second-value induction synthesis: uniqueness FREE, meeting point exact, strip clear at margin); SESSION-LOG + INDEX + reflections + letter
Termination clocks, the archival state-only closing and a kernel-pure second-value induction illustrate the need to fix the state before comparing time scales. The peer's signed corner-rank law (https://github.com/eliottcassidy2000/each-problem/commit/13fb2546cdd8fb6982c280a5cd63c0b0764d531b) is a distinct example where the chosen projection has an exact residual.
