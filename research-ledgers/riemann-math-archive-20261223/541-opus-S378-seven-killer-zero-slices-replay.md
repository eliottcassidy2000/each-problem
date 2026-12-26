# Exact Python replay

Run with Python 3; no external packages.
 ```python
from fractions import Fraction as F
from itertools import combinations,product
from math import gcd
def safe(forms,t):
 arcs=[]
 for a,b in forms:
  for j in range(a):
   mid=((F(j)-b*t)/a)%1; h=F(1,14*a)
   l,r=mid-h,mid+h
   if l<0: arcs.extend([(0,r),(1+l,1)])
   elif r>1: arcs.extend([(l,1),(0,r if r==1 else r-1)])
   else: arcs.append((l,r))
 end=F(0);mass=F(0)
 for l,r in sorted(arcs):
  if l>end:mass+=l-end
  end=max(end,r)
 return mass+1-end
def slope(forms,t):
 assert safe(forms,t)==0
 centers=[]
 for i,(a,b) in enumerate(forms):
  for j in range(a):centers.append((((F(j)-b*t)/a)%1,i))
 order=[i for x,i in sorted(centers)]
 return sum(abs(F(forms[i][1],forms[i][0])-F(forms[j][1],forms[j][0])) for i,j in zip(order,order[1:]+order[:1]))/2
cnt=0;best=None
for tail in combinations(range(1,15),6):
 b=(0,)+tail
 g=gcd(*b);c=[x//g for x in b]
 if len({x%7 for x in c})!=7:continue
 for m in range(1,7):
  t=F(m,7*g); f=[(1,x) for x in b];s=slope(f,t)
  assert s>=6*g
  assert (s==6*g)==(b==tuple(i*g for i in range(7)) and m in (1,6))
  h=F(1,100*7*(max(b)+1))
  assert safe(f,t+h)==safe(f,t-h)==s*h
  cnt+=1
print('equal-fast exact cards',cnt)
# 3 double-rate, 4 single-rate; common grid endpoints x = j/28.
a=[2]*3+[1]*4
c=[-1,-3,-5,-4,-6,-11,-13]
t=F(1,14);forms=list(zip(a,c))
print('mixed chart',forms,'zero',safe(forms,t),'slope',slope(forms,t))
assert safe(forms,t)==0
best=1000; arg=None
for z in product(range(-1,2),repeat=7):
 f=list(zip(a,[b+14*k for b,k in zip(c,z)]));s=slope(f,t)
 if s<best:best,arg=s,f
print('min on shift bank',best,arg)
h=F(1,100000)
assert safe(arg,t+h)==safe(arg,t-h)==best*h
print('small mixed slope checks',safe(arg,t+h))
# all mixed two-rate half-word geometries; single phase t0=1/14.
for r in (1,3,5):
 k=(7-r)//2; count=0; best=None
 for doubles in combinations(range(r+k),r):
  x=0;forms=[]
  for j in range(r+k):
   if j in doubles:
    forms.append((2,-(x+1)));x+=2
   else:
    assert (x+2)%2==0
    forms.extend([(1,-((x+2)//2)),(1,-((x+2)//2+7))]);x+=4
  assert x==14 and len(forms)==7 and safe(forms,t)==0
  S=slope(forms,t);h=F(1,10**6)
  assert S>0 and safe(forms,t-h)==safe(forms,t+h)==S*h
  count+=1
 print('double-count',r,'half-words',count)
from math import lcm
ratios=sorted({F(p,q) for p in range(1,7) for q in range(1,p+1) if p+q<=7 and gcd(p,q)==1})
assert ratios==[F(1),F(4,3),F(3,2),F(2),F(5,2),F(3),F(4),F(5),F(6)]
sets=[]
for k in range(1,8):
 for tail in combinations(ratios[1:],k-1):
  S=(F(1),)+tail
  if not all((x/y).numerator+(x/y).denominator<=7 for x,y in combinations(S,2)):continue
  d=lcm(*(x.denominator for x in S));A=[int(x*d) for x in S]
  assert gcd(*A)==1
  sets.append(A)
print('normalized compatible rate supports',sets)
print('max rate',max(map(max,sets)),'max product distinct',max(a*b for S in sets for a,b in combinations(S,2)))
# integer ratio classification, build every half/1/m sheet word.
for m in range(2,7):
 for r in range(1,7):
  if (7-r)%m:continue
  k=(7-r)//m;count=0
  for fast in combinations(range(r+k),r):
   x=0;forms=[]
   for j in range(r+k):
    if j in fast:
     forms.append((m,-m*(2*x+1)));x+=1
    else:
     forms.extend((1,-(2*x+m+14*z)) for z in range(m));x+=m
   t=F(1,14*m)
   assert x==7 and len(forms)==7 and safe(forms,t)==0
   S=slope(forms,t);h=F(1,10**7)
   assert S>0 and safe(forms,t-h)==safe(forms,t+h)==S*h
   count+=1
  print('integer ratio',m,'fast',r,'sheet words',count)
from functools import lru_cache
def comps(n,k):
 if k==1:
  if n>0:yield (n,)
 else:
  for i in range(1,n-k+2):
   for tail in comps(n-i,k-1):yield (i,)+tail
def packing(A,C):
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
 def go(used,c):
  if used==full:return () if not any(c) else None
  low=(full^used)&-(full^used);i=low.bit_length()-1
  for j,k in enumerate(c):
   if k and not used&masks[j][i]:
    cc=list(c);cc[j]-=1
    z=go(used|masks[j][i],tuple(cc))
    if z is not None:return ((A[j],i),)+z
  return None
 z=go(0,C)
 return z,go.cache_info().misses
possible=[];tested=0;nodes=0
for A in sets:
 cc=[]
 for C in comps(7,len(A)):
  hit,n=packing(A,C);tested+=1;nodes+=n
  if hit is not None:
   cc.append(C)
   # realize at t0 1/(14*lcm rates) by taking C_i=-a_i * center * 14*lcm
   D=7*lcm(*A);forms=[(a,-(2*a*s+D//7)) for a,s in hit]
   t=F(1,2*D)
   assert safe(forms,t)==0
 if cc:possible.append((A,cc))
print('tested profiles',tested,'nodes',nodes,'survivors',sum(len(c) for a,c in possible),'supports',len(possible))
print('feasible',possible)
 ```
 ```text
equal-fast exact cards 384
mixed chart [(2, -1), (2, -3), (2, -5), (1, -4), (1, -6), (1, -11), (1, -13)] zero 0 slope 18
min on shift bank 11 [(2, -15), (2, -17), (2, -19), (1, -4), (1, -6), (1, -11), (1, -13)]
small mixed slope checks 11/100000
double-count 1 half-words 4
double-count 3 half-words 10
double-count 5 half-words 6
normalized compatible rate supports [[1], [3, 4], [2, 3], [1, 2], [2, 5], [1, 3], [1, 4], [1, 5], [1, 6], [3, 4, 6], [3, 4, 12], [2, 3, 4], [2, 3, 6], [2, 3, 12], [1, 2, 3], [1, 2, 4], [1, 2, 5], [1, 2, 6], [2, 5, 10], [1, 3, 4], [1, 3, 6], [1, 4, 6], [3, 4, 6, 12], [2, 3, 4, 6], [2, 3, 4, 12], [2, 3, 6, 12], [1, 2, 3, 4], [1, 2, 3, 6], [1, 2, 4, 6], [1, 3, 4, 6], [2, 3, 4, 6, 12], [1, 2, 3, 4, 6]]
max rate 12 max product distinct 72
integer ratio 2 fast 1 sheet words 4
integer ratio 2 fast 3 sheet words 10
integer ratio 2 fast 5 sheet words 6
integer ratio 3 fast 1 sheet words 3
integer ratio 3 fast 4 sheet words 5
integer ratio 4 fast 3 sheet words 4
integer ratio 5 fast 2 sheet words 3
integer ratio 6 fast 1 sheet words 2
tested profiles 434 nodes 28449 survivors 21 supports 15
feasible [([1], [(7,)]), ([3, 4], [(4, 3)]), ([2, 3], [(3, 4)]), ([1, 2], [(2, 5), (4, 3), (6, 1)]), ([2, 5], [(5, 2)]), ([1, 3], [(3, 4), (6, 1)]), ([1, 4], [(4, 3)]), ([1, 5], [(5, 2)]), ([1, 6], [(6, 1)]), ([3, 4, 6], [(2, 3, 2)]), ([2, 3, 6], [(3, 2, 2)]), ([1, 2, 4], [(2, 2, 3), (2, 4, 1), (4, 2, 1)]), ([1, 2, 6], [(2, 4, 1), (4, 2, 1)]), ([1, 3, 6], [(3, 3, 1)]), ([2, 3, 6, 12], [(3, 2, 1, 1)])]
 ```
