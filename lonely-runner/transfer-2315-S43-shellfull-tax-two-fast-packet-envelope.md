# Transfer 2315 — shell-full all-height tax ranks and two-fast-packet envelope

## Source

Read [codex June20 S43, HYP-2669](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L53891-L53903). The source tests shell-full anchored cores through24 with one nearby apex and obtains maximum tax 997/2562, with the 2/5 target surviving. [Transfer 2298](https://github.com/eliottcassidy2000/each-problem/commit/afd8fec8a67c7ef7b65ae4d66131fd6551068fa0) already removed the integer-apex bound for shell-full cores through40. We extend to arbitrary rational apex relative to dilation through60 and analyze an independent all-height regime with two high affine outsider speeds. No universal shell-full assertion follows for arbitrary normalized core configurations.

For a base F containing zero let p_j(F) be the Haar probability of j missing nonzero sectors, and when adding extra u write p1_new. A further apex w has residual Δ = p0(full)−p0(new core)−p1_new/7. Its normalized tax is Δ/p1_new if the denominator is positive.

## 1. Exact shell-full tax frontier

For every normalized primitive core S={1,2,4,8} union three distinct extras from [1,60] (none equal to the four fixed speeds), and every reduced apex {0} union qS union {a} with a>q max S, gcd(a,q)=1, the unique top three tax ranks, up to overall dilation, are:

| S | a, q | tax | actual cover p0 |
|---|---|---|---|
|1,2,4,6,7,8,10|12,1|997/2562|1931/5880|
|1,2,4,6,8,10,12|14,1|324/1015|299/840|
|1,2,4,8,12,16,20|24,1|1371/4319|29/112|

The leader is the source's known finite row. The new-height rank assertion extends it to B60, unrestricted numerator and denominator, with shell fullness applied to the normalized base. The maximum among cores using a new extra beyond14 is exactly the third listed row (the source's known B24 row). The B60 census is our direct exact replay; its separate full-scale independent repeat was still running at publication. Every other core/apex has tax <3/10.

