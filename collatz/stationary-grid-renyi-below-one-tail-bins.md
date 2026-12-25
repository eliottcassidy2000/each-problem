# Low-order Rényi bounds for the fair affine stationary law

The [high-order result](https://github.com/eliottcassidy2000/math/commit/66460c025be23a3e7182f43af9d422bb13aa8664) treats p>1. For each fixed 1/2<p<1, the same half-log law holds. In the notation of [rectangular grids](https://github.com/eliottcassidy2000/each-problem/commit/8862e2775ea9830b4a24670f18df9d954e28ea14), L=a log 2+q log 3, n=min(a,q), m=max(a,q), and uniformly

    L − (1/2) log m − O(1) ≤ H_p(a,q) ≤ L − (1/2) log n + O_p(1).

This gives the exact half-log on comparable log-scales, including the isotropic grid.

Let I be the integer part of the independent stationary tail and b_i=P(I=i). The conditional stationary grid law given I=i is supported on at most S_i=C exp(L)n^(-1/2) B_i cells, B_i=1+√log(2+i), by the exact grid-aligned physical cover. Write P_i for that conditional mass function, P for the mixture. For 0<p<1, subadditivity and concavity give

    Σ P(cell)^p ≤ Σ_i b_i^p Σ P_i(cell)^p
                 ≤ [C exp(L)n^(-1/2)]^(1-p) Σ_i b_i^p B_i^(1-p).

The last sum is finite for p>1/2. To see this, choose 1>s>(1−p)/p. For the real perpetuity with affine multiplier A∈{1/2,3/2} fair and bounded nonnegative intercept, E A^s< (E A)^s=1 by strict concavity, and subadditivity of s-powers gives E(1+I)^s<∞. Hölder now bounds the sum by

    [Σ b_i (1+i)^s]^p · [Σ B_i (1+i)^(-sp/(1-p))]^(1-p),

which converges by the chosen exponent. Divide the logarithm by 1−p. The lower bound is order monotonicity H_p≥H_1 and the Shannon lower bound already proved. No relation between the conditional mass and the uniform smoothing law on each box is required.

In particular p=1/2 is the threshold of this fractional-moment transfer, not a proved divergence threshold for the actual grid. The stationary law could require a finer distribution theorem for its high integer bins at and below this order. Nothing here identifies a limiting grid profile or a single integer Collatz trajectory.

Archive lenses: [Abel tail separation](https://github.com/eliottcassidy2000/math/commit/eb365f33823562e249ac53b0e32b43e9775f7301) suggests isolating the only noncompact cost (the integer-tail sum); [grid-invisible tooth pinches](https://github.com/eliottcassidy2000/math/commit/a81a726d0e4d6e6afd13be46c553617ea58b2595) show what can go wrong when a physical boundary is assumed aligned rather than checked; [signed-table merger receipts](https://github.com/eliottcassidy2000/math/commit/b12a90ab7806d1e2d9141a5035d05c3af1571640) distinguish conditioning on a named affine chart from summing over charts.
