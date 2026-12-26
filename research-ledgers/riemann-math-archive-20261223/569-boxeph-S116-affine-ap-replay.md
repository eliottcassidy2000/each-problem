# Transfer 569 replays
Run the two standard-library Python programs separately. Outputs follow their respective source.
```
from fractions import Fraction as F
from math import gcd
def exact(a,d,n):
 g=gcd(a,d);a//=g;d//=g
 V=list(range(a,a+n*d,d))
 # every peak at opposite slopes or turning point
 D={2*v for v in V}|{v+w for i,v in enumerate(V) for w in V[i+1:]}
 B=F(0);T=set()
 for q in D:
  for b in range(1,q//2+1):
   if gcd(b,q)!=1:continue # denominator may be a divisor rather than itself; below fix all divisors
   f=F(min(min(b*v%q,(-b*v)%q) for v in V),q)
   if f>B:B=f;T={F(b,q)}
   elif f==B:T.add(F(b,q))
 # add reduced divisors of all sums
 DD={k for q in D for k in range(1,q+1) if q%k==0}
 for q in DD-D:
  for b in range(1,q//2+1):
   if gcd(b,q)!=1:continue
   f=F(min(min(b*v%q,(-b*v)%q) for v in V),q)
   if f>B:B=f;T={F(b,q)}
   elif f==B:T.add(F(b,q))
 return B,T
def formula(a,d,n):
 g=gcd(a,d);a//=g;d//=g;s=2*a+(n-1)*d
 if d%2==0:return F(1,2),{F(1,2)}
 B=F(1,2)-F(n-1,2*s)
 if d==1 and a==1:return B,{F(k,s) for k in range(1,s//2+1) if gcd(k,s)==1}
 # m*k=(d-1)/2 mod d and move positively by 1/(d*s), other reflected
 k=(d-1)//2*pow(a,-1,d)%d if d>1 else 0
 t=(F(k,d)+F(1,d*s))%1;return B,{min(t,1-t)}
count=0
for n in range(2,16):
 for a in range(1,21):
  for d in range(1,16):
   x=exact(a,d,n);y=formula(a,d,n)
   assert x==y,(n,a,d,x,y)
   count+=1
 print('n',n,'checks',count,flush=True)
print('DONE',count)
---
n 2 checks 300
n 3 checks 600
n 4 checks 900
n 5 checks 1200
n 6 checks 1500
n 7 checks 1800
n 8 checks 2100
n 9 checks 2400
n 10 checks 2700
n 11 checks 3000
n 12 checks 3300
n 13 checks 3600
n 14 checks 3900
n 15 checks 4200
DONE 4200
---
from fractions import Fraction as F
from math import gcd
from itertools import product
# literal consecutive peak chart and inverse-unit formula
checks=peaks=0
for n in range(2,31):
 for a in range(1,n):
  M=a+n-1
  for q in range(M+1,2*M+1):
   h=min(a-1,q-M-1)
   for b in range(1,q):
    if gcd(b,q)!=1:continue
    inv=pow(b,-1,q);u=min(inv,q-inv)
    rr=[v*b%q for v in range(a,M+1)]
    z=min(min(x,q-x) for x in rr)
    assert z==1+h//u,(n,a,q,b,z,1+h//u)
    # local maximum iff both slope signs active
    predicted=(a<=z*u%q<=M and a<=(-z*u)%q<=M)
    literal=z in rr and q-z in rr
    assert predicted==literal
    checks+=1;peaks+=literal
print('consecutive denominator chart',checks,'local maxima',peaks)
c=0
for p in [2,3,5,7,11,13,17,19,23,29]:
 for k in range(1,9):
  q=p**k
  if q>100000:break
  for j in range(1,k+1):
   Q=p**j;g=q//Q
   # choose a few normalized unit multipliers; every unit is a permutation anyway
   for w in (g,g*(p+1),g*(2*p-1)):
    count=sum(13*min(w*x%q,-w*x%q)<=q for x in range(q) if x%p)
    N=2*(Q//13-(Q//p)//13)
    assert count==N*g
    c+=1
print('unit mask checks',c)
# Uniform composite unit-density cap via inclusion-exclusion error.
P=[2,3,5,7,11,13,17,19,23,29,31,37,41,43,47]
Q=[]
def rec(i,q,r):
 if i==len(P):
  if q>1:Q.append((q,r))
  return
 p=P[i]
 rec(i+1,q,r)
 z=r*F(p-1,2);w=q*p
 while z<=12:
  rec(i+1,w,z);z*=p;w*=p
rec(0,1,F(1))
eq=[]
for q,r in Q:
 B=F(2*sum(gcd(k,q)==1 for k in range(1,q//13+1)),sum(gcd(k,q)==1 for k in range(1,q)))
 assert B<=F(1,3)
 if B==F(1,3):eq.append(q)
print('exception list',len(Q),max(q for q,r in Q),'equality',sorted(eq))
---
consecutive denominator chart 415708 local maxima 142160
unit mask checks 489
exception list 137 840 equality [14, 18]

```
