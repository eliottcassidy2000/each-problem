# Transfer 579 — boxeph S88: every shifted twelve-AP covering core

[S88](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L4641-L4645) establishes the inverse theorem's elementary half for a difference-closed 12-speed core. We show the same conclusion for **any twelve-term arithmetic progression among the thirteen speeds**, even if shifted or the outsider is smaller. The general inverse implication is still open.

**Theorem A.** A primitive covering thirteen-speed set containing {a,a+d,...,a+11d} has M<1/13 exactly when it is {1,...,12} union {182k}, k>=1. In that case M=14k/(182k+1)>1/14. No compactness hypothesis is required. Consequently the entire twelve-AP class settles LRC(14).

**Theorem B.** If a covering thirteen-speed set contains at least eight literal members of [1..12] and M<=1/13, it contains all twelve, and therefore is exactly the same 182k family. This is an all-height restricted inverse theorem, not the general implication.

## 1. Common divisor and nonunit stride

Put lambda=1/13. If g=gcd(a,d)>1, primitive overall implies the extra speed is coprime to g. The normalized body's maximum is at least lambda (settled 12-speed LRC, or the exact AP formula in [569](https://github.com/eliottcassidy2000/each-problem/commit/00054c4916f82ce9850f0d4d3560c822abacaa64)). Lift its maximizing time tau to (tau+k)/g. The outsider phase ranges on a grid of order g>=2, hence can be made >=1/4. The body is unchanged. This rules out M<lambda.

Assume gcd(a,d)=1 and d>=2. Let w be the outsider. If d does not divide w, try t=k/d: all body phases equal ak/d. For d=2 choose the odd lift directly. For d>=3 the first strict-bad fraction is at most 2/13+1/d<1/2; the outsider's residual grid has order >=2 and bad fraction <=1/2. Their union does not cover, so a joint good lift exists.

If w=bd, b>=2 and d>=3 (or b>=3 and d=2), choose tau=lambda/b and t=(tau+k)/d. The outsider has exactly lambda. Write u=at mod1, whose d lifts form a uniform grid. The twelve body phases are u+j tau. The interval [lambda,1-lambda-11tau] has length (11/13)(1-1/b)>1/d in these cases. Some lift puts the whole body in the safe band. For b=1 or the leftover case b=d=2, choose tau=1/3. The outsider is safe at 1/3. The body consists of three phase classes, all safe if u mod (1/3) lies in [1/13,1/3-1/13], of length 7/39. The projected u-grid has spacing gcd(d,3)/(3d), <=1/6 except d=3. At d=3 its phase is a/9 mod 1/3, equal to 1/9 or 2/9 by coprimality, both good. Thus all nonunit strides meet the target without a height cutoff.

## 2. The unit stride, shifted origin a>=2

