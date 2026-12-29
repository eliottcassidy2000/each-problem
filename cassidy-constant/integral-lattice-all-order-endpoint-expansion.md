# All fixed orders of the integral-lattice angular endpoint expansion

Let L be the square or Eisenstein lattice, kappa=pi/covol(L), E(x)=#`{v:|v|²≤x}`−kappa*x, and r(n) count squared norm n. Write w_n=1/[n(n+1)], delta w_n=w_n−w_(n+1), and T(N)=sum_(n>=N)(r(n)−kappa)w_n. The sum starts at N>=1. This extends the [second endpoint calculation](https://github.com/eliottcassidy2000/each-problem/commit/2b30d616648fc567aed1dd4ca2f0b554157e2c96) to every fixed order d.

Set B(n)=E(n)−kappa/2 on integers n>=0 and let S_j be its j-fold discrete cumulative sum starting at zero. Let R_k(x) be the k-fold integral of E starting at zero. Define Q_k(x) similarly for {x}−1/2. For integer m>=0,
```
A_(j,k) = [s^j] (-log(1−s))^k/(1−s)
P_j(m) = kappa sum_(1<=k<=j) A_(j,k) Q_k(m)
S_j(m) = B(m) + sum_(1<=k<=j) A_(j,k) R_k(m) + P_j(m).
```

For proof, put u=m−i. At u>=1, integration of a constant on unit cell i contributes K_k(u)=[u^k−(u−1)^k]/k!. Its generating function in k is (1−exp(−z))exp(uz). Substitute z=−log(1−s) and divide by s(1−s): the coefficient of s^(j−1) becomes binom(u+j−1,j−1), exactly the convolution kernel of j discrete sums. At u=0 the kernel is 1, giving the separate B(m). On each cell B(i)=E(t)+kappa({t}−1/2), establishing the formula. For example S_1=B+R_1, and S_2=B+(3/2)R_1+R_2−kappa*m/12. The Q_k(m) are literal polynomials of degree at most k−1: expand the integrand over cells, whose mean-zero sawtooth kills the top term, and sum the remaining powers. They can be computed without lattice-point data.

Now for every fixed d>=1,
```
T(N) = −w_N B(N−1)
       −sum_(1<=j<=d) delta^j w_N S_j(N−1)
       +sum_(n>=N) delta^(d+1)w_n P_d(n)
       +O_(L,d)(N^(−7/4−d/2)).
```
One Abel summation gives −w_N B(N−1)+sum_(n>=N) delta w_n B(n) because A(n)=sum_(i=1)^n (r(i)−kappa)=E(n)−1 (including A(0)=0); constant shifts cancel exactly. Repeat Abel d more times with the discrete cumulative sums. The remaining tail uses S_d=P_d+O_(L,d)(n^(d/2+1/4)). Indeed E(n)=O_L(sqrt n) by a boundary-cell estimate, and for k>=1 radial Poisson summation of (x−|v|²)_+^k/k! gives nonzero dual terms proportional to x^((k+1)/2) J_(k+1)(2pi sqrt(x)|xi|)/|xi|^(k+1). The order-k bound R_k=O_(L,k)(x^(k/2+1/4)) follows from the [fixed-order Bessel asymptotic](https://dlmf.nist.gov/10.17) and absolute convergence of the dual sum, since k+3/2>2. Poisson is justified by smoothing the compact continuous radial kernel and taking the limit with this absolutely summable dual bank. Finally delta^(d+1)w_n=O_d(n^(−d−3)), from w_n=int_0^1 t^(n−1)(1−t)dt. Summing the oscillatory residual proves the exponent. The explicit P_d correction converges and can be retained exactly; it has no lattice discrepancy input other than kappa.

The case d=3 gives error O(N^(−13/4)), with an explicit quadratic polynomial correction. The bounds are fixed-order, not uniform as d grows. No part removes or bounds the initial marked Hardy endpoint E(N−1).
