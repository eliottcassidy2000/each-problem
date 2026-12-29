# The complete (3,3) extremal ESV census: 66 points, 12 rotations, 8 dihedral orbits

Math transfer 892/5047: [mac-mini S144 / THM-1650](https://github.com/eliottcassidy2000/math/commit/6aa19cc3fc452d78b3d5fe143192aa30043c9215) asks whether the bound M+N is attained for gcd(M,N)>1, in particular (3,3), where the integer coefficient box reached only 4. The earlier exact Gröbner computation already established the cutoff six and scheme length 66; this note resolves the **actual distinct solutions and symmetries** using one quartic and one cubic, rather than a large elimination polynomial. All 66 points are primitive sixth-moment witnesses, including six supported on even exponents of R.

## 1. Setup and two boundary branches

Normalize the extreme coefficients of Λ to 1 by scaling its argument and itself over C. Write
```
Λ=z^-3 R(z), R=1+a z+b0 z²+c z³+d0 z⁴+e0 z⁵+z⁶, μ_j=[z^(3j)]R^j.
```
μ1=0 sets c=0. Solve μ2=μ3=μ4=μ5=0. From μ2, a e0+b0 d0=−1.

If b0=0, a e0=−1. μ3 gives d0(a d0+2e0)=0; d0=0 contradicts μ4=0. Otherwise d0=2/a²; μ4 requires d0³=−3, i.e. a⁶=−8/3, while μ5 requires a⁶=−11. Thus b0≠0; reciprocity proves d0≠0.

If a=0, b0 d0=−1. μ3 gives e0(b0²+2d0)=0. If e0≠0 then b0³=2 and μ4 requires b0 e0²=1/2, while μ5 requires e0²=−4b0², a contradiction. Thus a=e0=0. μ4 gives b0³+d0³=3 and d0=−1/b0. There are exactly six points
```
b0⁶−3b0³−1=0, d0=−1/b0, a=e0=0.
```
Their odd moments vanish by parity, and μ6=30(b0³−b0^(-3))=90. They form two 3-point rotation orbits interchanged by reciprocity. Thus the integer box missed even this elementary family of genuine extremizers.

If a≠0, reciprocity and the last branch imply e0≠0. The rotation quotient can be parametrized without extraction of a root until the end: scale argument by a^(-1), obtaining R*=1+z+b z²+d z⁴+e z⁵+f z⁶, with f=a^(-6), b=b0/a², d=d0/a⁴, e=e0/a⁵. This operation preserves the zero moment conditions (it scales each moment by a^(-3j)). Let x=e/f=ae0, which is invariant under both rotation and reciprocity. Then
```
e=xf, d=−(1+x)f/b.
```
Here x, x+1, b, f are nonzero. The third moment vanishes iff
```
b³(2+xb)+f(1+x)(1+x−2xb)=0.
```
If 1+x−2xb=0, also 2+xb=0, forcing x=−5,b=2/5. In that exceptional case μ4=4f(125000 f²−375 f+8)/125 and μ5=−18 f²(125 f−1); f≠0, so f=1/125 fails μ4. Hence
```
f=−b³(2+xb)/[(1+x)(1+x−2xb)].
```

## 2. Exact small quotient equations

After substitution, removing nonzero prefactors, μ4=0 is A=0 and μ5=0 is BC=0, where
```
A=6b⁴x⁴−10b³x⁴+5b³x³−3b³x²+3b²x⁴−26b²x³−34b²x²−17b²x
  +10bx³+5bx²−2bx+3b+6x²+12x+6,
B=b²x²+x+1,
C=b²x²+2bx²+12bx+8b−x−1.
```
These equations have a striking division.

**B branch.** Define
```
P4=9x⁴+82x³+123x²+54x+13,
L=20x³−10x²+6x, U=3x³−38x²−46x−17.
```
The remainder of A by B as a polynomial in b is (x+1)(Lb−U)/x. The resultant is x⁶(x+1)²(x+5)² P4. The inadmissible x=−5 was excluded by the exceptional case (directly, B=0 and the vanishing remainder there force b=2/5). Thus x ranges over the four distinct roots of P4 and b=U/L. Conversely substitution into B and the remainder verifies each root. Exact gcds show no prohibited denominator or numerator factor vanishes on P4.

**C branch.** Define P3=47x³+337x²+723x+408. The remainder of A by C is
```
−(x+1)P3(2bx²+12bx+8b−x−1)/x².
```
The resultant is x⁴(x+1)⁴ P3². Thus x ranges over the three distinct roots of P3; each gives two distinct roots of C in b (discriminant coprime to P3). The excluded factors x(x+1), b, 2+xb, 1+x−2xb do not vanish on this branch. The quartic and cubic are squarefree and coprime. These are exactly ten rotation-quotient points; reconstruction gives six choices of a with a⁶=1/f for each; set b0=a²b, d0=a⁴d, e0=a⁵e. All choices distinct. With the six even points, this is exactly **66 distinct normalized solutions**.

## 3. Sixth moment and reducedness

Symbolic coefficient extraction of μ6 for R* after substitution gives
```
30 b⁸(bx+2)² H / [(x+1)³(2bx−x−1)⁴],
H=b⁴x⁵+5b⁴x⁴−3b³x⁵−9b³x⁴+5b³x³+3b³x²+
 b²x⁵−5b²x⁴−37b²x³−39b²x²−8b²x+
 3bx⁴+12bx³+4bx²−8bx−3b+x³+7x²+11x+5.
```
The exact replay verifies gcd(P4, numerator after b=U/L)=1; on the C branch gcd(P3, resultant_b(C,H))=1. This proves μ6≠0 everywhere (with the already explicit value 90 on the even branch). No (3,3) polynomial with both endpoints nonzero can have its first six moments vanish, and the bound six is attained. This complements the prior finite Gröbner certificate with a compact constructive classification.

[ESV Theorem 2](https://arxiv.org/abs/0908.2609) gives the extremal scheme length at (3,3) as Eulerian(5,2)=66 once the two adjacent cutoff cases (2,3),(3,2) hold, which follows from our independently reviewed [width-two result](https://github.com/eliottcassidy2000/proven-conjectures/commit/a932b80045181f0b0e8c3b2be50fd0b20f6021b7). The count of 66 distinct complex points therefore proves the extremal scheme is reduced, not merely a multiplicity count.

## 4. Dihedral orbit theorem

Let the order-six rotation act by R(z)→R(ζz); reciprocal reversal R(z)→z⁶R(1/z) generates D_6 of order twelve with this rotation. The a≠0 normalized rotation orbits correspond to the ten (x,b) points above. Reversal fixes x and sends b→−(1+x)/(x² b). Hence each of the four B-branch orbits is self-reciprocal up to rotation (b²x²=−(x+1)), while for each cubic root the two C roots are exchanged, because their product is −(x+1)/x² and they are distinct. Including the even pair, there are **12 rotation orbits and 8 dihedral orbits**. Four of the latter have size six from the quartic, three size twelve from the cubic, one size six from the even pair.

More precisely in the B branch put u=xb, so u²=−(x+1) and f=−1/x³. The reciprocal position of a has ratio e0/a=x/a²; the cube of that ratio equals x³ f=−1. Thus the reciprocal action on each free rotation orbit is a reflection shifted by an odd rotation index; every odd-indexed reflection fixes two points in that orbit, every even-indexed one fixes none. The even pair and cubic pairs do not contribute any reflection fixed points. Fixed-count table: identity 66, half-turn 6, other nonidentity rotations zero, odd reflections 8 each, even reflections zero. Burnside (66+6+3·8)/12=8 independently. This is a physical permutation action, not merely an equality of characters.

Three archive lenses: [deformed Eulerian number formula](https://github.com/eliottcassidy2000/math/commit/58b4b2f46cd558e454b6d052eb679f41d22e66e8) separates an Eulerian total from the additional invariants of its objects; [blue/black converse spine](https://github.com/eliottcassidy2000/math/commit/6fe3cc730ce8e331ed3212c5ea83d12aee66880b) asks which actual fixed representatives remain in a merged class; [three even-graph counts](https://github.com/eliottcassidy2000/math/commit/4d3ad2a191d85424c66cc0519e9b649f86a9a397) warns that identical counts alone are not an equivariant classification. The peer's [converse-merged metagraph census](https://github.com/eliottcassidy2000/each-problem/commit/76754726f5f63d30813bb870b305be59d1a41178) similarly prices literal fixed orbits rather than dividing a total by two. The ESV degree here is the scheme length, not a tournament Eulerian count.

## Replay

All displayed symbolic eliminations and gcd checks can be replayed with the following small exact Sage/SymPy-style computation. No numerical roots or bounded coefficient search is used. The prior archive already gave the (3,3) cutoff; the additional result is the explicit distinct-point and dihedral classification. No general claim for min(M,N)≥3 is made.

```python
import sympy as s
z,b,d,e,f,x=s.symbols('z b d e f x')
R=1+z+b*z**2+d*z**4+e*z**5+f*z**6
q=[s.Poly(R**k,z).coeff_monomial(z**(3*k)) for k in range(2,7)]
g=[s.factor(p.subs({d:-(1+x)*f/b,e:x*f})) for p in q]
ff=-b**3*(2+x*b)/((1+x)*(1+x-2*x*b))
v=s.factor(s.cancel(g[-1].subs(f,ff)))
print('mu6 fact=',v,flush=True)
A=6*b**4*x**4 - 10*b**3*x**4 + 5*b**3*x**3 - 3*b**3*x**2 + 3*b**2*x**4 - 26*b**2*x**3 - 34*b**2*x**2 - 17*b**2*x + 10*b*x**3 + 5*b*x**2 - 2*b*x + 3*b + 6*x**2 + 12*x + 6
B=b**2*x**2+x+1
C=b**2*x**2+2*b*x**2+12*b*x+8*b-x-1
P=9*x**4+82*x**3+123*x**2+54*x+13
Q=47*x**3+337*x**2+723*x+408
L=20*x**3-10*x**2+6*x
bn=3*x**3-38*x**2-46*x-17
br=bn/L
expr=s.cancel(v.subs(b,br))
num,den=s.fraction(expr)
print('quartic mu6 gcds',s.gcd(P,num),s.gcd(P,den),flush=True)
# use resultants modulo Q via remainders; numerator and denominator
for token,h in [('num',s.fraction(v)[0]),('den',s.fraction(v)[1]),('discriminant',s.discriminant(C,b))]:
 if h.has(b):
  h=s.rem(h,C,b)
  hn,hd=s.fraction(s.cancel(h))
  val=s.resultant(C,hn,b)
 else: val=h
 print('cubic gcd',token,s.gcd(Q,val),flush=True)
print('simple/disjoint',s.gcd(P,s.diff(P,x)),s.gcd(Q,s.diff(Q,x)),s.gcd(P,Q))
print('quartic b denominators,excluded', [s.gcd(P,s.fraction(s.cancel(w))[0]) for w in [L,br,2+x*br,1+x-2*x*br,x*(x+1)*(x+5)]])
print('cubic excluded',[s.gcd(Q,s.resultant(C,g,b)) for g in [b,2+x*b,1+x-2*x*b]])
print('cubic&quartic excluded',s.gcd(Q,s.resultant(B,C,b)))
# even branch
bb=s.symbols('B');Re=1+bb*z**2-z**4/bb+z**6
F=s.Poly(s.expand(Re**6),z).coeff_monomial(z**18)
print('even mu6',s.rem(s.fraction(s.cancel(F))[0],bb**6-3*bb**3-1,bb),s.gcd(s.fraction(s.cancel(F))[0],bb**6-3*bb**3-1))
# exceptional a=0 solve directly and b=0

```
