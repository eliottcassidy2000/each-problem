from math import gcd,lcm,isqrt
from functools import reduce
from fractions import Fraction as F
import random

def primes(n):
 return [p for p in range(2,n+1) if all(p%d for d in range(2,isqrt(p)+1))]
def order(p,L):
 k=1;x=p%L
 while x!=1%L:k+=1;x=x*p%L
 return k

def lift(V,L,p,j):
 n=len(V);L=lcm(L,*range(2,n+2),V[0])
 assert all(gcd(p,v)==1 for v in V) and gcd(p,L)==1
 h=order(p,L)*j
 u0=p**h;K=V[0]*u0*u0;M=p*L
 W=[K];U=[u0]
 for v in V[1:]:
  a=isqrt(K//v)+1
  u=a+(1-a)%M
  while v*u*u in W:u+=M
  w=v*u*u
  assert w>=K and u==1+((u-1)//M)*M
  W.append(w);U.append(u)
 assert len(set(W))==n and reduce(gcd,W)==1
 assert all(w%L==v%L for v,w in zip(V,W))
 assert all(w==v*u*u for v,w,u in zip(V,W,U))
 D=max(W)-K
 assert D<=2*n*M*isqrt(K*max(V))+2*n*M+n*n*M*M*max(V)
 assert all(any(v%d==0 for v in V)==any(w%d==0 for w in W) for d in range(2,n+2))
 t=F(1,2*K)
 clear=min(min(w*t%1,1-w*t%1) for w in W)
 if D<K:assert clear==F(K-D,2*K)
 return W,U,K,D,clear,L,h

def leg(n,p):
 x=pow(n%p,(p-1)//2,p)
 return -1 if x==p-1 else x

V=tuple(range(1,13))+(182,)
L=lcm(*range(2,15),5,7,11,13,19)
for j in (1,2,3):
 W,U,K,D,C,L,h=lift(V,L,17,j)
 print('canonical',j,'L',L,'exp',h,'K digits',len(str(K)),'D digits',len(str(D)),'defect <1/10^20',D*10**20<2*K)
 assert C>F(49,100)
 # Exact residues and all unramified character signs.
 for p in primes(300):
  if p!=2 and all(w%p for w in W):
   assert [leg(v,p) for v in V]==[leg(w,p) for w in W]
# Smaller independent fixtures (all heights sufficiently large by repetition).
rng=random.Random(640);checks=0;ch=0
for n in range(3,10):
 for _ in range(40):
  V=(1,)+tuple(sorted(rng.sample(range(2,35),n-1)))
  L=lcm(*range(2,n+2),rng.choice((5,7,11,13)))
  p=next(p for p in primes(100) if gcd(p,L)==1 and all(v%p for v in V))
  W,U,K,D,C,L,h=lift(V,L,p,3)
  for ell in primes(100):
   if ell!=2 and all(w%ell for w in W):
    assert [leg(v,ell) for v in V]==[leg(w,ell) for w in W];ch+=1
  if D<K:assert F(1,2)-C==F(D,2*K)
  checks+=1
print('random lifts',checks,'character checks',ch)
def smooth_lift(V,K,L=1):
 W=[];U=[]
 for v in V:
  p,q=[p for p in primes(v) if v%p==0][:2]
  R=L
  for f in (p,q):
   while R%f==0 and R>1:R//=f
  B1=order(p,R);B2=order(q,R)
  P=p**B1;Q=q**B2
  best=None;bestu=None;b=1
  while v*b*b<=2*K:
   a=1
   # first a=p^i with v*(a*b)^2 >= K
   while v*(a*b)**2<K:a*=P
   while v*(a*b)**2 in W:a*=P
   w=v*(a*b)**2
   if best is None or w<best:best=w;bestu=a*b
   b*=Q
  W.append(best);U.append(bestu)
 assert len(set(W))==len(V) and reduce(gcd,W)==1
 assert all(w==v*u*u for v,w,u in zip(V,W,U))
 # Every prime of u belongs to v, so ramification retained.
 for v,u in zip(V,U):
  for p in primes(v):
   if v%p==0:
    while u%p==0:u//=p
  assert u==1
 D=max(W)-K
 print('smooth target digits',len(str(K)),'L',L,'relative spread',float(F(D,K)))
 assert D<K
 assert all(w%L==v%L for v,w in zip(V,W))
 assert all(any(w%d==0 for w in W) for d in range(2,len(V)+2))
 assert min(min(F(w,2*K)%1,1-F(w,2*K)%1) for w in W)==F(K-D,2*K)
 return W,U
V=tuple(6*k for k in range(1,13))+(143,)
for digits in (30,100,300):
 smooth_lift(V,10**digits)

for L in (5,30):
 smooth_lift(V,10**1000,L)
W,U=smooth_lift(V,10**300)
assert 1000*(max(W)-10**300)<43*10**300
W,U=smooth_lift(V,10**1000,30)
assert 1000*(max(W)-10**1000)<34*10**1000
