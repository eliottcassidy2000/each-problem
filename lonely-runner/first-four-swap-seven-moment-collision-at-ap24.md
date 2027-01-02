# The first seven-moment collision for four swaps occurs exactly at AP24

Use the [small-root compiler](https://github.com/eliottcassidy2000/each-problem/commit/912a87bbfe71e79b7cbfbda7295848041c00ed76) with holes taken from $1,\ldots,n$ and four distinct additions strictly above $n$. This is a computer-assisted minimum in the **core size**, without an addition-height cutoff.

For $n<24$, the first seven signed power sums determine the row. At $n=24$ there is exactly one unordered colliding pair:

| Removed | Added | Maximum clearance | Strict safe mass at 1/25 |
|---|---|---|---|
|2,3,12,21|28,42,47,51|2/27|31156871/733242300|
|1,5,10,24|31,40,49,50|3/34|385885261217/6051394098750|

The crossed eight-sets have a simple explanation. They are centered at 26, with opposite pairs of radii $(2,16,21,25)$ and $(5,14,23,24)$ respectively. The radius sets have identical second, fourth and sixth power sums. Reflection kills odd centered powers; translation recovers equality through seven. This is an ideal equal-sums-of-like-powers example, not a claim of novelty for those radius sets. The classification concerns the smallest possible hole interval with the other four roots on the far side.

## Normalize before enumerating

Write $ga-hb=D\ne0$ as in the earlier proof. In increasing order of all sixteen roots, the first eight are holes. Label the smallest $G$ by exchanging sides if necessary. A sign constraint at a single root alone is insufficient to force the next letter. Instead use the **common derivative** of $ga$ and $hb$. By Rolle each has one derivative root strictly inside each of its seven gaps; these exhaust the degree seven derivative and are simple. Each of the eight resulting monotonicity intervals contains one root of each polynomial. Since they differ by a nonzero constant, the order of the two crossings reverses in consecutive intervals. The first four pairs are therefore
$$G,H,H,G,G,H,H,G.$$
The same forced order holds on the additions. No equal roots occur by the constant difference.

Translate all sixteen integers so the least is 1, and shrink the core to the largest translated hole $n'$. This preserves equal powers by the binomial theorem and keeps every added integer strictly outside. Therefore the first possible core must have holes at **both** 1 and $n$. This normalization concerns power equality only, not invariance of physical clearance.

For each $8\le n\le24$ choose the six middle holes and apply the forced word. Interpolate $V$ and use the proven least-root bound $\min A\le -2v_1/(3v_0)$, rejecting zero leading coefficient. Test the remaining roots using the harmonic mean and exact monic division. The numbers of probes at $n=8,\ldots,24$ are
$$
0,21,61,236,428,1391,2473,4646,9476,18438,27191,60361,90794,182533,211911,287442,421844.
$$
Only the last core has even one successful split of the first addition polynomial. It gives the displayed pair. The physical calculations use the maximum at opposite-slope contacts and the exact endpoint sweep; consecutive retained clocks exclude a common half-turn peak. No general lonely runner conclusion is asserted.

## Independent reproduction (Python 3.9+)

```python
from itertools import combinations
from math import prod,gcd,lcm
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
def roots(p,lower):
 out=[]
 while len(p)>2:
  if any((-1)**i*v<=0 for i,v in enumerate(p)):return
  t=-(len(p)-1)*p[-1]//p[-2]
  for j in range(lower,t+1):
   if ev(p,j)==0:break
  else:return
  out.append(j); lower=j+1;p=div(p,[1,-j])
 if -p[1]>=lower:return tuple(out+[-p[1]])
def get(n):
 probes=splits=0; result=[]
 for a in combinations(range(2,n),6):
  y=(1,)+a+(n,)
  G=y[0],y[3],y[4],y[7]
  H=y[1],y[2],y[5],y[6]
  v=V(G,H)
  if not v[0]:continue
  hi=(-2*v[1])//(3*v[0])
  if hi<=n:continue
  h=poly(H)
  for x in range(n+1,hi+1):
   probes+=1
   f=ev(h,x);l=ev(v,x)
   if l==0 or f%l:continue
   a=[1]+[w-(f//l)*b for w,b in zip(h[1:],v)]
   Y=roots(div(a,[1,-x]),x+1)
   if Y is None:continue
   splits+=1;A=(x,)+Y
   g=poly(G);p=mul(a,g);p[-1]-=ev(p,H[0])
   B=roots(div(p,h))
   if B:
    assert all(sum(y**i for y in G+A)==sum(y**i for y in H+B) for i in range(1,8))
    result.append(((H,A),(G,B)))
 print(n,probes,splits,len(result),result[:3])
 return result
from math import lcm
from fractions import Fraction as F
from collections import Counter
def test(row):
 h,a=row; V=sorted((C-set(h))|set(a))
 den=lcm(*V)*25; events=Counter()
 for v in V:
  t=den//(25*v)
  for j in range(v):
   events[((25*j-1)*t)%den]+=1
   events[((25*j+1)*t)%den]-=1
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

C=set(range(1,25))
for n in range(8,25):
 cases=get(n)
 if cases:
  assert n==24 and len(cases)==1
  for row in cases[0]:
   print(row,test(row))
```
