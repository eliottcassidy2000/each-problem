# Rotation 530 — S107e: the actual heat process has an affine bracket and an OU limit

Historical source: [S107e](https://github.com/eliottcassidy2000/math/commit/feed451d9d5f93c6f6ea6fb291ed3af025296211). Its spectator formula is false beyond small rungs; its heat-equation perspective is fruitful. The established even-block [uniform tail and one-time Gaussian limit](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38) is the starting point, not the conclusion. Here the time parameter is an actual stochastic tournament, not merely the deterministic heat semigroup.

## Exact bracket

Independently resample each labelled arc sign at rate one to a fair sign; equivalently flip each at rate 1/2. Start in the uniform stationary distribution. Let M=binom(n,2), D the oriented vertex-edge incidence matrix of K_n, B=D^T D-2I, X the M signs. D D^T=nI-J, and hence

B^2=(n-4)B+(2n-4)I.

Write H for the Hamilton path count, h=n!/2^(n-1), c=sqrt(2n)/(n(n-1)), and Z=-c X^T B X/2. This is precisely sqrt(n/2) times the centered degree-two Walsh projection of H/h. Its variance is (n-2)/(n-1), its mean zero, and LZ=-2Z for the rate-one resampling generator L. Flipping e changes Z by 2c X_e (BX)_e. Thus the martingale A_t=Z_t-Z_0+2 integral_0^t Z_s ds has predictable bracket density

Gamma(Z)= (1/2) sum_e (Delta_e Z)^2
        = 2c^2 X^T B^2 X
        = 4(n-2)/(n-1) - 4c(n-4) Z.

This is an exact affine identity on every board, not only an expectation. The maximum jump is at most 4c(n-2)=O(n^-1/2). For any fixed T the integral of the bracket density differs from 4t uniformly on [0,T] in expected absolute value O_T(n^-1/2), by stationarity and the exact variance. The bracket itself does not retain a separate hidden score statistic.

## Process limit, including all higher Walsh degrees

The corrected energy formula for even degree is E_(2k)=1/(n)_(2k) times sum_r 2^r binom(k-1,r-1) binom(n-2k,r). Odd degrees vanish. For 2k<n, bounding the sum by 2^k binom(n-k-1,k) gives E_(2k)<= (4/n)^k/k!, as in the earlier transfer. Consequently for R=H/h-1-P_2, stationarity gives E R^2=O(n^-2), E (LR)^2=sum_(j>=4) j^2 E_j=O(n^-2), and E Gamma(R)=2 sum_(j>=4) j E_j=O(n^-2). Dynkin's formula and Doob's L^2 inequality for its martingale imply

E sup_(0<=t<=T) |R_t|^2 <= 3[E R_0^2 + 4T E Gamma(R) + T^2 E (LR)^2] = O_T(n^-2).

That estimate is uniform over a fixed time interval; it is stronger than a pointwise variance estimate. With negligible jumps and deterministic limiting bracket, the martingale functional CLT ([Whitt, Theorem 2.1](https://arxiv.org/abs/0712.1929)) gives a Brownian driving martingale with variance rate 4. Joint tightness with the initial value follows from the one-time Gaussian limit and the linear integral equation; the limiting martingale is Brownian relative to the joint filtration (equivalently pass the martingale and squared-martingale identities against bounded continuous past tests using the bracket and uniform L^2 bounds, with localization). Thus the initial N(0,1) is independent of its future Brownian increments. The continuous-mapping theorem for the linear integral equation and the uniform remainder give, in D[0,T],

sqrt(n/2) (H(X_t)/h - 1) => stationary OU: dY=-2Y dt + 2 dW, Y_0~N(0,1).

In particular covariance at lag s is exp(-2|s|), and the full process, not merely each one-time marginal, is approximated by its score-square read on compact times. There is no claim about extremal tournaments, arbitrary starting boards, or growing times. The deterministic semigroup as a conditional expectation is not itself this random process.

## Exact replay

For n=3..6, enumerate all 33,864 labelled boards. Build B by endpoint incidence signs, v=BX. Test integral equality sum(v_e^2)=(2n-4)M+(n-4) sum(X_e v_e). This passed on every board. The preceding matrix identity proves the general case.

## Crosslinks

* [Hardy's simultaneous tangent martingale / address matroid](https://github.com/eliottcassidy2000/math/commit/f68f64b822752f65e9e36b0e5e92b5e82b677ea8) distinguishes a local martingale from its simultaneous dependence. Here independent clocks permit exact predictable bracket summation.
* [Rounded Collatz intercept martingale](https://github.com/eliottcassidy2000/math/commit/06b7dbf1f1b54dc81692b59f843e31d52da62bb8) carefully separates Haar from physical trajectories; similarly this result is for stationary random tournaments only.
* [Minority-count martingale separation](https://github.com/eliottcassidy2000/math/commit/846a4ccd4bf7408f5fad1d007b92b21b4ba364f9) retains a named reveal; here each exact edge jump contributes its own squared score read before aggregation.

These independent lenses lead to the same caution: a scalar energy does not by itself supply pathwise control. Next test: replace the independent edge clocks by uniform directed-triangle reversals on a fixed score class. The leading degree-two observable is then constant; what is the smallest nondegenerate fluctuation process?
