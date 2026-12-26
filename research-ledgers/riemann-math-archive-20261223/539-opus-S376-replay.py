from fractions import Fraction as F
from itertools import combinations
from math import gcd
import random
def parallel(a,b):
 return all(a[i]*b[j]==a[j]*b[i] for i,j in combinations(range(len(a)),2))
def collapse(rows):
 # Restrict to kernel of difference of two signed rows, using rational coordinates.
 for a,b in combinations(rows,2):
  for sign in (1,-1):
   d=[x-sign*y for x,y in zip(a,b)]
   if not any(d) or any(parallel(d,c) for c in rows):continue
   p=next(i for i,v in enumerate(d) if v)
   R=[tuple(F(c[i])-F(c[p])*F(d[i],d[p]) for i in range(len(d)) if i!=p) for c in rows]
   assert all(any(c) for c in R)
   A={min(c,tuple(-x for x in c)) for c in rows}
   B={min(c,tuple(-x for x in c)) for c in R}
   assert len(B)<len(A)
   return R
 raise AssertionError(rows)
def rank(A):
 A=[list(map(F,row)) for row in A];r=0
 for j in range(len(A[0])):
  pivot=next((i for i in range(r,len(A)) if A[i][j]),None)
  if pivot is None:continue
  A[r],A[pivot]=A[pivot],A[r]
  for i in range(r+1,len(A)):
   z=A[i][j]/A[r][j]
   A[i]=[x-z*y for x,y in zip(A[i],A[r])]
  r+=1
 return r
rng=random.Random(539);count=0
for d in range(2,14):
 for _ in range(25):
  A=[]
  while len(A)<13:
   v=tuple(rng.randrange(-3,4) for i in range(d))
   if any(v):A.append(v)
  if rank(A)<d:continue
  R=[tuple(map(F,v)) for v in A]
  for k in range(d,1,-1):
   R=collapse(R);assert rank(R)==k-1;count+=1
  assert len({abs(v[0]) for v in R})<=13-d+1
print('rational collapse tests',count)
D=182;M=1250000;L=2912;B=12**6*M**12
assert L==16*D
assert F(130,256)<F(3,5)
assert F(3,5*D**2)/(1-F(3,5*D**2))<=F(1,D**2)
assert F(3*M,D**2)>F(157*7,10)
assert F(M,D**2)<F(55*69,100)
assert L<2**12
assert 14*B*B>2**212
print('M',M,'B',B,'global measure floor denominator',14*B*B)
def safe(V,t):
 return all(min((a*t)%1,1-(a*t)%1)>=F(1,14) for a in V)
def safe_measure(V):
 E=sorted({F(0),F(1)}|{F(14*j+s,14*a) for a in V for j in range(a+1) for s in (-1,1) if 0<=14*j+s<=14*a})
 mass=sum((b-a for a,b in zip(E,E[1:]) if safe(V,(a+b)/2)),F(0))
 return mass,[t for t in E if safe(V,t)]
A=list(range(1,14));B0=list(range(1,12))+[13,24]
for V in (A,B0):
 m,S=safe_measure(V)
 assert m==0 and S==[F(p,14) for p in (1,3,5,9,11,13)]
 print('tight',V,S)
vals=[]
for i in A:
 for j in range(14,30):
  V=[x for x in A if x!=i]+[j]
  m,_=safe_measure(V)
  if m>0:vals.append((m,i,j))
print('smallest positive single-swap result',min(vals),'positive cards',len(vals))
for A in [list(range(1,13)),list(range(1,24,2))]:
 m,_=safe_measure(A);print('core mass and exact scaled spectator mass',m,m*F(6,7))
