# S15: all-height anchored shifted-window maximum, dyadic ordering refuted

Actual [S15 handoff](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1162-from-kind-pasteur-2026-06-19-kind-pasteur-s15-lrc14-dyad.md) and [literal source test](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lrc14_dyadic_richness_test4_kps.py) read. It uses the stationary sector 0 anchor and positive contiguous windows (not an unanchored clock bank). The b=1 power-of-two count does NOT order the literal full-coverage probability or its one-independent-draw plateau. However, the unique maximum at window start 1 really holds at *every height* for both k=8 and k=9, for both measures.

Let E_a={0,a,a+1,...,a+k-1}, a>=1, and p=7. Let F_0(a) be the phase measure of full sector coverage and F_1(a)=F_0(a)+P(exactly one missing sector)/7. For k=8 the a=4 window has two powers of two and a=5 has one, yet

    F_0(4)=652/2205 < 5333/17640=F_0(5),
    F_1(4)=115033/339570 < 233323/679140=F_1(5).

For k=9 the a=3 window has two powers of two and a=7 one, yet

    F_0(3)=7361/17640 < 108137/252252=F_0(7),
    F_1(3)=9767/21560 < 8106499/17657640=F_1(7).

These are within the source's small anchored family or a short extension; neither monotonicity nor a strict chain-ordering principle follows. We do not identify the best statistic for all noncontiguous banks.

## All-height maximum

Use the actual [Hardy affine-clock boundary formula](https://app.slack.com/archives/C0D0LJ1J6UW/p1798806559526769) and his [vanishing first slope moment](https://app.slack.com/archives/C0D0LJ1J6UW/p1798806675586729). On the phase square use the sector labels of y+i x, i=0,...,k-1 and the constant sector 0. Give the polygon cell weight G_0=1 for full coverage and zero otherwise, or G_1=1 for full, 1/7 for one missing, zero otherwise. Literal F_t(a)=integral G_t(x,{ax}) dx.

Cut at x=j/[7d], 1<=d<k; these include all line crossings and seam crossings. In a strip between consecutive cuts, sort y=j/7-i x and the horizontal seams 0,1, at its midpoint. Between two consecutive ordered lines the sector mask is constant. Exact area is width times height at midpoint.

For each accepted trapezoid of weight v with lower and upper slopes s_L and s_U, integrate the floor difference floor(ax-L(x))-floor(ax-U(x)). The signed endpoint coefficient is

    F_t(a)=Area(G_t)+sum_{s,c,y} n_t(s,c,y)*B2({a c-y})/[2(a-s)],

where s lies in {0,-1,...,-(k-1)} and n_t includes trapezoid weight and endpoint signs (upper +, lower -, right +, left -). Periodic y is reduced mod1. For the exact enumerated bank, after grouping x mod1, y mod1, the sum of n_t over slopes is zero at every vertex: the weighted vertical jump vanishes. Thus subtract 1/a from every reciprocal without changing the value. Since |B2|<=1/6 and s<=0, the uniform error is bounded by

    |F_t(a)-Area(G_t)| <= [sum_{s,c,y}|n_t(s,c,y)| |s|/12]/a^2.

The exact geometric outputs (both weights divided by 7 where appropriate) are:

| width k | G_0 area | G_1 area | G_0 error numerator | G_1 error numerator | cutoff a for G_0 / G_1 |
|---|---:|---:|---:|---:|---:|
|8|629/2058|4955/14406|1085/3|973/3|58 / 56|
|9|16969/41160|128351/288120|528|3272/7|76 / 74|

At a=1 exact F_0,F_1 are (2447/5880,1229/2744) for width8, (8899/17640,65599/123480) for width9. Each cutoff is chosen so area+bound/a² is strictly below the corresponding a=1 value. For a less than the larger cutoff, direct exact 1-D rational breakpoint replay checks both weights against the affine boundary formula and strict maximality. The finite ranges are a=1..57 and a=1..75, respectively, 264 exact scalar comparisons. Every a>=cutoff is settled by the uniform bound. Thus the unique a=1 maximizer is proven for these two entire contiguous families, with no unsupported all-height dyadic monotonicity.

No general LRC, no full plateau extremum over arbitrary cores.

## Exact replay
```python
from fractions import Fraction as F
def read(p,k,a):
 E=range(a,a+k)
 B=sorted({F(0),F(1)}|{F(j,p*e) for e in E for j in range(p*e)})
 full=F(0);one=F(0)
 for l,r in zip(B,B[1:]):
  x=(l+r)/2
  q=len({0}|{(p*e*x).__floor__()%p for e in E})
  if q==p:full+=r-l
  elif q==p-1:one+=r-l
 chain=sum(1 for e in E if e&(e-1)==0)
 return chain,full,full+one/p

from fractions import Fraction as F
from collections import defaultdict
from math import isqrt
def geom(p,k):
 X=sorted({F(j,p*d) for d in range(1,k) for j in range(p*d+1)})
 # y level lines y=b-i*x for i=0..k-1; b=j/p.
 A=[F(0),F(0)];C=[defaultdict(int),defaultdict(int)]
 for l,r in zip(X,X[1:]):
  x=(l+r)/2
  lines={ (F(j,p)-i*x, -i, F(j,p)) for i in range(k) for j in range(1+p*i+p) if 0<=F(j,p)-i*x<=1}
  Y=sorted(lines)
  for (yl,sl,bl),(yu,su,bu) in zip(Y,Y[1:]):
   y=(yl+yu)/2
   j=p-len({0}|{(p*(y+i*x)).__floor__()%p for i in range(k)})
   v=[int(j==0),p*int(j==0)+int(j==1)]
   if not any(v):continue
   area=(r-l)*(yu-yl)
   for t in range(2):
    if not v[t]:continue
    A[t]+=v[t]*area
    for s,b,sg in [(sl,bl,-1),(su,bu,1)]:
     for c,sign in [(r,1),(l,-1)]:
      C[t][s,c,(b+s*c)%1]+=sg*sign*v[t]
 for t in range(2):
  C[t]={z:n for z,n in C[t].items() if n}
  zero=defaultdict(int)
  for (s,x,y),n in C[t].items():zero[x%1,y]+=n
  assert not any(zero.values()),[(z,n) for z,n in zero.items() if n][:10]
 return [A[0],A[1]/p],C
def b2(x):
 x%=1;return x*x-x+F(1,6)
def value(A,C,p,t,w):
 return A[t]+sum(F(n,2*(w-s))*b2(w*x-y) for (s,x,y),n in C[t].items())/(p if t else 1)
def main():
 for k in (8,9):
  p=7;A,C=geom(p,k);print('AREA',k,A, 'terms',[len(c) for c in C],flush=True)
  targets=read(p,k,1)[1:];bound=[sum(F(n*abs(s),12*(p if t else 1)) for (s,x,y),n0 in C[t].items() for n in [abs(n0)]) for t in range(2)]
  print('BOUND',k,bound,flush=True)
  cuts=[next(a for a in range(1,10000) if b/a**2<target-lim) for b,target,lim in zip(bound,targets,A)]
  print('CUT',cuts,flush=True)
  for w in range(1,max(cuts)):
   vals=read(p,k,w)[1:]
   assert all(value(A,C,p,t,w)==vals[t] for t in range(2)),(k,w,vals)
   assert w==1 or all(x<y for x,y in zip(vals,targets)),(k,w,vals,targets)
  print('PASS',k,max(cuts)-1,flush=True)
if __name__=='__main__':main()

```
