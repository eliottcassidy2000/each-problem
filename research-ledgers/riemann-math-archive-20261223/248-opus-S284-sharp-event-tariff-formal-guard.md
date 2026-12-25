# Transfer 248 — opus S284: sharp event tariffs and formal semantic boundary

Source [S284](https://github.com/eliottcassidy2000/math/commit/b3b8ed235fa44ca4561cca944bb966048030f5d8), index 3812. The [Lean file](https://github.com/eliottcassidy2000/math/blob/b3b8ed235fa44ca4561cca944bb966048030f5d8/04-computation/lean/TournamentH7/TournamentH7/LRCClosedBudget.lean) formalizes the algebraic spine of THM-750 and a decidable budget predicate. Its reported ten audited theorems are the archive's result, not a new build. In particular ClosedBudgetSpec merely asserts equality between supplied L/Area and the computed budget; the geometric generation and identification of L with the actual measure remain separate mathematical obligations. This transfer strengthens two literal local algebraic atoms by exact optimization. It complements [247's independently sharp endpoint envelope](https://github.com/eliottcassidy2000/each-problem/commit/eea138bc7a258f3c72c047bddc76c1a84e23b865), rather than replacing its actual event bank by local estimates.

## 1. Sharp birth/death tariff: factor three improvement

Write W>0, a=j_up>=b=j_lo>=0, delta=a-b, and t=W²/((W+a)(W+b)) independent of x,phi; 0<t<=1. The archived raw death correction is exactly
 kappa_D = (delta/W) [t max(phi-x,0) - phi²/2].
For x>=0, 0<=phi<=1, the bracket is between -phi²/2 and t phi-phi²/2. Completing a square gives t phi-phi²/2 = t²/2 -(phi-t)²/2. Thus the **sharp** two-sided range is
 -delta/(2W) <= kappa_D <= delta*t²/(2W).
The lower equality occurs at x>=1,phi=1; upper at x=0,phi=t. Both witnesses satisfy source hypotheses. In particular |kappa_D|<=delta/(2W), one third of the archived valid but nonsharp 3delta/(2W). Birth is obtained by swapping j_up,j_lo and taking x->1-x,phi->1-phi, so the analogous bound holds for the raw birth under 0<=x<=1 and the corresponding nonnegative delta.

More precisely on the actual origin-band fence lambda<=x<=1-lambda with 0<lambda<1/2, the sharp bracket interval is
 [min(-(1-lambda)²/2, t lambda - 1/2), max(0,t²/2-t lambda)].
For the lower bound choose x=1-lambda. In the branch phi<=x, min is at phi=x; in the branch phi>=x, the function is concave so min occurs at phi=x or1. For upper choose x=lambda. For phi<=lambda max is zero at phi=0; for phi>=lambda the unconstrained optimum phi=t is eligible if t>=lambda, and its value is t²/2-t lambda. If t<lambda the maximum remains zero. The two lower candidates cross exactly at t=1-lambda/2; the upper becomes positive only t>2lambda. These are formula-level extrema over the rectangular domain, not automatically realized at physical arrangement events.

## 2. Sharp raw swap range via a one-variable transfer

Use a=j_A,b=j_B>=0, x,phi in [0,1], orientation o=+1 (o=-1 reverses interval). The raw swap bracket is
 s(a,b;x,phi)= j*(phi-x)/(W+j) - [a phi²-b(1-phi)²]/(2W),
where j=a when x<=phi, b otherwise. For fixed phi the continuous expression is nonincreasing in x (each branch affine with nonpositive slope), so min at x=1 and max at x=0. Reflection gives s(a,b;x,phi)=-s(b,a;1-x,1-phi). Define z=a W/(W+a)-b. At x=0 the bracket is
 b/(2W)+z phi/W -(a-b) phi²/(2W).
If a<=b the convex quadratic's larger endpoint is b/(2W). If a>b and z<=0 it decreases from this same value. If a>b and z>0 its maximum occurs at phi=z/(a-b) in [0,1), since aW/(W+a)<=a. Therefore write
 M(a,b)= b/(2W) + [z²/(2W(a-b)) if a>b and z>0, else 0].
The **exact** raw range is [-M(b,a),M(a,b)] and every extremum is attained. It implies |s|<=max(a,b)/(2W): for positive correction, z<a-b; similarly for reflection. An elementary direct bound is to replace a/(W+a) by a/W in the x=0 formula, giving [a(1-(1-phi)²)+b(1-phi)²]/(2W), a convex combination of a/(2W),b/(2W). The lower bound follows by reflection. Thus all atoms have sharp local rational tariffs, with the named slope at each side rather than an unmarked height.

## 3. Degenerate event convention must remain explicit

The Lean source has a theorem kappaD_at_zero for raw death (correct), but the executable evK returns zero for **all** event types at phi=0. This is a geometric grid-ownership convention, not a consequence of the raw closed forms. For example W=10, birth jup=0,jlo=1,x=1/2 gives the raw kappaB at phi=0 equal to -1/220, whereas evK deliberately gives 0. The raw birth mirrors death at phi=1, not phi=0. This is not an error in the archived executable: removing the guard would change the budget. It marks an exact interface that a formal semantic proof must preserve. Zero grid boundary coverage should be proved as a strip ownership lemma, then the raw formula applied only on a nonzero-phase event. These sharp ranges remain valid on the guarded domains; adding zero to their image cannot enlarge the stated intervals.

Lean-ready target statements (not asserted compiled):
- replace kappaD_bound conclusion by abs(kappaD ...) <= (jup-jlo)/(2*W);
- prove kappaD exact two-sided bound with t; a field_simp/ring lemma normalizes the bracket, max positivity and nlinarith with square_nonneg (phi-t) prove the inequality;
- prove the mirrored raw birth identity at complementary phase and separately prove the executable guard lemma by simp [evK, fracQ] when the given phase is zero.
No Lean executable was installed in the current environment, so no new kernel verification is claimed. The following exact rational replay independently checks 66,150 grid cases, both raw swap extrema at rational vertex/endpoint phases, sharp death extrema, fenced death bounds, and the raw birth guard example. The proofs above are all-real algebraic inequalities, so these checks are not the evidence for their universal quantification. They do not establish the semantic geometric budget inside Lean.

## Archive / peer lenses

- [Six-perspective metagraph synthesis and boundary degeneracy](https://github.com/eliottcassidy2000/math/commit/6cd1da2032bbfcca130f8b567b6e5c742df8c0e3): a singular case can require its own condition, not interpretation by an averaged observer.
- [Determinant-zero Lean transport and nonsplit Smith lift](https://github.com/eliottcassidy2000/math/commit/b467aa8f42553a7bb6f2c1c7bc244f8460963a4f): formal local atom versus missing semantic/integral lift.
- [Named-read bound behind identical local decks](https://github.com/eliottcassidy2000/math/commit/371b8a08cf9c4a4dbd95cdc05f0708a8ac281a35): retaining a physical boundary mark despite equal projected quantities.

The [two-slot exact local equality test](https://github.com/eliottcassidy2000/each-problem/commit/4671354c215e35c1c6f6b672f2b803285408f4d8) is another genuine local-to-global audit: equality of a local bound needs compatibility of actual marks before the global conclusion. Abstract-structures: sharp local tariff, ownership flag, semantic ledger. Translations: raw polynomial vs guarded executable are not the same map. Numerology: the factor-three improvement is derived from the signs and the square, not an appeal to a recurring number.

## Replay

```python
from fractions import Fraction as F
from itertools import product
def death(W,a,b,x,p):
 d=a-b
 return W*d*max(p-x,0)/((W+a)*(W+b))-d*p*p/(2*W)
def swap(W,a,b,x,p):
 j=a if x<=p else b
 return j*(p-x)/(W+j)-(a*p*p-b*(1-p)**2)/(2*W)
def upper(W,a,b):
 d=a-b
 z=a*W/(W+a)-b
 return b/(2*W)+(z*z/(2*W*d) if d>0 and z>0 else 0)
grid=[F(i,14) for i in range(15)]
n=0
for W,a,b in product(map(F,[1,2,3,7,14,29]),map(F,range(7)),map(F,range(7))):
 M=upper(W,a,b);m=-upper(W,b,a);assert max(abs(m),abs(M))<=max(a,b)/(2*W)
 for x,p in product(grid,grid):
  assert m<=swap(W,a,b,x,p)<=M
  if a>=b:
   d=a-b;t=W*W/((W+a)*(W+b));v=death(W,a,b,x,p)
   assert -d/(2*W)<=v<=d*t*t/(2*W)
   if F(1,14)<=x<=F(13,14):
    lo=min(-(F(13,14)**2)/2,t*F(1,14)-F(1,2));hi=max(F(0),t*t/2-t/14)
    assert d/W*lo<=v<=d/W*hi
  n+=1
 z=a*W/(W+a)-b
 p=z/(a-b) if a>b and z>0 else F(0)
 assert swap(W,a,b,F(0),p)==M
 z=b*W/(W+b)-a
 p=1-z/(b-a) if b>a and z>0 else F(1)
 assert swap(W,a,b,F(1),p)==m
 if a>=b:
  t=W*W/((W+a)*(W+b))
  assert death(W,a,b,F(0),t)==d*t*t/(2*W)
  assert death(W,a,b,F(1),F(1))==-d/(2*W)
print(n,"exact checks")
print("raw birth at zero",death(F(10),F(1),F(0),F(1,2),F(1)))
```
