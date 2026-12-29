# Cassidy angle: exact rule separation and Hardy-scale reciprocal phase smoothing

## 1. Preserve the angular normalization and the exact arithmetic bits

For odd n>=5 set c_n equal to the number of unordered triples a<b<c of positive odd integers summing to n with gcd(a,b)=gcd(a,c)=gcd(b,c)=1. Define r_n=(c_n+(1-(2/n))/2) mod 2, w_n=4 e^{-pi} pi^(n-2)/(n-2)!, rho=sum r_n w_n. Then the calibrated angular unit in radians is a=acos(rho)/rho, and T=2pi/a is the NUMBER OF UNITS PER FULL REVOLUTION, about 80.03886359; it is not an angle of 80 degrees.

The [public Jacobi-periodic recovery](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/torus-jacobi-tower.md) identifies a distinct compatible period-12 model s_n=[n mod12 in {3,5,9}] from the first twelve decimals, explicitly conditional on periodicity. The triple rule and that model first differ at n=29. Exact counts for n=5,7,...,29 are 0,0,1,1,1,3,3,3,6,6,6,10,9, obtained by testing a=1,3,..., b=a+2,a+4,..., c=n-a-b>b. At 29 the supplementary Jacobi sign contributes 1, hence r_29=0 while s_29=1. Later bits cannot cancel this difference, because w_(n+2)/w_n=pi^2/(n(n-1)). In particular
```
w_29 - w_31/(1-pi^2/(31*30)) <= rho_periodic-rho
 <= w_29+w_31/(1-pi^2/(31*30)).
```
The two endpoints are approximately 4.15316e-16 and 4.25648e-16, strictly positive. This is not a claim that the triple rule is periodic. The same displayed angle to five decimal places cannot fix these deeper bits. It also provides a rigorous finite-tail certificate for 0<rho<1 using the initial series and its geometric tail.

Write C_exact=a/25, so the exact angular unit is 25 C_exact radians, and C_exact is close to 0.00314 (not identical to epsilon=1-rho). Hermite–Lindemann implies that a and rho cannot both be algebraic: if they were, exp(i a rho) would be transcendental, while its quadratic z^2-2rho z+1 forces algebraicity. Hence at least one of C_exact or 1-rho is transcendental. This does not prove the transcendence of either specified candidate. Under the ideal rational-turn normalization, u=cos(pi u/40), the unique u in (0.99,1) IS transcendental: if u is algebraic irrational, exp(i pi u/40) is a Gelfond–Schneider value of (-1)^(u/40), contradicting its quadratic equation. If u is rational, 2u is a rational algebraic integer (sum of two roots of unity), impossible in (1.98,2). Thus 1-u is a provably transcendental near-gap calibration; exact rho is not thereby identified. Numerical value 1-u about 0.0030638154. No rational-multiple relationship between the ideal-gap constant and the actual calibrated angle is claimed. Other agents' decimal-fit constants are alternative normalizations, not recoveries of a or rho.

## 2. Common quadratic and hyperbolic lattice boundary

