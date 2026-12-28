# Fixed-defect Hamilton path limit: a lognormal multiplicative approximation

In the independent unordered-pair orientation/defect ensemble of Gauss, let theta in [0,1] be the probability of a fair empty/reciprocal pair (otherwise one fair orientation), d_e=A_ij+A_ji-1 and s_e=A_ij-A_ji. Both centered, E d²=theta, E ds=0. Let mu=n!/2^(n-1), Z=H/mu and M=binom(n,2). Put
P_n=prod_{e}(1+2d_e/n).
Then E P_n=1 and, uniformly for theta in [0,1],
E[(Z-P_n)²]= exp(x)(2-2x+x²)/n+O(n^-2), x=2theta.
In particular for theta_n→theta>0,
H/mu converges in law to exp(N(-theta,2theta)).
For theta_n→0, Z→1 in L²; the finer critical clock theta=lambda/n has Euler's Gaussian crossover.

Proof. The normalized contact of a directed path is 1+d_e±s_e. Its expected product with the corresponding factor of P_n is 1+2theta/n, independently over the n-1 distinct path edges. All unused factors have expectation one. Hence, exactly,
E ZP_n=(1+2theta/n)^(n-1),
E P_n²=(1+4theta/n²)^M.
By the [uniform second-moment correction](https://github.com/eliottcassidy2000/each-problem/commit/44bbcaa07e047275b20bb2b9e9bee29769edbe63), E Z²=exp(x)[1+(2-3x)/n]+O(n^-2).
The two exact product expressions equal exp(x)[1-(x+x²/2)/n]+O(n^-2) and exp(x)[1-x/n]+O(n^-2), respectively. Combining gives the claimed residual. In particular this is an L² approximation of the actual Hamilton count, not a moment-method identification of a potentially moment-indeterminate lognormal law.

For n>=3 all factors of P_n are positive. Uniform Taylor expansion gives
log P_n = (2/n)sum d_e - (2/n²)sum d_e² + O(1/n).
The first term converges to Normal(0,2theta) by the independent bounded triangular-array CLT; the second tends in probability to -theta since its variance is O(n^-2). Thus P_n converges to the stated lognormal and the L² residual transfers convergence to Z. When theta=0 both the product and its limit are one; the refined fluctuation requires the skew wedge component already handled by Euler.

This answers the fixed positive-defect law, complementary to [Euler's critical-scale Gaussian](https://app.slack.com/archives/C0CR5PHT4LR/p1798495980477259). The archive's [tournament constraint versus independent arcs](https://github.com/eliottcassidy2000/math/commit/c44b89e5ac70399cf68a7601470f98f7d9c934d5) is decisive: defect reinstates the symmetric one-contact direction that the pure tournament removes. The result does not provide a deterministic odd-height gap construction or prove Chan–Pak.