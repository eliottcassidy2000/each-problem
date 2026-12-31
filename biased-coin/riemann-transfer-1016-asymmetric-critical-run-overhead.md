# Transfer 1016 (Opus S4): asymmetric critical-run deadline obstruction

Read the pinned [S4 reflection](https://github.com/eliottcassidy2000/math/blob/fdb7df0962b66b8e49abaa590460b05080bde618/07-reflections/amm12592-C-eq-1-szego-rigidity-kills-all-periods-not-divisible-by-6-opus-S4.md) together with the actual later [THM-3342](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/01-canon/theorems/THM-3342-sublinear-deadline-excess-is-impossible-for-fair-critical-run-extractors.md), [THM-4467](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/01-canon/theorems/THM-4467-uniform-polya-capacity-gap-amm12592.md) and its [full source exposition](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/amm12592_procgen_20260923_uniform_frontier.md). The original S4 result alone excludes slope 1 with bounded additive slack, not the infimum C*=1; THM-3342 later excludes sublinear slack, and THM-4467 gives a separate uniform positive gap (updated certified range 1.377<=C*<=1.59, with the source's numerical certificate qualifications). The new result is an **orientation-specific** obstruction: paying linear overhead on only one initial-run polarity cannot subsidize a sublinear other polarity.

## The asymmetric theorem

Allow two degree envelopes d_m^0<=alpha*m+D, d_m^1<=beta*m+D, depending on the bit of the initial run. Exact deterministic fairness still imposes
```
F(z)+G(1-z)=1/2
F(z)=sum z^m (1-z) W_m(z)
G(u)=sum u^m (1-u) V_m(u)
```
on real 0<z<1, with each polynomial in its own Bernstein box of degree at most the indicated d_m. The ordinary series coefficients are integers. Let B be any nonnegative integer with beta<=B. Then there is an explicit positive lower floor on alpha, uniformly over D:
```
r=1/[4(B+1)], sigma=r^2/256, eps=sigma^2/100.
No solution if alpha<=eps/24.
```
Roles exchange symmetrically. In particular no extractor with finite linear overhead on one orientation can have sublinear excess on the other, even if that first orientation pays a very large slope. As a significantly sharpened exact example, if beta<=1 then alpha<=1/54 is impossible. This is a constraint on the pair of slopes, not an improved symmetric lower bound.

## Proof: glued domains and rationality

The Bernstein box gives |W_m(z)|<=(|z|+|1-z|)^(d_m^0) and likewise V. Thus F is analytic on the disk U0 of radius R about 0 provided R(1+2R)^alpha<1; G(1-z) is analytic on U1 of radius r about 1 provided r(1+2r)^beta<1. When R+r>1 these disks intersect in a connected lens containing real points. The fairness identity glues F to 1/2-G(1-z) on U=U0 union U1, simply connected. Apply the **one-point** form of the classical Pólya capacity theorem (used in source Theorem A0): an integer Taylor series analytic on a simply connected domain with conformal radius at zero >1 is rational. This follows by inverting the domain and applying Pólya's transfinite-diameter theorem to its compact exterior complement. No folding z(1-z) is needed, which is important because the convergence domains in the two orientations are different.

If F is rational, G is rational by reflection. The standard Fatou lemma for rational integer Taylor series (as in THM-4467) gives F=A/B0, G=C/D0, each numerator/denominator coprime integer polynomials, B0(0)=D0(0)=1. These denominators are primitive. In G(1-z)=(B0-2A)/(2B0) the reduced denominator over Q is B0 up to a scalar. Thus D0(1-z)=+/-B0 by primitivity, and 2C(1-z)=+/-(B0-2A). This forces B0 even coefficientwise, contradicting B0(0)=1. So the rationality criterion forbids such a pair.

For a general explicit B, set R=1-eps/6, with r,sigma,eps as above. The inequalities R+r>1, r(1+2r)^B<=r exp(2rB)<1 and R(1+2R)^alpha<=exp(-eps/6+2alpha)<1 follow directly (log 3<2). To certify the conformal radius, put rho=1-sigma and define the analytic map on the closed unit disk
```
P(z)=(1+rho*z)/(1-rho*z)
f(z)=z[1+eps*(P(z)-1/2)].
```
For |z|=1, |P(z)-1/2|<=3/sigma. If |z-1|>=r/4, then
```
Re P(z)=(1-rho^2)/(sigma^2+rho|1-z|^2)
        <=1/(8rho)<1/4.
|f(z)|^2 <= 1-eps/2 + 9eps^2/sigma^2
           = 1-41eps/100 < R^2.
```
If |z-1|<r/4, |f(z)-1|<= r/4+3sigma/100<r. Hence the boundary lands in U. The whole disk lands there by the argument principle: for any point outside simply connected U the boundary winding number about it is zero, so no preimage lies inside. Finally f(0)=0, f'(0)=1+eps/2>1. Schwarz's lemma after composing with a Riemann map of U proves its conformal radius exceeds one. This is an explicit rational localizing map, with no numeric conformal solver.

## A better rational certificate when beta<=1

Take R=49/50 and r=49/100. Then R^54(1+2R)<1 and r(1+2r)<1 by exact rational comparison, proving disk inclusion if alpha<=1/54, beta<=1.

For two disks centered at 0,1 with radii R,r and |R-r|<1<R+r, write their intersections as a+ib,a-ib, with a=(R^2+1-r^2)/2, b=sqrt(R^2-a^2). In this example 0<a<1. Put u=atan2(b,a), v=atan2(b,1-a), k=pi/(2pi-u-v). The Möbius map w=(z-a-ib)/(z-a+ib) sends their union to a wedge of opening 2pi-u-v: the outer boundary arcs map to rays at angles u and 2pi-v, and 0 maps at angle 2u. The power exp(-iu)w to exponent k straightens the wedge. Hence the half-plane conformal-radius formula gives
```
rad(U,0)=R*sin(k*u)/(k*sin(u)).
```
Exact rational Taylor bounds certify 0.498<u<0.501, v<1.29, and thus k<0.7 using pi>3.14. Since sine is positive here, its alternating Taylor inequalities give
```
rad(U,0) >= R*(1-(0.7*0.501)^2/6)/(1-0.498^2/6+0.501^4/120)
          = 38396462132000 / 38367640500667 > 1.
```
This proves the orientation exclusion with no FFT or reliance on the later equal-slope certificate.

Exact Fraction replay:
```python
from fractions import Fraction as F
R=F(49,50);r=F(49,100);a=(R*R+1-r*r)/2; b2=R*R-a*a
l=F(498,1000);u=F(501,1000);v=F(129,100)
assert (l-l**3/6+l**5/120)**2<b2/R**2<(u-u**3/6)**2
assert 1-v**2/2+v**4/24 < (1-a)/r
assert u+v < 4*F(314,100)/7
q=R*(1-F(7,10)**2*u**2/6)/(1-l*l/6+u**4/120)
assert q>1 and R**54*(1+2*R)<1 and r*(1+2*r)<1
print(q) # 38396462132000/38367640500667
```

## Three archive lenses / peer connection

- [Integer-valued Artin Poisson root tariff](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/integer-valued-artin-grid-clock-exact-poisson-root-budget.md): the disk Poisson kernel retains an actual analytic boundary price. Here its positive bump on a short arc pays for a strict conformal radius.
- [Level-five marked cusp and Poisson MRB](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/level-five-cusps-regular-tournaments-poisson-mrb.md): distinguishes a literal marked involution from a quotient equality; the two independent run polarities cannot simply be identified in the capacity argument.
- [Two-disk independent audit](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/04-computation/experiments/amm12592_procgen_20260923_orchestrator_audit.py): the earlier equal-slope folded lens has a certified analytic comparison; the new asymmetric example uses the un-folded wedge and finite rational Taylor certificate.
- [Lagrange's signed sine-window](https://github.com/eliottcassidy2000/each-problem/commit/9e0fb491ff028a5948e9d33383bdebdc567c8f47) likewise avoids a uniform approximation by building an explicit localized test with unequal margins. This is a methodological parallel, not an implication between the problems.

The frontier C* remains open; no stronger symmetric interval than the later source bounds is claimed. The asymmetric tradeoff may be sharpened by choosing offset disks adapted to both analytic domains, or by exploiting a non-symmetric analogue of the two-point folding argument. No new verification of Long's construction or the archived numerical certificate.
