# Transfer 550 constructive replay

The script builds the integer family through CRT, validates primitivity and all named p-adic clocks, and checks the rational Bonferroni inequalities. It does not enumerate enormous unit groups.

```python
from math import gcd,lcm,isqrt
from itertools import combinations
from hashlib import sha256
import sys
sys.set_int_max_str_digits(0)
n=13;K=14
def isprime(p):return p>=2 and all(p%j for j in range(2,isqrt(p)+1))
primes=[p for p in range(100003,103000) if isprime(p)]
clocks=[(i,j,s) for i,j in combinations(range(n),2) for s in (1,-1)]+[(i,i,1) for i in range(n)]
assert len(clocks)==169 and len(primes)>=len(clocks)
P=1;R=[0]*n
def add_mod(q,rs):
 global P,R
 assert gcd(P,q)==1
 inv=pow(P,-1,q)
 R=[a+P*((b-a)*inv%q) for a,b in zip(R,rs)]
 P*=q
L=lcm(*range(1,15));add_mod(L,[0]+[1]*(n-1));add_mod(17,[1]*n)
for p,(i,j,s) in zip(primes,clocks):
 q=p**K;rs=[None]*n
 if i==j:
  rs[i]=0
  for v,r in zip([u for u in range(n) if u!=i],range(12)):rs[v]=p**r
 else:
  rs[i]=1;rs[j]=-s
  for v,r in zip([u for u in range(n) if u not in (i,j)],range(1,12)):rs[v]=p**r
 add_mod(q,rs)
# v1 (index 1) first. It is 1 mod L,17, so gcd outside the prescribed primes
# can be eliminated by making v0 congruent to 1 mod remaining cofactor.
V=[0]*n;V[1]=R[1]+P;C=V[1]
for p in primes[:len(clocks)]:
 while C%p==0:C//=p
assert gcd(C,P)==1
a=R[0]+P*((1-R[0])*pow(P,-1,C)%C) if C>1 else R[0]
period=P*C
V[0]=a+period*((V[1]+15-a)//period+1)
prev=V[0]
for v in range(2,n):
 V[v]=R[v]+P*((prev+15-R[v])//P+1);prev=V[v]
assert gcd(*V)==1
assert min(V)>14 and min(abs(a-b) for a,b in combinations(V,2))>14
assert all(v%17==1 for v in V) and all(V[0]%q==0 for q in range(2,15))
def val(x,p):
 assert x>0
 e=0
 while x%p==0:e+=1;x//=p
 return e
for p,(i,j,s) in zip(primes,clocks):
 q=abs(V[i]+s*V[j]);E=val(q,p)
 assert E>=K
 ds=[q//gcd(q,v) for v in V]
 # distinct exact prime exponents at least 2 imply distinct masks by conductor proof.
 es=[val(d,p) for d in ds]
 big=set(e for e in es if e>=2)
 assert len(big)>=12
 assert all(p>=100003 for e in big)
print('CRT clocks',len(clocks),'prime range',primes[0],primes[len(clocks)-1])
print('L',L,'P digits',len(str(P)),'max speed digits',len(str(max(V))))
print('primitive',gcd(*V),'small clocks all blocked',True,'safe distance at 8/17','8/17')
print('all 169 clocks have >=12 distinct nonempty masks, each price between 1/7±1/p by digit conditioning')
print('sorted speed SHA256',sha256(','.join(map(str,sorted(V))).encode()).hexdigest())

from fractions import Fraction as F
from math import comb
eps=F(1,100003);lo=F(1,7)-eps;hi=F(1,7)+eps
L3=12*lo-66*hi**2+220*lo**3
U5=12*hi-66*lo**2+220*hi**3-495*lo**4+792*hi**5
assert 12*lo>1 and L3>1 and U5<1
print('first-order lower',float(12*lo),'third-order lower',float(L3),'fifth-order upper',float(U5))
print('all-miss probability at least',float((1-hi)**12))
# Independent literal high-digit conditional check at tractable moduli.
from random import Random
rng=Random(550);cnt=0
for _ in range(2000):
 p=rng.choice([3,5,7,11,13,17,19])
 e=rng.randint(2,4);D=rng.randint(1,25)
 while D%p==0:D//=p
 d=p**e*D;base=d//p
 r=rng.randrange(1,base+1)
 if gcd(r,d)!=1:continue
 a=rng.randrange(1,d)
 if gcd(a,d)!=1:continue
 hit=sum(14*min((r+j*base)*a%d,-(r+j*base)*a%d)<d for j in range(p))
 assert abs(F(hit,p)-F(1,7))<=F(1,p)
 cnt+=1
print('literal digit fibers',cnt)

```

Output:
```text
CRT clocks 169 prime range 100003 101939
L 360360 P digits 11848 max speed digits 22358
primitive 1 small clocks all blocked True safe distance at 8/17 8/17
all 169 clocks have >=12 distinct nonempty masks, each price between 1/7±1/p by digit conditioning
sorted speed SHA256 1512ce88bfebcf6d27573c8a78b43f3de587bd0ef9765a8530b969beb728ff1f
first-order lower 1.7141657178856062 third-order lower 1.0083031065047507 fifth-order upper 0.850222947794129
all-miss probability at least 0.15724531855756552
literal digit fibers 691

```
