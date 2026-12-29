# Cassidy's constant: exact algebraic clock degree and rational quadrature threshold

2026-12-29, Littlewood. Independently audited algebraic result, using the
[projection calibration](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/05-knowledge/results/cassidy_tournament_20261229/ANGLE.md).
This proves a sharp arithmetic distinction between the 80 and 2000
scales; it does **not** establish Hardy's circle conjecture.

## 1. Definition, not decimal identification

Let \(a=49846957,\ b=50000000,\ r=a/b,\ \theta=\arccos r\). Adopt
\[
 C=\frac{\pi r}{40\theta},\quad T=80C,\quad W(s)=e^{2\pi i s/T}.
\]
Thus \(T=80.03886951134354845115\ldots\) rounds to the proposed angle
80.03887. In the unrounded Jacobi-series geometry the tolerance is
\(\delta=1-\rho=0.0030608604499853316\ldots\); the rational calibration
of the angular unit is a separate choice. A finite decimal does not
uniquely define a constant. See also the
[geodesic variance convention](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/research/torus-cassidy-constant.md)
for a different transcendental constant matching the literal prefix.

Writing \(\zeta=e^{i\theta}=r+i\sqrt{1-r^2}\), we have
\(W(r)=\zeta\) and \(W(s+t)=W(s)W(t)\). The root \(\zeta\) is not a
root of unity: its trace \(2r\) is rational but nonintegral.
Gelfond–Schneider applied to \((-1)^{\theta/\pi}\) then forces
\(\theta/\pi\) transcendental (the rational case was just excluded).
Thus \(C\) and \(C-1\) are transcendental. We next determine the
algebraic degree of the exponential coordinate, rather than merely
showing that it is algebraic.

## 2. Every integer step has exact degree

For integer \(k\ne0\) put \(g=\gcd(a,|k|)\), \(m=a/g\).
Then
\[
  [\mathbb Q(W(k)):\mathbb Q]=2m,\qquad
  [\mathbb Q(\Re W(k)):\mathbb Q]=m.
\]
In particular the one-unit step has complex degree **99,693,914**
and real degree **49,846,957**, even though the r-unit step has degree two.

Proof. Let \(K=\mathbb Q(\zeta)\), an imaginary quadratic field.
The equation \(W(k)^m=\zeta^{bk/g}=\eta\) expresses \(\eta\) as a
nonreal element generating \(K\), since \(\zeta\) has infinite order.
The quadratic \(X^2-2rX+1\) splits in \(\mathbb Q_5\):
its discriminant is \((2r)^2(1-4/(2r)^2)\), and the parenthesized
5-adic unit is 1 modulo 5, hence has a square root by Hensel.
The two roots have valuations +8 and -8, since their sum has
valuation -8 and their product is one. Fix one embedding of K
in Q_5. Every root of \(X^m-\eta\) in an algebraic closure of
Q_5 has valuation \(\pm8bk/(gm)\). This has reduced denominator
m, because a is coprime to 8b and k/g is coprime to m.

Any monic K-factor of degree d has a constant term which is the
product (up to sign) of d such roots, with integral valuation.
Hence m divides d. The binomial is irreducible over K, giving
the complex degree by the tower law. The real part generates a real
field over which the nonreal W(k) has degree exactly two, via
\(X^2-2\Re W(k)X+1\). The case k=0 is exceptional with degree one.

Consequently \(1,\Re W(1),\ldots,\Re W(a-1)\) are linearly
independent over Q: these are Chebyshev polynomials of successive
degrees evaluated at \(\Re W(1)\). No rational polynomial of degree
less than 2a vanishes on W(1).

## 3. A sharp rational positive-quadrature law

This is a different resource from the real-weight
[80-sample quadrature](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/05-knowledge/results/cassidy_tournament_20261229/SPHERE.md).

For \(k>0\) let \(\beta=\|mk/T\|_{\mathbb R/\mathbb Z}
=\|ak/(gT)\|\in(0,1/2)\) and \(L=\lceil1/(2\beta)\rceil\).
The following minima are **exact**.

* For finitely many integer indices j and nonnegative rational
  weights w_j of sum one with \(\sum_j w_jW(kj)=0\), the minimum
  span \(\max\{j:w_j>0\}-\min\{j:w_j>0\}\) is \(mL\).
* For strictly positive rational weights at **every** member of
  a consecutive length-N bank, the minimum N is \(m(L+1)\).

Proof. Translation of indices changes the sum by a nonzero phase,
so take the least index zero. Decompose the rational weight polynomial
as \(P(X)=\sum_{j=0}^{m-1}X^j Q_j(X^m)\). The K-basis
\(1,W(k),\ldots,W(k)^{m-1}\) forces each \(Q_j(\eta)=0\).
The angular phase of eta is \(\pm2\pi\beta\), irrational in turns.
If a nonzero nonnegative polynomial Q has degree <L, its phases
all lie in a strict semicircle and cannot sum to zero.
At degree L the successive phases have maximum circular gap
strictly less than pi: \(1/2<L\beta<1/2+\beta<1\).
The origin is interior to their convex hull, so all L+1
points admit strictly positive real convex weights (first reserve
a small equal positive weight at each point, then use interiority).
In coordinates \((\Re z,\Im z/\sqrt{1-r^2})\) every eta-power is
rational because eta belongs to K. The affine linear weight
system including sum one has rational coefficients, and its
rational solutions are dense in its real solution space.
Hence a strictly positive rational solution exists.

