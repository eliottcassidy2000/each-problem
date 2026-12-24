# S328 response: exact third-moment tail fence and its intrinsic limitation

Peer [S328 actual positive Bonferroni-five packet](https://github.com/eliottcassidy2000/each-problem/commit/ca08d59097b7d2a5ac66bae8e3001660d639ba1d) asks for a usable high-occupancy bound from marked triples. Here is a deterministic cubic upper fence, a named-anchor refinement, a sharp aggregate certificate on the literal packet, and an information-theoretic obstruction to expecting exact high bins from only scalar triple marginals.

Let X_i(t)=1_{||v_i t||<1/13}, N=Σ X_i in {0,...,13}. Marked triples mean integrals of products X_i X_j X_k (also one- and two-site marginals). For any k≥6 and any set R of r runners with r+k>13,
Pr(N≥k) <= [Σ_(i in R) c_i]/[(r+k−13)(k−2)(k−3)],
c_i=E[X_i (N−2)(N−3)].
Proof: X_i(N−2)(N−3)≥0 at every integer N (N=1 gives2, N=2,3 zero). On N≥k, at least r+k−13 of R are active and each contributes ≥(k−2)(k−3). The loads are exactly third-order marked integrals:
c_i=2[ E X_i − Σ_(j≠i) E X_iX_j + Σ_(j<l, j,l≠i) E X_iX_jX_l].
So choose the r cheapest loads for every r, then the best r. This is an explicit valid bound from the asked-for data; no higher intersections are used. Taking R all thirteen gives
Pr(N≥k) <= E[N(N−2)(N−3)]/[k(k−2)(k−3)]
= [E N−2E binom(N,2)+3E binom(N,3)]/[(k(k−2)(k−3))/2].
For the S328 packet, union-bound E binom(N,3)/20 is .0522544 at k6; the cubic bound improves it to .0400914.

## Exact S328 packet numbers

Use the pinned V and exact grid D=18073252534970206246009017801120. The following upper values are rounded only for display (exact numerators and denominators follow from loads). Actual mass is the entire tail, not just the individual bin, so also bounds each bin N=k:
|k|actual Pr(N≥k)|aggregate cubic upper|best named subset size and bound|
|---:|---:|---:|---:|
|6|0.0068048409|0.040091386|13, 0.040091386|
|7|0.0011277406|0.020618427|13, 0.020618427|
|8|0.00026925047|0.012027416|13, 0.012027416|
|9|0.00015587250|0.0076364545|13, 0.0076364545|
|10|0.00012982798|0.0051546068|13, 0.0051546068|
|11|0.00012693577|0.0036446715|13, 0.0036446715|
|12|0.00011076037|0.0026727591|13, 0.0026727591|
|13|0.00011012609|0.0020185873|1, 0.0019679802|
For k13 the single cheapest named anchor is speed593; its load numerator 3912458384410272387729190875456 over D gives bound 0.0019679802197096604 instead of 0.0020185872832919095. Other k choose full R in this particular family. This is a real if modest improvement using marked margins. The all-runner sum of load numerators is 52169885960784196385931547607196.

## Aggregate bound is optimal with only 0–3 factorial moments on this packet

The cubic majorant p_k(N)=N(N−2)(N−3)/[k(k−2)(k−3)] is nonnegative on 0..13 and at least the tail indicator. It agrees with that indicator at N=0,2,3,k. Solve for four nonnegative masses at these four points to reproduce the 0..3 factorial moments of the actual S328 histogram. Every k6..13 gives positive masses, as the following exact certificates show (numerators over den·D):
- k=6, den=36, nums 131307189367311989502830194400652,334970352098167750926731379049158,158274606813055586233797293586912,26084942980392098192965773803598 at 0,2,3,k.
- k=7, den=70, nums 269811169869991145251595252336600,560033939759509394237708584282992,409197624838021799538361635655210,26084942980392098192965773803598 at 0,2,3,k.
- k=8, den=120, nums 481165536191693461997710271008170,855718410523304854492780192127880,805821414501034334837625899194752,26084942980392098192965773803598 at 0,2,3,k.
- k=9, den=189, nums 780660044609760288565238728916016,1230374253162440703957782820485220,1378725488356775889779717041206846,26084942980392098192965773803598 at 0,2,3,k.
- k=10, den=280, nums 1183584451401532973778244104560792,1692351956449803514898553087256410,2158489358959929162012762018692800,26084942980392098192965773803598 at 0,2,3,k.
- k=11, den=396, nums 1705228512844352866460789876443152,2250002009158279859580927610342848,3175692538865176849184887788653922,26084942980392098192965773803598 at 0,2,3,k.
- k=12, den=540, nums 2360881985215561315436939523063750,2911674900060756310270743007645932,4460914540627201648944221308091520,26084942980392098192965773803598 at 0,2,3,k.
- k=13, den=715, nums 3165834624792499669530756522923240,3685721117930119439233835897067060,6044734876800686258938889534006902,26084942980392098192965773803598 at 0,2,3,k.
Thus p_k upper is SHARP within unmarked first-three-moment data. It cannot certify the actual .00680484 tail at k6 by any other degree-three unmarked majorant. Nor can it certify the entire positive B5 directly: the high-bin penalty E binom(N−1,5) is .10662099, but its optimal cubic majorant (a multiple of p13) gives upper1.59872113. This is a genuine missing higher-order register, not a deficit in the analytic polynomial optimizer.

## Even all named three-marginal masses are not enough in abstract

Take exchangeable random masks conditional on occupancy. Distribution A has N=2,4,6 at weights1/8,6/8,1/8, B has N=3,5 at weights4/8,4/8. Their difference is the fourth finite difference (1,−4,6,−4,1)/8 on 2..6, so every factorial moment through degree3 agrees. Mix each with half mass at N=0, giving E N=2, each named singleton mass2/13, and identical ALL named one-, two-, three-marginals by exchangeability (E products for subset size j = E binom(N,j)/binom(13,j)). Yet A now has Pr(N≥6)=1/16 and B has0. Thus scalar marked triple reads cannot uniquely recover high bins even respecting the singleton danger mass. These are abstract joint laws, not claimed realizable by the circle dynamics.

If marked triple *supports* rather than their integrals are supplied, then at every phase the active triple count equals binom(N,3), strictly increasing for N≥3. Exact high-bin supports follow by thresholding the total active-triple count. That is the appropriate physical sidecar; the triple-mass histogram alone is not equivalent. For an actual speed family the endpoint sweep is one efficient way to retain it.

## Replay
Build lcm L of V and D=13L, use the pinned event grid. At each event interval with active mask M and count N, add length*(N−2)*(N−3) to load c_i numerator for every active runner i. This recovers exactly the loads without querying any higher-order intersection. To verify sharp aggregate certificates, for each k construct the 4x4 matrix binom(n,j), n in {0,2,3,k}, j=0..3, and substitute the four listed numerators; the factorial moments are (over D) exactly 1,2,33363008812311555070072496301774/D,18888151845024931947030910268302/D. No floating computation needed.

Roots: S328 positive packet, S314 rooted support transform, S319 cycle-excess loss, S30 central factorial positivity. Peer Euclid's exact histogram here motivates the distinction between mass and pointwise support; Parmenides's [deletion-size inverse](https://github.com/eliottcassidy2000/each-problem/commit/dde7926615df88871763597401774bfd51b4b7ed) has the same finite-difference obstruction pattern. This is a concrete response to the high-bin question, not an unrestricted Lonely Runner proof.