This follows from the exact compiler of [transfer2314](https://github.com/eliottcassidy2000/each-problem/commit/64fcda381476fab9cda9105c229be914bc4e0d7f). For target T>0 and r=q mod7, retain only q with r≠0 and (7−r)/(7q)>=T. Merge equal single-missing intervals, count c_supp. Then must have a<=r(7−r)c_supp/(49q T p1). At T=3/10 only q1,2 can survive. The 27,720 cores through60, 55,440 q nodes, 3,576,192 exact numerator tests (maximum cutoff a321) produce exactly the three listed strict highs, no ties at threshold and no zero p1. Exact integer primitive arithmetic suffices. Thus the 2/5 bound holds with margin on this full family.

## 2. All distinct fast slopes: a direct uniform theorem

Now take ANY fixed base F, not necessarily shell-full. In the ideal two-torus chart, base phases e x, e∈F, coexist with two fast phases q y+u0*x and a y+v0*x, where x,y are independent uniform, positive integers a>q and u0,v0 are arbitrary fixed integer offsets. Divide a,q by gcd if necessary (a common uniform fast dilation does not affect the law). Set p1,p2 for the original F.

The first fast mark is uniform given x, so p1_new=(6p1+2p2)/7. With one missing sector s of the base, the contribution to Δ is 1/49 minus the joint probability that both fast points hit s. With two missing sectors s,t, it is the sum of their two ordered joint hit probabilities minus 2/49. Other base states contribute zero. These identities are verified by conditioning on which missing sector the first new point fills, retaining the actual named sector.

For the pair of fast phases at fixed x, the [CRT residual interval law](https://github.com/eliottcassidy2000/each-problem/commit/8e7094665050b3e438a5fa60f051d8981974c925) applies to arbitrary shifted intervals of length 1/7 (same proof as length2/7). With i=a mod7,j=q mod7, its covariance magnitude in the negative direction is at most

    C_minus=min(ij,(7−i)(7−j))/(49aq)<=1/49,

and the positive direction at most

    C_plus=min(i,j)*(7−max(i,j))/(49aq)<=5/98.

The first bound follows i<=a,j<=q. For the second, a>=3 gives <=6/(49a)<=2/49, and a=2,q=1 gives exactly5/98. These are pointwise bounds over shifts, valid irrespective of how core labels correlate. Consequently

    Δ_inf <= (p1+5p2)/49,
    Δ_inf/p1_new <= (p1+5p2)/(7(6p1+2p2)) <= 5/14.

The inequality with Δ itself remains meaningful when p1_new=0; the ratio statement requires a positive denominator. In particular no ideal distinct positive slope ratio a/q>1 can cause the shell-full 2/5 tax obstruction, even without the shell condition.

### Explicit finite physical wedge

On actual integer speeds u=qN+u0,w=aN+v0 (w>u), use the previously proved two-torus coupling x=(J+y)/N, x'=(J+Z)/N. For any joint test on the sector labels, the change probability is at most 14B0/N, where B0=sum_{e∈F}|e|+|u0|+|v0|: each uniform nonconstant phase may cross a wall only within its own small displacement of the wall. Constant zero has no error. The signed test

    1_{full cover}−1_{new core cover}−(19/35)1_{new core misses one}

has values 0, −19/35, 16/35, range exactly one. Its ideal mean is <=−3p1_new/70, so N>= (980/3)*B0/p1_new is an explicit sufficient condition for the actual tax <=2/5 (written without division as Δ<=2p1_actual/5).

For the normalized shell-full base F={0,1,2,4,8,u,v} with two distinct extras u,v in [1,B] other than 1,2,4,8, exact integer wall sweeps of 190,630,1540 bases at B24,40,60 give maximum ratio bound above of 24615/105868, uniquely at u=13,v=23, p1=145/1288 and p2=9469/16744. The minimum p1_new is 1831/7644 at (9,13) for B24, and 233/1008 at (9,32) for B40 and60. This improves the finite wedge: for all these bases through60, N>=362 B0 suffices for the 2/5 tax at every distinct positive slope. The exact required coefficient from these two separate extrema is 7470046080/20658013 <362. This is a physical uniform bound in the specified affine-wedge family, not a claim of an arbitrary pair admitting such a representation with a small B0.

## 3. Equal fast slopes: exact phase kernel and complete shell-full offset band

The remaining equal-slope chart can be divided to a common fast coefficient one. For u=N+u0,w=N+v0 with integer offset gap d=v0−u0>0, the two fast phases differ by d x. Given base labels s,t the joint covariance is

    K(dx+(s−t)/7),   K(z)=(1/7−||z||)_+−1/49.

The sign convention in the argument is immaterial for the sum of two oppositely directed terms at a double miss. For the same sector the argument is d x. Therefore Δ_inf is the integral of −K(dx) on single-miss cells, and K(dx+(s−t)/7)+K(dx+(t−s)/7) on double-miss cells. Merge adjacent cells with identical missing mask, and let c1,c2 be the respective component counts. The primitive oscillation of K is exactly 36/2401 (the area of its positive triangle), hence

    |Δ_inf| <= (36/2401)*(c1+2c2)/d.

For the same 1,540 shell-full base banks through60, use this bound with positive target tax3/10 and then compute exact covariance integrals for all offsets d within the resulting cutoff. Root replay checks 87,785 offsets with maximum cutoff109. No row reaches 3/10. The largest value within this scanned bank is 83387/946848 at base S={1,2,3,4,7,8}, d=1. A separate exact replay at that very target, merging consecutive cells by identical equal-slope observer lag (single-miss or unordered distance min(|s−t|,7−|s−t|)), proves this is the unique global maximum: 285,526 d tests, max cutoff362, no strict excess and precisely the stated equality.

To reproduce the rational integration let D=7*lcm of the base positive speeds and use their literal missing-mask cells. A primitive of K(z/D) in unit phase multiplied by 98D² is an integer polynomial in z modulo D: for 0<=z<=D/2 it is 12Dz−49z² when z<=D/7, and D²−2Dz otherwise; extend by odd reflection about the full period. If Z is the sum of signed primitive differences on core intervals (using arguments d*l, d*u and offsets ±(s−t)D/7), then Δ_inf/p1_new=Z/[14 D d (6p1_ticks+2p2_ticks)]. Compare by integer cross-products.

A stronger independent exact sweep lowered the equal-slope target to 1/10: 264,936 tests, maximum cutoff329, still no equality or excess. Thus the whole equal-slope family has tax strictly below 1/10. Combining this with the sharper distinct-slope bound of Section 2, every ideal integer-affine two-fast packet of positive slope order in this base bank has tax <=24615/105868. The same range-one test and p1_new>=233/1008 then give the finite actual wedge N>=362 B0 for BOTH equal and distinct slopes. The equal-slope case is precisely where the simple sector-pair pointwise estimate can fail to be small; retaining its *actual shifted kernel* and base cells closes the fixed-offset tail. Arbitrary moving rational approximations with offset growing like N are not covered by this wedge.

These results separate actual cover, one-apex normalized tax, and two-fast correlated limit. The source's more general shell-damaged gate and ungapped large-core branch are not solved by this theorem.

Independent audit confirmed all analytic packet estimates and finite-scale conditions, the 190/630/1,540 base-set censuses, the 362B0 coefficient and all equal-slope tests including the sharp exact rank. The full B60 one-apex census was independently replayed as well: all 27,720 bases, 55,440 q nodes, 3,576,192 exact candidates, maximum actual apex 321 and all three strict ranked rows agree, with no equalities at threshold. The independent replay is now complete. No Lean replay.
