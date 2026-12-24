# Affine-slope clearance admits an exact finite compiler and eventual rational residue law
Rotation 207/5047, index 3771, codex 2026-07-14 S2.
Source [HYP-6815 and the four-far cone](https://github.com/eliottcassidy2000/math/commit/de81e989cea2bfe4ea9deebdff1824ed7350736c), which distinguishes fixed-core dilation from global scaling and asks for a finite-jet read of cA+R. Earlier transfer 195/S270 concerned translated templates; the construction below handles arbitrary fixed integral slope/offset pairs, including fixed core rows, and returns the full exact maximum (not just positive measure). It does not compactify arbitrary non-affine rays or prove the whole four-far chart.

## Theorem: integer winding projection
Fix a finite bank S of nonzero integer pairs (a_i,b_i). For positive integer c set speeds v_i(c)=a_i c+b_i; absolute signs do not affect clearance. Set
Phi(u,t)=min_i ||a_i u+b_i t||,  M_inf=max over the two-torus Phi,
M(c)=max_t Phi({ct},t).

On the cube 0<=u,t<=1, 0<=lambda<=1/2, for each finite integer vector K define the rational polytope P_K by
k_i+lambda <= a_i u+b_i t <= k_i+1-lambda.
Only finitely many k_i can occur: the form has bounded range on the square. The union of these polytopes is the hypograph of Phi. Restrict to polytopes with positive maximal height (a zero maximum is harmless). They are full-dimensional: from any positive-height point, reduce lambda and perturb slightly into the square's interior, maintaining all strict inequalities. Each vertex therefore occurs at three independent bounding planes. Enumeration by triples of bounding planes, followed by the exact inequalities, is complete. At lambda=0 and a form equal to an integer both adjacent K are kept.

On each P_K apply the affine projection (u,t,lambda)->(x,lambda)=(ct-u,lambda). Its image is the convex hull of the projected vertices. The physical slice is precisely x∈Z. Let H be the maximal lambda in this image; let lo and hi be the smallest and largest x on the top face at H. If the interval [lo,hi] contains an integer, the slice reaches H. Otherwise it is enough to check the two integer windings floor(lo) and ceil(hi), discarding infeasible ones. Indeed the upper envelope of any convex polygon is concave in x, and hence nondecreasing to its top interval and nonincreasing after it. For a chosen integer j, its height is found exactly from projected vertices with x=j and linear interpolants between pairs of vertices straddling j: these segments are inside the polygon, and one of its edges or vertices realizes the top of the vertical slice. The maximum over all K gives M(c). No scanning of all windings up to O(c) is necessary. This is independent of the separate divisor-covering predicate, which remains a residue label on the physical family.

## Effective eventual residue law
For all c>=1,
M_inf - B/(2c) <= M(c) <= M_inf,  B=max_i |b_i|.
Proof: at a torus maximizer (u*,t*), hold u* fixed and select the nearest t on the circle satisfying ct=u* mod1. Distance at most 1/(2c); the forms and distance-to-integer function are Lipschitz with constants |b_i|. This includes pure dilation and is not a density assertion for arbitrary high-dimensional shapes.

As c grows, every cell with top height strictly below M_inf can be discarded once B/(2c) is smaller than the positive gap to the next lower cell top. Thereafter only global maximizing cells enter the integer-winding search. Let P be the lcm of denominators of t-coordinates of their top vertices. For fixed c mod P, each top-vertex projected coordinate x(c)=ct-u has fixed fractional part. Its floor/ceiling are affine rational functions of c on that residue class. Every comparison between projected vertices and these integer candidates stabilizes after finitely many c (affine expressions). Thus the top endpoints and the integer feasibility predicates become constant in form, using only the top vertex's fractional phase.

For any remaining straddling pair, interpolation gives a linear-fractional function f(c)=(A c+B')/(D c+E), with rational coefficients, since all vertex heights are constant and all projected x and candidate integers are affine. A projected vertex itself is a constant candidate. Among the finite list of candidates, all pairwise comparisons eventually stabilize: after positive-denominator orientation they reduce to a quadratic polynomial sign. An explicit cutoff follows by the elementary Cauchy bound 1+max |nonleading coefficient/leading coefficient| on roots, rounded strictly upward, in addition to the cell pruning cutoff. No unproved equidistribution or limiting numerical comparison is used. Therefore on every residue class mod P there is an exact eventual formula
M(c)=M_inf  or  M(c)= M_inf - K_r/(c+E_r),  K_r>0 rational, E_r rational.
The limit must be M_inf by the previous bound; nonconstant winning candidates then have positive denominator slope and the displayed normalized form. The entire unknown infinite family on each fixed affine ray is reduced to finitely many scales plus P explicit rational formulas. The period P is sufficient, not claimed minimal. A finite global atlas of such rays is not established.

## Seven exact canaries
For six smaller banks the direct cusp enumeration over sum/difference/double denominators independently confirms 240 exact values, while the symbolic residue compiler confirms 57 tail values. Examples:
- (1,0),(1,1),(1,2): M_inf=1/2, P=1, certified c>=5, M(c)=1/2 - 1/[2(c+1)].
- (1,0),(2,1),(3,-1): M_inf=3/7, P=7, cutoff 46. In r=0,...,6 order the (K,E) bank is (1/7,1/3),(1/14,-1/4), constant,(2/21,1/3),(3/28,-1/4),(1/28,-1/4),(1/21,1/3).
- (0,1),(1,0),(1,1),(2,-1): M_inf=1/3,P=3,cutoff12; residue 0 has (1/3,0), 1 constant, 2 (1/3,2).
- (1,2),(2,-1),(3,0),(2,3): M_inf=1/2,P=2,cutoff22; even (1,1/2), odd constant.

Most importantly the actual 13-speed four-far ray S(c)={1,...,9}∪{c,2c,3c,4c}, c>=15 has 168 positive-height polytopes and 1008 vertex incidences. It is covering for every positive multiple c of 15015=3·5·7·11·13 (10|2c,11|c,12|4c,13|c,14|2c, and core covers 2..9). The exact compiler gives P=10 and c>=496:
M(c)=1/10 - 1/[10(c+1)] if c=0 mod10;
M(c)=1/10 - 1/[10(2c+1)] if c=5 mod10;
M(c)=1/10 otherwise.
The torus maximum 1/10 is just the product of the fixed core and far AP maxima in independent u,t; the two deficits describe the physical slice failure of its cusp. The certified covering ray is therefore strictly above 1/14 at every such scale, despite its mutable metric fiber. This is one explicit infinite family, not the 2002-core f=4 exhaustion. The compiler reproduces all 56 direct values c=15..70 and 30 tail values. Total 296 direct peak checks, 87 independent tail projection checks. The tail cutoff is rigorous by exact sign bounds, not inferred from the checks.

## Connections
- [Gap/OCR achievable polytope](https://github.com/eliottcassidy2000/math/commit/223a79e08677127a0e9d774a9fa4b520699a5a88): distinguish a convex relaxation from its actual integer image. Here each individual K polytope is genuinely convex and the marked integer winding must survive; taking one convex hull over all K would be invalid.
- [Crystallographic cut-and-project](https://github.com/eliottcassidy2000/math/commit/8c85fbb5ab16a90872e2fb9cb498fa6a8af92ec4): cut-and-project is literal here, but the physical slope fiber is two-dimensional and no cyclotomic embedding assertion is needed.
- [Two-point Chebyshev equioscillation](https://github.com/eliottcassidy2000/math/commit/fb497bced0ae752ad7a7ae8aeffc8f2bc961e24a): a global min envelope is not convex; we use local convexity after retaining floor labels. Multiple binding speeds remain allowed.
- [Farey rank-step slack](https://github.com/eliottcassidy2000/abstract-structures/blob/main/cyclic-clocks/farey-rank-slack-and-tight-twin-seam-euclid.md), [10/11 covariance rounding transition](https://github.com/eliottcassidy2000/numerology/blob/main/10/20261223-circle-rounding-10-11-symmetry-vs-seven-clock.md), [positive rational probes / bounded prefix](https://github.com/eliottcassidy2000/translations/blob/main/cards/positive-rational-probe-bank-to-bounded-prefix-convolution.md): exact rational cutoffs require retaining the relevant signed ordering and comparing expressions, instead of guessing smoothness. The numerical 10 refers here to the core cusp denominator, not the covariance cutoff.
- Peer [signed gcd defect](https://github.com/eliottcassidy2000/each-problem/commit/5233181c7a070b0fa3cb6c51b2383c49f2afac90): the equality graph quotient preserves feasibility only after holonomy is tested. Our projection analogously preserves clearance only after the winding integer is tested; thanks for the exact signed refinement of S11.

## Replay
Two Python files, standard library only. Save the first as codex_s2_polytope.py, second as codex_s2_eventual.py. The first tests direct exact rational cusp enumeration (pair sums/differences and double speeds, sufficient because the maximum of finitely many triangular waves lies at a kink or an opposite-slope meeting). The second derives residue formulas with exact sign cutoffs and verifies them against the first evaluator.

```python
from fractions import Fraction as F
from itertools import combinations,product
from math import floor,ceil,lcm
from collections import defaultdict

def det(A):
 a,b,c=A
 return a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0])
def solve(H):
 A=[x[:3] for x in H];B=[x[3] for x in H];D=det(A)
 if not D:return None
 return tuple(F(det([tuple(B[i] if j==k else A[i][j] for j in range(3)) for i in range(3)]),D) for k in range(3))
def dist(x):return min(x%1,-x%1)
def cells(S):
 H={(1,0,0,0),(1,0,0,1),(0,1,0,0),(0,1,0,1),(0,0,1,0),(0,0,2,1)}
 for a,b in S:
  lo=min(0,a)+min(0,b);hi=max(0,a)+max(0,b)
  for k in range(lo,hi+1):
   H.add((a,b,-1,k));H.add((a,b,1,k+1))
 V=defaultdict(set);points=set()
 for H3 in combinations(H,3):
  p=solve(H3)
  if p is None or p in points:continue
  u,t,h=p
  if not (0<=u<=1 and 0<=t<=1 and 0<=h<=F(1,2)):continue
  vals=[a*u+b*t for a,b in S]
  if any(dist(x)<h for x in vals):continue
  points.add(p)
  for K in product(*[(int(x)-1,int(x)) if x.denominator==1 else (floor(x),) for x in vals]):
   V[K].add(p)
 return [v for v in V.values() if max(p[2] for p in v)>0]
def projected_max(V,c):
 P=[(c*t-u,h) for u,t,h in V];H=max(h for x,h in P)
 lo=min(x for x,h in P if h==H);hi=max(x for x,h in P if h==H)
 if ceil(lo)<=floor(hi):return H
 best=F(0)
 for j in {floor(lo),ceil(hi)}:
  for x,h in P:
   if x==j:best=max(best,h)
  for (x,h),(y,k) in combinations(P,2):
   if x!=y and min(x,y)<=j<=max(x,y):
    best=max(best,h+(k-h)*(j-x)/(y-x))
 return best
def exact(S,c):
 speeds=[abs(a*c+b) for a,b in S]
 if not all(speeds):return F(0)
 D={2*a for a in speeds}|{a+b for a,b in combinations(speeds,2)}|{abs(a-b) for a,b in combinations(speeds,2) if a!=b}
 return max(F(min(min(a*k%d,-a*k%d) for a in speeds),d) for d in D for k in range(d//2+1))
def stats(S,V):
 top=max(p[2] for v in V for p in v)
 P=lcm(*(t.denominator for v in V for u,t,h in v if h==max(p[2] for p in v)))
 return len(V),sum(map(len,V)),top,P
if __name__=='__main__':
 cases=[((1,0),(1,1),(1,2)),((1,0),(2,1),(3,-1)),((0,1),(1,0),(1,1),(2,-1)),((1,2),(2,-1),(3,0),(2,3)),((1,0),(2,0),(3,1),(4,-1)),((0,1),(0,2),(1,0),(2,1),(3,-2))]
 for S in cases:
  V=cells(S)
  print(S,stats(S,V),flush=True)
  for c in range(3,43):
   a=max(projected_max(v,c) for v in V);b=exact(S,c);assert a==b,(S,c,a,b)
  print('checks 40',flush=True)

```

```python
from codex_s2_polytope import *
from collections import defaultdict
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def add(a,b):return tuple(x+y for x,y in zip(a,b))
def scale(a,x):return tuple(z*x for z in a)
def mul(a,b):return (a[0]*b[0],a[0]*b[1]+a[1]*b[0],a[1]*b[1])
class Tail:
 def __init__(self):self.cut=3
 def sign(self,p):
  p=list(p)
  while p and not p[0]:p.pop(0)
  if not p:return 0
  if len(p)>1:
   # Cauchy bound, every root has modulus <= 1+max |coefficient/lead|
   self.cut=max(self.cut,floor(1+max(abs(x/p[0]) for x in p[1:]))+1)
  return 1 if p[0]>0 else -1
 def ge(self,a,b):return self.sign(sub(a,b))>=0
 def best(self,A,B):
  return A if self.sign(sub(mul(A[0],B[1]),mul(B[0],A[1])))>=0 else B
def constants(h):return ((F(0),h),(F(0),F(1)))
def cell_tail(V,r,C):
 P=[((t,-u),h) for u,t,h in V]
 H=max(h for x,h in P)
 top=sorted(x for x,h in P if h==H);lo,hi=top[0],top[-1]
 for x in top:C.ge(x,lo);C.ge(hi,x)
 flo=(lo[0],lo[1]-((lo[0]*r+lo[1])%1))
 cei=(hi[0],hi[1]+(-(hi[0]*r+hi[1])%1))
 lceil=(lo[0],lo[1]+(-(lo[0]*r+lo[1])%1))
 hfloor=(hi[0],hi[1]-((hi[0]*r+hi[1])%1))
 if C.ge(hfloor,lceil):return constants(H)
 best=constants(F(0))
 for j in [flo,cei]:
  for x,h in P:
   if x==j:best=C.best(best,constants(h))
  for (x,h),(y,k) in combinations(P,2):
   if x==y:continue
   if not C.ge(y,x):x,y,h,k=y,x,k,h
   if C.ge(j,x) and C.ge(y,j):
    den=sub(y,x);num=add(scale(den,h),scale(sub(j,x),k-h))
    best=C.best(best,(num,den))
 return best
def evaluate(pair,c):
 (a,b),(d,e)=pair
 return (a*c+b)/(d*c+e)
def norm(pair,M):
 (a,b),(d,e)=pair
 if a==d*M and b==e*M:return ('constant',M)
 assert d>0 and a==d*M,(pair,M)
 return (M,(e*M-b)/d,e/d)
def solve_tail(S,V):
 M=max(h for v in V for u,t,h in v);Mt=[max(h for u,t,h in v) for v in V]
 other=max((x for x in Mt if x<M),default=0)
 V=[v for v,m in zip(V,Mt) if m==M]
 P=lcm(*(t.denominator for v in V for u,t,h in v if h==M))
 C=Tail();C.cut=max(C.cut,floor(F(max(abs(b) for a,b in S),2)/(M-other))+1)
 bank={}
 for r in range(P):
  B=constants(F(0))
  for v in V:B=C.best(B,cell_tail(v,r,C))
  bank[r]=norm(B,M)
 return M,P,C.cut,bank
def ev(row,c):
 if row[0]=='constant':return row[1]
 M,K,B=row
 return M-K/(c+B)
if __name__=='__main__':
 cases=[((1,0),(1,1),(1,2)),((1,0),(2,1),(3,-1)),((0,1),(1,0),(1,1),(2,-1)),((1,2),(2,-1),(3,0),(2,3)),((1,0),(2,0),(3,1),(4,-1)),((0,1),(0,2),(1,0),(2,1),(3,-2))]
 for S in cases:
  V=cells(S);M,P,cut,bank=solve_tail(S,V);print(S,M,P,cut,bank,flush=True)
  for c in range(cut,cut+3*P):assert ev(bank[c%P],c)==max(projected_max(v,c) for v in V)
  print('tail verified on',3*P,'scales',flush=True)
 S=tuple((0,i) for i in range(1,10))+tuple((i,0) for i in range(1,5))
 V=cells(S);M,P,cut,bank=solve_tail(S,V)
 print('four-far chart',len(V),sum(map(len,V)),M,P,cut,bank)
 for c in range(15,71):assert max(projected_max(v,c) for v in V)==exact(S,c)
 for c in range(cut,cut+3*P):assert ev(bank[c%P],c)==max(projected_max(v,c) for v in V)
 print('verified 56 direct +30 tail')

```
