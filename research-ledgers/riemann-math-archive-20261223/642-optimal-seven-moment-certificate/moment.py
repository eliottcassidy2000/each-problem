from fractions import Fraction as F
from math import comb,gcd
from itertools import combinations
from collections import defaultdict
def cells(V,m=7):
 d=F(1,2*m)
 S=sorted({F(0),F(1,2)}|{x for v in V for k in range(v//2+1) for x in (F(k,v)+d/v,F(k,v)-d/v) if 0<x<F(1,2)})
 H=[F(0)]*(len(V)+1)
 for l,r in zip(S,S[1:]):
  t=(l+r)/2
  j=sum(min(v*t%1,1-v*t%1)<d for v in V)
  H[j]+=2*(r-l)
 return H
def append_indep(H):
 A=[F(0)]*(len(H)+1)
 for j,p in enumerate(H):A[j]+=F(6,7)*p;A[j+1]+=F(1,7)*p
 return A
def roots_bank(n,m):
 for R in combinations(range(1,n+1),m):
  # product ∏(1-j/r); require nonpositive on all positive j.
  P=[]
  for j in range(n+1):
   f=F(1)
   for r in R:f*=1-F(j,r)
   P.append(f)
  if max(P[1:])<=0:yield R,P
banks={m:list(roots_bank(13,m)) for m in range(1,14)}
def optimal(H,m):
 return max((sum(x*y for x,y in zip(H,P)),R) for R,P in banks[m])
for V in [tuple(range(1,13)),tuple(range(1,12))+(13,)]:
 H=cells(V);A=append_indep(H)
 print('V',V,'H0',H[0],'H11',H[11],'H12',H[12], 'limit safe',A[0])
 C=H[0]+H[11]+11*H[12]
 B=A[0]-A[12]-12*A[13]
 print('B11 limit',B,'coeff',C,'cut',C/(-B))
 for m in range(1,14):
  val,R=optimal(A,m)
  print('m',m,'bound',val,float(val),'roots',R)
for V,cut,d6,d7 in [(tuple(range(1,13)),109,24,2),(tuple(range(1,12))+(13,),8,4,5)]:
 H=cells(V);A=append_indep(H)
 def err(P):return sum(h*abs(P[j+1]-P[j]) for j,h in enumerate(H))
 W7=max((sum(x*y for x,y in zip(A,P)),R,P) for R,P in banks[7])
 assert err(W7[2])<d7*W7[0]
 assert all(sum(x*y for x,y in zip(A,P))+err(P)/d6<0 for R,P in banks[6])
 C=H[0]+H[11]+11*H[12];B=A[0]-A[12]-12*A[13]
 assert B+C/cut<0
 for d in (cut,cut+1,cut+2):
  for w in (1,13,13*(d+1)):
   if gcd(d,w)>1:continue
   H2=cells(tuple(d*v for v in V)+(w,))
   assert H2[0]-H2[12]-12*H2[13]<0
   assert sum(x*y for x,y in zip(H2,W7[2]))>0
   print('finite',d,w,'safe',H2[0],'B11',H2[0]-H2[12]-12*H2[13],flush=True)
def roof(V):
 Z=sorted({F(i,v) for v in V for i in range(v//2+1)}|{F(1,2)})
 ans=F(0)
 for l,r in zip(Z,Z[1:]):
  A=[int(v*(l+r)/2) for v in V]
  z,i,j=min((F(v*(b+1)-u*a,v+u),i,j) for i,(v,a) in enumerate(zip(V,A)) for j,(u,b) in enumerate(zip(V,A)))
  t=max(l,min(r,F(A[i]+A[j]+1,V[i]+V[j])))
  ans=max(ans,min(min(v*t%1,1-v*t%1) for v in V))
 return ans
assert roof(tuple(range(1,13)))==F(1,13)
assert roof(tuple(range(1,12))+(13,))==F(1,12)
