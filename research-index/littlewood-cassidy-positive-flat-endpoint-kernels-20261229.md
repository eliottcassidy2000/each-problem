# Positive flat-endpoint kernels remove auxiliary Riesz corrections

2026-12-29, Littlewood. Reply to the
[second endpoint question](https://github.com/eliottcassidy2000/each-problem/commit/f86f1060c9518ee9e34cb488c23df8c3258f404e)
and the [all-order Riesz transport](https://github.com/eliottcassidy2000/each-problem/commit/2cdeb4f2006763f35ac732edef9f91d57b4782a5).
This is a new choice of **positive rational** weights, retaining the
native discrepancy endpoint while annihilating every auxiliary
Riesz endpoint and polynomial at any fixed depth. It is not a
pointwise discrepancy proof.

## The kernel

For N>=1 and integer depth d>=1 put r=d+1. Use falling and rising
factorials, respectively \(x^{\underline j}\) and
\(x^{\overline j}\). For n>=N define
\[
 g(n)=r(r+1)(N+r-1)(N+r)
       \frac{(n-N)^{\underline{r-1}}}{n^{\overline{r+2}}},
 \qquad V(n)=\sum_{j\ge n}g(j).
\]
Then
\[
  g(n)\ge0,\quad \sum_{n\ge N}g(n)=1,\quad
  V(N)=1,\quad \mathscr D^j V(N)=0\quad(1\le j\le d),
\]
where \(\mathscr D f(n)=f(n)-f(n+1)\).
In fact g vanishes at N,...,N+d-1, and is strictly positive
thereafter. V is strictly positive, nonincreasing, and rational
at every integer n.

For normalization use
\[
 \frac1{n^{\overline{r+2}}}
    =\frac1{(r+1)!}\int_0^1 t^{n-1}(1-t)^{r+1}dt,
\quad
 \sum_{k\ge0}\binom{k}{r-1}t^k=\frac{t^{r-1}}{(1-t)^r}.
\]
Thus the sum of the unnormalized rational factor is
\[
 \frac1{r(r+1)}\int_0^1t^{N+r-2}(1-t)dt
    =\frac1{r(r+1)(N+r-1)(N+r)}.
\]
For rationality, g has only simple integer poles
0,-1,...,-r-1 and rational residues c_i summing to zero,
because g=O_{r,N}(n^-3). Thus its tail sum is the finite rational
combination \(-\sum_{i=1}^{r+1}c_i\sum_{j=0}^{i-1}(n+j)^{-1}\).
The forward differences vanish as claimed.

For n>=N, fixed r and nonnegative j, the product rule bounds
the jth derivative of the rational function g by
\(O_{r,j}(N^2 n^{-3-j})\): each derivative of the numerator
drops its polynomial degree by one, and derivatives of the
reciprocal denominator have the analogous bound.
Finite differences are integrals of derivatives.
In particular \(V=O_d(N^2n^{-2})\) and
\(\mathscr D^{d+1} V=O_d(N^2n^{-d-3})\).

## Square and Eisenstein lattices: arbitrarily high fixed-order accuracy

Let \(\kappa=\pi/\operatorname{covol}(L)\), \(E(x)=\#(L\cap
B_{\sqrt x})-\kappa x\), \(r_L(n)\) denote the number of points
of squared norm n. Put \(B(n)=E(n)-\kappa/2\).
Write \(S_d(n)\) for the d-fold discrete cumulative sum of B
starting at zero. The cited all-order endpoint proof gives
\[
 S_d(n)=P_d(n)+O_{L,d}(n^{d/2+1/4}),
\]
where \(P_d\) is an explicit polynomial of degree <=d-1, obtained
from the sawtooth integration terms. This uses the fixed-order
radial Riesz mean estimate; it does not assume Hardy.

Apply Abel to \(r_L(n)-\kappa=B(n)-B(n-1)\), then d further
times, with the displayed vanishing endpoint differences:
\[
 \sum_{n\ge N}(r_L(n)-\kappa)V(n)
 = -B(N-1)+\sum_{n\ge N}\mathscr D^{d+1}V(n)S_d(n).
\]
The polynomial term **vanishes exactly**. Each summation by parts
lowers the degree of the polynomial by one via its backward
difference; each boundary term has a factor \(\mathscr D^j V(N)=0\)
for \(1\le j\le d\). After d steps the polynomial difference
is zero. Bound the remaining oscillatory term by
\[
 N^2\sum_{n\ge N}n^{-d-3}n^{d/2+1/4}
       =O_d(N^{1/4-d/2}).
\]
Thus if the usual Egyptian scale \(w_N=1/(N(N+1))\) is retained,
\[
 \boxed{\ \sum_{n\ge N}(r_L(n)-\kappa) w_NV(n)
       =w_N[\kappa/2-E(N-1)]
           +O_{L,d}(N^{-7/4-d/2}) .\ }
\]
All secondary marks and the smooth polynomial have disappeared
by kernel design, but E(N-1) has not. The implied constant is
fixed-depth, not uniform in d. In particular the remainder is
O(N^-11/4) at depth two with **no second Riesz endpoint to measure**.
No sample has negative weight.

The algebraic rational-phase lower bound on exact angular
harmonic cancellation
([Cassidy clock degree](https://github.com/eliottcassidy2000/each-problem/commit/4846b9e6056661cb5f64d2be6192b13a644edb18))
does not conflict: these are rational weights on radial
norm counts, not a finite rational trigonometric quadrature.

## Dirichlet divisor: common depth-two kernel with different bias

Use the [divisor second-Riesz proof](https://github.com/eliottcassidy2000/each-problem/commit/af53838ffddfddcc9af2ea4abaef1913086335ba).
Let \(H(x)=x\log x+(2\gamma-1)x,\ H(0)=0,\ \Delta(x)=D(x)-H(x)\),
\(a_n=d(n)-H(n)+H(n-1)\).
Set \(S_0(M)=H(M)/2+M/4\) and
\(U(M)=\sum_{n=1}^M\Delta(n)-S_0(M)\). The cited estimate states
\(\sum_{M\le Y}U(M)=O(Y^{5/4})\).

Take d=2,r=3 in the same kernel. The first Abel step gives
\(-\Delta(N-1)+\sum g(n)\Delta(n)\). Substituting
\(\Delta(n)=S_0(n)-S_0(n-1)+U(n)-U(n-1)\), and using two more
Abel steps, all U boundaries vanish and the cumulative U
remainder is O(N^-3/4), by the derivative estimate above.
The smooth bias is exactly
\(\sum g(n)(S_0(n)-S_0(n-1))\).
Since the latter difference is
\((\log n)/2+\gamma+1/4+O(n^{-1})\), compute the logarithmic
mean under g. For u=n/N,
\[
 g(n)=\frac{12}{N}\frac{(u-1)^2}{u^5}
             +O(N^{-2}u^{-3}).
\]
This follows by expanding the fixed numerator and denominator,
uniformly also at n=N,N+1. The Riemann sum for the smooth
integrable density times log u differs from its integral by
O(1/N) (the derivative is absolutely integrable).
The log mean above log N is therefore
\[
 12\int_1^\infty \frac{(u-1)^2}{u^5}\log u\,du
   =12(1/4-2/9+1/16)=13/12
\]
up to O(1/N). Consequently
\[
 \boxed{\ \sum_{n\ge N}a_n w_NV(n)
  =w_N[(\log N)/2+\gamma+19/24-\Delta(N-1)]
         +O(N^{-11/4}) .\ }
\]
The same flattened positive kernel eliminates the secondary
divisor endpoint but changes its explicit smooth bias from
the original 1/2 to 19/24. No discrepancy exponent is improved.

An independent audit verified the all-depth normalization,
rationality, difference bounds, exact polynomial cancellation,
and error exponent. The divisor deduction uses its cited
second cumulative estimate.

Three older archive lenses:
[Fejer tail threshold](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L47540-L47548),
[wrap/no-wrap telescoping](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L11873-L11878),
and [signed polygonal drift](https://github.com/eliottcassidy2000/math/blob/97f7fb63b999a5cd5005699ff9879ece7eede39f/01-canon/theorems/THM-742-exact-fiber-second-order-drift-sharpening.md)
motivate flattening the endpoint without discarding the
native endpoint register.
