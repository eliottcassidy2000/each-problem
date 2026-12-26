# Exact replay
Save each code block under its filename, run python check.py and python arch_adapt.py.
## base.py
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
from itertools import combinations
def convolve(A,B):return [sum(A[j]*B[k-j] for j in range(max(0,k-len(B)+1),min(k,len(A)-1)+1)) for k in range(len(A)+len(B)-1)]
def binom(n):return [F(comb(n,i)*6**(n-i),7**n) for i in range(n+1)]
def lim(A):return convolve(hist(A),binom(13-len(A)))
```
## check.py
```python
from base import *
from random import Random
from itertools import combinations
from math import gcd,lcm,prod
# archive S366 exactly
R=Random(366)
for L in [7,31,101,331]:
 core=[q*L for q in range(8,15)];extra=[]
 while len(extra)<6:
  v=R.randint(8*L,14*L)
  if v not in core+extra and gcd(v,L)==1:extra.append(v)
 H=hist(core+extra)
 print('archive',L,[(k,round(float(B(H,k)),6)) for k in range(1,14,2)])
# proof witness
A=list(range(1,13));H=lim(A);expected=[B(H,k) for k in range(1,14,2)]
assert all(x<0 for x in expected[:-1]) and expected[-1]>0
print('12-core exact histogram',H,'B odd',expected,flush=True)
for L in [7,14,91,182,273,1001]:
 V=[a*L for a in A]+[L+1]
 assert hist(V)==H and gcd(*V)==1
 assert blockers(V)==(L%13==0)
 print('L',L,'all block',blockers(V),'first positive 13')
