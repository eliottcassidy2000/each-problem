# Standalone replay
## rank.py
```python
from fractions import Fraction as F
from itertools import combinations
from math import comb
p=F(1,7);b=F(2052,16807)
def parts(n,k=1):
 if n==0:yield ()
 for i in range(k,n+1):
  for q in parts(n-i,i):yield (i,)+q
def coef(k,m):
 return sum((-1)**(k+j)*comb(13-m,j)*p**j for j in range(min(5-k,13-m)+1))
def loss(c,k,r):
 return min(-c*p**k,c*(p**(k-r)-p**k))
one=[b+loss(coef(k,k),k,1) for k in range(2,6)]
print('rank 1 floors',one)
worst=(F(1),None);count=0
for m in range(3,11):
 bank=[]
 for groups in parts(m):
  if len(groups)<2 or m-max(groups)<2 or sum(m-g<=5 for g in groups)<2:continue
  G=[i for i,a in enumerate(groups) for _ in range(a)]
  lower=b
  for k in range(2,min(5,m)+1):
   c=coef(k,m)
   for S in combinations(range(m),k):
    t=len(set(G[i] for i in range(m) if i not in S));r=2-min(2,t)
    if r:lower+=loss(c,k,r)
  count+=1;bank.append((lower,groups))
  worst=min(worst,(lower,(m,groups)))
 print('m',m,'patterns',len(bank),'floor',min(bank))
assert worst==(F(108,2401),(3,(1,1,1))) and count==34
h=int(F(3*13*330)/worst[0])+1
assert F(3*13*330,h)<worst[0]
print('rank2 floor',worst,'patterns',count,'H',h,'radius',2*h-2)
```
## scan.py
```python
from fractions import Fraction as F
from math import comb,lcm,gcd
from collections import defaultdict
from random import Random

def hist(V,q=7):
 L=lcm(*V)*2*q;E=defaultdict(int)
 for v in V:
  z=L//(2*q*v)
  for j in range(v):
   E[(2*q*j-1)*z%L]+=1; E[(2*q*j+1)*z%L]-=1
 C=len(V);last=0;H=[0]*(len(V)+1)
 for a in sorted(E):
  H[C]+=a-last; C+=E[a];last=a
 H[C]+=L-last
 return [F(x,L) for x in H]
def B(H,k=5):return sum(h*sum((-1)**j*comb(i,j) for j in range(min(k,i)+1)) for i,h in enumerate(H))
def blockers(V):return all(any(x%q==0 for x in V) for q in range(8,15))
n=13
P=[F(comb(n,i)*6**(n-i),7**n) for i in range(n+1)]
b=B(P)
print('binomial B5',b,float(b),'safe',P[0],flush=True)
# L1 Jackson error <= 3/(2H); choose H floor+1
h=int(F(3*13*330,2)/b)+1
print('uniform relation H',h,'Fourier radius',2*h-2, 'smoothing error',F(3*13*330,2*h),flush=True)
V=[27,36,46,70,101,114,117,121,140,160,194,277,293];W=[33*x for x in V]
assert gcd(*V)==1 and blockers(V) and blockers(W)
A=hist(V);D=hist(W);assert A==D
print('archive exact B5',B(A),float(B(A)),'safe',A[0],flush=True)
print('other odd orders',[(k,float(B(A,k))) for k in range(1,14,2)],flush=True)
R=Random(527)
for m in [23,150,600,2000]:
 vals=[];block=[];tvs=[]
 for j in range(64):
  v=R.sample(range(m,13*m),13)
  H=hist(v);b5=B(H);vals.append(b5);tvs.append(sum(abs(x-y) for x,y in zip(H,P))/2)
  if blockers(v):block.append(b5)
 print(m,'positive',sum(x>0 for x in vals),'mean',float(sum(vals)/len(vals)),'TV',float(sum(tvs)/len(tvs)),'blockers',len(block),'blocker positives',sum(x>0 for x in block),flush=True)
```
## Output
```text
rank 1 floors [Fraction(2028, 16807), Fraction(1908, 16807), Fraction(2040, 16807), Fraction(2046, 16807)]
m 3 patterns 1 floor (Fraction(108, 2401), (1, 1, 1))
m 4 patterns 3 floor (Fraction(184, 2401), (2, 2))
m 5 patterns 5 floor (Fraction(197, 2401), (2, 3))
m 6 patterns 9 floor (Fraction(200, 2401), (1, 1, 4))
m 7 patterns 8 floor (Fraction(1182, 16807), (2, 5))
m 8 patterns 5 floor (Fraction(1832, 16807), (3, 5))
m 9 patterns 2 floor (Fraction(2013, 16807), (4, 5))
m 10 patterns 1 floor (Fraction(2040, 16807), (5, 5))
rank2 floor (Fraction(108, 2401), (3, (1, 1, 1))) patterns 34 H 286120 radius 572238
binomial B5 2052/16807 0.12209198548223954 safe 13060694016/96889010407
uniform relation H 52707 Fourier radius 105412 smoothing error 2145/17569
archive exact B5 -41667215706285626747/115699234063819966560 -0.3601338940869902 safe 113540572853872435/826423100455856904
other odd orders [(1, -0.8571428571428571), (3, -0.26320841184382354), (5, -0.3601338940869902), (7, -0.29135043991202203), (9, 0.026211295534185705), (11, 0.13150897946916473), (13, 0.13738794667192047)]
23 positive 0 mean -0.3467056228999967 TV 0.021653520241544214 blockers 5 blocker positives 0
150 positive 64 mean 0.05178401464289066 TV 0.008209851499651496 blockers 7 blocker positives 7
600 positive 64 mean 0.10404952761553918 TV 0.0037874286997431152 blockers 7 blocker positives 7
2000 positive 64 mean 0.11677271583510394 TV 0.0019463639597469837 blockers 8 blocker positives 8
```
