from fractions import Fraction as F
from math import gcd
from itertools import combinations
from collections import defaultdict
import random
def B(x):
 x%=1
 return x*x-x+F(1,6)
def pair(a,b,m=7):
 g=gcd(a,b);a//=g;b//=g
 return F(1,m*m)+(B(F(a-b,2*m))-B(F(a+b,2*m)))/(a*b)
def cells(V,m=7):
 d=F(1,2*m)
 S=sorted({F(0),F(1,2)}|{x for v in V for k in range(v//2+1) for x in (F(k,v)+d/v,F(k,v)-d/v) if 0<x<F(1,2)})
 W=defaultdict(F)
 for l,r in zip(S,S[1:]):
  t=(l+r)/2
  mask=sum(1<<i for i,v in enumerate(V) if min(v*t%1,1-v*t%1)<d)
  W[mask]+=2*(r-l)
 return W
def intersection(W,I):
 mask=sum(1<<i for i in I)
 return sum(w for z,w in W.items() if z&mask==mask)
def roof(V):
 Z=sorted({F(i,v) for v in V for i in range(v//2+1)}|{F(1,2)})
 ans=F(0);times=[]
 for l,r in zip(Z,Z[1:]):
  A=[int(v*(l+r)/2) for v in V]
  z,i,j=min((F(v*(b+1)-u*a,v+u),i,j) for i,(v,a) in enumerate(zip(V,A)) for j,(u,b) in enumerate(zip(V,A)))
  t=max(l,min(r,F(A[i]+A[j]+1,V[i]+V[j])))
  val=min(min(v*t%1,1-v*t%1) for v in V)
  if val>ans:ans=val;times=[t]
  elif val==ans:times.append(t)
 return ans,times
A=(1,4,6,10,13,14,16,17,18,19,22,23,60)
Bv=tuple(v if v==14 else 3*v for v in A)
WA,WB=cells(A),cells(Bv)
for i,j in combinations(range(13),2):
 a,b=intersection(WA,(i,j)),intersection(WB,(i,j))
 assert a==b==pair(A[i],A[j])==pair(Bv[i],Bv[j])
ds=[]
for I in combinations(range(13),3):
 a,b=intersection(WA,I),intersection(WB,I)
 if a!=b:ds.append((abs(a-b),I,a,b))
print('A',A,'M',roof(A),'B',Bv,'M',roof(Bv))
print('safe measures',WA[0],WB[0])
print('triples differing',len(ds),'max delta',max(ds),'first',ds[0])
for V,W in ((A,WA),(Bv,WB)):
 hist=[sum(w for z,w in W.items() if z.bit_count()==k) for k in range(14)]
 mean=sum(k*w for k,w in enumerate(hist));var=sum(k*k*w for k,w in enumerate(hist))-mean**2
 print('variance',var,'approx',float(var))
# independently validate Fourier pair identity across different thresholds.
rng=random.Random(641);tests=0
for m in range(2,15):
 for _ in range(40):
  a,b=rng.sample(range(1,50),2)
  W=cells((a,b),m)
  assert intersection(W,(0,1))==pair(a,b,m),(a,b,m)
  g=gcd(a,b)
  assert (pair(a,b,m)==F(1,m*m))==(a//g%m==0 or b//g%m==0)
  tests+=1
print('pair controls',tests)
from math import lcm
L=lcm(*A);R=tuple(L//v for v in A)
g=0
for v in R:g=gcd(g,v)
assert g==1 and max(R)<13*sorted(R)[-2]
assert all(any(v%d==0 for v in R) for d in range(2,15))
t=F(10,27)
assert min(min(v*t%1,1-v*t%1) for v in R)==F(1,3)
n=0
for i,j in combinations(range(13),2):
 a,b=A[i],A[j];u,v=R[i],R[j]
 assert a*u==b*v==L
 for m in range(2,50):
  assert pair(a,b,m)==pair(u,v,m)
  n+=1
print('reciprocal L',L,'R',R,'witness',t,'clearance',F(1,3),'pair checks',n)
