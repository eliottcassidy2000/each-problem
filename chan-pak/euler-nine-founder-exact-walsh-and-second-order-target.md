# Exact founder polynomial and the missing second-order cycle terms

For the [nine-site cospectral founders](https://github.com/eliottcassidy2000/each-problem/commit/1e7c0d36e663e0cfb8a097fd9f67ca33fb486613), the **entire** mean-normalized path-polynomial difference is (4/945)t^6, with positive sign for the founder of 3281 paths. The degree-eight term ties exactly, so the first degree-six difference already is the entire additive difference at t=1 on these boards. The relative excess there is 6/3275.

Independent subset polynomial recurrence: initialize D({v},v)=1 and add D(U,v)(1+tA_vw) to D(U∪{w},w). Sum at the full set and divide by 9!. The even integer numerator coefficients at degrees 0,2,4,6,8 are

    plus   362880 362880 103680 12288 −1792
    minus  362880 362880 103680 10752 −1792

## What the growing pair needs at t=1

The [exact first coefficient under common regular inflation](https://github.com/eliottcassidy2000/each-problem/commit/2ff4d2eec1b111475a4c071e7b262d6456a12e3a) proves a nonzero first fixed-degree correction but does not justify summing it with the other degrees. In [Divoux–Wang, §5](https://arxiv.org/html/2610.23755v1#S5.Prop1), the determinant tail above log² N is already smaller than any inverse power, since its upper bound is a polynomial in N times (C/√k)^k. The missing estimate is in the short principal minors and in the parent permanent, not the large-minor tail.

Specifically for the two apex matrices D_±, write P_±=N^N per(D_±)/N!, L=det(I−B_±) (common), and let
R_±=Σ_U |U|(−1)^(|U|−1) det D_±[U] · (per(D_±[Uᶜ])/per(D_±)−1).
Then the cycle ratio equals exactly (P_+/P_-)·(L+R_+)/(L+R_-), hence so does the original path ratio. Proposition 5.1 controls these factors to leading order. To obtain the 1/N term from this identity it suffices to compute limits of N log(P_+/P_-) and N(R_+−R_-)/L separately, since R_±=o(1) and L is bounded away from zero. Cancellation of the common L alone does not cancel either of these unknowns. This gives explicit targets, not a proved 1/N expansion.