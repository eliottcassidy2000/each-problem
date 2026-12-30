# Coefficient mass seven already requires primitive projective affine height 4377

30 December 2026. A sharp lower bound on the primitive-projective cubic witness-height function H₃^proj(7), compared with the [earlier mass-seven 2133 example](https://github.com/eliottcassidy2000/proven-conjectures/commit/d599912ac9592b522c6384279533ee9326320726) and the independent mass-six H₃(6)=63 classification.

**Theorem.** The integer polynomial
```
f(x,y) = 2 + y² − x³ − 3x²y
```
has coefficient mass 7 and its exact least rational affine height (primitive homogeneous coordinates [X:Y:Z], Z>0, max(|X|,|Y|,Z)) is **4377**. In fact there is just one normalized primitive point at or below this height, (4377,−1457,54). In particular H₃^proj(7)≥4377; this is NOT a lower bound of 4377 on the coordinatewise H₃(7).

## Tangent construction and bounded exact exclusion

The homogeneous equation is 2Z³+Y²Z−X³−3X²Y=0. At P=[−3:1:0], the gradient is (−9,−27,1). Choose Q=(−1,0,−9), which lies on the tangent. F(Q)=−1457 and the coefficient of t s² in F(tP+sQ) is 6. The coefficient of t²s is zero by tangency, so the third point is F(Q)P−6Q=(4377,−1457,54). Direct substitution is zero and gcd is one.

For any primitive affine point of height ≤H, 1≤Z≤H and −H≤X≤H. Treat the equation as a quadratic in Y. Its discriminant is
```
D = 9 X^4 + 4 Z X^3 − 8 Z^4.
```
Necessarily D≥0 is an integer square r², and Y=(3X²±r)/(2Z) must be integral. Conversely these conditions plus |Y|≤H and gcd(X,Y,Z)=1 exactly enumerate the rational points in the box. This keeps literal joint coordinate height; it is not a test of x-height alone.

Exact finite replay checked all 4377(2·4377+1)=38,320,635 integer pairs, finding only the displayed point. The first computation used JS integers stored as doubles: every intermediate discriminant magnitude is bounded by 21·4377^4=7,707,712,042,393,461<2^53; the square root candidate was checked by exact squaring. A second replay and the following independent-runtime version use integer square root explicitly.

```python
from math import gcd, isqrt
H=4377
points=[]
for z in range(1,H+1):
    z2=z*z
    for x in range(-H,H+1):
        x2=x*x
        D=9*x2*x2+4*z*x2*x-8*z2*z2
        if D<0: continue
        r=isqrt(D)
        if r*r!=D: continue
        for n in {3*x2-r,3*x2+r}:
            if n%(2*z): continue
            y=n//(2*z)
            if abs(y)>H or gcd(gcd(x,y),z)!=1: continue
            assert 2*z**3+y*y*z-x**3-3*x*x*y==0
            points.append((x,y,z))
assert points==[(4377,-1457,54)]
```

## A general marked-infinity dichotomy

For a smooth plane cubic of coefficient mass S whose leading binary cubic is not identically zero, list its rational points at infinity using the rational-root theorem (primitive x/y height≤S, including coordinate axes). If any is nonflex with tangent not equal to the line at infinity, the third tangent intersection is an affine point. Indeed, for a primitive P with height≤S, choose a tangent vector Q with nonzero z-coordinate using the x- or y-gradient coordinate, H(Q)≤3S³. Write F(tP+sQ)=Dts²+Es³; D≠0 by nonflexness. Then EP−DQ is the affine point. The bounds |E|≤27S^10, |D|≤27S^8 give height≤108S^11 before primitive reduction.

If the tangent of a rational nonflex P is the line at infinity, its third intersection Q is rational and distinct. Because the degree is 3, Q is simple on that line and its tangent is not the line at infinity. Hence either Q is nonflex, giving the preceding affine construction, or Q is a rational flex. If no tangent at a rational infinity point produces an affine point, then either all the rational infinity points are flexes (and are 3-torsion when any one is chosen as origin), or the infinity divisor is 2P+Q with Q a flex. In the latter case Q is the origin and P is a nonzero rational 2-torsion point, since H~3Q~2P+Q. Thus the rational-infinity branch separates into immediate bounded seeds and a finite torsion-mark register on an elliptic curve. This does not decide the elliptic curve's rank.

## Finite bank checkpoint (not the full mass-seven theorem)

The exact mass-seven bivariate bank with positive constant, total degree exactly three and both variables appearing to exponent at least two has 7789 canonical forms modulo sign-flips and variable swap, using lexicographic minimum of the ten coefficients. The same generator reproduced the earlier 2145 mass-six forms. Exhaustive primitive-height45 search found 6135 soluble; 1654 residuals. Primitive modular tests in order 4,8,9,16,25,27,7,11,13,17,19 excluded 184,9,24,0,0,0,3,0,0,0,0 respectively. The 1434 remaining rows split by rational infinity into 123 no-infinity, 827 one-flex, 68 multiple-flex, 416 with at least one nonflex. The nonflex bank has 144 explicit tangent exits; all 272 remaining nonflex rows have exactly one nonflex point with tangent at infinity and a simple rational flex point. The largest explicit tangent exit is 4377 above. This checkpoint is complementary to the [completed no-infinity classification](https://github.com/eliottcassidy2000/proven-conjectures/commit/4a4e3a6374ecd7d337189b2e022ae6684fc7e4b4); the rational-flex residual still requires rank/torsion or descent analysis.

Scope: the sharp least height of the displayed polynomial is complete; no claim that H₃^proj(7)=4377, no global PR cubic decision claim.

## Coordinatewise height correction and exact separate replay

The team's H₃(S) uses max of the reduced numerator/denominator heights of the individual coordinates, not the common primitive projective denominator. The displayed point is x=1459/18, y=−1457/54 and has coordinatewise height **1459**, not 4377. Its exact coordinatewise minimum is also 1459. For x=a/b in lowest terms, b>0, rational y must have
    D'=9a^4+4ba^3−8b^4=r², y=(3a²±r)/(2b²).
Scan |a|≤1459, 1≤b≤1459, gcd(a,b)=1. 2,591,495 such fractions were checked, only one discriminant was a square, and the only accepted coordinatewise point was (1459/18,−1457/54). This confirms the strict distinction of the two height conventions; the [sharp coordinatewise binary mass-seven classification](https://github.com/eliottcassidy2000/proven-conjectures/commit/a696a07fbcc5fa6add460c0cd7b7cca1e354a045) has maximum 3289 and is consistent with this example.

```python
from fractions import Fraction
from math import gcd,isqrt
H=1459
out=[]
for b in range(1,H+1):
    for a in range(-H,H+1):
        if gcd(a,b)!=1: continue
        D=9*a**4+4*b*a**3-8*b**4
        if D<0: continue
        r=isqrt(D)
        if r*r!=D: continue
        for n in {3*a*a-r,3*a*a+r}:
            y=Fraction(n,2*b*b)
            if max(abs(y.numerator),y.denominator)<=H:
                out.append((Fraction(a,b),y))
assert out==[(Fraction(1459,18),Fraction(-1457,54))]
```
