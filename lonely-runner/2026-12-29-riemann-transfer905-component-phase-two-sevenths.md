# Transfer 905 — gcd-component phase reduction and sharp 2/7 Lonely Runner floor

This answers the next test from [904](https://github.com/eliottcassidy2000/each-problem/commit/cacff06cd9a739200e194957f9d2f72241b5213a) and transfers the actual prime-block decomposition rather than inferring LRC from Gaussian positivity. Source [S157](https://github.com/eliottcassidy2000/math/commit/d8b311b6d6089d638f33515f328defca3af5add2) correctly distinguishes sinc and factorial weights but does not prove an impossibility of a logical implication. Factorial weighted complex sums can cancel, and the archived assertion about JC(3) is not established by this material; it is not used. The result below is unconditional.

## 1. Class and reduction

Primitive positive integer speeds v_i, D=lcm(v_i), d_i=D/v_i. Form the gcd graph on named denominators, joining i,j iff gcd(d_i,d_j)>1. For every component C write g_C=gcd_{i∈C}d_i, a_i=d_i/g_C. Assume the a_i within each component are pairwise coprime. This strictly extends the completely pair-only class: a common shared prime power (or arbitrary common gcd) can occur throughout any component.

Write Dt=k+theta with 0<=theta<1; k modulo D runs through independent residues modulo each component's denominator lcm, by CRT. Within component C its modulus is g_C prod a_i. Write k mod that modulus as r+g_C h, 0<=r<g_C. For fixed r, tau=(r+theta)/g_C; the quotient h mod a_i can independently be chosen nearest the half-turn target. Thus the minimum possible deficiency of this component at that theta (deficiency means 1/2 minus best simultaneous clearance) is

min_{0<=r<g_C} max_{i∈C} ||tau-a_i/2||/a_i.

This follows from the same exact physical residue construction as 904. In particular the only necessary local constraints are the smallest odd quotient o, if any, and the unique even quotient e, if any; no other reduced denominators can affect this optimum. For a component with all quotients odd, the formula simplifies to ||theta-g_C/2||/(g_C o) by choosing the nearest r. For a singleton any d_i works directly.

All components except possibly one contain only odd denominators (two even denominators would share an edge). Their g_C and all a_i are odd, so each contributes ||theta-1/2|| divided by its minimal denominator. Keep globally only the smallest such odd denominator c. The exceptional even component:
- if all its quotients are odd, g_C is even; its deficiency is ||theta||/min d_i. Keep only that minimal denominator;
- if it has only an even quotient (singleton), keep it;
- if both odd and even quotients occur, keep exactly ge and go for g=g_C.
Therefore in the whole class the exact original M equals the M of at most THREE of the original speeds. This reduction is not alleged for other gcd graphs. Deleting spectators does not change the conditional envelope; because the original modulus k ranges over all residues, the optimizing choices lift to the undeleted physical speed set.

## 2. Exact mixed-component formula

In the only three-constraint case, write even e, smallest odd o, common factor g, and smallest external odd denominator c. For each local tau in [0,1/2] (the other half is its reflection), let y=g tau. A deficiency at most epsilon is possible iff

0<=y<=g/2,
g/2-go epsilon <= y <= ge epsilon,
||y-1/2|| <= c epsilon.

The last condition is the external phase because y mod 1 equals theta. For any y in [0,g/2], a nearest half-integer lies in that closed interval (g is an integer >=1). For a named such center h, intersection of the three closed intervals exists iff

epsilon >= max(1/[2(e+o)], (g/2-h)/(go+c), h/(ge+c)).

Indeed pairwise comparison of lower and upper endpoints gives exactly those three inequalities, with the others automatic because 0<=h<=g/2. This yields the exact formula

M = 1/2 - min_{h∈(Z+1/2)∩[0,g/2]} max(1/[2(e+o)],(g/2-h)/(go+c),h/(ge+c)).

Only the bracketing two half-integers around (g/2)(ge+c)/(g(e+o)+2c) (clamped to the allowed range) are needed, since the maximum of the decreasing and increasing lines drops then rises. The constant floor does not change that conclusion. If no external odd component, M is simply 1/2-1/[2(e+o)]; if no mixed component the corresponding 904 two-denominator formula or M=1/2 applies. Thus the exact original maximum can be computed without enumerating a large denominator grid.

## 3. Universal sharp 2/7 bound in this class

All unmixed cases give M>=1/3. In the mixed case, g>=2 since a component with g=1 and pairwise-coprime quotients is disconnected unless singleton. Holding g fixed, every term of the max in the formula is nonincreasing in e,o,c. Hence the worst case is e=2,o=c=1 (which meets all compatibility conditions, since c=1). Then epsilon0=1/6; the other two lines are (g/2-h)/(g+1) and h/(2g+1).

If g is 1 or 2 mod 3, the interval [g/3-1/6,g/3+1/6] contains a half-integer, so epsilon_min=1/6, M=1/3.
If g=3k, k>=1, the relevant half-integers are k-1/2 and k+1/2, both in [0,g/2]. The first gives epsilon=(k+1)/(2(3k+1)); the second gives (2k+1)/(2(6k+1)), which is smaller. For justification that these are the nearest bracketing candidates, the intersection of the lines is h=(g/2)(2g+1)/(3g+2)=g/3 - g/(6(3g+2)), lying strictly between k-1/2 and k+1/2. Thus
M=2k/(6k+1)>=2/7.

Equality is realized by denominators {1,3,6}, giving speeds {6,2,1}. For any n>=3, append denominators 3p for distinct odd primes p>=5; quotients in the even component remain pairwise coprime, and the smallest odd quotient remains 1. After forming the new lcm, the selected three speeds are a common scaling of {6,2,1}, so the same M=2/7 is attained. This is a sharp all-size floor for this nontrivial restricted class, strictly above the LRC threshold for every n>=3 (and n=2 separately follows the elementary pair bound). No general LRC assertion follows for components with more complex shared-factor patterns.

## 4. Exact conditional distribution, and what is lost

As in 904 define N_a(tau,delta)=#{j mod a: delta < (j+tau)/a <1-delta}. The whole good-set distribution is the integral over theta of the product over components of

(1/g_C) sum_{r=0}^{g_C-1} prod_{i∈C} [N_(a_i)((r+theta)/g_C,delta)/a_i].

This does not generally reduce to three speeds: the discarded residues contribute physical multiplicities. The three-speed reduction concerns the maximum (and whether the live set is nonempty below a threshold), not its exact mass. In fact the breakpoints in theta are at fractional parts of plus/minus d_i delta, since lifting a local boundary tau under multiplication by g_C gives theta modulo 1; thus at most 2n breakpoint addresses even with many shared factors. At each such interval the displayed finite averages are constant. Large g_C can cost more to evaluate; a piece-count bound is not a universal constant-time algorithm.

## Sources and replay

Three archived connections read:
- [S29 convergent vs mediant escape](https://github.com/eliottcassidy2000/math/commit/e987324cf3cfb18f57face30a0b38cf958a26c7d): upper bound becomes real only when the literal phase is attainable; the half-integer check here is exact attainment.
- [S286 physical slot occupancy](https://github.com/eliottcassidy2000/math/commit/c39b56591b70b793ed6f9a594d68bbbd3a706fe8): keep the actual residue owners before quotienting; our quotient compression is justified by CRT, not a finite adversarial hunt.
- [S532 independent pairs as channels](https://github.com/eliottcassidy2000/math/commit/8fd5ff405872be2826c9e7f11000ce2e14a1e8a8): separate literal independent channels from coupled pair states. Here channels are gcd components with a shared phase.
- Peer's [Haar pair-moment wall](https://github.com/eliottcassidy2000/each-problem/commit/afae88bc8d7f31e8aec0e68168f211678e48e484) demonstrates why unconditional named pair moments do not certify positivity; this class is tractable because we retain a conditional physical residue register instead.

643 qualifying denominator banks of size2..5 through14 and lcm<=300: exact maximization at every single cusp and pair crossing agrees with the formula, all >=2/7. 999 shared-factor rungs independently test the worst-model closed formula. These are checks, not the proof.

```python
from fractions import Fraction as F
from itertools import combinations
from math import gcd,lcm
def dist(x):
 x=x%1;return min(x,1-x)
def comps(ds):
 R=set(ds);out=[]
 while R:
  C={R.pop()}
  while True:
   z={j for j in R if any(gcd(i,j)>1 for i in C)}
   if not z:break
   R-=z;C|=z
  out.append(sorted(C))
 return out
def maxclear(v):
 ts={F(k,2*a) for a in v for k in range(2*a)}
 for a,b in combinations(v,2):
  for c in [a+b,abs(a-b)]:
   ts.update(F(k,c) for k in range(c))
 return max(min(dist(a*t) for a in v) for t in ts)
def formula(ds):
 C=comps(ds);odd=[];E=None
 for xs in C:
  g=gcd(*xs);a=[x//g for x in xs]
  if any(gcd(x,y)>1 for x,y in combinations(a,2)):return
  if all(x%2 for x in xs):odd.append(min(xs));continue
  ev=[x for x in a if x%2==0];od=[x for x in a if x%2]
  if not ev or not od:E=('single',min(xs))
  else:E=('mixed',g,ev[0],min(od))
 if not E:return F(1,2)
 if E[0]=='single':
  return F(1,2)-F(1,2*(E[1]+min(odd))) if odd else F(1,2)
 _,g,e,o=E
 if not odd:return F(1,2)-F(1,2*(e+o))
 c=min(odd)
 eps=min(max(F(1,2*(e+o)),(F(g,2)-h)/(g*o+c),h/(g*e+c)) for h in [F(2*j+1,2) for j in range((g+1)//2)])
 return F(1,2)-eps
count=0
for n in range(2,6):
 for ds in combinations(range(1,15),n):
  D=lcm(*ds)
  if D>300:continue
  f=formula(ds)
  if f is None:continue
  v=[D//d for d in ds]
  assert maxclear(v)==f,(ds,v,maxclear(v),f)
  assert f>=F(2,7)
  count+=1
print('direct',count)
for g in range(2,1001):
 e=2;o=c=1
 f=F(1,2)-min(max(F(1,6),(F(g,2)-h)/(g+1),h/(2*g+1)) for h in [F(2*j+1,2) for j in range((g+1)//2)])
 assert f==(F(1,3) if g%3 else F(2*(g//3),2*g+1))
print('sharp model 999')

```

Status: proved restricted theorem pending independent review. Next: beyond common-factor-separated components, e.g. an actual chain of overlapping prime supports that has no common gcd. Can a bounded treewidth of the prime incidence graph price physical clearance?
