# Exact replay (Python 3; no external packages)

```python
from fractions import Fraction as F
from math import gcd,lcm
from itertools import combinations
import random
# Direct exact sweep on circle at arbitrary rational shifts (centers theta/a).
def split(a,theta):
 arcs=[]
 for k in range(a):
  l=((F(k, a)+theta-F(1,14*a))%1);r=l+F(1,7*a)
  if r>1:arcs.extend([(l,F(1)),(F(0),r-1)])
  else:arcs.append((l,r))
 return arcs
def pair(a,c,x,y):
 return sum(max(F(0),min(r,s)-max(l,t)) for l,r in split(a,x) for t,s in split(c,y))
def norm(x):return abs(x-round(x))
def formula(a,c,x,y):
 d=gcd(a,c);a0,c0=a//d,c//d
 u,v=F(a0,7),F(c0,7);p,q=u//1,v//1;f,g=u-p,v-q
 # projected interval centers differ by ac/d times x-y
 z=norm(F(a*c,d)*(x-y)+F(p-q,2))
 def circular_overlap(f,g,z):
  return sum(max(F(0), min(f/2,z+k+g/2)-max(-f/2,z+k-g/2)) for k in [-1,0,1])
 return (p*q+p*g+q*f+circular_overlap(f,g,z))/(a0*c0)
def lower(a,c):
 d=gcd(a,c);a//=d;c//=d;u,v=F(a,7),F(c,7);p,q=u//1,v//1;f,g=u-p,v-q
 return (p*q+p*g+q*f+max(F(0),f+g-1))/(a*c)
bank=0
for a in range(1,26):
 for c in range(a,26):
  for t in [F(0),F(1,13),F(5,29),F(gcd(a,c),2*a*c)]:
   assert pair(a,c,F(0),t)==formula(a,c,F(0),t),(a,c,t,pair(a,c,F(0),t),formula(a,c,F(0),t))
   assert pair(a,c,F(0),t)>=lower(a,c)
   bank+=1
  d=gcd(a,c);shift=F(d,2*a*c)*(1+(a//d//7)-(c//d//7));assert pair(a,c,F(0),shift)==lower(a,c)
  d=gcd(a,c)
  if (a+c)//d>7: assert lower(a,c)>=F(1,105)
print('pair checks',bank,'sharp',lower(3,5))
ratios=sorted({F(p,q) for p in range(1,7) for q in range(1,p+1) if p+q<=7 and gcd(p,q)==1})
sets=[]
for k in range(1,8):
 for tail in combinations(ratios[1:],k-1):
  S=(F(1),)+tail
  if not all((x/y).numerator+(x/y).denominator<=7 for x,y in combinations(S,2)):continue
  d=lcm(*(x.denominator for x in S));A=[int(x*d) for x in S];sets.append(A)
print('rate supports',len(sets),'max lcm',max(lcm(*A) for A in sets))
# Test actual rounding stability on random local perturbations of exact marked tilings.
# Use witness reconstruction of previous transfer with rate profiles and one tiling each.
from functools import lru_cache
def comps(n,k):
 if k==1:
  if n>0:yield (n,)
 else:
  for i in range(1,n-k+2):
   for tail in comps(n-i,k-1):yield (i,)+tail
def packing(A,C,hole=False):
 D=7*lcm(*A);full=(1<<D)-1
 masks=[]
 for a in A:
  step=D//a;w=step//7
  mm=[]
  for s in range(D):
   mask=0
   for j in range(a):
    for d in range(w):mask|=1<<((s+j*step+d)%D)
   mm.append(mask)
  masks.append(mm)
 @lru_cache(None)
 def go(used,c,debt):
  if used==full:return () if not any(c) and debt==(1 if hole else 0) else None
  low=(full^used)&-(full^used);i=low.bit_length()-1
  for j,k in enumerate(c):
   if not k:continue
   for st in range(i,i-2 if hole and debt==0 and D//(7*A[j])>=2 else i-1,-1):
    mask=masks[j][st]
    if hole and mask&1:continue
    extra=(used&mask).bit_count()
    if extra+debt>int(hole):continue
    cc=list(c);cc[j]-=1
    z=go(used|mask,tuple(cc),extra+debt)
    if z is not None:return ((A[j],st),)+z
  return None
 hit=go(int(hole),C,0)
 return hit,go.cache_info().misses
def exact_safe_and_round(A,X):
 D=7*lcm(*A)
 starts=sorted((((x+F(k,a))%1,a,i) for i,(a,x) in enumerate(zip(A,X)) for k in range(a)))
 parts=sorted(arc for a,x in zip(A,X) for arc in split(a,x+F(1,14*a)))
 end=F(0);eps=F(0)
 for l,r in parts:
  if l>end:eps+=l-end
  end=max(r,end)
 eps+=1-end
 if eps>=F(1,105):return eps,None
 l0=starts[0][0]
 prefix=F(0);errors=[];chart={}
 for l,a,i in starts:
  err=l-l0-prefix;errors.append(err)
  if i in chart: assert (a*(prefix-chart[i])).denominator==1
  else:chart[i]=prefix
  prefix+=F(1,7*a)
 assert prefix==1 and max(errors)-min(errors)<=eps
 center=(max(errors)+min(errors))/2
 ideal=[(l0+center+chart[i])%1 for i in range(len(A))]
 assert all(norm(a*(x-y))<=a*eps/2 for a,x,y in zip(A,X,ideal))
 return eps,ideal
g=random.Random(542);trials=0;close=0;maxarcs=0
excluded84=[];near_nodes=0;hs=[]
for A in sets:
 D=7*lcm(*A)
 for C in comps(7,len(A)):
  hit,_=packing(A,C)
  if hit:
   rates=[a for a,st in hit];X=[F(st,D) for a,st in hit];maxarcs=max(maxarcs,sum(rates))
   for _ in range(60):
    shift=[(x+F(g.randrange(-10,11),50000))%1 for x in X]
    eps,ideal=exact_safe_and_round(rates,shift);trials+=1
    if ideal:
     close+=1
     assert exact_safe_and_round(rates,ideal)[0]==0
  elif D==84:excluded84.append((A,C))
  if not hit:
   z,n=packing(A,C,True);near_nodes+=n
   if z:hs.append((A,C,z))
print('stability trials',trials,'close',close,'max arcs',maxarcs)
print('excluded D84',len(excluded84),'one-hole profiles',len(hs),'states',near_nodes);print('one hole grid hist',sorted({(7*lcm(*A),sum(1 for a,c,z in hs if 7*lcm(*a)==7*lcm(*A))) for A,C,Z in hs},reverse=True))
if hs:print('one-hole witnesses',hs)
# If epsilon<1/91, only incompatible pair is reduced 3:5, unique.
# Other five rates must come from one of {1,2} or {15/2,15} relative to 3,5.
common=sorted({3*r for r in {F(a,b) for a in range(1,7) for b in range(1,7) if a+b<=7 and gcd(a,b)==1}} & {5*r for r in {F(a,b) for a in range(1,7) for b in range(1,7) if a+b<=7 and gcd(a,b)==1}})
assert common==[1,2,F(15,2),15]
def small_defect(A,C,D,holes):
 full=(1<<D)-1;hm=sum(1<<i for i in holes);budget=len(holes)
 masks=[[sum(1<<((s+j*(D//a)+k)%D) for j in range(a) for k in range(D//(7*a))) for s in range(D)] for a in A]
 @lru_cache(None)
 def go(used,c,debt):
  if used==full:return () if not any(c) else None
  i=((full^used)&-(full^used)).bit_length()-1
  for j,k in enumerate(c):
   if not k:continue
   for st in range(i,i-min(D//(7*A[j]),budget-debt+1),-1):
    if st<0:continue
    m=masks[j][st]
    if m&hm:continue
    extra=(m&used).bit_count()
    if extra+debt>budget:continue
    cc=list(c);cc[j]-=1
    z=go(m|used,tuple(cc),debt+extra)
    if z is not None:return ((A[j],st),)+z
  return None
 z=go(hm,C,0);return z,go.cache_info().misses
hits=[];nc=0;nn=0
for lo,hi in [(F(1),F(2)),(F(15,2),F(15))]:
 for k in range(6):
  R=[F(3),F(5)]+[lo]*k+[hi]*(5-k);d=lcm(*(x.denominator for x in R))
  vals=[int(x*d) for x in R];g0=gcd(*vals);vals=[x//g0 for x in vals]
  A=sorted(set(vals));C=tuple(vals.count(a) for a in A);D=7*lcm(*A);n=D//105;assert D in (105,210)
  for holes in ([(0,)] if n==1 else [(0,j) for j in range(1,D//2+1)]):
   z,node=small_defect(A,C,D,holes);nc+=1;nn+=node
   if z:hits.append((A,C,D,holes,z));break
print('incompatible threshold profiles',12,'hole cards',nc,'states',nn,'hits',hits)
```
```text
pair checks 1300 sharp 1/105
rate supports 32 max lcm 12
stability trials 1260 close 1260 max arcs 30
excluded D84 263 one-hole profiles 4 states 44923
one hole grid hist [(42, 1), (14, 3)]
one-hole witnesses [([1, 2], (1, 6), ((2, 1), (2, 2), (2, 3), (2, 4), (2, 5), (1, 6), (2, 13))), ([1, 2], (3, 4), ((1, 1), (2, 3), (2, 4), (2, 5), (1, 6), (1, 8), (2, 13))), ([1, 2], (5, 2), ((1, 1), (1, 3), (2, 5), (1, 6), (1, 8), (1, 10), (2, 13))), ([1, 2, 3], (4, 2, 1), ((1, 1), (2, 7), (2, 10), (3, 12), (1, 14), (1, 20), (1, 34)))]
incompatible threshold profiles 12 hole cards 1052 states 57898 hits []
```
