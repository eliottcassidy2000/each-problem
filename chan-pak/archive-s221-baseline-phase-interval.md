# The single-flip baseline has a full interval of binary phases

Source: [math Session 221](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session221_computation_to_construction_20261107/README.md). Its single-arc gap construction gives counts L_N=12N−9−f(N−1) and U_N=L_N+2N for N≥2. This note quantifies exactly which baselines the same construction supplies asymptotically.

Let v(m) be the binary radical inverse: read the low bits of m as the digits after the binary point. [Session 217's exact run envelope](archive-s217-sharp-run-defect.md) gives f(m)=m v(m)−δ(m) with 0≤δ(m)=O(log(m+2)). Consequently

    L_N/N = 12−v(N−1)+O(log N/N),
    U_N/N = 14−v(N−1)+O(log N/N).

All joint subsequential limits of (L_N/N,U_N/N) are therefore precisely (12−t,14−t) with 0≤t≤1. For each k prescribe the first k fractional bits of t by choosing the last k bits of N−1 in reverse order, and take any increasingly large such integers. This also reaches t=1 via the all-ones truncations. In particular the limiting ratios U_N/L_N fill [7/6,13/11] and cannot escape it asymptotically.

There is an exact coarser-data statement: among the consecutive gap parameters N=2,…,2^k+1, every binary interval [j/2^k,(j+1)/2^k) receives exactly one value of v(N−1), as bit reversal permutes the residue classes. On any interval of M consecutive N the bin counts differ from M/2^k by less than one. Moving from phase to normalized baseline only costs O(log N/N), uniformly, so the empirical distribution of L_N/N on N=2,…,M converges to the uniform law on [11,12]. This last claim follows from the dyadic interval counts, by first fixing k then letting M grow and k tend to infinity.

The two counts share the phase and never vary independently. These results price the baseline in the existing marked gap family; they do not turn it into an arbitrary baseline selector or give absolute spectrum coverage.
