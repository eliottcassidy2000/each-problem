# Transfer 2388 — repaired all-height dilated single-far branch, with exact unique optima

Actual source: [mac-mini June21 S6](https://github.com/eliottcassidy2000/math/commit/5aeddd40c65e2dff60746b2296ded86c558ab9df), [THM-563](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-563-signed-deltaw-periodicity-bound.md). The signed integer period identity is sound. Its continuous-scale step for a dilated base was corrected in [transfer 2384](https://github.com/eliottcassidy2000/each-problem/commit/d540403496bea3e771810f6258829c9465a94f2c): the actual integer dilation requires the full cyclic lift, not one real-far period. We now close that actual dilated branch at EVERY height, with the exact global maximum in each binding size. This is a new normalized-h>1 census, separate from the previously closed undilated single-far [transfer 2341](https://github.com/eliottcassidy2000/each-problem/commit/f30e6cf413b7ea1c7380ebd6461cce27880d936e).

Let B⊆[0,14] contain 0, |B|=k−1, k=8,...,13. Consider dB∪{w} for d,w positive integers, w>14d. Let g=gcd(d,w), h=d/g, v=w/g, so gcd(h,v)=1 and v>14h. Reduce the common integer scale g, which really preserves sector cover. This proof concerns h≥2 (the genuinely fractional ratio v/h).

## 1. Correct exact signed cyclic-lift formula

As in transfer 2384, let A_j be the disjoint base event of exactly inner sector j missing. Let q0=p0(B), q1=Σ meas A_j, Phi=q0+q1/7. For r=h mod7 the exact sector completion formula is

    p0(hB∪{v}) = Phi + F_(r,B)(v)/(hv),

where F_(r,B)(v) is the signed primitive endpoint sum on A_j for the circular residual arc I_(r,j) of length r/7 starting at {rj/7}. This follows by averaging over the h literal shifts of the far phase; when 7|h the deviation vanishes exactly. No continuous single-period replacement.

For the periodic primitive of 1_I−r/7, the oscillation is r(7−r)/49: the primitive rises by this amount on I and decreases by the same amount on its complement. If J counts all connected one-miss intervals in the base wall partition, then

    |F_(r,B)(v)| ≤ J r(7−r)/49 ≤ 12J/49.

The source's signed cancellation is still useful; this relatively crude bound now suffices because the denominator is **hv**, not v/h. Let C be any target strictly above Phi, H=C−Phi>0. If 14 h² H > 12J/49 then every v>14h is automatically strictly below C. For each remaining h≥2 with r≠0, every integer v≥floor[Jr(7−r)/(49hH)]+1 is likewise automatically strictly below C. Include equality at the preceding integer in the finite exact check; require gcd(h,v)=1. All quantities are rational. This is a finite exhaustive certificate over the unbounded pair (h,v) with no omitted residue or ratio class.

## 2. The actual dilated cap closes almost without finite height checks

Use all 12805 B of the indicated sizes, including imprimitive bases. D=7·lcm(1,...,14)=2522520 and 448 common wall cells give the exact q0,q1 and all one-miss endpoint intervals. For the stated caps 2243/5880,1979/4004,55/91,66/91,6/7,1, every Phi is strictly below cap. The maximum h-tail cutoff is 3: **all h≥3 are discharged solely by the inequality**. For h=2 only the following residual finite bank remains:

| k | B count | finite (B,h) banks tested for a cutoff | literal v comparisons |
|---|---:|---:|---:|
|8|3003|6|0|
|9|3432|47|19|
|10|3003|122|25|
|11|2002|72|1|
|12|1001|0|0|
|13|364|0|0|

All 45 exact finite tests are strictly below cap. Thus the intended dilated cap is true, but for a different exact reason than the source's erroneous real-scale identity. Together with the independently closed undilated h=1 case, this settles this normalized bounded-base single-far sector family for every integer height. It does not justify reducing all genuinely wide shapes to it.

## 3. Sharp all-height maxima, not merely cap clearances

For each k, take the exact largest frozen Phi (from the bounded base bank). Directly test the plateau-maximizing shape at small h=2,...,8 and 14h<v≤14h+140 coprime to h; this supplies a strict positive incumbent above the maximum plateau in every size. Then use the same two explicit tail bounds with C the incumbent rather than the cap. Sort bases by decreasing plateau, and retain every exact equality; if an incumbent improves, the earlier larger cutoffs remain safe. All h and v outside the indicated finite windows are *strictly* below an already attained value, so no maximizer can be missed.

| k | exact maximum over h≥2,v>14h | B | h | v | exact ties |
|---|---:|---|---:|---:|---:|
|8|1703/8232|0,...,6|2|49|1|
|9|63503/170520|0,...,7|2|29|1|
|10|483/1060|0,...,8|3|53|1|
|11|1909/3528|0,...,9|2|45|1|
|12|10777/17640|0,...,10|2|45|1|
|13|1313/1960|0,...,10,12|2|45|1|

These are unique **marked normalized triples** (B,h,v); arbitrary common integer dilation reinstates g but does not change the probability. The far labels really satisfy v>14h and gcd(h,v)=1. Notably k10 binds at h=3 rather than h=2. The entire exact max replay used 7821 base/h cutoff banks, 29141 finite v comparisons and 1614876 signed endpoint reads, maximum h-tail cutoff10 and v-cutoff555. No max is inferred from the finite sample. All six winning actual integer sets and 90 more (nonconsecutive bases, multiple h values, literal coprime heights) independently agree with direct rational integration of full physical sector masks.

## 4. Scope and replay

This repairs the dilated-base part of [THM-563](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-563-signed-deltaw-periodicity-bound.md) at its actual integer variables while avoiding a lossy continuous max over an incorrectly normalized period. It complements [the sharp width15 undilated bank](https://github.com/eliottcassidy2000/each-problem/commit/bffff541facf8fd723e35b421f506b7bcfcf1aa0), [the exact signed residue mean and cyclic fibre](https://github.com/eliottcassidy2000/each-problem/commit/d540403496bea3e771810f6258829c9465a94f2c), and [the multi-clock Bernoulli seam compiler](https://github.com/eliottcassidy2000/each-problem/commit/6ad36e2862ef4bfe33274e242ff1c1377408c4e6). It is a sector probability theorem; unrestricted LRC14 and a global near-cap/single-perturbation classification remain open.

Replay: run Node replay.js. All wall and primitive endpoint values in the bounded bank are exact integer numerators; ratios, cutoff comparisons and final witnesses use BigInt.
