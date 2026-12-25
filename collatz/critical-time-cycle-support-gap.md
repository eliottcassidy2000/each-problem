# A support gap for the Plasma critical-time moment observer

Source: [Plasma's odd-return clock and critical-time law](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p01_one_random_start/critical_time.tex). This note uses the paper's limiting law as a premise; the following restriction on cycle scales is independent of that law.

On a cycle with k odd departures and shortcut length l, let u_0,...,u_(k-1) be the odd values. Multiplying the k odd-return identities and canceling the u values gives
  2^l / 3^k = product_i (1+1/(3u_i)).
Consequently its scale a_C = (l/k - log_2 3)/log_2(4/3) is the mean of log(1+1/(3u_i))/log(4/3). If all starts through M reach 1, every nonstandard cycle has all u_i >= M+1. Every such a_C is at most 4/[3(M+1)], since log(4/3) >= 1/4 and log(1+y) <= y. Escaping components have scale zero by definition. Thus for X=a_C^2 the support is contained in [0,b] union {1}, with b=16/[9(M+1)^2], and rho=Pr(X=1) under the source's component law.

Let m_j=E X^j, the normalized raw moment limit in the source. For j>=1,
  rho <= m_j <= rho + (1-rho)b^j,
so max(0,(m_j-b^j)/(1-b^j)) <= rho <= m_j. No uniform in j finite-sample error follows merely from the limiting formula. The one-moment bounds are sharp for abstract laws with that support.

With k normalized moments the best possible uniform polynomial contamination bound is smaller still: use P_k(x)=T_k(2x/b-1)/T_k(2/b-1), where T_k is the Chebyshev polynomial. Here P_k(1)=1 and |P_k(x)|<=eta_k=1/T_k(2/b-1) on [0,b], so |E P_k(X)-rho| <= (1-rho)eta_k. Optimality among degree-at-most-k polynomials with P(1)=1 follows by alternating signs at the k+1 extrema: subtract a purported strict improvement from P_k, giving k disjoint interior roots and a further root at 1. For fixed k all moments needed are ordinary limits; letting k grow with the sample size requires separately tracking the coefficient-weighted finite-sample errors. In particular, this does not prove rho=1 or give an individual descent result.

## Small independent replay

For i=2,...,100000, start x=i and iterate x -> x/2 for even x, (3x+1)/2 otherwise until x<i. The descending check proves reachability of 1 inductively. An exact integer replay took 347442 shortcut steps in total, and the maximum value encountered was 785412368. With M=100000 this gives b<1.778e-10. Thus even the first normalized moment is within this absolute distance of rho, at the level of the limiting observer. A finite computation of the first 100000 orbits does not estimate that limiting moment.