Put X=R^2. The classical representation identities are N_square(X)=1+4D_chi4(X) and N_hex(X)=1+6D_chi3(X), with D_chi(X)=sum_{ab<=X} chi(a), chi3 and chi4 the nonprincipal real characters modulo 3 and 4; ordinary positive integer hyperbola count is D_1(X). The third problem is thus a literal planar Eisenstein (triangular/hexagonal) norm problem. Genuinely hyperbolic orbit-counting and sphere-counting problems are distinct spectral problems, not consequences of these identities. See Miller–Schmid, [Summation formulas, from Poisson and Voronoi to the present](https://sites.math.rutgers.edu/~sdmiller/voronoi/miller-schmid-expos.pdf) for the classical circle/divisor bridge, and [Hardy's conjecture and lattice points near circles](https://doi.org/10.1112/jlms.12977) for the circle target.

Let m=floor(sqrt X), psi(t)={t}-1/2. For nonprincipal chi of fixed modulus q let S(t)=sum_{j<=t}chi(j) and mu be its average on one q-period. Exact hyperbola splitting and partial summation give
```
D_chi(X)-X L(1,chi)
 = -sum_{n<=m} chi(n) psi(X/n)
   +sum_{n<=m} (S(X/n)-mu)+O_q(1).
D_1(X)-X log X-(2 gamma-1) X
 = -2 sum_{n<=m} psi(X/n)+O(1).
```
For the first formula use D_chi=sum_{a<=m}chi(a)floor(X/a)+sum_{b<=m}S(X/b)-m S(m). The tail of L(1,chi) equals -S(m)/m+integral_m^infty S(t)/t^2 dt. The integral is mu/m+O_q(1/m^2) by bounded primitive of S-mu, and X/m=m+O(1). The psi constant contributes bounded partial sum. The second follows from D_1=2 sum floor(X/n)-m^2 and harmonic asymptotics with the endpoint correction 1/(2m).

## 3. NEW scoped reduction: smooth in the reciprocal phase itself, not merely X

Fix any C>0 (small enough for the following width eventually to be <1/2). Set eta=C X^(-1/4). It can be the exact positive tournament gap, a provable transcendental calibration, or an arbitrary fixed positive constant. Let K be a symmetric smooth probability kernel supported on [-1,1], form eta-scaled K_eta, and use periodic convolution for psi and S-mu. Away from distance eta of an integer, sawtooth psi is affine and S is constant; each convolution exactly equals the unsmoothed value. The weights chi(n) are bounded.

For INTEGER X, a possibly changed summand satisfies |X-jn|<=eta n with an integer j. Hence n divides one of the integers X+h with |h|<=eta m. The number of such n is bounded by sum_{|h|<=eta m} d(X+h), therefore O_epsilon((1+eta m) X^epsilon)=O_{C,epsilon}(X^(1/4+epsilon)) by the standard divisor bound. The error at the true jump is included. Each changed summand is bounded; this gives the same error bound for all three original discrepancies upon replacing their finitely many reciprocal phases by the smoothed versions. An arbitrary real X differs from floor X only through smooth main terms, bounded by O(log X), so integer X suffices.

Thus Hardy-scale control of those particular smoothed *phase sums* is equivalent to the corresponding original bound in each of the three problems (with O(X^(1/4+epsilon)) for every epsilon>0), keeping the two terms jointly for each nonprincipal chi. This is different from averaging E(X) across a window of nearby X: all n have their own X/n, all evaluated at the SAME integer X. Each sawtooth/character step function has zero mean and Fourier coefficients O_q(1/|h|). Since K is smooth compactly supported, its scaled coefficients are O_{q,M}((eta |h|)^(-M)) for every integer M>=1. Truncate the Fourier series at H=ceil(X^(1/4+delta)) for any fixed delta>0. The total tail over n<=m is O_{q,C,M}(X^(1/2-M delta)); choosing M>1/(4 delta) makes it O(X^1/4). Therefore a literal finite reciprocal-phase bank of size H suffices, with frequencies h/q, named arithmetic weight chi(n), and smooth coefficients. A fixed tiny numerical C only affects constants, not the exponent. To establish the conjecture the required cancellation must hold for arbitrarily small delta and epsilon; powers (1-rho)^j are one specified cofinal choice. A single fixed exponent cannot prove all epsilon. No Hardy bound claimed for the remaining unaveraged exponential sums.

## 4. Sources and comparisons

* [Jacobi tower](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/torus-jacobi-tower.md): the superincreasing Poisson weights at a fixed argument recover finite coefficient bits with a certified tail; exact arithmetic predicate still matters.
* [Gauss chord wedge](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/gauss-circle-chord-wedge-chan-pak-switching.md): the two legs of the octant have different boundary stock and retain the determinant sign.
* [Sevenfold circle seam](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/hardy-chorded-circle-wedge-prime-sevenfold-seam.md): one coherent product residue loses the crossing unless the quotient/parity mark is kept. Here the nearby multiples X+h, rather than independent random phases, supply the literal exceptional set.
* [Critical interpolation mesh](https://github.com/eliottcassidy2000/each-problem/commit/152fcb7d1167eb55cd505c80292d1ac2314c097c) is a separate peer reduction controlling x-space gaps by monotonicity; the reciprocal-phase estimate controls a different operation, discarding crossing information only at a divisor-certified cost.

The three geometry associations are not evidence for the exact angle's transcendence or Hardy's conjecture. The next test is to exploit the common X+h divisor bank in a cancellation estimate for the Fourier sum rather than bounding each frequency separately.
