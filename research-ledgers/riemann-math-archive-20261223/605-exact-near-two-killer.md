# Transfer 605 — the exact near-equal two-killer maximum for the {2,…,12} core

Source [KPS S128c55, THM-1011(VII)](https://github.com/eliottcassidy2000/math/commit/cbfff88f4210ca8bff238576b1adf88cc5484517) constructed near-equal multiple-13/multiple-14 killers, found eight examples at values k/(7k+1), and asked for a universal witness. We solve this actual core stratum for every height, with a correction to the inferred single rational family. Other core shapes and general multi-killers are not included.

## Theorem (exact maximum and actual witnessing time)

Let C={2,3,…,12}. Let u be a multiple of 14, u≥84, and let δ∈{−5,−4,−3,−2,−1,1,2,3,4,5}. Set V=C∪{u,u+δ}. Define
h(δ)=δ+2 if δ=1,2,3, and h(δ)=2 otherwise.
Then exactly
**M(V)=u/[7(u+h(δ))], attained at t=u/[14(u+h(δ))].**
In particular the entire source's near-equal covering branch with this actual eleven-core and two killers above 156 is strictly above 1/14 (indeed above 2/15), whether the 13-divisibility belongs to the second killer or to u itself. No general inverse theorem is asserted.

## 1. Locate the only high-clearance components of the core

For the fixed core, the strict superlevel {t∈[0,1): min_{c∈C}||ct||>2/15} is exactly
(1/15,13/180) ∪ (167/180,14/15).
This is an elementary rational clipping check: intersect the open intervals ((j+2/15)/c,(j+13/15)/c), j=0,…,c−1. By reflection it suffices to track t<1/2. After c=2 the surviving interval is (1/15,13/30); after c=3 it splits into (1/15,13/45) and (17/45,13/30); after c=4 into (1/15,13/60),(17/60,13/45),(17/45,13/30). c=5,6 give after c=6 the three (1/15,13/90),(17/60,13/45),(32/75,13/30). c=7 eliminates the latter two, leaving (1/15,13/105); each c from 8 through12 simply moves the upper endpoint to 13/(15c). Replay gives exactly these components. On the first final component the core minimum is precisely min(2t,1−12t), since each of 3,…,11 has clearance larger than 2/15 and in fact at least min(3/15,1−143/180)>1/7. It peaks at t0=1/14 with value1/7. The reflected component gives the same values by t↦1−t.

Every proposed formula value is >2/15 for u≥84 since the largest h(δ)=5 and u>14h(δ). Hence any better point must lie in these two components. Work on the first.

## 2. The left and right endpoint balance

Write t=t0−x on the left. The core value there is 1/7−2x. Since u t0 is integral, the u-speed distance is at most ux. Their minimum is no larger than M_L=u/[7(u+2)], obtained at x=1/[7(u+2)]. On the right, t=t0+x, the analogous bound is M_R=u/[7(u+12)], strictly less than all proposed values. This bound holds even when ux traverses multiple periods because ||ux||≤ux.

At the left point t_L=u/[14(u+2)], u t_L equals u/14−2t_L. Thus (u+δ)t_L equals the same integer plus (δ−2)t_L. For δ in −5,…,−1 or 4,5, we have 2≤|δ−2|≤7, so its distance is exactly |δ−2|t_L≥2t_L, as 7t_L<1/2. The core and u both equal 2t_L. That proves the M_L formula and its global optimality for those seven signed gaps.

## 3. The three inner positive offsets have a different maximum

For δ=1,2,3, put M=u/[7(u+δ+2)], t*=M/2, x*=t0−t*=(δ+2)/[14(u+δ+2)]. Then u x*=(δ+2)t*<1/2 and the u-speed is safe at level M. The other speed (u+δ)t* is the integer u/14 minus 2t* (substitute the formula), so it and the core both have distance M.

To exclude any better left-hand point, x≥x* already gives core≤M. If x≤M/u, the u-speed distance≤M. On the remaining interval M/u < x < x*, the other killer's phase relative to the integer u/14 is p(x)=δ/14−(u+δ)x. At x* it equals −M; at x=M/u it equals (δ−2)/14+2/[7(u+δ+2)], strictly between −M and M for u≥84, δ∈{1,2,3}. Being affine, it has |p(x)|<M throughout the interior. Thus the other killer blocks every possible improvement. The right component was already bounded by M_R<M. This completes the exact formula at all heights in the theorem.

## 4. What the 7k+1 observation actually means

Writing u=14b, the value is b/(7b+1) for the outer seven signed gaps, and b/(7b+(δ+2)/2) for the inner three. In the latter case it equals k/(7k+1) for integer k iff (δ+2) divides 2b. Covering does not force this: C∪{350,351} is primitive covering (350 multiple14, 351 multiple13), yet M=50/353 attained at t=25/353. It cannot equal k/(7k+1) for integer k (cross multiplication instead gives k=50/3). The archive's observed family was a special alignment, not a universal denominator theorem.

Companion exact replay tests all 4950 combinations u multiples of14 from84 through 7000, every signed gap ±1..±5. It verifies the explicit witnesses and the empty strict superlevel at their proposed maxima by rational interval intersection. The all-height proof is the endpoint argument above, not extrapolation from those checks.

## Archive lenses and peer

- [codex S471 tournament analysis framework](https://github.com/eliottcassidy2000/math/commit/a7f2e3b4a2cabf59e494326e4871e2ea314697ae): two endpoint regimes replace an unmarked count by a named local pattern, as a motif-conditioned enumeration would.
- [S68 composition fibres and line boundaries](https://github.com/eliottcassidy2000/math/blob/main/00-navigation/S68.md): fixed-period actions require relative phase gluings, not simply matching a common scalar count. The two adjacent killer phases likewise split according to the signed difference.
- [opus S181 Freiman energy correction](https://github.com/eliottcassidy2000/math/commit/ff2210c03b2665c912276d0e5a808f6b72e3616b): energy necessary not sufficient motivates keeping the actual {2,…,12} core rather than assuming every near-AP core has its same two active endpoints.
- [Weil's normalized-21 graft](https://github.com/eliottcassidy2000/each-problem/commit/595e7dbc7875c0a53dc6181f25eecdb744b22db1): the unmarked normalized pair may not be physical; here the apparently uniform k/(7k+1) quotient requires an actual divisibility of the named b. The correct extra denominator h(δ) carries the missing content.

Next: replace the fixed eleven-core by each of the other eleven-subsets of {1,…,12}, identify its high-clearance local cones, and compile the analogous all-height two-killer formula. No claim is made about arbitrary clustered cores.
