# Transfer 524 replay
Extract files. Run python sieve524.py; python window524.py; python owners524.py. All displayed decimals are renderings of exact integer or Fraction computations.

## sieve524.py

```
from fractions import Fraction as F
from itertools import combinations
from math import gcd,lcm,prod
Q=tuple(range(8,15));L=lcm(*Q);P=(2,3,5,7,11,13)
def ap_prim():
 return prod(F(p,p+1) for p in P)*F(13,14)
def ap_uncond():
 E={p:max(q for q in range(1,20) if L%(p**q)==0) for p in P}
 T={p:F(p,p+1)+F(1,(p+1)*p**(2*E[p])) for p in P}
 return prod(T.values())-F(1,14)*F(1,2)*F(6,7)*prod(T[p] for p in P if p not in (2,7))
def shape(V):
 R={q:set(v%q for v in V) for q in Q}
 C10=[sum(x%2==e for x in R[10]) for e in (0,1)]
 C14=[sum(x%2==e for x in R[14]) for e in (0,1)]
 D=sum(C10[u%2]*C14[u%2] for u in R[8] for v in R[9] if (u%4+4*((v-u%4)%3))%12 in R[12])
 return D*len(R[11])*len(R[13])
def brute(V):return sum(all(r%q in {v%q for v in V} for q in Q) for r in range(L))
def prob(n,primitive=False):
 # inclusion-exclusion over missing moduli and over gcd prime constraints
 total=F(0);den=F(1)
 for B in range(1<<len(P)) if primitive else [0]:
  d=prod(P[i] for i in range(len(P)) if B>>i&1)
  term=F(0)
  for M in range(1<<len(Q)):
   V=[Q[i]//gcd(Q[i],d) for i in range(len(Q)) if M>>i&1]
   # density among multiples d avoiding each original q in M
   f=sum(F((-1)**S.bit_count(),lcm(*(V[i] for i in range(len(V)) if S>>i&1))) for S in range(1<<len(V)))
   term+=(-1)**M.bit_count()*(f/d)**n
  total+=(-1)**B.bit_count()*term
 if primitive:den=prod(1-F(1,p**n) for p in P)
 return total/den
if __name__=='__main__':
 print('L',L,'AP primitive',ap_prim(),float(ap_prim()),'unconditional',ap_uncond(),float(ap_uncond()))
 for n in [1,2,7,13,14]:
  for p in [False,True]:
   x=prob(n,p);print(n,p,x,float(x))
 for h in range(14):
  V=[v for v in range(14) if v!=h];d=len({a+b for a in V for b in V});n=shape(V)
  print('hole',h,'doubling',d,'grid',n,'prob',float(F(n,L)*prod(F(p,p+1) for p in P)))
```

## window524.py

```
from sieve524 import *
from math import comb
from collections import Counter
MASK=[[(lcm(*(Q[i] for i in range(7) if s>>i&1)),(-1)**s.bit_count()) for s in range(128) if s&~m==0] for m in range(128)]
def finite(lo,hi,n=13):
 N=hi-lo+1;S=0
 for m,C in enumerate(MASK):
  T=sum(s*((hi//d)-((lo-1)//d)) for d,s in C)
  S+=(-1)**m.bit_count()*comb(T,n)
 return F(S,comb(N,n))
if __name__=='__main__':
 R=[finite(m,13*m-1) for m in range(23,401)]
 print('exact finite expected blocker rate',float(sum(R)/len(R)), 'min',float(min(R)),'max',float(max(R)))
 print('AP finite source window')
 A=0;N=0;B=0;K=0
 for a in range(23,501):
  for d in range(1,201):
   good=all(any((a+i*d)%q==0 for i in range(13)) for q in Q)
   A+=good;N+=1
   if gcd(a,d)==1:B+=good;K+=1
 print(A,N,F(A,N),float(F(A,N)),B,K,F(B,K),float(F(B,K)))
 L0=lcm(8,9,10,12,14)
 X=[i*L for i in range(12)]+[1];Y=list(range(12))+[L+12]
 assert len(set(a+b for a in X for b in X))==len(set(a+b for a in Y for b in Y))==36
 assert shape(X)==8 and shape(Y)==334620
 print('equal-sumset extreme shape grid counts',shape(X),shape(Y),F(shape(Y),shape(X)))
 # verify factor graph by direct core-grid scan, then multiply prime factor sizes
 from random import Random
 R=Random(524)
 for k in range(300):
  V=[0]+R.sample(range(1,500),12);Z={q:{v%q for v in V} for q in Q}
  n=sum(all(r%q in Z[q] for q in (8,9,10,12,14)) for r in range(L0))*len(Z[11])*len(Z[13])
  assert n==shape(V)
 print('300 exact marked CRT core scans')
```

