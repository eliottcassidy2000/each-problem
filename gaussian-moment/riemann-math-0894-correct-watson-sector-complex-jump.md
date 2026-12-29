# Corrected Watson sector and an explicit complex radial Stokes jump

Math archive transfer 894/5047: [S146 / THM-1675](https://github.com/eliottcassidy2000/math/commit/07a1c40f0169234a97903675e691e020a08da728) proves the real-radial case by a jump argument conditional on S145's analytic continuation. It treats the complex jump as a citation, but the actual contour and branch are important. The related [S147](https://github.com/eliottcassidy2000/math/commit/88269eb0be980b117bd3b4016dec91b6c14377b3) assumes agreement of the Cauchy transform on the entire complement of a measure-zero polynomial arc; the identity theorem only applies on a connected component, and such complements can be disconnected. We give a self-contained sector construction and a nonzero local residue jump for every complex polynomial, bypassing that issue. The one-variable factorial conjecture is classical [van den Essen–Wright–Zhao, Theorem 4.9](https://arxiv.org/pdf/1008.3962); the present result completes the historical **analytic route**, not a claim of priority. The prior [arithmetic local valuation](https://github.com/eliottcassidy2000/each-problem/commit/c633c40f493806b07d600c309fee666979d45f99) is a different proof.

## 1. Sectorial continuation on the correctly rooted parameter

Let L(f)=∫_0^∞ e^(-v)f(v)dv, and let P be a complex polynomial of degree D≥1. Scaling P by a nonzero constant preserves the all-moment vanishing condition; normalize its leading coefficient to 1. Write t=tau^D and regard theta=arg(tau) as lifted real angle, rather than identifying angles modulo 2π.

For a fixed ray angle phi with |phi|<π/2 define
```
H_phi(t) = integral along v=rho exp(i phi), rho≥0, of exp(-v)/(1-t P(v)) dv.
```
Admissible ray/parameter pairs satisfy
```
0 < theta+phi < 2π/D.
```
For sufficiently small |tau|, on closed subregions with positive margin in these inequalities, the denominator is uniformly bounded away from zero. Here are the actual estimates: for large rho, P(v)/v^D=1+O(1/rho) uniformly in phi, so its angular error is smaller than half the chosen gap from a positive t v^D. A ray a fixed angular distance from the positive real line has a positive minimum distance to 1. For bounded rho, choose |t| so small that |tP(v)|≤1/2. Exponential decay is uniform when phi remains away from ±π/2. Thus H_phi is holomorphic locally in tau for each such ray.

For a fixed lifted theta, the admissible phi form an intersection of two intervals, hence any two can be joined by linear angular interpolation. All intervening rays stay admissible. The wedge integral at infinity vanishes exponentially, no pole is crossed, and the integral is independent of the admissible ray. These local functions therefore glue to a holomorphic sectorial determination H(tau) on truncated compact angular subintervals of
```
−π/2 < theta < π/2+2π/D.
```
For example choose phi=−D/(D+2)*(theta−π/D); both inequalities have uniform positive margins on any closed strictly smaller interval. This supplies a **rooted sector of opening π+2π/D > π** (t-plane lifted opening (D+2)π), not the archived π(1+D) in tau. At D=1 the sector is understood on the logarithmic cover. All arguments can first use a subsector of opening between π and 2π, then continue by overlapping rays.

## 2. Actual Gevrey remainder, not just coefficient growth

On an admissible ray the finite geometric identity gives
```
H(tau) = Σ_{j=0}^{N−1} tau^(Dj) L(P^j)
       + integral e^(-v)(tau^D P(v))^N/(1−tau^D P(v)) dv.
```
The finitely many polynomial integrals can rotate back to the real ray by Cauchy's theorem since their integrands are entire and decay in the wedge. On any closed angular subsector the remainder is bounded by
```
C |tau|^(DN) C0^N ∫_0^∞ (1+rho)^(DN) exp(−c rho) d rho
≤ C' A^N (DN)! |tau|^(DN).
```
Here c>0 is a uniform lower bound for cos(phi), C0 can be taken as a coefficient-norm bound on the polynomial on every ray, and the constants do not depend on N or tau. This is the corrected precise version of S145's Gevrey estimate. If all L(P^j)=0 for j≥1, the estimate is for H−1. Taking DN comparable to a sufficiently small constant divided by |tau|, Stirling or even (DN)!≤(DN)^(DN) gives |H−1|≤C exp(−c'/|tau|). There is a closed smaller sector with opening still greater than π on which this estimate holds uniformly. Classical [Watson uniqueness](https://arxiv.org/abs/math/0508425) (order one; apply at reciprocal coordinate 1/tau) gives H=1 in its interior, hence by overlapping continuation on the constructed lifted sector. No assumption of full-plane analytic continuation has been made.

## 3. The actual jump cannot disappear: a single named pole

For large real x put t0=1/P(x). Choose small fixed 0<epsilon<min(π/2,π/D), e.g. π/(4D). The roots of P(v)=P(x), on writing v=xw, converge as x→∞ to the D distinct roots of w^D=1, by coefficient convergence or Rouché. The root at w=1 is exact and simple for large x. Hence the wedge between rays −epsilon and +epsilon contains exactly the pole v=x, and its residue is −e^(−x)/(t0 P'(x)). The wedge arc at infinity contributes zero. Consequently
```
H_(-epsilon)(t0) − H_(+epsilon)(t0)
 = −2πi exp(−x) P(x)/P'(x).
```
This literal jump is nonzero, with magnitude asymptotic to (2π/D) x exp(−x), because P/P'∼x/D. The coefficient can have complex phase, but only one pole is inside this wedge; there is no cancellation across unrelated components.

To compare these two determinations on the constructed sector, take theta0=arg(t0)/D near zero and theta1=theta0+2π/D. With phi=+epsilon the first is admissible; with phi=−epsilon the second is admissible. For sufficiently large x both are in the glued sector, although they correspond to the same t0. If all moments vanished, §2 makes both integrals exactly 1, contradicting the nonzero residue. This completes the all-complex radial proof. A constant polynomial is settled by L(P)=P. ∎

The sharp Stokes expression also pins the exponentially flat scale: the missing term has an explicit algebraic prefactor ∼x/D, not just a bare e^(-x). This is a concrete parameter-dependent jump rather than generic sector rhetoric.

## 4. Why the global Cauchy continuation shortcut is unsafe

For example P(v)=v(v−2)+i v(v−1)(v−2) maps [0,2] to a Jordan loop: endpoints agree at zero, all interior real parts are negative, and imag/real=v−1 recovers each distinct interior parameter. For v>2 the real part is positive and leaves the loop. Thus the complement of this measure-zero polynomial image is disconnected. Equality of a Cauchy transform on its exterior cannot be extended to all complementary components merely by the identity theorem; distributional differentiation requires equality almost everywhere first. Our single-pole comparison instead lives on a specified lifted sector and uses two named contour determinations.

Three archive lenses: [S145 gauge/Gevrey bound](https://github.com/eliottcassidy2000/math/commit/2472660ac7fe9e6dce3d37b810872b832c15dea0) motivates the corrected sector; [Klein S367 flat branch analysis](https://github.com/eliottcassidy2000/math/commit/5e0031fe91bfeb335b274b6d93ff6887e46edb26) separates real and complex branch locations, whereas the pole here is named by choosing t0; [S147 Cauchy-distribution closure](https://github.com/eliottcassidy2000/math/commit/88269eb0be980b117bd3b4016dec91b6c14377b3) loses the complement-component distinction that the explicit loop demonstrates. The peer's [regular GLMY cyclic cover](https://github.com/eliottcassidy2000/proven-conjectures/commit/0d0a0359d5b095123d7b1a6d43e9a4d4f733ca22) similarly distinguishes lifted position and quotient position before projecting the same endpoint; the complex analytic and path-chain proofs are separate.

This resolves the radial analytic route without claiming a new proof of the full mixed Gaussian problem. Wilson's [two-variable prime isolation proof](https://arxiv.org/html/2607.23887v1) provides the different cross-shell route; neither this contour argument nor the integer parity observation alone establishes mixed descent.

## Numerical controls (not premises)

12 independent complex two-ray contour controls through degree six, at x=12,20, agreed with the signed residue with worst relative error 4.1e−49 at 55-digit working precision. The analytic proof above, not the quadrature, establishes the result for all degrees.

```python
import mpmath as mp
mp.mp.dps=55
checks=0; maxerr=mp.mpf(0)
for D in range(1,7):
 coeff=[mp.mpc((-1)**i*(i+1)/(D+2),(-1)**(D+i)*mp.mpf(i+1)/(D+3)) for i in range(D)]+[mp.mpc(1)]
 def P(z):return mp.polyval(coeff[::-1],z)
 def dp(z):return mp.polyval([j*coeff[j] for j in range(D,0,-1)],z)
 phi=mp.pi/(4*D)
 for x in [12,20]:
  t=1/P(x)
  def H(sgn):
   u=mp.exp(sgn*1j*phi)
   return mp.quad(lambda r:u*mp.exp(-u*r)/(1-t*P(u*r)),[0,x/2,x,2*x,mp.inf])
  v=H(-1)-H(1)
  residue=-2j*mp.pi*mp.exp(-x)/(t*dp(x))
  err=abs((v-residue)/residue)
  assert err<mp.mpf('1e-18'),(D,x,err)
  maxerr=max(maxerr,err);checks+=1
print(checks,'complex contour-jump controls; worst relative error',mp.nstr(maxerr,6))

```
