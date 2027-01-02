# AP13: every collision one Newton read short, for every replacement size r≥2

Complete the [two-swap audit](https://github.com/eliottcassidy2000/each-problem/commit/52f8c54c6d867fbd0023178d91286f26b0704e90) by a different bound. As in the [signed power-sum problem](https://github.com/eliottcassidy2000/each-problem/commit/a7d68417dec880ebe9ddd64c813264cd36453933), delete $r$ distinct members of $1,\ldots,13$ and add $r$ distinct integers above 13 with no upper cutoff. Retain signed changes of powers $1,\ldots,2r-1$.

**Computer-assisted theorem.** At $r=3$ there are just five colliding pairs. At every $r\ge4$ there are none. In particular at $r=3$ the first threshold for which strict clearance is ambiguous is **1/9**, not closer to $1/14$ than the two-swap threshold $2/23$. It takes six reads to preserve all maxima or all strict-safe masses at $1/14$ on the three-swap family.

Each entry below is (remove → add; maximum), with the two rows in each line indistinguishable by their first five signed power sums.

| First row | Second row |
|---|---|
|2,3,13 → 18,23,27; 2/15|1,5,10 → 15,25,26; 1/8|
|2,4,12 → 24,26,32; 3/19|1,7,9 → 21,29,31; 3/23|
|3,4,12 → 18,19,24; 2/17|2,7,8 → 14,22,23; 1/8|
|3,5,13 → 25,27,33; 1/8|2,8,10 → 22,30,32; 1/9|
|4,5,13 → 19,20,25; 2/17|3,8,9 → 15,23,24; 3/25|

## A small-root cutoff, not a height search

Let the two rows be $(H\to A),(G\to B)$ and use lower case for their monic root polynomials. Newton gives $ga-hb=D$ constant nonzero, so the hole sets are disjoint. This rules out $r\ge7$. For each remaining unordered disjoint pair let $V$ be the primitive integer polynomial proportional to the inverse of $g$ modulo $h$, degree below $r$. Lagrange interpolation computes it up to scaling as
$$\sum_{t\in H}\frac{\prod_{y\in H\setminus\{t\}}(X-y)}{\prod_{y\in(G\cup H)\setminus\{t\}}(t-y)}.$$
Then $a=h+cV$, with $c$ an integer by primitivity. Write $v_0,v_1$ for the coefficients at $X^{r-1},X^{r-2}$. If $v_0=0$ the sums of $A,H$ agree, impossible. Otherwise put $b_*=-v_1/v_0$.

For any positive $r$-set $S$, $2e_2(S)/((r-1)e_1(S))$ is a weighted average of its members, by expanding $\sum_i s_i\sum_{j\ne i}s_j$. Now
$$
e_2(A)=e_2(H)+b_*(e_1(A)-e_1(H)).
$$
Thus $e_2(A)/e_1(A)$ is a strict convex combination of $e_2(H)/e_1(H)$ and $b_*$. The average for $A$ is greater than that for $H$, so
$$14\le \min A\le\left\lfloor\frac{2b_*}{r-1}\right\rfloor.$$
Test each candidate $x$ for this **least** root. Since $h(x)\ne0$, $V(x)\ne0$ is necessary and $c=-h(x)/V(x)$ is forced. Divide off $X-x$ and test the remainder for strictly increasing integer roots. At every later stage the harmonic mean $-d P(0)/P'(0)$ of the $d$ remaining roots bounds their least root above; a wrong coefficient sign or missing root rejects the candidate. Finally $D=(ga)(h_1)$ fixes $b=(ga-D)/h$; perform the same root test and verify the original powers. This visits no guessed bound for the largest clock.

|r|Unordered disjoint hole pairs|Least-root probes|First polynomial splits admissibly|Both split|
|---:|---:|---:|---:|---:|
|2|2145|17189|1692|170|
|3|17160|93298|32|5|
|4|45045|192896|0|0|
|5|36036|146880|0|0|
|6|6006|17526|0|0|

The one-sided splitting column uses the lexicographically first hole set as $G$. For the five pairs, opposite-slope intersections suffice for maxima (the unchanged clocks still include consecutive integers); exact safe lengths come from the same rational endpoint sweep as the two-swap audit. No inference for a larger core or arbitrary thirteen speeds.

## Reproduction (Python 3.9+)

```python
from itertools import combinations
from math import prod,gcd,lcm
C=set(range(1,14))
def poly(G):
 return [(-1)**i*sum(prod(z) for z in combinations(G,i)) for i in range(len(G)+1)]
def V(G,H):
 # primitive proportional to g^(-1) mod h
 d=[prod(x-y for y in G+H if y!=x) for x in H]
 u=[lcm(*d)//q for q in d]
 p=[poly(tuple(set(H)-{x})) for x in H]
 v=[sum(q*y for q,y in zip(u,col)) for col in zip(*p)]
 z=gcd(*v)
 return [x//z for x in v]
def ev(p,x):
 a=0
 for z in p:a=a*x+z
 return a
def records(r):
 for G in combinations(range(1,14),r):
  for H in combinations(sorted(C-set(G)),r):
   if G>=H:continue
   yield G,H,V(G,H)
def mul(p,q):
 m=[0]*(len(p)+len(q)-1)
 for i,x in enumerate(p):
  for j,y in enumerate(q):m[i+j]+=x*y
 return m
def div(p,q):
 p=p[:]; a=[]
 for i in range(len(p)-len(q)+1):
  c=p[i];a.append(c)
  for j,w in enumerate(q):p[i+j]-=c*w
 assert not any(p) and q[0]==1
 return a
def roots(p,lower=14):
 out=[]
 while len(p)>2:
  if any((-1)**i*v<=0 for i,v in enumerate(p)):return
  t=-(len(p)-1)*p[-1]//p[-2]
  for j in range(lower,t+1):
   if ev(p,j)==0:break
  else:return
  out.append(j); lower=j+1;p=div(p,[1,-j])
 if -p[1]>=lower:return tuple(out+[-p[1]])
def run(r):
 total=probe=valid=0
 result=[]
 for G,H,v in records(r):
  total+=1
  if not v[0]:continue
  hi=(-2*v[1])//((r-1)*v[0])
  if hi<14:continue
  h=poly(H)
  for x in range(14,hi+1):
   probe+=1
   f=ev(h,x);l=ev(v,x)
   if l==0 or f%l:continue
   a=[1]+[w-(f//l)*b for w,b in zip(h[1:],v)]
   Y=roots(div(a,[1,-x]),x+1)
   if Y is None:continue
   valid+=1;A=(x,)+Y
   g=poly(G);p=mul(a,g);p[-1]-=ev(p,H[0])
   B=roots(div(p,h))
   if B:
    assert all(sum(y**i for y in G+A)==sum(y**i for y in H+B) for i in range(1,2*r))
    result.append(((H,A),(G,B)))
 print(r,total,probe,valid,len(result),max((max(a+b) for ((h,a),(g,b)) in result),default=0))
 return result
from math import lcm
from fractions import Fraction as F
from collections import Counter
def test(row):
 h,a=row; V=sorted((C-set(h))|set(a))
 den=lcm(*V)*14; events=Counter()
 for v in V:
  t=den//(14*v)
  for j in range(v):
   events[((14*j-1)*t)%den]+=1
   events[((14*j+1)*t)%den]-=1
 cur=len(V);last=total=0
 for x in sorted(events):
  if not cur:total+=x-last
  cur+=events[x];last=x
 # maxima occur at intersections between opposite slopes
 best,l,r=F(0),0,1
 for q in set(v+w for v,w in combinations(V,2)):
  for j in range(1,q//2+1):
   if min(min((j*v)%q,(-j*v)%q) for v in V)*r>l*q:
    l=min(min((j*v)%q,(-j*v)%q) for v in V);r=q
 return F(l,r),F(total,den)
for r in range(2,7):
 a=run(r)
 if r==3:
  for row,col in a:print(row,col,test(row),test(col))
```
