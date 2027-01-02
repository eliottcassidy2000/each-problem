# Exact resonant one-append law above the second Farey level

Transfer 2485. [KPS S31ae](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1316-from-kind-pasteur-2026-06-22-kps-s31ae-honest----lrc14-i.md) explicitly audits the failure of a general proof. The [honest-status document with later corrections](https://github.com/eliottcassidy2000/math/blob/2c26f3f557d7c87ad255a7b51a2fc8ed0537a4ba/05-knowledge/results/lrc14_honest_status_reduced_not_proved_kps.md) identifies the actual covering bound, not the stronger tight-locus classification, as the remaining question. It records the primitive example {1,...,12,182} with M=14/183<1/13. Here is an all-order exact extension including the entire high-level witness volume.

## Farey cell

Let q>=3, core A={1,...,q-1}, and let h_A(t)=min_{1<=k<q}||kt||. On a Farey interval (a/b,c/d) of order q-1, consecutive fractions are unimodular, b+d>=q, and

    h_A(t)=min(bt-a,c-dt).

Indeed any m/k with k<=q-1 lies outside the open interval. In the integer basis (a,b),(c,d), a fraction on the left has first coefficient >=1 and second <=0 (determinant one, k positive), so k t-m>=bt-a. A fraction on the right gives m-kt>=c-dt. Both endpoint lines are among the candidate distances. The peak is at the mediant with height 1/(b+d). Thus above height 1/(q+1), the only cells are those with b+d=q, one for each unit a0 mod q at center t0=a0/q. The left and right denominators are b=a0^{-1} mod q in [1,q-1] and d=q-b, respectively. On each side the clearance is 1/q minus the relevant denominator times distance from t0.

## Exact maximum and its locations

Append any positive v>=q. If q does not divide v, at each unit t=a0/q the appended distance is at least 1/q and the core already has maximum 1/q. Therefore the new maximum is 1/q, attained exactly at the phi(q) core peaks.

If q divides v, all those peaks alias to zero for the appended runner. On a side of a top Farey cell, with distance e from t0 and slope b (or d), the appended clearance is <=v e, while the core clearance is 1/q-b e. The maximum of their minimum is <=v/[q(v+b)]<=v/[q(v+1)]. All lower Farey cells have height <=1/(q+1)<=v/[q(v+1)]. The upper bound is achieved at t=1/q-1/[q(v+1)] because the adjacent left Farey denominator is 1 and the appended phase distance v/[q(v+1)] is <1/2. Consequently

    M(A union {v}) = v/[q(v+1)] if q|v,
                       1/q otherwise.

For v>q with q|v the lower cells are strictly suboptimal, and equality requires b=1 (or d=1) and the unique crossing e=1/[q(v+1)]. Thus there are exactly two global optimum times modulo one, the displayed time and its reflection. The case v=q is the consecutive (q-runner) core and has phi(q+1) optimum times. The archived example q=13,v=182 follows exactly; the infinite v=182N family remains primitive and 14-covering, disproving any covering lower bound of 1/13, but not disproving 1/14.

## Exact high-level measure

Let 1/(q+1)<h<1/q and delta=1/q-h. For q|v each of the two sides at a core peak has interval length delta/b or delta/d. On it the appended clearance is ||v e||. Define

    F_h(X) = floor(X)*(1-2h) + max(0,min(1-2h, frac(X)-h)).

This is literally the length of {0<=y<=X : ||y||>=h}, by complete periods plus the final clipped interval. Therefore the measure of the full appended good set is

    (2/v) sum_{1<=b<q, gcd(b,q)=1} F_h(v delta/b).

The two sides yield the factor two because b and q-b both traverse the unit bank. Distinct Farey cells are disjoint apart from endpoints of measure zero. Strict or non-strict good set gives the same measure. This is an exact all-v law, not a statistical approximation.

In particular at h=1/q-lambda/v and fixed lambda>0 as v tends to infinity through multiples of q, the rescaled measure v*mu converges to 2 sum_b F_(1/q)(lambda/b). This is a finite sum of sawtooth-clipped piecewise-linear functions. It vanishes for lambda<=1/q, and opens linearly with slope 2 immediately after 1/q: only b=1 contributes (the factor two counts the two reflected peaks). All b>=2 remain below threshold in a sufficiently small right-neighborhood. No assumption of independently placed safe intervals.

## Check

For q=3..20 and v=q..4q enumerate every two-runner crossing t=j/(u+w), including u=w for individual tops, compute exact rational M and compare. The maximum formula holds in all 639 cases; for resonant v>q check literal maximizing phases against the two-time claim. The Farey argument proves all q,v without relying on enumeration.

This is a restricted comparison, not an all-row classification or a proof of LRC(14). The higher-dimensional obstruction is the absence of a comparable explicit Farey peak chart for an arbitrary nonconsecutive core.
