# A positive-height tilted resolvent beyond z=1/2

Use the actual inverse odd tree on positive units: T_z sums z^e at integral unit children u=(2^e w−1)/3. The [positive-parent harmonic bound](https://app.slack.com/archives/C0CR5PHT4LR/p1798271767825719) and [exact depth-ten certificate](https://github.com/eliottcassidy2000/each-problem/commit/6fe06717b089ab08413429f5eeecad05e7647872) interpolate. At the rational tilt z=323/500=.646,

    T_z^d 1(w) ≤ C·[w(d+1)]^(1/5)·(.644)^d

for all d≥0, w a positive odd 3-adic unit. Consequently U_lambda=sum_{d≥0} lambda^(−d) T_z^d1 is a positive supersolution on actual positive integers for any lambda>.644, with U_lambda(w)≪_lambda w^(1/5). In particular lambda=129/200=.645 beats the absolute obstruction rho≥z=.646 for every finite uniform mark (the negative -1 cylinder).

### Proof

At z0=1/2, specify depth d. The integer endpoint m determines its unique forward odd path to w, so there is no multiplicity in the reciprocal count. If E=sum e_i≤8d, from the exact backward identities one has 2^E w≥3^d m and w2^E≥m, so the weight 2^(−E) ≤ w3^(−d)/m. Also m+1≥(2/3)^d(w+1) by iterating u+1≥(2/3)(w+1). The harmonic mass of the interval from max(1,(2/3)^d(w+1)−1) up to w·2^(8d) is O(d+1) uniformly in w. If the lower endpoint is at least 2, use the multiplicative width; otherwise log w=O(d+1). For E>8d ignore integrality and multiply each raw composition by (3/2)^(E−8d), giving at most [3·(2/3)^8]^d<3^(−d) for d≥1. Thus F_d(w;1/2)≤C w(d+1)3^(−d).

At z1=.69, the checked finite sup inequality gives F_d(w;.69)≤C'(.75863)^d uniformly over all positive w. For theta in [0,1], Hölder on the identical set of actual depth-d chains gives

    F_d(w;(1/2)^(1−theta)·(.69)^theta)
        ≤ F_d(w;1/2)^(1−theta) · F_d(w;.69)^theta.

Use theta=4/5 and monotonicity. The required inequalities are exactly

    646^5 < 500·690^4,
    75863^4·1000^5 < 3·644^5·100000^4.

Taking the resolvent is then legitimate on the positive domain by convergence and nonnegative summation, and T_z U_lambda=lambda(U_lambda−1). Interpolating once more between 1/2 and .646 extends strict separation from the uniform z barrier throughout that entire interval: at each endpoint the proven pressure bound is strictly below the input z, hence so is their geometric interpolation. The same per-depth bound holds along any parent sequence w=exp(o(d)).

### Exact limitation of the bridge

If one uses the full first interpolation curve Q(z)=3^(−(1−theta))(.75863)^theta, z=(1/2)^(1−theta)(.69)^theta, then log Q(z)−log₂3·log z vanishes at theta=0 and is linear in theta. Also 1+log₂ z is linear in theta and vanishes there. Thus the anchored counting cutoff (1+log₂ z)/(log₂ Q(z)−log₂3·log₂ z) is constant along this interpolation. This argument proves a *tilted positive supersolution* and a genuine separation from the finite-bank obstruction, but by itself it does not improve the strongest already certified depth cutoff or establish a one-sided derivative strictly below the chord. To gain a new cutoff requires a stricter estimate at at least one intermediate tilt or a smaller moment-tail term.

Atlas links: the [dyadic annulus result](https://github.com/eliottcassidy2000/math/commit/fdd6e79621d46f1a60b1392ee8b7b49baf894c2c) motivates separating literal height from phase; [Golay pricing with one erasure](https://github.com/eliottcassidy2000/math/commit/17682f06f64d0392168768bee52f32213acaba0e) distinguishes which finite uniform mark carries the real price; the [Leech cusp shell counterexample](https://github.com/eliottcassidy2000/math/commit/3213e32330252f94b2065f2f660569a7b1451279) is a caution that a bound through one regime need not govern the next. Here no uniform extrapolation past the certified tilt is used.