# mixed radix exact conditional factors for diverse duties; core duty 1/q.
# each filler i chooses divisor chain d_i, grid digit m_i multiple q.
def Bdist(n,q):return [F(comb(n,i)*(q-1)**(n-i),q**n) for i in range(n+1)]
R=Random(529);N=0
for j in range(40):
 q=R.randrange(2,8);r=R.randrange(1,4);mult=[q*R.randrange(1,3) for _ in range(r)];L=prod(mult);d=1
 A=R.sample(range(1,6),R.randrange(1,4))
 V=[a*L for a in A];a=min(A)
 for m in mult:
  d*=m;b=R.choice([k for k in range(1,m) if gcd(k,m)==1]);V.append(a*L+b*(L//d))
 assert hist(V,q)==convolve(hist(A,q),Bdist(r,q)),(q,V)
 N+=1
print('mixed radix histogram checks',N)
# explicit degree 6 obstruction and degree 7 dual/primal certificate
def lagrange(S,r,x):return prod(F(x-j,r-j) for j in S if j!=r)
def weights(S):return [sum(h*lagrange(S,r,c) for c,h in enumerate(H)) for r in S]
S6=(0,1,3,4,9,10,13);g6=weights(S6);assert g6[0]<0 and min(g6[1:])>0
D=H[0]/(H[0]-g6[0]);G=dict(zip(S6,g6));fake=[(1-D)*h+D*G.get(c,0) for c,h in enumerate(H)]
assert fake[0]==0 and min(fake)>=0 and sum(fake)==1
for j in range(7):assert sum(h*comb(c,j) for c,h in enumerate(H))==sum(h*comb(c,j) for c,h in enumerate(fake))
S7=(0,1,2,3,6,7,12,13);g7=weights(S7)
assert min(g7)>0 and g7[0]==F(21719,963144)
P=[lagrange(S7,0,c) for c in range(14)];assert P[0]==1 and max(P[1:])<=0
assert sum(h*p for h,p in zip(H,P))==g7[0]
for j in range(8):assert sum(x*comb(c,j) for c,x in zip(S7,g7))==sum(h*comb(c,j) for c,h in enumerate(H))
print('degree 6 signed',g6,'mixture weight',D,'zero-safe fake',fake)
print('degree 7 optimal',g7,'polynomial values',P)
```
## arch_adapt.py
```python
from base import *
from math import prod
from itertools import combinations
R=Random(366);rows=[]
for L in [7,31,101,331]:
 core=[q*L for q in range(8,15)];ex=[]
 while len(ex)<6:
  v=R.randint(8*L,14*L)
  if v not in core+ex and gcd(v,L)==1:ex.append(v)
 rows.append((L,hist(core+ex)))
bank={}
for k in range(1,9):
 bank[k]=[]
 for Z in combinations(range(1,14),k):
  P=[prod(F(r-c,r) for r in Z) for c in range(14)]
  if max(P[1:])<=0:bank[k].append((P,Z))
for L,H in rows:
 for k,C in bank.items():
  E,Z=max((sum(h*p for h,p in zip(H,P)),Z) for P,Z in C)
  if E>0:
   S=(0,)+Z
   g=[sum(h*prod(F(c-j,r-j) for j in S if j!=r) for c,h in enumerate(H)) for r in S]
   assert min(g)>=0
   T=(0,)+roots
   gp=[sum(h*prod(F(c-j,r-j) for j in T if j!=r) for c,h in enumerate(H)) for r in T]
   assert gp[0]==prev and gp[0]<0 and min(gp[1:])>=0
   lam=H[0]/(H[0]-gp[0]);D=dict(zip(T,gp));fake=[(1-lam)*h+lam*D.get(c,0) for c,h in enumerate(H)]
   assert fake[0]==0 and min(fake)>=0
   for j in range(k):assert sum(h*comb(c,j) for c,h in enumerate(H))==sum(h*comb(c,j) for c,h in enumerate(fake))
   for j in range(k+1):assert sum(h*comb(c,j) for c,h in enumerate(H))==sum(h*comb(c,j) for c,h in zip(S,g))
   print(L,k,E,Z,'degree3 fake roots',roots,'previous normalized value',prev,flush=True);break
  prev=E;roots=Z
```
## Output
```text
archive 7 [(1, -0.857143), (3, -0.565974), (5, -1.141142), (7, -1.055292), (9, -0.202538), (11, 0.103161), (13, 0.120685)]
archive 31 [(1, -0.857143), (3, -0.439276), (5, -0.407352), (7, -0.18388), (9, 0.046785), (11, 0.116431), (13, 0.120387)]
archive 101 [(1, -0.857143), (3, -0.432662), (5, -0.236808), (7, -0.002978), (9, 0.090755), (11, 0.113016), (13, 0.114236)]
archive 331 [(1, -0.857143), (3, -0.423197), (5, -0.197477), (7, 0.044379), (9, 0.105432), (11, 0.11362), (13, 0.113998)]
12-core exact histogram [Fraction(6617, 226380), Fraction(697901, 1358280), Fraction(100157, 339570), Fraction(105319, 1358280), Fraction(647, 17640), Fraction(13, 1176), Fraction(97, 6860), Fraction(3, 686), Fraction(17, 8232), Fraction(29, 17640), Fraction(13, 9702), Fraction(3, 2695), Fraction(67, 6468), Fraction(1, 588)] B odd [Fraction(-6, 7), Fraction(-125611, 45276), Fraction(-9139301, 1358280), Fraction(-957221, 194040), Fraction(-157411, 169785), Fraction(-29, 18865), Fraction(6617, 226380)]
L 7 all block False first positive 13
L 14 all block False first positive 13
L 91 all block True first positive 13
L 182 all block True first positive 13
L 273 all block True first positive 13
L 1001 all block True first positive 13
mixed radix histogram checks 40
degree 6 signed [Fraction(-11668367, 2383781400), Fraction(149571379, 220041360), Fraction(17512027, 61122600), Fraction(95009, 7144200), Fraction(228323, 33339600), Fraction(3432391, 275051700), Fraction(21525433, 3575672100)] mixture weight 69677010/81345377 zero-safe fake [Fraction(0, 1), Fraction(5176768783033, 7892128476540), Fraction(1168668633619, 27622449667890), Fraction(28344138086279, 110489798671560), Fraction(7964990609, 478310816760), Fraction(151688771, 95662163352), Fraction(1131831599, 558029286220), Fraction(35005101, 55802928622), Fraction(198362239, 669635143464), Fraction(6129039685, 1004452715196), Fraction(50094468866, 4603741611315), Fraction(35005101, 219225791015), Fraction(781780589, 526141898436), Fraction(298344544207, 55244899335780)]
degree 7 optimal [Fraction(21719, 963144), Fraction(2298991, 4150300), Fraction(9379574, 46690875), Fraction(10922539, 61122600), Fraction(115693, 10187100), Fraction(160739, 8489250), Fraction(868247, 68607000), Fraction(318569, 323723400)] polynomial values [Fraction(1, 1), Fraction(0, 1), Fraction(0, 1), Fraction(0, 1), Fraction(-6, 91), Fraction(-8, 117), Fraction(0, 1), Fraction(0, 1), Fraction(-25, 117), Fraction(-8, 13), Fraction(-12, 13), Fraction(-200, 273), Fraction(0, 1), Fraction(0, 1)]
7 4 470275667167/14219203078080 (1, 3, 4, 13) degree3 fake roots (1, 4, 5) previous normalized value -6333540013/62861198400
31 4 193788892634867/8150385838795200 (1, 3, 4, 13) degree3 fake roots (1, 4, 5) previous normalized value -505748419267879/7314448829688000
101 4 164731053654580691/13417558574657147820 (1, 3, 4, 13) degree3 fake roots (1, 4, 5) previous normalized value -63606850060324996/946109899495055295
331 4 963359505614751265298321/77497340120665000669911960 (1, 3, 4, 13) degree3 fake roots (1, 4, 5) previous normalized value -7045896847633961555373251/109291120682989103508850200
```
