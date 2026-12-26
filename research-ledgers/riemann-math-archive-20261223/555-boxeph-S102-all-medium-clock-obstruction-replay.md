# Transfer 555 exact CRT replay

```python
from math import gcd,lcm,isqrt
from fractions import Fraction as F
def prime(n):return n>=2 and all(n%d for d in range(2,isqrt(n)+1))
def crt(a,m,b,n):
 g=gcd(m,n);assert (b-a)%g==0
 M=m//g;N=n//g;t=(b-a)//g*pow(M,-1,N)%N if N>1 else 0
 return (a+m*t)%(m*N),m*N
def build(q):
 assert (q-1)%13==0;m=(q-1)//13
 if prime(q):
  R=list(range(m,12*m,m))+[5*m+1,12*m+1]
  charged={2*m:lcm(*range(1,q))}
 else:
  assert q==183
  R=list(range(m,12*m,m))+[61,12*m+1]
  charged={42:lcm(*(j for j in range(1,q) if j%61)),61:122}
 R.sort();assert len(R)==13 and len(set(R))==13
 P=q+1
 while not prime(P):P+=1
 # Set all phases at fresh P to 1; assigned runner also divisible designated small clocks.
 A=[];D=[]
 for r in R:
  a,d=crt(r,q,1,P)
  if r in charged:a,d=crt(a,d,0,charged[r])
  A.append(a);D.append(d)
 # force gcd1 via coprime active residues; active+ m may not be unit if composite,
 # but gcd(m,q)=1 and gcd(q-m,q)=1, gcd with P=1.
 u=A[0]+D[0];assert gcd(u,D[-1])==1
 A[-1],D[-1]=crt(A[-1],D[-1],1,u)
 V=[0]*13;V[0]=u;prev=u
 for i in range(1,13):
  V[i]=A[i]+D[i]*((prev-A[i])//D[i]+1);prev=V[i]
 assert gcd(*V)==1 and all(any(v%d==0 for v in V) for d in range(2,q))
 assert [v%q for v in V]==R and all(v%P==1 for v in V)
 assert min(min(r,q-r) for r in R)==m
 assert sum(y-x<m for x,y in zip(R,R[1:]))==2
 assert len([r for r in R if r in (m,q-m)])==2
 # certified new rational witness and source band.
 new=F(P-1,2*P)
 print('q',q,'residues',R,'assigned',list(charged),'primitive gcd',gcd(*V),'max digits',len(str(max(V))))
 print('all',q-2,'smaller denominators killed; local',F(m,q),'new time',(P-1)//2,'/',P,'clearance',new)
 assert new>F(1,13)
 return V
for q in [53,79,131,183,313,521]: 
 if q==183 or prime(q) and (q-1)%13==0:build(q)
# Stronger fixed-active version: all slack lifts preserve the ENTIRE local germ.
def fixed_active(q):
 m=(q-1)//13
 if prime(q):
  R=sorted(list(range(m,12*m,m))+[5*m+1,12*m+1]);charged={2*m:lcm(*range(1,q))}
 else:
  assert q==183
  R=sorted(list(range(m,12*m,m))+[61,12*m+1]);charged={42:lcm(*(j for j in range(1,q) if j%61)),61:122}
 P=q+1
 while not prime(P):P+=1
 a=max(range(1,P//2+1),key=lambda a:min(m*a%P,-m*a%P,(q-m)*a%P,-(q-m)*a%P))
 clearance=F(min(m*a%P,-m*a%P,(q-m)*a%P,-(q-m)*a%P),P)
 assert clearance>F(1,13)
 V=[m,q-m];prev=q-m
 for r in R[1:-1]:
  x,d=crt(r,q,((P-1)//2)*pow(a,-1,P)%P,P)
  if r in charged:x,d=crt(x,d,0,charged[r])
  v=x+d*((prev-x)//d+1);V.append(v);prev=v
 assert gcd(*V)==1 and sorted(v%q for v in V)==R
 assert all(any(v%d==0 for v in V) for d in range(2,q))
 actual=min(F(min(v*a%P,-v*a%P),P) for v in V)
 assert actual==clearance
 print('fixed-active',q,'new witness',F(a,P),'clearance',actual,'max digits',len(str(max(V))))
for q in [53,79,131,183,313,521]:fixed_active(q)
V=[14,15]+list(range(28,155,14))+[169]
assert len(V)==13 and gcd(*V)==1
def peak(V,denoms):
 return max((F(min(min(v*a%q,-v*a%q) for v in V),q),F(a,q)) for q in denoms for a in range(q//2+1))
print('archived board',V,'sieve peak',peak(V,range(2,14)),'global peak',peak(V,{x+y for x in V for y in V}))
assert peak(V,range(2,14))[0]==0
assert peak(V,{x+y for x in V for y in V})[0]==F(1,12)
# Exact lower height from product divisibility, fixed active endpoints.
for q in [53,79,131,183,313,521]:
 m=(q-1)//13;L=lcm(*range(1,q))
 lo=1;hi=L
 while lo<hi:
  mid=(lo+hi)//2
  if mid**11*m*(q-m)>=L:hi=mid
  else:lo=mid+1
 print('divisibility-only height lower',q,lo)
from random import Random
rng=Random(555);ok=no=0
for _ in range(1000):
 q=rng.randrange(3,85)
 R=rng.sample(range(1,q),rng.randint(1,min(q-1,13)))
 ps=[p for p in range(2,q+1) if q%p==0 and prime(p)]
 owners={p:next((r for r in R if r%(q//p)==0),None) for p in ps}
 if any(r is None for r in owners.values()):no+=1;continue
 M={r:1 for r in R}
 for d in range(2,q):
  p=next(p for p in ps if (q//p)%gcd(q,d)==0)
  r=owners[p];M[r]=lcm(M[r],d)
 V=[crt(r,q,0,M[r])[0] for r in R]
 assert all(v%q==r for v,r in zip(V,R)); assert all(any(v%d==0 for v in V) for d in range(2,q))
 ok+=1
print('random residue-owner criteria',ok,'constructible',no,'obstructed')

```

