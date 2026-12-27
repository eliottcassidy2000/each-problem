from math import gcd
from itertools import product,combinations
import random

def factors(n):
 D=[]
 for p in range(2,n+1):
  if n%p==0:
   e=0
   while n%p==0:n//=p;e+=1
   D.append((p,e))
  if n==1:break
 return D

def order(a,n):
 r=1;x=a%n
 while x!=1:r+=1;x=x*a%n
 return r

def sign_orbits(q,a,s):
 # Search assignments x(ad)=s*x(d), x(-d)=-x(d).
 seen={}
 k=0
 for d in range(1,q):
  if d in seen:continue
  k+=1;seen[d]=1;Q=[d]
  while Q:
   u=Q.pop()
   for v,h in ((a*u%q,s),(-u%q,-1)):
    z=h*seen[u]
    if v in seen:
     if seen[v]!=z:return 0
    else:seen[v]=z;Q.append(v)
 return 2**k

def pred(q,a,s):
 P=factors(q)
 ok=all(order(a,p)%4==2 for p,e in P) if s==-1 else all(order(a,p)%2==1 for p,e in P)
 if not ok:return 0
 k=0
 for d in range(3,q+1,2):
  if q%d:continue
  phi=sum(gcd(x,d)==1 for x in range(1,d))
  r=order(a,d)
  k+=phi//(r if s==-1 else 2*r)
 return 2**k

checks=0
for q in range(3,200,2):
 for a in range(1,q):
  if gcd(a,q)>1:continue
  for s in (-1,1):
   assert sign_orbits(q,a,s)==pred(q,a,s),(q,a,s)
   checks+=1
print('single multiplier signed checks',checks)

def sets(q):
 for bits in range(1<<((q-1)//2)):
  yield {d if bits>>(d-1)&1 else q-d for d in range(1,(q+1)//2)}
def full_signed(q,D):
 for a in range(1,q):
  if gcd(a,q)>1:continue
  A={a*d%q for d in D}
  if A!=D and A!={(-d)%q for d in D}:return False
 return True
for q in range(3,30,2):
 P=factors(q);expected=2**P[0][1] if len(P)==1 and P[0][0]%4==3 else 0
 U=[a for a in range(1,q) if gcd(a,q)==1]
 h=0;top=0;actual=0
 for D in sets(q):
  k=sum({a*d%q for d in D}==D for a in U)
  actual+=2*k==len(U)
  if k>h:h=k;top=0
  if k==h:top+=1
 assert actual==expected
 odd=lambda n:n//(n&-n)
 phi=len(U)
 exponent=sum((sum(gcd(x,d)==1 for x in range(1,d))//odd(sum(gcd(x,d)==1 for x in range(1,d))))//2 for d in range(3,q+1,2) if q%d==0)
 assert h==odd(phi) and top==2**exponent,(q,h,top)
 print('full',q,actual,'max signed',2*h,'maximizers',top)

def witnesses(q,k,V):
 U=[a for a in range(1,q) if gcd(a,q)==1]
 allowed=set(U)
 for v in V:
  g=gcd(v,q);d=q//g
  if d==1:return set()
  b=v//g%d
  bad={x for x in range(1,d) if gcd(x,d)==1 and g*min(x*b%d,d-x*b%d)<k}
  allowed={a for a in allowed if a%d not in bad}
 return allowed
rng=random.Random(639);checks=0
for q in range(3,150):
 for _ in range(50):
  k=rng.randrange(1,q//2+1);V=rng.sample(range(1,3*q),min(13,q))
  W={a for a in range(1,q) if gcd(a,q)==1 and all(min(a*v%q,q-a*v%q)>=k for v in V)}
  assert W==witnesses(q,k,V);checks+=1
print('all-shell clock tests',checks)
assert witnesses(15,2,(1,3))==witnesses(15,2,(1,9))
assert witnesses(15,4,(1,3))=={7,8}
assert witnesses(15,4,(1,9))=={4,11}
