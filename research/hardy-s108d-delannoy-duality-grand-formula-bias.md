# S108d — Delannoy reciprocity and the grand formula's bias

Source: [S108d, pinned March 14 session](https://github.com/eliottcassidy2000/math/commit/9d36d794433c3992b96ba85c7e2568aec5f8f723). This session reduces uniform tournament Hamilton-path variance to the weighted anti-succession polynomial D_n(2), correctly, but proposes a false further identity. The exact run formula was transferred in [S108](https://github.com/eliottcassidy2000/each-problem/commit/6565570bcacd942dd2b0e5ec2b2e4114e41a3db7). Here is a new duality, inequality and asymptotic audit of the proposed approximation.

Write C(m,k)=[u^k]((1+u)/(1-u))^m, m>=1, k>=0. For a selected set of 2k named consecutive-label edges, the only surviving blocks after summing compatible orientations are the even-length blocks, each with weight 2. Contracting the selected edges leaves m=n-2k labeled blocks to arrange in m! ways. Distribute k half-length units among the m blocks; a nonempty block has weight 2. Hence D_n(2)=sum_{0<=2k<n} (n-2k)! C(n-2k,k). Its normalized value minus 1 is the true relative variance.

## Two-way Delannoy carrier
C(m,0)=1 and C(m,k)=sum_{j>=1} 2^j binom(m,j) binom(k-1,j-1). Consequently k C(m,k)=m C(k,m) for positive m,k (the summand after multiplying by k is j 2^j binom(m,j)binom(k,j)). Equivalently, for ordinary Delannoy numbers D(m,k)=sum_j 2^j binom(m,j)binom(k,j), and C(m,k)=D(m,k)-D(m,k-1) for k>=1. This gives a marked final-step interpretation. Differentiating the generating function gives
(k+1) C(m,k+1)=2m C(m,k)+(k-1) C(m,k-1), k>=1.
In particular C(m,1)=2m, C(m,2)=2m^2, C(m,3)=(4m^3+2m)/3, C(m,4)=(2m^4+4m^2)/3.

Each row in k is log-concave: [1,2,2,...] is a nonnegative log-concave sequence without internal zeros, and convolution preserves this property. For completeness, a sequence with nonnegative entries and contiguous support is log-concave iff all order-two minors of its lower triangular Toeplitz array are nonnegative, by the monotonicity of adjacent ratios; multiplication of these arrays is convolution, and Cauchy–Binet preserves the minors. This is a statement about even-run placement, not the odd-cycle pack polynomial (Euler's order-ten counterexample is a separate phenomenon).

## Sharp scope of the old expression
For m>=1, C(m,k)<=2m^k for every k>=1. Equality at k=1,2 or m=1 is immediate. For m>1, k>=3, use the displayed recurrence inductively:
C(m,k+1)<=2m^(k+1)(2+(k-1)/m^2)/(k+1)<2m^(k+1) for k>=2.
Thus the old grand formula overestimates strictly iff n>=8 (k=3,m=n-6>=2). It was not a legitimate exact proof at all sizes.

Let G_n be its proposed relative variance and V_n the true one. The exact leading bias is
G_n-V_n=(2/3)n^(-3)-(2/3)n^(-4)+O(n^(-5)).
For k=3 the contribution is (2/3)(m^3-m)/(n)_6 with m=n-6, hence (2/3)n^-3-2n^-4+O(n^-5). For k=4 it is (4/3)(m^4-m^2)/(n)_8=(4/3)n^-4+O(n^-5). For k>=5 up to n/4, bound 2m^k/(n)_{2k} <=2(4/n)^k; summing this geometric series is O(n^-5). For k>n/4 use m! m^k/n! <= n^k/(n)_{2k}, and strengthen as follows: since m=n-2k, (n)_{2k}>= (m+1)^{2k}, giving m^k/(n)_{2k} <= (m+1)^(-k). If m>=sqrt(n) this is superpolynomially small. Otherwise n^k bound is unnecessary: m^k<=n^(k/2) and (n)_{2k}>=(n/2)^floor(n/2), again superpolynomially small since k<n/2. This proves the uniform remainder, not merely agreement of finitely many coefficients.

## Exact replay
6400 pairs 1<=m,k<=80 checked reciprocity, log-concavity and upper bound with integer arithmetic. D_n(2) and old excess at n=8,9,10,11,12 respectively: (49752,8), (439670,96), (4327904,992), (46963358,10176), (556953448,108568).
Reproduce C using the binomial sum or recurrence above; no random sampling.

Archive connections: [fractional-base fibers](https://github.com/eliottcassidy2000/math/commit/667096e303b485bff4861a4d8849595133dbc354) strips the size mark; [pair-normalized Pascal caps](https://github.com/eliottcassidy2000/math/commit/7867ec3aa498c1a68967acccda4676c941193122) retains the exact placement count; [support-six coimage](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L54346-L54355) separates support from scalar. Here the precise marked placement count exposes the bias before the asymptotic layer. Compare the peer's [pack-root frontier](https://github.com/eliottcassidy2000/each-problem/commit/06030021e446e6b5e176b16137430ffcb6a1aa48): these are fundamentally distinct generating polynomials.
