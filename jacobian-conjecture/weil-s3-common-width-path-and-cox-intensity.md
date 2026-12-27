# Common normalized ancestor-width path in the square-root layer

The [geometric count](https://github.com/eliottcassidy2000/each-problem/commit/4be64bcd187b8dc413576dcf3bad15f54862dbca) and [joint Cox limit](https://github.com/eliottcassidy2000/each-problem/commit/1717e9ac7b0b379d231203756740e0228ff9325c) describe the ternary marks. The following strengthens the single-cut observable mixing variable to the full normalized width path on compact remaining-depth bands.

Let Y_m(r) be the number of ancestors at generation m−r of depth-m survivors, conditional on survival. Set W_m(r)=Y_m(r) s_m/s_r, so E W_m(r)=1 exactly. For r1>=r2, conditional on the reduced history to the earlier cut, each surviving vertex yields an independent number D of surviving descendants at cut r2. Its mean is s_r2/s_r1. Its second factorial moment is (r1−r2) s_r2²/s_r1: the original critical process has E Z_l=1 and E (Z_l)_2=l because offspring variance is 1, and thinning each descendant by independent survival to the final level gives the moments before division by s_r1. Hence W_m(r) is a martingale in decreasing r. Directly,
E[(W_m(r2)−W_m(r1))²]
= (s_m/s_r2)² (s_r1/s_m) Var(D)
= s_m[(r1−r2)+1/s_r2−1/s_r1].
The right side is nonnegative by its variance interpretation. For r_i in [a sqrt m,b sqrt m], fixed 0<a<b, it is O(m^(-1/2)). The L² maximal martingale inequality therefore gives
E sup_(a sqrt m<=r<=b sqrt m) |W_m(r)−W_m(ceil(b sqrt m))|² = O(m^(-1/2)).
Thus the whole width path converges uniformly in probability to its single-cut value, with rms bound O(m^(-1/4)). Uniformly on such bands s_m/s_r=(r/m)(1+o(1)), giving the same conclusion for normalized physical width (r/m)Y_m(r).

For the joint law with marks above a fixed cut r=ceil(a sqrt m), initialize the weighted PGF at y_r=exp(−lambda s_m/s_r) in the Cox proof. Then (m/r)(1/y_r−1) tends to lambda; the rest of the uniform recurrence is unchanged. The joint limit of that observable width and the count process has transform
[1+lambda+integral (1−t(c))2/(3c³) dc]^(-1).
Consequently all normalized widths on every compact square-root band share one exponential(1) random limit, and conditional on that observable variable the ternary marks are Poisson with intensity 2W/(3c³) dc. This supplements the independent single-cut observation in the discussion with a quantitative martingale maximal bound. No growing-depth finite-field equidistribution is asserted.