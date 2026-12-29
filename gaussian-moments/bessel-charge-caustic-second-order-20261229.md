# Gaussian Bessel charge boundary: exact caustic, parity-sheet separation, and a second-order cancellation example

Transfer [boxeph S170](https://github.com/eliottcassidy2000/math/commit/d023fdf93401f5346690c251802494c9bad20707). The archival Bessel closure invokes sector rotation, Watson uniqueness and a saddle-prefactor argument; its global caustic and Stokes assertions need additional estimates. This note establishes the following parts directly with moment factorials, not a contour assumption. The later [Wilson preprint](https://arxiv.org/abs/2607.23887) claims full planar GMC; we give restricted asymptotic refinements rather than a priority claim.

Let S=ZW/2~Exp(1) for Z=X+iY,W=X−iY. Consider
```
P=phi(S)+ Z^a f(S)+W^a g(S),  a>=1,
H(S)=(2S)^a f(S)g(S).
```
Angular averaging of the mth power is exactly
```
CT(P^m)=sum_(0<=j<=m/2) m!/(j!²(m−2j)!) phi^(m−2j) H^j.
```
This is an equal-opposite-charge identity for every a, not just a=1. A member with only one of the nonzero charges has moments identical to its radial part. The [direct radial lemma](https://github.com/eliottcassidy2000/each-problem/commit/5634eb36bbc59b4b1e529dc795bd511415e7aeaf) excludes any nonzero radial part.

## 1. The exactly proportional caustic is excluded at all degrees

If H=c phi² for constant c and phi≠0, then the moment separates as K_m(c) E[phi^m], where
```
K_m(c)=sum_j m! c^j/(j!²(m−2j)!),
sum_(m>=0) K_m(c)t^m=(1−2t+(1−4c)t²)^(-1/2).
```
The generating function follows by summing the constant term of (1−t(1+x+c/x))^(-1). It is never a polynomial: otherwise its square times the nonconstant quadratic/linear denominator would be identically one. Hence infinitely many K_m are nonzero, and the radial lemma gives E[phi^m] nonzero for every sufficiently large m. This excludes every exact proportional caustic, including c=1/4 and all complex proportionality constants. On the geometric caustic c=1/4 the exact coefficient is binom(2m,m)/2^m, so no asymptotic argument is needed at all. The earlier numerical example f=b²R,g=1,phi=2bR is included. If phi=0, charge-balanced even moments reduce directly to H.

## 2. Degree-gap transition and two physical parity sheets

Suppose H and phi are both nonzero. Write phi(S)=A S^d (1+u/S+...), H(S)=B S^h(1+w/S+...), with A,B≠0; h>=1 due to factor (2S)^a. The following sectors have no all-moment nullcone:
- h−2d>=2 (including the exact boundary);
- 2d−h>2;
- 2d−h=2 whenever the explicit leading Bessel function below is nonzero.

For H dominance take m=2n, j=n−k in the moment formula. Normalize by binom(2n,n) B^n Gamma(hn+1) exp(w/h). The fixed-k ratio includes n!²/(n−k)!², factorial radial loss Delta*k where Delta=h−2d, coefficient ratio A²/B per move, and denominator (2k)!. Its limit if Delta=2 is lambda^k/(2k)! with lambda=A²/(B h²); if Delta>2 every k>0 tends to zero. A uniform absolute majorant is C^k n^((2−Delta)k)/(2k)!: bound the two polynomials by leading absolute coefficients times (S+C0) raised to their degrees, then shift in the exponential moment integral, and bound falling factors by (C1 n)^length and their inverse by (c1 n)^(-length). If d=0, near the far endpoint the radial index can approach zero; in this case Delta=h>=2. For k<=n/2 the same majorant works. For k>n/2, use
```
(hn−hk)!/(hn)! <= (n−k)!^h/(n!)^h
```
by grouping h consecutive factorial factors (each >= the associated quotient index); this cancels the two falling n factors when h>=2. The remaining factorial (2k)! supplies the needed summable majorant. Thus the normalized even moments converge to 1 (strict gap) or cosh(sqrt(lambda)) (critical gap).

For m=2n+1 the endpoint uses n pairs and one phi factor; normalize by (2n+1)!/(n!²) A B^n Gamma(hn+d+1) exp(w/h). The identical estimate gives at Delta=2 the second limit sinh(sqrt(lambda))/sqrt(lambda), now with denominator (2k+1)!. These two entire functions cannot both vanish at any lambda, since cosh²−sinh²=1. Thus even when one parity sheet cancels, the other survives. Both sheets refer to actual moments of the same polynomial.

For phi dominance use j=k and normalize by A^m Gamma(dm+1) exp(u/d), with Delta=2d−h. The corresponding fixed-k ratio has factorial loss Delta*k, falling m factors (m)_(2k), coefficient B/A² per insertion and denominator k!². Since h>=1, every radial index is at least h m/2, so the absolute majorant C^k m^((2−Delta)k)/k!² holds on the entire segment. The limit is 1 if Delta>2 and, at Delta=2,
```
F(lambda)=sum_(k>=0) lambda^k/(k!²), lambda=B/(A²d²).
```
The fixed-k radial coefficient limit in both arguments is the same elementary gamma concentration used in the direct radial lemma, because finitely many insertions do not change the top density.

All zeros of F are strictly negative real and simple. For a zero lambda, put v(t)=F(lambda t²). Then (tv')'=4lambda t v with v(1)=0,v(0)=1. Integration against conjugate v gives lambda=−integral t|v'|²/(4 integral t|v|²)<0. A common zero of F and F' away from zero would contradict uniqueness for the differential equation theta² F=lambda F (theta=lambda d/dlambda).

## 3. First correction on the phi-dominant boundary

At Delta=2 (d>=2), choose phi=A S^d(1+u/S+v/S²+...), H=B S^(2d−2)(1+w/S+...). Normalize by the FULL nonzero radial moment E[phi^m] instead of only its leading approximation. Then
```
normalized moment = F + (a1 theta+a2 theta²)F/m + o(1/m),
a1=1−1/d+(w−2u)/d+2u/d²,
a2=−2+2/d.
```
Consequently at a leading Bessel zero, if a1≠0 the first correction is nonzero. This identifies the explicit necessary extra coefficient condition w=2u−2u/d+1−d for a two-fold cancellation.

Derivation: after extracting leading coefficient and Gamma(dm−2j+1), let Y have that Gamma shape. Uniformly for j<=m^(1/8), on |Y−dm|<=m^(3/5), the logarithm of the remaining polynomial ratio is
```
m u/Y + j(w−2u)/Y + m(v−u²/2)/Y² + O((j+1)/m²).
```
Taylor expand at dm and take expectation, using E(Y−dm)=1−2j and E(Y−dm)²=dm+O((1+j)²). The common j-independent log-correction cancels on division by E[phi^m]; the remaining radial correction is j[(w−2u)/d+2u/d²]/m. The two factorial ratios contribute j(1−1/d)+j²(−2+2/d). This gives a1,a2. For rigor the Taylor remainder is bounded in expectation by O((1+j)^3 m^(-3/2)) using the Gamma third absolute central moment O(m^(3/2)); j<=m^(1/8) and the fixed parameters put all denominators uniformly away from zero on the event. The complement has exponentially small contribution even for polynomial weighted expectations: the same shift-to-Gamma majorant as above, plus a Gamma Chernoff bound at deviation m^(3/5), suffices. For j>m^(1/8), the factorial majorant and its polynomially weighted variants make the total smaller than any inverse power of m. Thus the first-order expansion can be summed; at a zero theta²F=lambda F=0, and theta F≠0.

## 4. A true double cancellation, killed at the next order

Take phi=S² and H=B S(S−1), so d=2,u=0,w=−1, a1=0 and lambda=B/4. The normalized moment is exactly
```
sum_j lambda^j/j!² *
   2^(2j)(m)_(2j)/(2m)_(2j) *
   sum_(k=0)^j binom(j,k)(−1)^k /(2m−2j)_k,
```
with falling factorial notation. Expanding these two finite factors at fixed j gives
```
1−j²/m + [j⁴/2−j³+j²/4−j/4]/m² + O_j(m^−3).
```
For example the log of the first factor has coefficients L1=−j²+j/2 and L2=−j³+3j²/4−j/8; the second factor has coefficients −j/2 and −(3j²+j)/8. Their product proves the displayed expansion. This expansion sums with an o(m^−2) remainder by splitting j at m^(1/8) and bounding polynomially weighted factorial tails as in section 3; on the short segment the finite-factor Taylor remainder is O((1+j)^6/m³). At a Bessel zero, theta²F=0, theta³F=lambda theta F, and theta⁴F=2lambda theta F. Thus both the leading and first-order coefficient vanish, but
```
m² normalized moment -> −theta F/4 != 0.
```
At lambda approximately −1.4457964907366962 (first Bessel zero), numerical recurrence at m=50,200,2000 gives m² times normalized moment approximately .165367476,.158291989,.156278219 respectively, approaching .156057396. The proof is exact for every nonzero Bessel root and uses no numerical tolerance.

## Scope and historical links

Exact proportional caustic, large degree gaps, both H-dominant critical parity sheets, the generic first correction, and the specified tuned second correction are now established. Intermediate degree gap one, general degree tie, and fully tuned higher corrections need more than this calculation. [Parmenides' phase-section result](https://github.com/eliottcassidy2000/each-problem/commit/76d8c6a62294f69564f9c49db6fd2178317d8d63) is a related but different root-of-unity section argument. The [historical hyper-Bessel Laguerre–Pólya result](https://github.com/eliottcassidy2000/math/commit/9c4641506d75dccd300117af96b9c05166c62ac3) likewise distinguishes roots of the leading entire function from the next radial correction. The [S169 radial reduction](https://github.com/eliottcassidy2000/math/commit/074f10ae94f4847ec8eab3b4f10284117ce450be) is the simpler one-sheet case. No full GMC2, DC1 or JC2 proof is claimed here.
