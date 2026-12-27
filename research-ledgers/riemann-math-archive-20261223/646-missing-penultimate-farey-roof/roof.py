from fractions import Fraction as F
from math import gcd,lcm
# Independent zero-cell exact optimization.
def exact(V):
 Z=sorted({F(i,v) for v in V for i in range(v//2+1)}|{F(1,2)})
 best=F(0)
 for l,r in zip(Z,Z[1:]):
  m=(l+r)/2; A=[int(v*m) for v in V]
  num,den=1,1;ij=(0,0)
  for i,(v,a) in enumerate(zip(V,A)):
   for j,(w,b) in enumerate(zip(V,A)):
    p,q=v*(b+1)-w*a,v+w
    if p*den<num*q:num,den,ij=p,q,(i,j)
  i,j=ij;t=max(l,min(r,F(A[i]+A[j]+1,V[i]+V[j])))
  M=min(min(v*t%1,1-v*t%1) for v in V)
  best=max(best,M)
 return best
def check(V,t,M):
 assert all(M<=v*t%1<=1-M for v in V),(V,t,M)
n=0
for q in range(3,25):
 s=next(b for b in range(2,q) if gcd(b,q)==1);p=pow(s,-1,q)
 C=list(range(1,q))+[q+1]
 for K in range(q,9*q+1):
  if K==q+1:continue
  if K%q!=0:
   t,M=F(1,q),F(1,q)
  elif 2*K>=q*s:
   t,M=F(p,q)-F(1,q*(K+s)),F(K,q*(K+s))
  else:continue
  check(C+[K],t,M);assert exact(C+[K])==M,(q,K,M)
  n+=1
print('single extra controls',n,flush=True)
n=0
for q in range(3,26):
 s=next(b for b in range(2,q) if gcd(b,q)==1);p=pow(s,-1,q)
 C=list(range(1,q))+[q+1]
 for K in range(lcm(q,q+2),(q+1)**2,lcm(q,q+2)):
  M=F(K,q*(K+s));t=F(p,q)-F(1,q*(K+s))
  check(C+[K],t,M);assert exact(C+[K])==M,(q,K,M)
  n+=1
print('compact covering controls',n,flush=True)
