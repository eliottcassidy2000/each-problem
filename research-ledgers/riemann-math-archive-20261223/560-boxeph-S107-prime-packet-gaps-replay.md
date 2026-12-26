# Transfer 560 exact replay

Run `python replay.py` (SymPy supplies only prime enumeration and primality for validation). The CRT checks are exact integer, and the Farey computations use rational endpoints. Huge CRT examples are certified by checking their named divisibilities, not by enumeration of an enormous Farey list.

```python
from fractions import Fraction as F
from math import gcd
from sympy import primerange
from functools import reduce
from random import Random

def good(k,lam):
 R=sorted({F(a,b) for b in range(1,k+1) for a in range(b+1) if gcd(a,b)==1})
 return [(a+lam/a.denominator,b-lam/b.denominator) for a,b in zip(R,R[1:]) if a+lam/a.denominator<=b-lam/b.denominator]
def gap(k,lam):
 G=good(k,lam);assert G
 return max([b[0]-a[1] for a,b in zip(G,G[1:])]+[1+G[0][0]-G[-1][1]])
for k in range(1,14):print(k,len(good(k,F(1,14))),gap(k,F(1,14)))
G=good(12,F(1,14));print('12 internal max',max(b[0]-a[1] for a,b in zip(G,G[1:])),'full bank',G)
# Inverse-address compiler. Includes isolated threshold points.
def compiler(k,s):
 q0=k+1;lam=F(1,k+s);G=[]
 for q in range(q0,k+s+1):
  for a in range(1,q):
   if gcd(a,q)!=1:continue
   u=pow(a,-1,q);v=q-u
   if max(u,v)>k:continue
   eta=F(1,q)-lam
   G.append((F(a,q)-eta/u,F(a,q)+eta/v))
 return sorted(G)
checks=0
for k in range(2,51):
 for s in range(1,min(k,7)+1):
  assert compiler(k,s)==good(k,F(1,k+s));checks+=1
print('inverse address exact checks',checks)
# CRT empty peak window, no giant Farey sweep required.
def crt(a,m,b,p):
 if m==1:return b%p
 return a+m*((b-a)*pow(m,-1,p)%p)

def fence(s,L):
 prs=iter(primerange(2,100000));Q0=A0=0;P=1;owners={}
 for j in range(s):
  for h in range(0 if j==0 else 1,L+1):
   p=int(next(prs));owners[j,h]=p
   Q0=crt(Q0,P,-j,p);A0=crt(A0,P,-h,p);P*=p
 q=8*s*P+Q0;a=P+A0
 assert 0<a<a+L<q and (s-1)*(a+L)<q
 for j in range(s):
  lo=(a*(q+j)+q-1)//q;hi=((a+L)*(q+j))//q
  assert all(gcd(t,q+j)>1 for t in range(lo,hi+1))
  for h in range(0 if j==0 else 1,L+1):
   assert (q+j)%owners[j,h]==(a+h)%owners[j,h]==0
 eta=F(1,q)-F(1,q+s-1);Lbad=F(L,q)-2*eta
 assert Lbad*(q+s-1)>=L
 return q,a,Lbad*(q+s-1),len(owners)
for s in range(1,6):
 for L in (2,3,4,8,12):
  q,a,w,n=fence(s,L)
  if L in (3,8):print('fence',s,L,'q digits',len(str(q)),'q',q if len(str(q))<15 else 'large','a',a if len(str(a))<15 else 'large','lower scaled width',float(w),'owners',n)
# Direct literal maximal verify for small k and s including first failure at s=2, k=19.
for k in (12,13,19,26,33,34,37,38,43):
 l=F(1,k+2);print('near-tight',k,'max gap',gap(k,l),'2lambda',2*l)
from sympy import isprime
checks=0
for p in range(2,61):
 k=p-1
 if isprime(p):
  for l in (F(1,3*p),F(1,2*p),F(3,4*p),F(1,p),F(1,p+1)):
   assert gap(k,l)==2*l,(p,l);checks+=1
 else:
  l=(F(1,p)+F(1,p+1))/2
  assert gap(k,l)>2*l,(p,l);checks+=1
print('prime characterization exact checks',checks)
# Exact near-threshold mass for s=2: reciprocal unit harmonics.
for q in range(3,80):
 m=sum(b-a for a,b in good(q-1,F(1,q+1)))
 assert m==2*sum(F(1,u) for u in range(1,q) if gcd(u,q)==1)/ (q*(q+1))
print('near-threshold mass checks',77)
```

## Actual output
```
1 1 1/7
2 2 1/7
3 4 1/7
4 6 1/7
5 10 1/7
6 12 1/7
7 18 1/7
8 20 1/7
9 22 1/7
10 22 1/7
11 18 1/7
12 16 1/7
13 6 2/7
12 internal max 89/1176 full bank [(Fraction(1, 14), Fraction(13, 168)), (Fraction(15, 98), Fraction(13, 84)), (Fraction(3, 14), Fraction(3, 14)), (Fraction(29, 126), Fraction(13, 56)), (Fraction(43, 140), Fraction(13, 42)), (Fraction(5, 14), Fraction(5, 14)), (Fraction(43, 112), Fraction(27, 70)), (Fraction(71, 154), Fraction(13, 28)), (Fraction(15, 28), Fraction(83, 154)), (Fraction(43, 70), Fraction(69, 112)), (Fraction(9, 14), Fraction(9, 14)), (Fraction(29, 42), Fraction(97, 140)), (Fraction(43, 56), Fraction(97, 126)), (Fraction(11, 14), Fraction(11, 14)), (Fraction(71, 84), Fraction(83, 98)), (Fraction(155, 168), Fraction(13, 14))]
inverse address exact checks 328
fence 1 3 q digits 4 q 1680 a 368 lower scaled width 3.0 owners 4
fence 1 8 q digits 10 q 1784742960 a 257508038 lower scaled width 8.0 owners 9
fence 2 3 q digits 7 q 8535240 a 641288 lower scaled width 3.000000117161322 owners 7
fence 2 8 q digits 23 q large a large lower scaled width 8.0 owners 17
fence 3 3 q digits 12 q 155894805780 a 11776575458 lower scaled width 3.0000000000128293 owners 10
fence 3 8 q digits 38 q large a large lower scaled width 8.0 owners 25
fence 4 3 q digits 16 q large a large lower scaled width 3.0000000000000004 owners 13
fence 4 8 q digits 55 q large a large lower scaled width 8.0 owners 33
fence 5 3 q digits 22 q large a large lower scaled width 3.0 owners 16
fence 5 8 q digits 73 q large a large lower scaled width 8.0 owners 41
near-tight 12 max gap 1/7 2lambda 1/7
near-tight 13 max gap 2/15 2lambda 2/15
near-tight 19 max gap 1/9 2lambda 2/21
near-tight 26 max gap 33/448 2lambda 1/14
near-tight 33 max gap 668/11375 2lambda 2/35
near-tight 34 max gap 271/3168 2lambda 1/18
near-tight 37 max gap 190/3627 2lambda 2/39
near-tight 38 max gap 1127/22000 2lambda 1/20
near-tight 43 max gap 1588/34965 2lambda 2/45
prime characterization exact checks 127
near-threshold mass checks 77
```
