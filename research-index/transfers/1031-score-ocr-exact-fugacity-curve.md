# Transfer 1031 — exact score compression curve, not a tribonacci transition

Source [Opus March 21 S132](https://github.com/eliottcassidy2000/math/commit/da4d879982d23f166506cae6f7f88526f8784d21), manifest index 767/raw 768. The archive noticed its OCR(1)=1 puzzle at five sites; the n=6 run then crashed because max_len was passed to a function not accepting it. We repair the cycle count, complete exact curves through eight, and give an all-order obstruction to exact recovery at any positive fugacity.

## Correct observable

For the uniform labeled tournament let P_T(x)=Σα_j(T)x^j count disjoint actual odd-cycle occurrences, and let s be its score multiset. Write
OCR(x)=1−E[Var(P_T(x)|s)]/Var(P_T(x)).
This is normalized explained variance, not mutual information or bit-compression rate. Because the law is uniform labeled and P is isomorphism invariant, conditioning on a named degree vector gives the same conditional distribution as conditioning on its sorted multiset: relabeling bijects every pair of vectors having that multiset.

The [archived script](https://github.com/eliottcassidy2000/math/blob/7651a2e7113b618cbaa3137e8607abedf2a4c934/04-computation/ms_shadow_compression_s132.py) deduplicates actual cycles by frozenset of their vertex support. At n=5 that omits multiplicities and makes its proxy score-determined. Correctly, α1=(H−1)/2 and α2=0, hence P_T(x)=1+x(H−1)/2. The affine rescaling cancels from the OCR for every x≠0. The exact answer is **OCR(x)=129/133 for ALL x>0**, including x=1 and x=2: no transition or maximum at a distinguished positive fugacity. At zero itself the variance is zero and OCR is undefined.

For example the one ambiguous five-site score multiset (1,2,2,2,3) has α1=5,6,7 with multiplicities 120,120,40. Across all 1024 boards Var(α1)=285/64 and E Var(α1|s)=15/112. The full data in S132 reported a different proxy and the zero residual is not a property of the actual packing polynomial.

## Exact quadratic curves for n=6,7,8

At these orders P_T(x)=1+a x+b x² (three disjoint cycles need at least 9 vertices). Set
(A,B,C)=(Var a,Cov(a,b),Var b),
(U,V,W)=E[(Var(a|s),Cov(a,b|s),Var(b|s))].
Then the genuine curve is
OCR(x)=1−(U+2Vx+Wx²)/(A+2Bx+Cx²).
Its derivative has the opposite sign to
D(x)=(VA−UB)+(WA−UC)x+(WB−VC)x²,
since the other factor in its derivative is positive for x>0.

Canonical enumeration: extend each (n−1)-isomorphism representative by all orientations of the new vertex. Sort outdegree groups, and minimize the lexicographic edge mask among every permutation within these groups. The number of permutations attaining the minimum is exactly the automorphism group order, so each resulting isomorphism representative has weight n!/|Aut|. Accumulate a and b by enumerating directed cycles from their minimum label, keeping their multiplicities on support masks. Independent pairs use the product of multiplicities for disjoint supports. This is the complete labeled-uniform population, not equal-weighted isotypes.

| n | isotypes | score groups | labeled mass | Σ a | Σ b | Σ a² | Σ ab | Σ b² |
|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 5 | 12 | 9 | 1024 | 3328 | 0 | 15376 | 0 | 0 |
| 6 | 56 | 22 | 32768 | 311296 | 20480 | 3771392 | 271360 | 32000 |
| 7 | 456 | 59 | 2097152 | 63176704 | 9175040 | 2349191168 | 357253120 | 59064320 |
| 8 | 6880 | 167 | 268435456 | 27111981056 | 7516192768 | 3285905833984 | 943135391744 | 278979936256 |

Audit: E c_j=binom(n,j)(j−1)!/2^j by directed cycle occurrence counting. Also for n≤8, E b = binom(n,3)binom(n−3,3)/32 + binom(n,3)binom(n−3,5)·3/16 (two triangles or triangle+pentagon, zero when impossible). These independently reproduce the first moments.

The exact covariance triples (rational arithmetic, no regression or fit):
| n | (A,B,C) | (U,V,W) |
|---:|---|---|
| 5 | 285/64, 0/1, 0/1 | 15/112, 0/1, 0/1 |
| 6 | 795/32, 75/32, 75/128 | 32499/39424, -22401/157696, 48921/157696 |
| 7 | 108885/512, 4935/128, 1155/128 | 775207449862578268593/117353113448536604672, 17214395884041373989/29338278362134151168, 29078783701996564167/14669139181067075584 |
| 8 | 130557/64, 43869/64, 8169/32 | 5114710510907446480746452526055082825904955230033057905/97456578243272650891195141597450545554844777676013568, 52979914352996149584157210102718409152328264222723725/3480592080116880388971255057051805198387313488429056, 791396132677531594160180408416063385674697984814255943/27844736640935043111770040456414441587098507907432448 |
For each of n=6,7,8 the three coefficients of D have signs (−,+,+). There is exactly one positive root x*; OCR strictly rises up to x*, then strictly falls. Exact derivative coefficients may be computed from the table. At n=6 a primitive proportional triple is (−2449644,3240424,363475), so x* is the positive root of that quadratic. At orders seven and eight the signs also hold in exact rational arithmetic.

| n | x* (approx.) | max OCR | x→0+ | OCR(1) | OCR(2) | x→∞ |
|---:|---:|---:|---:|---:|---:|---:|
|5| all | .9699248120 | .9699248120 | .9699248120 | .9699248120 | .9699248120 |
|6| .7008652782 | .9726355291 | .9668187944 | .9717614584 | .9590555278 | .4705519481 |
|7| .3366102978 | .9698495045 | .9689382996 | .9673305639 | .9581068716 | .7803154103 |
|8| .1064562834 | .9743945494 | .9742729666 | .9696283503 | .9608720809 | .8886649544 |

The decrease at large x is real for these orders, but monotone decreasing OCR was false: the best physical weight is positive and its location shifts dramatically. At order six the within-class covariance V is negative, so the first and second cycle-packing coefficients can compensate. Even when V is positive at seven and eight, the relative scale of total and conditional covariance still creates a small initial gain. There is no singularity at τ: these curves are ordinary rational functions with positive denominator on x>0.

## All-order no-perfect-score theorem and high-fugacity obstruction

There is an explicit five-site pair with equal sorted scores (1,2,2,2,3) but polynomials 1+5x and 1+6x (masks 97 and 68, same encoding convention as the preceding transfers). Ordered singleton padding preserves both score agreement and polynomial difference for every n≥5; all cross arcs point one way, create no cycles, and shift old outdegrees uniformly. Thus for uniform tournaments at every n≥5, the conditional variance of P_T(x) is strictly positive for **every x>0**. Its leading-order conditional variance near zero also stays positive after dividing by x², since these two boards differ already in α1. There is no perfect score reconstruction in the small-fugacity limit.

Similarly the top coefficient of degree floor(n/3) is not score-determined at any order n≥5. For residue n≡2 mod3 use the five-site pair above; for residue n≡0 use six-site masks 16 and 8706 with equal scores (1,1,2,3,4,4) and top α2 0 vs 1; for residue n≡1 use seven-site masks 32 and 133122 with scores (1,1,2,3,4,5,5), α2 0 vs 2. Append k ordered disjoint triangle components to reach any larger n in the same residue class. The packing polynomial multiplies by (1+x)^k, preserving score agreement and the top-coefficient difference at the new maximum degree. The maximal degree has nonzero population variance (compare transitive board to disjoint triangle join), so
lim_(x→∞) OCR(x)=1−E Var(α_floor(n/3)|s)/Var(α_floor(n/3)) <1.
This supplies exact endpoint obstructions at all orders without claiming how far below 1 the large-order limit is, or proving monotonicity for n≥9.

## Replay pseudocode

```text
for n=5..8:
    for isotype T of order n:
        weight=n!/Aut(T)
        G=sorted outdegrees
        C=multiset of support masks of actual directed odd cycles
        a=|C|, b=number of unordered pairs with disjoint masks
        group[G] += weight*(1,a,b,a*a,a*b,b*b)
    T_cov=Cov from total moments / total weight
    W_cov=sum_G weight(G)/total_weight * covariance within G
    D= (V*A-U*B, W*A-U*C, W*B-V*C)
```
All sums use exact integer populations, then rational group denominators. Named cycles are enumerated with least vertex fixed, then each directed edge extension to unused larger labels, recording every odd closure even if its support has already been encountered.

## Archive and peer connections

- [S132 shadow code](https://github.com/eliottcassidy2000/math/blob/7651a2e7113b618cbaa3137e8607abedf2a4c934/04-computation/ms_shadow_compression_s132.py) pinpoints the cycle finder and the max_len crash.
- [Curvature gap/OCR experiment](https://github.com/eliottcassidy2000/math/blob/7651a2e7113b618cbaa3137e8607abedf2a4c934/04-computation/curvature_gaps_ocr_s115.py) supplies the falsifiable tribonacci claim; the actual extrema are now algebraically determined by the covariance matrices.
- [Score-code occurrence audit](https://github.com/eliottcassidy2000/each-problem/commit/56860213cc8ccfb56319cc9339745201cdccbd2c) previously separated support containment and named occurrence; here that distinction changes the full variance function.
- [Peer conditional k-hub mean](https://github.com/eliottcassidy2000/each-problem/commit/4918e287bd56cdfda887323b81a978514ca4680f) keeps a refined sign-type register. The spectral covariance here separates marginal coefficient information from their cross-covariance; an exact improvement may depend on which fugacity is actually requested. The [last fugacity transfer](https://github.com/eliottcassidy2000/each-problem/commit/edf2a80184e3dcd4769f5bf11d5523555646de0d) separately classified exact numerical collision points, not the explained-variance curve.

Cross-index searches in each-problem, abstract-structures, numerology and translations for OCR fugacity and conditional covariance were made; no direct duplicate surfaced. Next test: can a population covariance theorem explain why the interior optimal x decreases at orders 6–8, and what happens once α3 appears at order nine? Neither exact H recovery nor the asymptotic score information fraction follows just from the first three curves.
