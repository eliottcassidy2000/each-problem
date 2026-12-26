# Transfer 558 replay

Save the two Python files in a common directory and run `python replay.py`. All modulus and maximum comparisons are exact rational/integer operations; the finite exceptional order bank is exhaustive by the factor bound in the proof.

## masks.py
```python
from math import gcd
from fractions import Fraction as F
T=F(52,5);P=[2,3,5,7,11,13,17,19,23,29,31,37,41];out=[]
def rec(j,q,R):
 if j==len(P):
  if q>=2 and R<T:out.append(q)
  return
 p=P[j]
 rec(j+1,q,R)
 f=F(p-1,2);e=1
 while R*f<T:
  rec(j+1,q*p**e,R*f);f*=p;e+=1
rec(0,1,F(1))
def bad(q):
 if q==1:return F(1)
 u=sum(gcd(i,q)==1 for i in range(1,q));b=2*sum(gcd(i,q)==1 for i in range(1,(q-1)//13+1));return F(b,u)
print('exception bank',len(out),max(out));print('over 1/4',[(q,bad(q)) for q in sorted(out) if bad(q)>F(1,4)]);print('equal 1/4',[q for q in sorted(out) if bad(q)==F(1,4)])
# For q outside bank A(q)<1/4; a doubled reduction outside bank is also <1/4,
# only need test q or q/2 in finite exception bank, or q=2.
Q=sorted(set(out)|{2*q for q in out}|{2});mx=F(0);eq=[]
for q in Q:
 z=F(3,4)*bad(q)+F(1,4)*bad(q//gcd(q,2))
 assert z<=F(1,4),(q,z)
 if z==F(1,4):eq.append((q,bad(q),bad(q//gcd(q,2))))
print('mixed bank',len(Q),max(Q),'equality',eq)
```

## replay.py
```python
from fractions import Fraction as F
from math import gcd
from random import Random
from itertools import combinations
exec(open('masks.py').read())
def maximum(V):
 H=max(V);best=F(0);P=[]
 for q in range(2,2*H+1):
  for a in range(1,q//2+1):
   if gcd(a,q)!=1:continue
   v=F(min(min(a*w%q,q-a*w%q) for w in V),q)
   if v>best:best=v;P=[F(a,q)]
   elif v==best:P.append(F(a,q))
 return best,P
# exact all-p family checks
n=0
for p in range(3,11):
 for d in range(1,4):
  for w in range(1,2*p*d+2):
   V=sorted(set([d*i for i in range(1,p)]+[w]));m=w//(p*d)
   want=F(1,p) if w%(p*d) else F(m,p*m+1)
   assert maximum(V)[0]==want,(p,d,w,V,want)
   n+=1
print('exact AP+1 checks',n)
# random four outsider peak checks, all integer and arbitrary d
rng=Random(558)
for _ in range(3000):
 d=rng.randrange(1,101);Q=13*d
 W=rng.sample(range(1,Q),min(4,Q-1))
 assert any(all(13*min(k*w%Q,Q-k*w%Q)>=Q for w in W) for k in range(1,Q) if k%13)
print('four-peak checks',3000)
for j in range(2):
 W=[13+182*j,39+182*j,65+182*j,91+182*j,26+182*j];V=[14*i for i in range(1,13)]+W
 assert all(any(13*min(k*w%182,182-k*w%182)<182 for w in W) for k in range(182) if k%13)
 print('sharp five',j,maximum(V))
# exact harmonic lower bound on random 5-core + largest speed
for _ in range(200):
 C=sorted(rng.sample(range(1,31),5));W=rng.randrange(C[-1]+1,51);M=maximum(C)[0];a,b=C[-1],C[-2];h=F(2*a*b,a+b)
 L=min(M*W/(W+h),F(W,2*(W+a)))
 assert maximum(C+[W])[0]>=L,(C,W,M,L)
print('harmonic lower checks',200)
# Closed-form five-killer lift: exact proof below, arithmetic verification over a sample.
for j in range(4):
 D=182*j+79;B=14*j+6;t=F(53*j+23,D)
 W=[13+182*j,39+182*j,65+182*j,91+182*j,26+182*j];V=[14*i for i in range(1,13)]+W
 assert maximum(V)==(F(B,D),[t])
print('four exact translated five-killer rungs agree')
```

## Observed output
```
exception bank 110 660
over 1/4 [(14, Fraction(1, 3)), (18, Fraction(1, 3))]
equal 1/4 [15, 16, 20, 24, 30, 40]
mixed bank 158 1320 equality [(2, Fraction(0, 1), Fraction(1, 1)), (14, Fraction(1, 3), Fraction(0, 1)), (15, Fraction(1, 4), Fraction(1, 4)), (18, Fraction(1, 3), Fraction(0, 1)), (30, Fraction(1, 4), Fraction(1, 4)), (40, Fraction(1, 4), Fraction(1, 4))]
exact AP+1 checks 648
four-peak checks 3000
sharp five 0 (Fraction(6, 79), [Fraction(23, 79)])
sharp five 1 (Fraction(20, 261), [Fraction(76, 261)])
harmonic lower checks 200
```

Separate exact sweep of translated five-killer rungs: j=0 6/79 at 23/79; j=1 20/261 at 76/261; j=2 34/443 at 129/443; j=3 48/625 at 182/625.

## Additional m28 compact residue-slot result (previous transfer code)
```
m=28 points=58013 minimal=11772
nodes=7858239 boxes=1
[2,][3,][4,][5,][6,][7,][8,][9,][10,][11,][12,]
```
