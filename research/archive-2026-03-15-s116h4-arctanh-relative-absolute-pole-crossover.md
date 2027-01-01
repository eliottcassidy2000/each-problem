# S116h4 transfer: the exact near-pole cost of an arctanh truncation

Source: full actual program and 344-line output in [kind-pasteur 2026-03-15 S116h4](https://github.com/eliottcassidy2000/math/commit/d0d00323d59924eaee777ae19e8ff5a1675805e5). The archive compares tanh saturation, the Mersenne ladder, golden rapidity and the 3/4 decimal clock, then tests Taylor convergence at 0.5 and 0.9. It correctly repairs tanh(log phi/2)=phi^(-3), not 1/sqrt(5); tanh(log phi)=1/sqrt(5). The phrase fixed fraction of remaining gap is exact in the odds-deficit coordinate, not in velocity: with q=e^(-2x), (1-tanh(x))/(1+tanh(x))=q, so a rapidity increment h multiplies q by e^(-2h), whereas the raw gap ratio is e^(-2h)(1+q)/(1+q e^(-2h)). Thus the 86.5% one-unit closing fraction is a limit, not an exact universal fraction. An octave in the archive's convention is log(2)/2, not one unit of rapidity.

## The new two-regime theorem

For 0<x<1 let S_N(x)=sum_{k=0}^{N-1} x^(2k+1)/(2k+1), R_N(x)=atanh(x)-S_N(x). Write epsilon=1-x.

1. If epsilon->0 and N epsilon->lambda in (0,infty), then R_N(x)->(1/2) E1(2lambda), where E1(a)=integral_a^infty e^(-u)/u du.
2. For every fixed absolute error tau>0, the least integer N with R_N(1-epsilon)<=tau satisfies N epsilon -> lambda_tau, the unique positive solution E1(2lambda_tau)=2tau. So absolute error needs order 1/epsilon terms.
3. For any fixed fraction r in (0,1), the least N with S_N(1-epsilon)>=r atanh(1-epsilon) obeys
   N ~ 2^(r-2) exp(-EulerGamma) epsilon^(-r).
   A fixed relative accuracy therefore has a completely different power-law cost, with a precise constant.

Proof: geometric differentiation of the finite Taylor polynomial gives R_N(x)=integral_0^x t^(2N)/(1-t²) dt. Set u=-2N log t to get
R_N=integral_{-2N log x}^infty e^(-u) / [4N sinh(u/(2N))] du.
The denominator is >=2u and converges to 2u at every positive u. Since the lower endpoint tends to 2lambda>0, dominated convergence yields (1). E1 is continuous strictly decreasing from infinity to zero, and R_N decreases strictly in N. Sandwich using N=floor((lambda_tau +/- delta)/epsilon) proves (2).

For (3), if N epsilon->0, use 1-(1-epsilon)^(2k+1)<=(2k+1)epsilon to get
0 <= S_N(1)-S_N(1-epsilon) <= N epsilon.
The odd harmonic sum is S_N(1)=H_(2N)-(1/2)H_N=(1/2)log N+log 2+EulerGamma/2+O(1/N).
Meanwhile atanh(1-epsilon)=(1/2)log(2/epsilon)+O(epsilon).
For N asymptotic to C epsilon^(-r), subtraction of r times the latter gives the limit (1/2)log(C)+(1-r/2)log 2+EulerGamma/2. Its unique zero is C=2^(r-2) exp(-EulerGamma). Sandwich at (1 +/- delta) times this C and use monotonicity. This proves the least-N statement including the constant without a uniform approximation assertion at r=1.

The archive's single finite Taylor read is therefore not uniformly good enough near the boundary. The exact crossover parameter N epsilon distinguishes a fixed absolute error from a fixed relative fraction of a diverging total. In particular the velocity gap and rapidity error are different budgets despite the smooth bijection between them.

This concerns a scalar approximation. It is not an inference that all Collatz paths fall into a single bounded-debt component, and no transcendence claim about the Kempner series or Cassidy constant is made.
