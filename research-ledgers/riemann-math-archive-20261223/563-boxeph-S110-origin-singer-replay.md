# Transfer 563 exact replay
Run scripts in this directory with Python 3; the four files use only the standard library.

## singer.py

```
from math import gcd
from collections import Counter
from fractions import Fraction
from itertools import combinations
def singer(p):
 n=p*p+p+1
 for a in range(p):
  for b in range(1,p):
   if any((x**3+a*x+b)%p==0 for x in range(p)):continue
   # x^3=-a*x-b, find projective primitive g=x
   x=(1,0,0);seen=set();D=[]
   for i in range(n):
    u=next(c for c in x if c);z=tuple(c*pow(u,-1,p)%p for c in x)
    if z in seen:break
    seen.add(z)
    if x[0]==0:D.append(i)
    x=(-b*x[2]%p,(x[0]-a*x[2])%p,x[1])
   if len(seen)==n:
    assert len(D)==p+1 and len(Counter((x-y)%n for x in D for y in D if x!=y))==n-1
    return a,b,D
def grid(p):
 n=p*p+p+1;a,b,D=singer(p); units=[k for k in range(1,n) if gcd(k,n)==1]
 hist=Counter();worst=[];zero=0
 for t in range(n):
  E=[(d+t)%n for d in D]
  # allow full set, or one deletion
  full=max(min(min(k*x%n,(-k*x)%n) for x in E) for k in range(1,n))
  for i in range(len(E)):
   V=E[:i]+E[i+1:]
   if 0 in V:zero+=1;continue
   m=max(min(min(k*x%n,(-k*x)%n) for x in V) for k in range(1,n))
   hist[m]+=1
   if m* p<n:worst.append((t,i,m,full))
 print('p',p,'poly',a,b,'D',D,'grid',sorted(hist.items()),'zero',zero,'below1/p',len(worst),worst[:10],flush=True)
 return D,worst
for p in [3,5,7,11,13]:grid(p)

```

## singer.out

```
p 3 poly 2 1 D [1, 2, 4, 10] grid [(2, 4), (3, 18), (4, 15), (5, 3)] zero 12 below1/p 37 [(0, 0, 4, 2), (0, 1, 2, 2), (0, 2, 3, 2), (0, 3, 3, 2), (1, 0, 3, 3), (1, 2, 4, 3), (1, 3, 3, 3), (2, 0, 4, 2), (2, 1, 3, 2), (2, 2, 2, 2)]
p 5 poly 1 1 D [1, 2, 4, 9, 13, 19] grid [(5, 9), (6, 45), (7, 51), (8, 33), (9, 18)] zero 30 below1/p 54 [(0, 1, 6, 6), (0, 5, 6, 6), (1, 0, 6, 6), (1, 3, 6, 6), (2, 0, 6, 6), (2, 3, 6, 6), (3, 0, 6, 6), (3, 1, 6, 6), (3, 2, 6, 6), (3, 3, 6, 6)]
p 7 poly 3 2 D [1, 2, 4, 14, 33, 37, 44, 53] grid [(6, 2), (7, 3), (8, 3), (9, 81), (10, 52), (11, 51), (12, 129), (13, 21), (14, 21), (15, 18), (19, 19)] zero 56 below1/p 8 [(5, 3, 6, 6), (5, 4, 6, 6), (15, 0, 7, 5), (15, 6, 8, 5), (18, 5, 7, 5), (18, 7, 8, 5), (39, 1, 8, 5), (39, 2, 7, 5)]
p 11 poly 1 4 D [1, 2, 4, 16, 47, 72, 76, 85, 95, 102, 113, 129] grid [(15, 21), (16, 69), (17, 27), (18, 48), (19, 228), (20, 132), (21, 438), (22, 147), (23, 129), (24, 96), (25, 48), (26, 30), (27, 24), (28, 15), (29, 6), (30, 6)] zero 132 below1/p 0 []
p 13 poly 1 6 D [1, 2, 4, 17, 24, 29, 43, 77, 83, 87, 120, 138, 155, 176] grid [(18, 1), (19, 15), (20, 20), (21, 231), (22, 121), (23, 126), (24, 453), (25, 165), (26, 159), (27, 468), (28, 123), (29, 87), (30, 258), (31, 36), (32, 30), (33, 63), (34, 6), (36, 18)] zero 182 below1/p 0 []

```

## zero.py

```
exec(open('/tmp/r563/singer.py').read().split('for p in [3')[0])
p=13;n=183;_,_,D=singer(p)
units=[k for k in range(1,n) if gcd(k,n)==1]
boards=set();full=Counter()
for t in range(n):
 E=[(d+t)%n for d in D]
 if 0 not in E:
  full[max(min(min(k*x%n,(-k*x)%n) for x in E) for k in range(1,n))]+=1
 else:
  for x in E:
   if x!=0:
    for u in units:boards.add(tuple(sorted((u*y%n or n) for y in E if y!=x)))
print('full',sorted(full.items()),'zero-card literal boards',len(boards),flush=True)
# exact scan of grid and first zero-runner exits; clearance at every candidate t
def test(V,p):
 den=p*n
 for k in range(1,n):
  for s in [-1,1]:
   a=p*k+s
   if all(min(a*x%den,(-a*x)%den)*p>=den for x in V):return True
 return False
for l in [12,13,14]:
 fail=[V for V in boards if not test(V,l)]
 print('lambda 1/',l,'exit failures',len(fail),fail[:3],flush=True)
# direct rational candidate exact for failures (if any)

```

