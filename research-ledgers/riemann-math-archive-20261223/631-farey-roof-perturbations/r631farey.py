from fractions import Fraction as F
from itertools import combinations
from math import gcd
import random
def exact(V):
 Z=sorted({F(i,v) for v in V for i in range(v//2+1)}|{F(1,2)})
 best=F(0);ts=[]
 for l,r in zip(Z,Z[1:]):
  m=(l+r)/2;A=[int(v*m) for v in V]
  # use integer cross multiplication rather than Fraction per pair
  num,den=1,1;ij=(0,0)
  for i,(v,a) in enumerate(zip(V,A)):
   for j,(w,b) in enumerate(zip(V,A)):
    p,q=v*(b+1)-w*a,v+w
    if p*den<num*q:num,den,ij=p,q,(i,j)
  i,j=ij;t=F(A[i]+A[j]+1,V[i]+V[j])
  if t>r:t=r
  if t<l:t=l
  M=min(min(v*t%1,1-v*t%1) for v in V)
  if M>best:best=M;ts=[t]
  elif M==best and t not in ts:ts.append(t)
 return best,ts
def missing_one(m,K):
 D=m+2;h,r=divmod(K,D)
 if 2<=r<=D-2:return F(2,D),F(1,D)
 if r in (0,1):l=F(h,K+2);s=F(h+1,K+m)
 else:l=F(h+1,K+2);s=F(h+2,K+m)
 return max((2*l,l),(1-m*s,s))
def pass_at(V,t,M):
 return all(M<=v*t%1<=1-M for v in V)
# complete finite single-killer controls
n=0
for m in range(4,21):
 for K in range(m+1,101):
  M,t=missing_one(m,K)
  assert pass_at(list(range(2,m+1))+[K],t,M)
  assert exact(list(range(2,m+1))+[K])[0]==M,(m,K,M)
  n+=1
print('missing-one controls',n,flush=True)
R=random.Random(631);n=0
for m in range(2,13):
 D=m+1
 for i in range(80):
  E=sorted(R.sample(range(D,9*D+1),3));V=list(range(1,D))+E
  multiples=[k for k in E if k%D==0]
  M,ts=exact(V)
  if not multiples:assert M==F(1,D)
  else:
   K=min(multiples);U=F(K,D*(K+1));assert M<=U
   if K>D:assert (M==U)==pass_at(E,U,U)
  n+=1
print('AP mixed triple controls',n,flush=True)
# archive cases and compatibility certificate
for P,E in [(list(range(2,13)),[169,182]),(list(range(2,13)),[169,196]),(list(range(2,13)),[169,210]),(list(range(2,13)),[182,196]),(list(range(1,12)),[312,364]),(list(range(1,12)),[168,338])]:
 print(P[0],E,exact(P+E),flush=True)
