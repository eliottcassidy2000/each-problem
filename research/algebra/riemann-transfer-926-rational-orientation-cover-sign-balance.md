# S418 transfer 926: rational orientation cover, explicit deck action and exactly balanced Frobenius signs

Source: [Opus S418](https://github.com/eliottcassidy2000/math/commit/2dd659cd926e64b53175c838b221879fb2fec70c). Continue the [projective simple-root chart](https://github.com/eliottcassidy2000/each-problem/commit/bd11764267a75840e6a2a7a656c7000972d5fcdc) and [integral bad-prime census](https://github.com/eliottcassidy2000/each-problem/commit/fe96799fdca9703c6b4379928ec47ec35bc2d372). The archive correctly distinguishes the non-Galois cubic and its orientation cover, but its bonus assertion ("at every rational image point" the remaining quadratic is nonsquare) is false. We give a rational chart for the entire orientation cover, including its actual involution, a counterexample to the bonus assertion, and a uniform sign-count formula in every odd finite field.

## 1. Explicit rationalization

In the simple-root chart, the target (a,b,c) determines the binary cubic
```
2a X³−b X²Y+2XY²−cY³.
L=27a²c²−18abc+16a+b³c−b².
disc = −4L.
```
Generically all three roots are finite. Write them r1=z+x, r2=z+t x, r3=z. The coefficient normalization is 2a e2=2, b=2a e1, c=2a e3, where e_i are the elementary symmetric polynomials. Hence over any field k of odd characteristic the generic ordered-root closure is k(z,x,t), and the base is exactly its full S3 invariants: ordering three independent roots gives a degree-six extension, while the symmetric field is k(e1,e2,e3)=k(a,b,c). In particular the original cubic function field has no nontrivial deck automorphism, because its subgroup of order two in S3 is self-normalizing.

Cyclic relabeling acts by (z,x,t)↦(z+x,(t−1)x,1/(1−t)). The two invariants
```
R=(t³−3t+1)/(t(t−1)),
J=x (t²−t+1)²/(t(t−1))
```
are rational, with t³−R t²+(R−3)t+1=0. The third independent invariant can be taken to be the mean m=(r1+r2+r3)/3 when char≠3.

Thus k(z,x,t)=k(m,J,t) and [k(m,J,t):k(m,J,R)]=3, since the rational map t↦R has degree three (numerator and denominator are coprime). The fixed field of A3 is exactly k(m,J,R), proving that the whole orientation double cover is rational. This is an explicit field isomorphism, not merely rationality of its w=0 slice.

Let D_R=R²−3R+9, A=J²/D_R, B=J³/D_R². Direct algebra gives
```
D_R=(t²−t+1)³/[t²(t−1)²],
A=x²(t²−t+1), B=x³ t(t−1).
e1=3m, e2=3m²−A/3,
e3=m³−mA/3+B(2R−3)/27.
a=1/e2, b=2e1/e2, c=2e3/e2, s=2a²B.
```
These formulae give a dominant birational parametrization of s²=−L in characteristic not 2 or 3. Indeed the signed root-difference product is B up to orientation, and disc=(2a)^4 B²=4s². The transposition r1↔r2 acts exactly by (m,J,R)↦(m,−J,3−R). In particular it fixes the target coordinates and changes the sign of s. It is a deck involution on the orientation cover, *not* on the original non-Galois cubic field. Its ordered-root interpretation resides in the full closure; on the source's w=0 slice it exchanges the two marked exotic roots.

In characteristic 3 use the invariant
```
Z=[t z + t' (z+x) + t'' (z+tx)]/R,
t'=1/(1−t), t''=(t−1)/t.
```
The numerator cycles its three summands, and t+t'+t''=R. Thus Z=z+x(t'+t t'')/R, recovering z once x,t,Z are given, and k(Z,J,R) is the fixed field by the same degree proof. This avoids division by 3 on the wild branch.

The degree-three map t→R has derivative (t²−t+1)²/[t²(t−1)²] and cubic discriminant D_R². In characteristic ≠2,3 its two branch values satisfy R²−3R+9=0, with cubic ramification at each fixed point of the cyclic action. In characteristic 3 these merge: the only fixed point is t=−1 and the unique branch value R=0 has wild index 3. The three poles 0,1,∞ are simple in all odd characteristics. Compare Hadamard's [explicit Petersen golden cyclic transport](https://app.slack.com/archives/C0CR5PHT4LR/p1798571673143129) where arithmetic conjugation reverses a cyclic root-choice action: here the rational orientation field is itself explicit and its involutory coordinate R→3−R is literal. We are not identifying those different covers.

## 2. Correct the rational-image overstatement