## zero.out

```
full [(19, 3), (20, 4), (21, 39), (22, 15), (23, 15), (24, 36), (25, 9), (26, 9), (27, 27), (28, 3), (30, 9)] zero-card literal boards 7280
lambda 1/ 12 exit failures 0 []
lambda 1/ 13 exit failures 0 []
lambda 1/ 14 exit failures 0 []

```

## strata.py

```
exec(open('/tmp/r563/singer.py').read().split('for p in [3')[0])
n=183;_,_,D=singer(13)
hs=Counter();zs=Counter();rescued=[]
for t in range(n):
 E=[(d+t)%n for d in D]
 for i in range(len(E)):
  V=E[:i]+E[i+1:]
  zero=0 in V
  if zero:V.remove(0)
  vals={g:max(min(min(k*x%n,(-k*x)%n) for x in V) for k in range(1,n) if gcd(k,n)==g) for g in [1,3,61]}
  if zero:zs[max(vals.values())]+=1
  else:
   hs[max(vals.values())]+=1
   assert max(vals.values())>=18 and vals[61]==0
   if vals[1]<16:rescued.append((t,D[i],vals[1],vals[3]))
print('all nonzero',sorted(hs.items()),'zero residual',sorted(zs.items()))
print('unit failures at 1/12',rescued)
assert len(rescued)==15 and sum(u<15 for t,d,u,v in rescued)==9
assert min(zs)>=18

```

## strata.out

```
all nonzero [(18, 1), (19, 15), (20, 20), (21, 231), (22, 121), (23, 126), (24, 453), (25, 165), (26, 159), (27, 468), (28, 123), (29, 87), (30, 258), (31, 36), (32, 30), (33, 63), (34, 6), (36, 18)] zero residual [(18, 7), (22, 4), (23, 6), (25, 24), (26, 3), (27, 48), (29, 3), (30, 6), (31, 33), (32, 9), (33, 12), (34, 15), (36, 9), (42, 3)]
unit failures at 1/12 [(25, 1, 14, 33), (25, 17, 15, 24), (25, 24, 15, 24), (25, 29, 14, 24), (25, 83, 14, 24), (142, 2, 15, 24), (142, 17, 14, 24), (142, 43, 14, 33), (142, 87, 15, 24), (142, 176, 14, 24), (151, 2, 14, 24), (151, 4, 14, 33), (151, 29, 15, 24), (151, 120, 15, 24), (151, 155, 14, 24)]

```

## gap.py

```
from fractions import Fraction as F
from math import lcm,gcd
from itertools import combinations
def safe(V,p):
 A=[(F(0),F(1,2))]
 for v in V:
  B=[(F(p*k+1,p*v),F(p*(k+1)-1,p*v)) for k in range(v)]
  i=j=0;C=[]
  while i<len(A) and j<len(B):
   l=max(A[i][0],B[j][0]);r=min(A[i][1],B[j][1])
   if l<=r:C.append((l,r))
   if A[i][1]<B[j][1]:i+=1
   else:j+=1
  A=C
 return A
def maximum(V):
 best=F(0);times=set()
 for den in {a+b for a,b in combinations(V,2)} | {2*a for a in V}:
  for k in range(1,den//2+1):
   val=F(min(min(k*w%den,(-k*w)%den) for w in V),den)
   if val>best:best=val;times={F(k,den)}
   elif val==best:times.add(F(k,den))
 return best,times
V=list(range(1,12))+[13]
print('core weak 1/13 intervals',safe(V,13))
for j in range(1,21):
 W=84*j;G=V+[W];assert all(any(w%d==0 for w in G) for d in range(2,15))
 assert gcd(*G)==1
 m,ts=maximum(G);assert m==F(W,12*(W+5)),(W,m,ts)
print('non-AP tower checked j=1..20; m(84)=',maximum(V+[84]))
V=list(range(1,13))+[182]
D=lcm(*range(2,15));print('translation modulus',D)
for j in range(1,11):
 U=[v+j*D for v in V];assert gcd(*U)==1 and all(any(w%d==0 for w in U) for d in range(2,15))
 assert min(F(1,2)-F(v,2*j*D) for v in V)==F(1,2)-F(182,2*j*D)
print('translation witnessed all j; first lower',F(1,2)-F(182,2*D))

```

## gap.out

```
core weak 1/13 intervals [(Fraction(14, 169), Fraction(12, 143)), (Fraction(27, 65), Fraction(38, 91))]
non-AP tower checked j=1..20; m(84)= (Fraction(7, 89), {Fraction(37, 89)})
translation modulus 360360
translation witnessed all j; first lower 1979/3960

```
