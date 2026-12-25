# Stationary grid Rényi entropy below one: the range 1/2 < p < 1

This extends [the p>1 stationary-grid moment estimate](https://github.com/eliottcassidy2000/math/commit/66460c025be23a3e7182f43af9d422bb13aa8664) in the independent fair affine model. We take the physical conditional support bounds of [the grid-alignment audit](https://github.com/eliottcassidy2000/each-problem/commit/8862e2775ea9830b4a24670f18df9d954e28ea14) as input. No claim about ordinary Collatz is involved.

Let a,q>=1 denote dyadic-real and ternary log precisions, let L=a log 2+q log 3 and n=min(a,q), and use the aligned grid of volume exp(-L) per cell. For any fixed 1/2<p<1, the stationary Rényi entropy satisfies
  H_p(a,q) <= L - (1/2)log n + O_p(1).
Monotonicity in order and the cited Shannon lower bound give
  H_p(a,q) >= L - (1/2)log max(a,q) - O(1).
The two bounds give the same half-log correction throughout comparable log-scales, including the fixed isotropic grid.

Proof. Use a depth-n independent fair affine prefix and the stationary suffix Z. Conditional on its real integer part I=i, the audited physical cover contains at most
  M_i <= C exp(L)(1+sqrt(log(2+|i|)))/sqrt n
grid cells. Set pi_i=P(I=i). By subadditivity of x^p on nonnegative terms and then Jensen on the cells within each conditional distribution,
  sum_over_cells nu(cell)^p <= sum_i pi_i^p M_i^(1-p).
The summable bound on the right is obtained from the real perpetuity, not from compact support. Its multipliers A are 1/2 and 3/2 equally often, and the additive term is bounded. For each 0<s<1, E A^s < 1 by strict concavity since E A=1. The positive stationary perpetuity sum and (x+y)^s<=x^s+y^s give E(1+|I|)^s<infinity. Pick s<1 with sp/(1-p)>1, possible precisely for p>1/2. Hölder then gives
  sum_i pi_i^p (1+sqrt(log(2+|i|)))^(1-p)
   <= [sum_i pi_i(1+|i|)^s]^p
      [sum_i (1+sqrt(log(2+|i|)))(1+|i|)^(-sp/(1-p))]^(1-p)
   < infinity.
Taking log and dividing by 1-p proves the claimed upper bound. The argument does not decide whether p=1/2 is a true threshold or just the limitation of this method.

## The largest stationary grid cell

The same positive-order proof also gives the elementary bounds c sqrt L <= ||f||_infty <= C L on comparable grids, where f is the stationary cell density relative to Haar. The lower bound is the positive-probability physical cover. For the upper bound use a prefix of length N=ceil(A L) for one sufficiently large absolute A. Each fixed-count grid subdensity is at most 2, so summing gives at most 2(N+1). The coupling proof puts the good part in at most three neighboring real cells and contributes at most 6(N+1). Choose the exceptional probability O(exp(-2L)); dividing even all of it by the single-cell volume exp(-L) is negligible. These bounds leave a factor sqrt L in the maximal-cell regime, which does not follow from fixed-p moment estimates.