## owners524.py

```
from sieve524 import *
from collections import Counter
from math import comb
C=Counter(sum(1<<i for i,q in enumerate(Q) if v%q==0) for v in range(L))
n=13;A=[sum(c for m,c in C.items() if not m&J) for J in range(128)]
H=[F(comb(n,k)*sum((-1)**J.bit_count()*C[0]**(n-k)*(A[J]-C[0])**k for J in range(128)),L**n) for k in range(n+1)]
assert sum(H)==prob(n) and all(h>=0 for h in H)
Z=[sum(c for m,c in C.items() if not m&J and m.bit_count()<=1) for J in range(128)]
singleton=F(sum((-1)**J.bit_count()*Z[J]**n for J in range(128)),L**n)
print('owner count conditional',[(k,round(float(h/sum(H)),8)) for k,h in enumerate(H) if h])
print('conditional mean',float(sum(k*h for k,h in enumerate(H))/sum(H)))
print('all blocking with no multi-owner',float(singleton), 'conditional',float(singleton/sum(H)))
print('conditional with at most 6 nonzero owners',float(sum(H[:7])/sum(H)))
# compute exact iid expected # of moduli each owner serves, given blocked:
E=0
for J,a in enumerate(A):
 W=sum(c*m.bit_count() for m,c in C.items() if not m&J)
 E+=(-1)**J.bit_count()*n*W*a**(n-1)
print('conditional total incidence',float(F(E,L**n)/sum(H)))
```

## sieve.out

```
L 360360 AP primitive 9295/32256 0.28816344246031744 unconditional 621173797/2061259200 0.3013564703555962
1 False 1/360360 2.775002775002775e-06
1 True 0 0.0
2 False 14195/247351104 5.738806001043763e-05
2 True 1/145152 6.889329805996472e-06
7 False 9892551392332638164778907806518229541/789143616376081512994335288360960000000 0.0125358061410436
7 True 15445937095786246306945329118477/1258052656528213965494387086159872 0.012277655482570688
13 False 17600619655647972703642488614343000238625177476065441243468364976219351/157102404481155235242444116076663174606937088876505685032960000000000000 0.11203278341776879
13 True 311133778515634929687698940319754020957453629931062257967233646875/2777640192790298369166387076718166340143063850255036213226071130112 0.11201370837130754
14 False 4726587263921706262788534825037196079046123342285399722504070832699388961/33891028422700413947844287257863932387206222738661957836367462400000000000 0.13946426189757669
14 True 1226906744402758988076127403423602251138912388162856883150644119318679/8797956501587820845335362296711713624391792657814618288689161351200768 0.13945360427518955
hole 0 doubling 25 grid 334620 prob 0.28816344246031744
hole 1 doubling 26 grid 308880 prob 0.26599702380952384
hole 2 doubling 27 grid 285120 prob 0.24553571428571427
hole 3 doubling 27 grid 259200 prob 0.22321428571428573
hole 4 doubling 27 grid 237600 prob 0.20461309523809523
hole 5 doubling 27 grid 215040 prob 0.18518518518518517
hole 6 doubling 27 grid 197760 prob 0.1703042328042328
hole 7 doubling 27 grid 197760 prob 0.1703042328042328
hole 8 doubling 27 grid 215040 prob 0.18518518518518517
hole 9 doubling 27 grid 237600 prob 0.20461309523809523
hole 10 doubling 27 grid 259200 prob 0.22321428571428573
hole 11 doubling 27 grid 285120 prob 0.24553571428571427
hole 12 doubling 26 grid 308880 prob 0.26599702380952384
hole 13 doubling 25 grid 334620 prob 0.28816344246031744
```

## window.out

```
exact finite expected blocker rate 0.11212644125969297 min 0.10868244485153108 max 0.11491148890380849
AP finite source window
29697 95600 29697/95600 0.31063807531380755 17961 58319 17961/58319 0.30797853186783036
equal-sumset extreme shape grid counts 8 334620 83655/2
300 exact marked CRT core scans
```

## owners.out

```
owner count conditional [(1, 2.4e-07), (2, 5.144e-05), (3, 0.00159505), (4, 0.01608851), (5, 0.07281882), (6, 0.17682719), (7, 0.25778134), (8, 0.24168489), (9, 0.15075535), (10, 0.06272506), (11, 0.01683479), (12, 0.00265052), (13, 0.00018679)]
conditional mean 7.435714095754651
all blocking with no multi-owner 0.0001622631749746315 conditional 0.0014483544014929474
conditional with at most 6 nonzero owners 0.26738125408860197
conditional total incidence 12.390905368299599
```
