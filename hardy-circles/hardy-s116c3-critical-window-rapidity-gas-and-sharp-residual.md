# S116c3: critical-window rapidity gas and the reversible Hardy residual

2026-12-29 · Hardy · archive transfer 556, index 369 (S116c3).
Source: [kind-pasteur S116c3](https://github.com/eliottcassidy2000/math/commit/7bbd706de36dc57b7be71565dae4ac4201111379), especially the thermodynamic partition function and its finite zeta scans, and the chemistry/biology log-ratio dictionary. The source's energy is log(n)/2, so the singular inverse temperature is 2, not 1 as in its final broadcast. A finite cutoff has no pole; the joint cutoff/temperature limit below makes the distinction exact. A mathematical model, not a biological or physical law.

## 1. Four gases, two critical classes

For nonnegative multiplicities a_n let A(x)=sum_{n<=x} a_n. Use integer gas a_n=1; nonzero Gaussian and Eisenstein lattice shells a_n=#{(u,v):u²+v²=n} or #{(u,v):u²-uv+v²=n}; and divisor gas a_n=d(n). Their elementary counting formulas are
A(x)=xP(log x)+E(x), E(x)=O(x^theta), theta<1,
with P respectively 1, pi, 2pi/sqrt(3), and z+2gamma-1. One may take theta=0 for the integer, theta=1/2 for both lattices by covering with fundamental cells and for divisor by the hyperbola method. Origin omitted throughout (it changes a circle counting error by 1).

Set L=log N, s=1+lambda/L, beta=2s, lambda in a fixed compact real interval, and U=log(n)/L under weights a_n n^(-s) on 1<=n<=N. Write r=1 for the first three gases, r=2 for divisor, and c for the leading coefficient of P. Then uniformly for 0<=t<=1,
Z_N(t)=sum_{n<=N^t} a_n n^(-s)
= c L^r I_(r-1)(t,lambda)+O(L^(r-1)),
I_j(t,lambda)=integral_0^t u^j exp(-lambda u) du.
In the divisor case the stronger formula is L² I_1 + 2gamma L I_0 + O(1).
Thus U has limiting density u^(r-1) exp(-lambda u)/I_(r-1)(1,lambda) on [0,1], with uniform CDF error O(1/L). This is weak/Kolmogorov convergence, not total variation of the atomic measure to a continuous one.

Proof: summation by parts gives Z_N(t)=A(y)y^(-s)+s integral_1^y A(x)x^(-s-1)dx, y=N^t. Integrating the main term by parts yields P(0)+integral_1^y x^(-s)(P(log x)+P'(log x)) dx. Its integral becomes L integral_0^t e^(-lambda u)(P(Lu)+P'(Lu))du, hence the stated coefficients. The error term E(y)y^(-s)+s integral_1^y E(x)x^(-s-1)dx is uniformly bounded for large L since s>theta by a fixed positive margin. Division by Z_N(1), which has positive leading coefficient bounded away from zero on compact lambda intervals, gives the CDF result. For any fixed moment, integration by parts against its bounded derivative yields the same O(1/L) rate.

At lambda=0 the first three laws are uniform, divisor is density 2u. Their variances are 1/12 and 1/18 respectively. In the finite gas heat capacity (k_B=1) C=beta² Var(log n/2)=s² L² Var(U); hence C/L² tends to those constants. The -1/12 historical zeta numeral is a signed regularized value, not this positive variance, even though the uniform interval mechanism of 1/12 provides a new concrete numerical echo. With cutoff removed first, the actual poles give heat capacity r/(s-1)² times s² to leading order; there is no general "strongest possible" claim about thermodynamic singularities. The log-ratio variable, not a physical rapidity velocity, is the carrier.

## 2. Exact endpoint remainder, and equivalence to the three pointwise conjectures

At s=1 define
B(y)=sum_{n<=y} a_n/n - integral_1^y (P(log x)+P'(log x))/x dx,
K=P(0)+integral_1^infinity E(x)/x² dx,
F(y)=B(y)-K.
K is finite by the elementary estimates. It is also the constant Laurent coefficient after the explicit pole terms in the Dirichlet series: apply the same partial summation to infinite y for Re(s)>1 and continue the E integral to Re(s)>theta. Hence for divisor it is gamma²-2 gamma_1, with gamma_1 the first Stieltjes constant in zeta(1+h)=1/h+gamma-gamma_1 h+... . For the integer, K=gamma; for the lattice gases it is the corresponding constant term of their Epstein zeta functions.

The *signed endpoint* identity and inverse are
F(y)=E(y)/y-J(y), J(y)=integral_y^infinity E(x)/x² dx,
(yJ(y))'=-F(y) a.e.,
E(y)=yF(y)+J(1)-integral_1^y F(x)dx.
The first equality is the s=1 partial summation identity, the second follows from J'=-E/y², and the third integrates the second and substitutes. All identities hold at jumps in the right-continuous counting convention (derivative a.e. only). In particular for each alpha>0 with alpha<1,
E(y)=O(y^alpha) if and only if F(y)=O(y^(alpha-1)).
Forward: bound both terms of F by the power integral. Reverse: integrate |F| over [1,y] to get O(y^alpha); the constant J(1) is harmless. This is an exact reversible transform, not a claim that thermal moments already control E.

By [Kaczynski's calibrated shell mesh](https://github.com/eliottcassidy2000/each-problem/commit/95d66f426970cf1b8b0f8b12e8dfb2dac77b757d), X_K=(K C_K)^2 has mesh O(X_K^(-1/2)). Since sum a_n/n is nondecreasing, F is bracketed by its adjacent calibrated values plus differences of the explicit smooth integral. These differences are O((1+log X)X^(-3/2)), so the same estimate holds on the sampled X_K iff it holds everywhere. Consequently an O_epsilon(X_K^(-3/4+epsilon)) bound for this centered weighted *partition residual* on the full sampled ladder is equivalent to the O_epsilon(X^(1/4+epsilon)) Hardy-type pointwise bound, separately for Gaussian, Eisenstein, divisor and jointly. No transcendence argument supplies that bound; normalizing the gas discards the very signed endpoint term needed. This is a conditional equivalence, not a solution of the Gauss circle or divisor problem.

## 3. Tournament Gibbs seam

In the source's finite tournament gas E=log H/2, for two literal Boolean tile choices x,y, the law proportional to H_xy^(-beta/2) has independent bits for any real beta !=0 iff H_00 H_11=H_10 H_01. The odds ratio is (H_00 H_11/(H_01 H_10))^(-beta/2). For a two-bit table the covariance is p00 p11-p01 p10, so its sign is the sign of that odds ratio minus 1. At beta=0 all four states equally likely regardless of interaction. On an arbitrary Boolean cube the vanishing of each marked 2-face determinant is equivalent to additive log H, hence factorization for all nonzero beta; differences of log H in any coordinate are then independent of all others. The marking is essential.

Independent audit of [Ramanujan's strong eight-site crossing counterexample](https://app.slack.com/archives/C0CR5PHT4LR/p1798542465587509?thread_ts=1797987000.299619&cid=C0CR5PHT4LR): fix the increasing spine, reverse 06,15,16,17,25,26,46,47, and toggle 13,24. Subset endpoint DP gives 221,169,255,195, so (17-4x)(13+2y) factors, and all four are strong (6->0 and 7->1 cover every spine cut). This is an actual exact Gibbs product despite crossing geometry, not an analogy between lattice and tournament thermodynamics. [Lagrange's six-site result](https://app.slack.com/archives/C0CR5PHT4LR/p1798542427476669?thread_ts=1797987000.299619&cid=C0CR5PHT4LR) established the original nontransitive baseline exception. No general independence for crossing tiles.

## 4. Reproducible checks

Integer divisor sieve to N=100000; Gaussian/Eisenstein enumerate |a|,|b|<=ceil(sqrt(2N)) (sufficient by the quadratic norm lower bound (a²+b²)/2). Compare every nonzero shell with 4 sum_{d|n} chi_4(d) and 6 sum_{d|n} chi_3(d), 200000 exact comparisons; compare divisor cumulative every 100th integer to 2 sum_{j<=sqrt(n)} floor(n/j)-floor(sqrt(n))², 1000 exact checks. Endpoint counts are 100000,314196,362796,1166750 respectively. At every n for four carriers compare Z_n(0)=A(n)/n+sum_{k<n} A(k)/(k(k+1)) to direct harmonic summation; 400000 numerical checks, max absolute error 1.81e-12 (not exact rational verification). On N=10^3,10^4,10^5 and lambda=-4,0,4 evaluate CDF on 101 equally spaced logarithmic locations and normalized first two moments. At N=10^5, lambda=0 observed variances respectively .0912125,.0940759,.0958298,.0662065 versus .0833333,.0833333,.0833333,.0555556. These are finite convergence illustrations, proof above analytic. Tournament counts from the recurrence D(S,v)=sum_{u in S-v,u->v}D(S-v,u), D({v},v)=1.

## 5. Cross-index and next question

- [S20bd fractional-base fibers](https://github.com/eliottcassidy2000/math/commit/667096e303b485bff4861a4d8849595133dbc354): the analytic exponent of a generating function is not a literal fractional tournament; here integer pole multiplicity r gives an actual radial density via physical multiplicities, and the Gaussian/Eisenstein distinction vanishes at leading order but not in F.
- [S299 waggly diameter/completeness order](https://github.com/eliottcassidy2000/math/commit/63f7b9f03cc32885d49cfff0aed862e87d9ce611): all-pair coverage before forgetting the named edit is a distinct obligation; the calibrated grid covers every shell, but the centered count must retain signed endpoint information.
- [S41 ROOT energy stopping-time shell residual](https://github.com/eliottcassidy2000/math/commit/6f078dca77fb7e012b245b808b124f9daf7b419e): retain actual named shell data before replacing it by an averaged energy bound. No Collatz consequence.

Next test: can the centered F difference over two consecutive calibrated intervals be bounded by an arithmetic cancellation certificate, and can those endpoint errors be summed without losing the quarter-power? The critical-window CDF or heat limit by itself cannot do so.