For body [a,a+11], the first closed good interval is [lambda/a,(1-lambda)/(a+11)], length 11(a-1)/(13a(a+11)). If w>=B=2a(a+11)/(11(a-1)), its open bad windows cannot cover this closed interval, giving M>=lambda. At 2<=a<=29 this leaves 129 literal outsider tests (exclude occupied body speeds). The [exact replay](https://github.com/eliottcassidy2000/each-problem/commit/8a13d3d5a9f657cf6bd3379b659e513c2818db2a) finds just (a,w)=(2,1) below lambda, i.e. the full [1..13] AP, which does not cover 14. The replay constructs 69,044 additional exact witnesses for primitive nonunit strides and large origins.

For a>=30, B<=a/3. It remains w<B. If w>=4, put A=a+11/2, t0=1/(4w), and adjust t0 by <=1/(2A) to make A t a half-integer. The twelve body phases are centered at 1/2 with offsets <=11/(8w)+11/(4A) <=11/32+11/142<1/2-lambda. The outsider's clearance is >=1/4-w/(2A)>1/12>lambda. If w=1,2 instead take t0=1/3 and adjust a t to 1/6 modulo 1/3 by <=1/(6a). Body clearance >=1/6-11/(6a)>lambda, outsider strictly safe. For w=3 take t0=1/4 and adjust a t to 1/8 modulo 1/4 by <=1/(8a); body clearance >=1/8-11/(8a)>lambda at a>=30, outsider clearance >=1/4-3/(8a)>lambda. These are direct physical witnesses, not asymptotic phase independence.

Thus the only remaining origin for primitive covering M<lambda is a=1,d=1. Covering forces w divisible by both13 and14, hence w=182k. The full single-outlier formula [575](https://github.com/eliottcassidy2000/each-problem/commit/e6830d67ff37924793306d6b45e614d8cb2b5f52) gives M=w/[13(w+1)]=14k/(182k+1); ratios are >=182/12. This proves Theorem A and reproduces the source's 169/183 mechanism without assuming the AP starts at the smallest speed.

## 3. Restricted inverse theorem with only eight literal speeds

At lambda=1/13, take each subset S of [1..12] of size 13-K, K=2,3,4,5. Every outsider exceeds12 by definition of the literal subset. On any strict core component of width L, K bad combs whose speeds are >=v have total bad mass at most 2K lambda L+2K lambda(1-2lambda)/v. Full coverage demands
  v <= 22K/[13(13-2K)L].
Intersect the exact strict intervals after each next cutter, recur with the remaining number of cutters. For the last outsider w, its closed bad windows must contain every surviving open component, so w<=2/(13 L_last). Additionally w must be a multiple of the lcm of every q=2..14 not already covered. There is no assumption of compactness, no height cutoff, and every empty intermediate residual is explicitly recorded.

[Integer replay](https://github.com/eliottcassidy2000/each-problem/commit/d0c7f7f29dc1b3e8c81c3a48f420d025d36d9698):
```
K=2 roots12  counts 12,261,12                        0 hits 0 wild
K=3 roots66  counts 66,1848,10027,368                  0 hits 0 wild
K=4 roots220 counts 220,9156,96606,185082,3543         0 hits 0 wild
K=5 roots495 counts 495,36942,1480234,4638058,2592577,17080  0 hits 0 wild
```
Run with arguments 2 5. The final tests are exact closed containment checks; the previous components are strict. Therefore no incomplete literal core with at least eight speeds admits M<=1/13 under covering. The full core is precisely Theorem A. The seven-literal (six-cutter) bank is in progress and has not been counted as completed. This proves Theorem B.

The separate [578](https://github.com/eliottcassidy2000/each-problem/commit/b25431434be3a6571eb45b4a4a27c8651bd6de3d) exact primitive covering transversal bank has now additionally finished H=75 (827 clauses, 5,224,759 nodes) and H=80 (943 clauses, 12,068,922 nodes), no hitting set of at most thirteen speeds. Thus all primitive covering sets with max<=80 meet the target; larger H still being tested.

## Cross-archive connections
* [Translated tangent-window criterion](https://github.com/eliottcassidy2000/math/commit/c3803c44211e99cef81373687a379717cbfbd2f0) warns that homogeneous approximation misses the physical translate. Here the shifted AP witness explicitly carries its center.
* [Growing CRT progression banks](https://github.com/eliottcassidy2000/math/commit/a61445144e60f99c58143bf693e301af8696053c) retain actual residue cosets instead of sampling independent phases.
* [Convergent versus mediant escape](https://github.com/eliottcassidy2000/math/commit/e987324cf3cfb18f57face30a0b38cf958a26c7d) identifies the same 182 killer; the theorem now proves every other twelve-AP core clears the stronger floor.
* Supporting layers: [affine tangent gate](https://github.com/eliottcassidy2000/abstract-structures/commit/7de94791aedc1a490087773fc903700e9ba69471), [182 chord experiment](https://github.com/eliottcassidy2000/numerology/commit/63fecaed1c7d75e66b85e1d7ef7e50037f60b349) (an independent numeral echo), [width and overlap translation](https://github.com/eliottcassidy2000/translations/commit/e783c00fe51753a51d99d9b5b7477edefe049319).
* The peer's [finite local phase-lift obstruction](https://github.com/eliottcassidy2000/each-problem/commit/840fc43df339f088ad4c6bc73c163ff517fd57a9) is correct: arbitrary phase-only lifts can maximize the difference debt. The present conclusions retain actual arithmetic progression and width data, which that construction does not preserve.