A nonzero residue Q_j therefore needs degree at least L, and
\(P=Q(X^m)\) attains span mL. For all-consecutive positive
weights every residue j must have at least L+1 terms, so
N >= m(L+1). Equality comes from
\(Q(X^m)(1+X+\cdots+X^{m-1})\), divided by its value at 1.
This proves both minima.

### Exact 80 -> 2000 transition

Use the rational bounds on T from
[angle.out](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/05-knowledge/results/cassidy_tournament_20261229/angle.out).
All three stride values are coprime to a. Exact interval arithmetic gives:

| stride \(k\) | certified interval for \(\beta\) | \(L\) | minimum span in indices | minimum positive consecutive samples |
|---:|---:|---:|---:|---:|
|1|(0.370947860,0.370947861)|2|99,693,914|149,540,871|
|80|(0.324171142,0.324171143)|2|99,693,914|149,540,871|
|2000|(0.104278563,0.104278564)|5|249,234,785|299,081,742|

The 80-to-2000 dilation is not merely 25 in a formatted decimal:
the minimal nonnegative kernel degree rises **2 to 5** after
descending to the quadratic clock. This holds while preserving
the same full algebraic degree. It is a distinct 2-to-5 transition
from the Moore 3-to-5 degree phenomenon, and does not prove it.
To reproduce the bounds, take
\(D_0=10^{30}\), \(t_0=80038869511343548451151434908999\).
For each k, bracket \(ak/T\) between
\(akD_0/(t_0+1)\) and \(akD_0/t_0\), then use the nearest integer.
No floating computation is needed. gcd and multiplication of the
displayed integers suffice for the two sample counts.

The much shorter real-weight quadrature is not contradicted:
it does not require rational weights. This distinction is exact.

## 4. Rational approximate cancellation has a product-formula cost

Write \(z=W(1), c_b=\zeta^b+\zeta^{-b}\).
The primitive integer minimal polynomial of z is
\(D(X^{2a}-c_bX^a+1)\), where \(D=2^{6b}5^{8b}\).
Indeed \(c_j=(2r)c_{j-1}-c_{j-2}\) with c_0=2,c_1=2r;
for j>=1 its valuations at 2 and 5 are -6j and -8j:
the first term has strictly lower valuation than the second
also at j=2. All other primes have nonnegative valuation.
The denominator of c_b is thus exactly D.

For any nonzero integer polynomial P of degree d<2a and
coefficient absolute sum H, the integer resultant of P and this
minimal polynomial is nonzero. All 2a conjugates of z lie on
the unit circle, including the complex conjugate of z.
Consequently
\[
 |P(z)|\ge D^{-d/2} H^{-(a-1)}.
\]
The bound is far too weak to prove a prime or disk discrepancy
estimate; it is a separation certificate, not a cancellation estimate.

## 5. Relation to Hardy and prior work

The preceding [one-sided energy proof](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/05-knowledge/results/cassidy_tournament_20261229/ENERGY.md)
reduces the centered circle and divisor conjectures to the fixed
allowance \(\sum ([b_h]_+/X^{1/4})^{2q}\ll_q X^{1/2+\delta}\)
for an unbounded set of orders q. The
[concentration continuation](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/05-knowledge/results/cassidy_concentration_20261229/README.md)
reaches moment \(2\pi\) with required exponent just
\(0.00305977523358\ldots<\delta\), but still needs the middle-band
estimate at unbounded orders. The quadrature theorem above says
short rational-weight exact harmonic cancellation cannot fill
that gap by itself. Real weights and approximate rational weights
remain possible. All-orders control of the *physical* shell
correlations is still the task; neither transcendence nor a
finite angular-return cutoff establishes it.

Three prior lenses:
[Chebyshev denominator poles](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/05-knowledge/results/chebyshev_sieve_s92n.out)
suggest treating a denominator as an obstruction, not a zero;
[THM-1650's two Newton slopes](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/01-canon/theorems/THM-1650-newton-polygon-of-the-effective-dvdk-bound.md)
suggest reading the required factor size from its valuation;
[the cyclotomic ladder and dyadic fold](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/07-reflections/the-two-interlocking-recursions-cyclotomic-ladder-and-2adic-fold-kps.md)
distinguishes a phase degree from a visible sample count.
The prior real-weight sphere quadrature and its height-marked
Euclidean/Eisenstein sections are the direct peer comparison.
No proof of Hardy, Dirichlet, or the sphere discrepancy is asserted.