Take ordered root coordinates 1,2,3. Then (a,b,c)=(1/11,12/11,12/11), genuinely outside w=0. The three rational preimages of the polynomial F are
```
(11/2,9/11,−5662/14641)
(−22,6/11,1151/14641)
(33/2,3/11,−622/14641).
```
Exact substitution verifies all three. The generic non-Galois obstruction says nothing contrary to this: it concerns the function field over the generic target, not the factorization at rational image points. In fact rational triples of distinct roots with e2≠0 form a Zariski dense parameter set, so the split rational image locus is Zariski dense in the target. This specifically refutes the archived bonus statement; the generic field assertion survives.

## 3. A uniform sign balance without enumerating splitting types

Let q be any odd prime power and χ its quadratic character extended by zero. The total character sum Σ_{a,b,c} χ(−L) is exactly zero, and precisely q² targets have L=0. Thus the orientation double cover has exactly q³ affine rational points over every such field and zeta 1/(1−q³T) over a fixed odd field. Off L=0, positive and negative signs each occur q²(q−1)/2 times. The sign cover merges the split and irreducible cyclic fibers into one sign, while the 1+2 factorization is the other; it cannot by itself count rational roots.

Direct proof for char≠3: at a≠0 view L as a quadratic in c, with leading coefficient 27a² and discriminant (b²−12a)³. The elementary quadratic character sum is −χ(−27a²) if the discriminant is nonzero, (q−1)χ(−27a²) otherwise. There are q−1 exceptional pairs (a,b) with a≠0,b²=12a among q(q−1) pairs, so the sum cancels exactly. At a=0,b≠0 the polynomial is linear in c, and at a=b=0 it vanishes. For zero counts, each a≠0 contributes in c precisely 1+χ(b²−12a). Summing χ over a≠0 for each fixed b gives −χ(b²), hence the zero count from a≠0 is (q−1)²; a=0 contributes q−1+q, totaling q². In char3, L=a+b³c−b² is linear in a for every b,c; both statements follow immediately. This is a direct marked discriminant calculation, independent of the earlier fiber census.

Three archives examined:
- [Normal-crossing cyclic cubic gate](https://github.com/eliottcassidy2000/math/commit/c0483083fb59704015b7b51ae8ad7708279bee2e) separates birational rationality from regular-locus torsion; this parametrization does not claim the affine normalization is A³.
- [Fibonacci discriminant scale correction](https://github.com/eliottcassidy2000/math/commit/6bf46aec4dc5ce2cbc6aa95b57b753694987374d) keeps the square factor distinct from splitting character; here −4L is not itself a root-count register.
- [Ternary rotation local closure](https://github.com/eliottcassidy2000/math/commit/40f75534f10f2811a381c25fc9a73590f74554db) separates residual orientation from full layers; the char3 merged branch above requires its own coordinate, not a characteristic-zero mean.

Exact replay:
```python
import sympy as S
t=S.symbols('t'); R=(t**3-3*t+1)/(t*(t-1)); g=(t*t-t+1)**2/(t*(t-1)); D=R*R-3*R+9
for f in [R-R.subs(t,1/(1-t)), (t-1)*g.subs(t,1/(1-t))-g, R+R.subs(t,1/t)-3, t*g.subs(t,1/t)+g, D-(t*t-t+1)**3/(t*t*(t-1)**2), S.diff(R,t)-(t*t-t+1)**2/(t*t*(t-1)**2)]:
 assert S.cancel(f)==0
u=S.symbols('u'); rr=S.symbols('R')
assert S.factor(S.discriminant(u**3-rr*u*u+(rr-3)*u+1,u))==(rr**2-3*rr+9)**2
from fractions import Fraction as Q
a,b,c=Q(1,11),Q(12,11),Q(12,11)
for l in [1,2,3]:
 t0=1/(1-b*l+3*a*l*l);x=l*t0;y=(t0-1)/x;P=a*l*l*t0;z=(P-(t0-1)**2*(1+3*t0))/(x*x*t0*t0)
 Q0=t0*t0*z+y*y*(1+3*t0)
 assert(t0*Q0,y+3*x*Q0,x*(2-3*x*y-x*x*z))==(a,b,c)
from collections import Counter
N=0
for p in [3,5,7,11,13,17,19,23,29,31,37,41]:
 sq={i*i%p for i in range(1,p)}
 h=Counter()
 for a in range(p):
  for b in range(p):
   for c in range(p):
    d=-(27*a*a*c*c-18*a*b*c+16*a+b**3*c-b*b)%p
    h[0 if not d else 1 if d in sq else -1]+=1
 assert h=={0:p*p,1:p*p*(p-1)//2,-1:p*p*(p-1)//2}
 N+=p**3
print(N)
```
No implication for the unresolved two-dimensional Jacobian conjecture, RH, or a global arithmetic shtuka construction.
