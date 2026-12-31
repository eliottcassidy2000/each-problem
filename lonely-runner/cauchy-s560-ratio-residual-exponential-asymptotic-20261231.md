# S560 transfer: exact exponential rate of the doubled-prime homogeneous residual

Actual source [S560 scale analysis](https://github.com/eliottcassidy2000/math/blob/1bd121ed00071c87c7ded9a7a9e0fdbf1eef7e5e/07-reflections/lrc-why-n10-possible-n14-hard-recursively-s560.md) compares sampled correction rates for q=3,5,7,11. The [preceding S559 transfer](https://github.com/eliottcassidy2000/each-problem/commit/75cc842c991720731f81e9950f6e6cee5c9d07ec) established the exact occupancy law. This proves its asymptotic rather than extrapolating a sample.

Write k=q-1. On the parity-matched, apex-excluded uniform field sheet, the failure probability p_k is the probability that 2k independent uniform draws from k+1 symbols cover all k required nonzero ratios; zero is optional. Its exact exponential generating expression is
    p_k = (2k)!/(k+1)^(2k) * [x^(2k)] e^x(e^x-1)^k.
Let lambda>0 be the unique solution lambda/(1-e^(-lambda))=2. Let X be positive-truncated Poisson(lambda), and Y independent Poisson(lambda). Then E X=2, Var X=2(lambda-1), and
    [x^(2k)] e^x(e^x-1)^k
    = e^lambda (e^lambda-1)^k lambda^(-2k)
      * P(X_1+...+X_k+Y=2k).
This follows by multiplying the probability generating functions and extracting the indicated coefficient.

The local probability is asymptotic to 1/sqrt(2*pi*k*Var X). For completeness, Fourier inversion on [-pi,pi] gives the integral of phi_X(t)^k phi_Y(t) exp(-2ikt). The positive-truncated distribution has span one, all moments finite, and |phi_X(t)|<1 away from zero; in a fixed neighbourhood of zero the centered characteristic function is 1-Var(X)t^2/2+O(|t|^3) and its modulus is bounded by exp(-c t^2). Rescale t=u/sqrt(k), use dominated convergence on the small neighbourhood, and exponential decay on the complement. The independent Y factor tends to one in the rescaled integral. This proves the stated local limit including its constant.

Stirling's formula now gives
    p_k ~ C R^k,
    R=4(e^lambda-1)/(e^2 lambda^2),
    C=e^(lambda-2)/sqrt(lambda-1).
Numerically lambda=1.59362426004004, R=0.83590576750085, C=0.86448495196191. In particular the residual percentage really tends exponentially to zero, not just in the four sampled orders. For q=7 the asymptotic gives 0.294918 versus exact 0.2973065453; for q=11 it gives 0.143989 versus exact 0.1447035008.

The total number of residual assignments still grows as C R^(q-1) q^(2q-2), so the exponentially decreasing fraction does not overcome the superexponential size of the raw residue bank. This rigorously supports the source's scale observation on this uniform parity-matched sheet only; neither monotonic difficulty of the physical LRC problems nor success of the mixed-parity/apex lift follows.

Three archive lenses: [stopped basin currents](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1), [degree-dependent moment detection](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033), [finite Fredholm logarithms](https://github.com/eliottcassidy2000/math/commit/58ef3967b451589ea4ab9e1d5140b5dbc6099114). The Poisson tilt retains the exact total number of draws; replacing it by independent unconditioned coupon probabilities would lose the exponential rate.
