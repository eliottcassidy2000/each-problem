from math import gcd,lcm
from functools import reduce
def primes(q):
 p=2;out=[]
 while p*p<=q:
  if q%p==0:
   out.append(p)
   while q%p==0:q//=p
  p+=1
 if q>1:out.append(q)
 return out
def vp(x,p):
 e=0
 while x%p==0:e+=1;x//=p
 return e
def safe(v,q):
 r=v%q
 return 14*min(r,q-r)>=q
def target(q,n):
 P=primes(q);r=len(P);L=lcm(*range(1,q+1));B=lcm(*range(1,q))
 sqfree=all(vp(q,p)==1 for p in P)
 assert n>=r+(not (q%2==0 and sqfree))
 A=[]
 for p in P:
  if r==n and p==2:
   A.append(q//2);continue
  s=B//p**(vp(B,p)-vp(q,p)+1)
  d=q//p
  x=(p//2)*pow(s//d,-1,p)%p
  assert x
  A.append(s*x)
 if len(A)<n:
  u=1 if q==2 else ((q-1)//2 if q%2 else q//2-(1 if q%4==0 else 2))
  assert gcd(u,q)==1 and safe(u,q)
  while gcd(u,L)>1:u+=q
  for _ in range(n-len(A)):
   while u in A:u+=L
   A.append(u)
   u+=L
 assert reduce(gcd,A)==1
 assert len(set(A))==n
 if n>=2:
  D=reduce(gcd,(abs(a-A[0]) for a in A[1:]))
  t=lcm(L,D)*(max(A)+1)
  A=[a+t for a in A]
  assert max(A)<2*min(A) and reduce(gcd,A)==1
 return A
def verify(A,q):
 assert all(any(a%d==0 for a in A) for d in range(1,q))
 assert all(safe(a,q) for a in A)
 assert reduce(gcd,A)==1
C=0
for q in range(2,301):
 P=primes(q);n=len(P)+int(q%2!=0 or any(vp(q,p)>1 for p in P))
 for k in sorted({n,13}):
  A=target(q,k);verify(A,q);C+=1
print('primitive exact denominator cards',C)
for q in (6,12,15,30,105,210):
 P=primes(q);n=len(P)+int(q%2!=0 or any(vp(q,p)>1 for p in P))
 print(q,'least divisor-only owners including primitive spectator',n)
def ap(q):
 P=primes(q);assert len(P)==1
 B=lcm(*range(1,q));p=P[0]
 if q==p:
  r=(q+13)//14
 else:r=(q//p)*(p//2)
 assert all(safe(r+i,q) for i in range(13))
 d=gcd(B,q);assert r%d==0
 c=(r//d)*pow(B//d,-1,q//d)%(q//d)
 L=B*(c+q)
 A=list(range(L,L+13));verify(A,q)
 return A
C=0
for q in range(17,301):
 if len(primes(q))==1 and (q==primes(q)[0] or q>=28):
  A=ap(q);C+=1
print('consecutive exact denominator cards',C)
C=0
for q in range(17,301):
 if primes(q)!=[q]:continue
 B=lcm(*range(1,q))
 L=B*pow(B,-1,q)
 R=lcm(*(i*L+1 for i in range(12)))
 assert gcd(R,q)==1
 t=(q+13)//14
 T=1+R*(((t-1)*pow(R,-1,q))%q+q)
 A=[T*L]+[(T+i)*L+1 for i in range(12)]
 verify(A,q)
 assert all(gcd(a,b)==1 for i,a in enumerate(A) for b in A[i+1:])
 assert max(A)<2*min(A)
 C+=1
print('pairwise coprime exact denominator cards',C)
V=[31,32,36,74,145,210,231,260,304,459,500,552,616]
hits=[(q,p) for q in range(2,40) for p in range(1,q) if gcd(p,q)==1 and all(safe(p*v,q) for v in V)]
assert hits and min(q for q,p in hits)==39
print('archive q39 hits',hits)
for k in range(1,101):
 q0=14*2**vp(k,2)*7**vp(k,7)
 # verify via denominator reduction rather than quadratically many p
 assert q0//gcd(k,q0)==14 and all(q//gcd(k,q)!=14 for q in range(1,q0))
print('dilation checks',100)