Output:
```text
q 53 residues [4, 8, 12, 16, 20, 21, 24, 28, 32, 36, 40, 44, 49] assigned [8] primitive gcd 1 max digits 25
all 51 smaller denominators killed; local 4/53 new time 29 / 59 clearance 29/59
q 79 residues [6, 12, 18, 24, 30, 31, 36, 42, 48, 54, 60, 66, 73] assigned [12] primitive gcd 1 max digits 37
all 77 smaller denominators killed; local 6/79 new time 41 / 83 clearance 41/83
q 131 residues [10, 20, 30, 40, 50, 51, 60, 70, 80, 90, 100, 110, 121] assigned [20] primitive gcd 1 max digits 60
all 129 smaller denominators killed; local 10/131 new time 68 / 137 clearance 68/137
q 183 residues [14, 28, 42, 56, 61, 70, 84, 98, 112, 126, 140, 154, 169] assigned [42, 61] primitive gcd 1 max digits 83
all 181 smaller denominators killed; local 14/183 new time 95 / 191 clearance 95/191
q 313 residues [24, 48, 72, 96, 120, 121, 144, 168, 192, 216, 240, 264, 289] assigned [48] primitive gcd 1 max digits 140
all 311 smaller denominators killed; local 24/313 new time 158 / 317 clearance 158/317
q 521 residues [40, 80, 120, 160, 200, 201, 240, 280, 320, 360, 400, 440, 481] assigned [80] primitive gcd 1 max digits 229
all 519 smaller denominators killed; local 40/521 new time 261 / 523 clearance 261/523
fixed-active 53 new witness 21/59 clearance 25/59 max digits 25
fixed-active 79 new witness 21/83 clearance 39/83 max digits 37
fixed-active 131 new witness 21/137 clearance 62/137 max digits 60
fixed-active 183 new witness 48/191 clearance 90/191 max digits 83
fixed-active 313 new witness 6/317 clearance 144/317 max digits 140
fixed-active 521 new witness 255/523 clearance 250/523 max digits 229
archived board [14, 15, 28, 42, 56, 70, 84, 98, 112, 126, 140, 154, 169] sieve peak (Fraction(0, 1), Fraction(1, 2)) global peak (Fraction(1, 12), Fraction(83, 168))
divisibility-only height lower 53 56
divisibility-only height lower 79 531
divisibility-only height lower 131 53848
divisibility-only height lower 183 9987623
divisibility-only height lower 313 827204499662
divisibility-only height lower 521 86186952858636296303
random residue-owner criteria 455 constructible 545 obstructed

```
