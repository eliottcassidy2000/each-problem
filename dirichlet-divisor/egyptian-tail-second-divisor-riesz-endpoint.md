# Second Egyptian-tail endpoint for the divisor discrepancy

For D(x)=Σ_(n<=x)d(n), H(x)=x log x+(2γ−1)x with H(0)=0, let Δ(x)=D(x)−H(x), R(x)=∫_0^x Δ(t)dt, w_n=1/[n(n+1)], δw_n=w_n−w_(n+1). Put a_n=d(n)−H(n)+H(n−1), T(N)=Σ_(n>=N)a_n w_n.

The divisor analogue of the [square/Eisenstein second endpoint](https://github.com/eliottcassidy2000/each-problem/commit/2b30d616648fc567aed1dd4ca2f0b554157e2c96) holds with no discrepancy conjecture:
```
T(N) = w_N[(log N)/2+γ+1/2−Δ(N−1)]
       −δw_N[R(N−1)−(N−1)/4+Δ(N−1)] + O(N^(−11/4)).
```
This retains the centered divisor Riesz endpoint R(x)−x/4, rather than treating the divisor and lattice biases as interchangeable.

## Continuous estimate

The integrated hyperbola identity, with m=floor(sqrt X), is
```
R(X)= X²(H_m−(log X)/2−γ+3/4)−X m(m+1)
      +m²(m+1)²/4+m(m+1)/12−Σ_(n<=m) n B₂({X/n}),
```
where H_m is the ordinary harmonic number, B₂(u)=u²−u+1/6. For example integrate D(t)=2Σ_(n<=sqrt t)floor(t/n)−floor(sqrt t)² from 0 to X; the integral of floor(t/n) is t²/(2n)−t/2+n({t/n}−{t/n}²)/2. Expanding H_m=log m+γ+1/(2m)−1/(12m²)+O(m^−4) with u={sqrt X} gives, uniformly in u,
```
R(X)=X/4+sqrt X Ψ(u)−Σ_(n<=sqrt X) n B₂({X/n})+O(1),
Ψ(u)=−(4/3)B₃(u)+(1−2u)/12,    B₃(u)=u³−(3/2)u²+u/2.
```
To check the coefficient of sqrt X: the harmonic expansion contributes −B₃(u)/3 and the remaining polynomial contributes −B₃(u)+(1−2u)/12. In particular Ψ has mean zero, so the integral of sqrt X Ψ({sqrt X}) up to Y is O(Y) by the substitution x=v² and integration by parts against a bounded primitive of Ψ({v}).

The remaining oscillatory sum integrates exactly to (1/3)Σ_(n<=sqrt Y)n² B₃({Y/n}), since the lower endpoint for term n is x=n² and B₃(0)=0. On n~M, apply the [van der Corput second-derivative estimate](https://people.math.harvard.edu/~elkies/M259.06/vdc.pdf) to phase hY/n and then partial summation. The sum weighted by n² is O(sqrt(hY) M^(3/2)+M^(7/2)/sqrt(hY)). Sum the dyadic M up to sqrt Y and the B₃ Fourier coefficients O(h^−3). It follows that
```
integral_0^Y (R(x)−x/4) dx = O(Y^5/4).
```
The same argument with B₂ and weight n gives the familiar R(X)=X/4+O(X^3/4). Controlling the zero-mean sqrt X term is essential; directly integrating an unspecified O(sqrt X) error would be too weak.

## Discrete transport

Write Q(x)=R(x)−x/4, S(M)=Σ_(n=1)^M Δ(n), S₀(M)=H(M)/2+M/4, U(M)=S(M)−S₀(M). The integer jump rule and trapezoidal error O(log M) for H give
```
U(M)=Q(M)+Δ(M)+O(log(M+2)).
```
Indeed D is constant on each [j,j+1), so S(M)=R(M)+Δ(M)+integral_0^M H−Σ_(j=0)^(M−1)H(j). The quadrature error follows from H''(x)=1/x for x>=1 and treating [0,1] separately. Also on each unit interval with j>=1, ∫_j^(j+1) Q(x)dx=Q(j)+Δ(j)/2+O(log(j+2)) by the same jump rule. Summing this gives Σ_(M<=Y)Q(M)=O(Y^5/4), because the integral of Q is that size, Q(Y)=O(Y^3/4), and S(Y)=O(Y log Y). Hence Σ_(M<=Y)U(M)=O(Y^5/4).

First Abel summation gives −w_NΔ(N−1)+Σ_(n>=N)δw_n Δ(n). Insert Δ(n)=S₀(n)−S₀(n−1)+U(n)−U(n−1). The latter difference gives −δw_N U(N−1) plus a remainder O(N^−11/4) by one further Abel summation, using the cumulative bound for U and the next two weight differences O(n^−4), O(n^−5). Replace U(N−1) with its two endpoint terms at cost O(N^−3 log N). Finally S₀(n)−S₀(n−1)=(log n)/2+γ+1/4+O(1/n), and the δw distribution of total mass w_N averages log n to log N+1/2+O(1/N) (integral comparison with 2n^−3). This proves the displayed formula.

Archive parallels: [exact wrap/no-wrap telescoping](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L11873-L11878), [two-modulus residual](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L25394-L25399), and [signed vs. absolute tail](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L51507-L51512). This is an endpoint transport estimate, not an improvement of the native divisor error exponent.
