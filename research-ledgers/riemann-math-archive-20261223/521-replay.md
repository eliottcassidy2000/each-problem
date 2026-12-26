# Transfer 521 replay
Extract the files below. Run python phase521.py, python certify521.py, python quadratic521.py, python finite521.py, python verify521.py. All production checks use exact Fraction arithmetic; no numerical LP is needed.

## phase521.py

```
from fractions import Fraction as F
from itertools import combinations
from math import comb,gcd
def hist(offsets,q=7):
    f=F(1,q);H=[F(0)]*(len(offsets)+1)
    D={abs(a-b) for a,b in combinations(offsets,2)}
    E={F(0),F(1)}
    # include wrap of individual endpoint +/-f/2 across 0 (but function circular invariant; harmless)
    for d in D:
        for k in range(d+1):
            for s in [-1,0,1]:
                z=(k+s*f)/d
                if 0<z<1:E.add(z)
    E=sorted(E)
    for a,b in zip(E,E[1:]):
        t=(a+b)/2
        e=[]
        for x in offsets:
            e.extend([((-x*t-f/2)%1,1),((-x*t+f/2)%1,-1)])
        e.sort();c=sum(1 for x in offsets if min((x*t)%1,1-(x*t)%1)<f/2)
        # if endpoint exactly 0 choose right-hand count via direct test
        L=sorted(set([F(0),F(1)]+[z for z,s in e]))
        # direct count midpoint, cost O(n^2); ensure domain doesn't introduce kink from moving through circle origin: true histogram circular invariant
        for l,r in zip(L,L[1:]):
            u=(l+r)/2
            c=sum(1 for x in offsets if min((u+x*t)%1,1-(u+x*t)%1)<f/2)
            H[c]+=(b-a)*(r-l)
    assert sum(H)==1
    return H
def stats(V):
 H=hist(V);S=[sum(comb(c,k)*H[c] for c in range(k,len(H))) for k in range(1,6)];B=1+sum((-1)**k*S[k-1] for k in range(1,6))
 print(V,'B5',B,float(B),'safe',H[0],float(H[0]),'moments',S,'max',H[-1])
 return H
if __name__=='__main__':
 H=stats(tuple(range(13)));print('histogram',H)
 for k in range(1,14,2):print('B',k,H[0]-sum(comb(c-1,k)*H[c] for c in range(k+1,14)))
```

## certify521.py

```
from phase521 import *
from math import prod,ceil
H=hist(tuple(range(13)))
def avg(P):return sum(H[c]*P(c) for c in range(14))
def lagrange(nodes,a):
 return lambda c:prod(F(c-b,a-b) for b in nodes if b!=a)
def rng(P):
 x=[P(c) for c in range(14)]
 return max(x)-min(x)
def th(P):
 w=avg(P);assert w>0
 return int(F(312)*rng(P)/w)+1
test=[]
for J in [(1,3,5,9),(0,1,3,4,13),(0,1,2,3,11,12)]:
 W=[]
 for a in J:
  P=lagrange(J,a);w=avg(P);W.append(w);test.append(th(P));print(J,a,w,'threshold',th(P))
 for c in range(14):assert sum(lagrange(J,a)(c) for a in J)==1
 for k in range(len(J)):assert sum(w*comb(a,k) for w,a in zip(W,J))==avg(lambda c:comb(c,k))
 if 0 in J:assert all(lagrange(J,0)(c)<=int(c==0) for c in range(14))
for k in [1,3,5,7,9,11,13]:
 P=lambda c:sum((-1)**j*comb(c,j) for j in range(k+1))
 a=avg(P);s=1 if a>0 else -1
 test.append(th(lambda c:s*P(c)))
 print('B',k,a,'stable at',test[-1])
print('uniform threshold',max(test))
```

## quadratic521.py

```
from phase521 import *
from certify521 import lagrange
from math import isqrt
V=tuple(range(13));H=hist(V)
E={F(0),F(1)}
for d in range(1,13):
 for k in range(d+1):
  for s in [-1,0,1]:
   z=(F(k)+F(s,7))/d
   if 0<z<1:E.add(z)
K=len(E)-1
def errconst(P):
 D=max(abs(P(c+1)-P(c)) for c in range(13))
 return K*F(sum(V),4)*D
def th2(P):
 w=sum(H[c]*P(c) for c in range(14));assert w>0
 return isqrt(int(errconst(P)/w))+1
print('slabs',K)
Z=[]
for J in [(1,3,5,9),(0,1,3,4,13),(0,1,2,3,11,12)]:
 for a in J:
  P=lagrange(J,a); n=th2(P);Z.append(n);print(J,a,n,errconst(P))
for k in range(1,14,2):
 P=lambda c:sum((-1)**j*comb(c,j) for j in range(k+1))
 a=sum(H[c]*P(c) for c in range(14));s=1 if a>0 else -1
 n=th2(lambda c:s*P(c));Z.append(n);print('B',k,n)
print('threshold',max(Z))
```

## finite521.py

```
from phase521 import *
from math import lcm
from collections import defaultdict
def actual(N,q=7,n=13):
 V=range(N,N+n);L=lcm(*V)*2*q;E=defaultdict(int)
 for v in V:
  z=L//(2*q*v)
  for j in range(v):
   E[(2*q*j-1)*z%L]+=1
   E[(2*q*j+1)*z%L]-=1
 E[0]+=0;E[L]+=0
 H=[0]*(n+1);c=n;last=0
 # all arcs contain 0 and no endpoint there
 for a in sorted(E):
  H[c]+=a-last;c+=E[a];last=a
 assert sum(H)==L and c==n
 return [F(x,L) for x in H]
if __name__=='__main__':
 H=hist(tuple(range(13)))
 for N in [1,7,20,100,700,1000,1024,2000]:
  G=actual(N);D=sum(abs(a-b) for a,b in zip(G,H))/2
  P=lambda c:F((1-c)*(3-c)*(4-c)*(13-c),156)
  B=lambda c:sum((-1)**j*comb(c,j) for j in range(6))
  print(N,'TV',float(D),'B5',float(sum(G[c]*B(c) for c in range(14))),'P4',float(sum(G[c]*P(c) for c in range(14))))
  assert D<=F(312,N)
  if N>=100:
   assert sum(G[c]*B(c) for c in range(14))<0 and sum(G[c]*P(c) for c in range(14))>0
```

## verify521.py

```
from finite521 import actual
from quadratic521 import H,errconst,lagrange
from math import comb
from fractions import Fraction as F
P=[lambda c,j=j:F(c==j) for j in range(14)]
P += [lagrange(J,a) for J in [(1,3,5,9),(0,1,3,4,13),(0,1,2,3,11,12)] for a in J]
P += [lambda c,k=k:sum((-1)**j*comb(c,j) for j in range(k+1)) for k in range(1,14,2)]
checks=0
for N in [1,7,20,100,700,1000,1024,2000,2111,5000]:
 G=actual(N)
 for p in P:
  e=abs(sum((G[c]-H[c])*p(c) for c in range(14)))
  assert e*N*N<=errconst(p)
  checks+=1
print(checks,'exact quadratic-bound checks')
```

## phase.out

```
(0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12) B5 -550211/339570 -1.6203168713372795 safe 8599/67914 0.12661601437111641 moments [Fraction(13, 7), Fraction(78, 49), Fraction(236636, 169785), Fraction(705, 343), Fraction(1024369, 339570)] max 1/588
histogram [Fraction(8599, 67914), Fraction(1541, 7546), Fraction(159889, 339570), Fraction(195743, 1358280), Fraction(20987, 679140), Fraction(59, 5880), Fraction(9, 1715), Fraction(9, 2744), Fraction(13, 12348), Fraction(13, 17640), Fraction(13, 24255), Fraction(13, 32340), Fraction(1, 3234), Fraction(1, 588)]
B 1 -6/7
B 3 -111896/169785
B 5 -550211/339570
B 7 -948653/679140
B 9 -923/3430
B 11 3596/33957
B 13 8599/67914
```

## quadratic.out

```
(1, 3, 5, 9) 1 1113559/1811040 threshold 3608
(1, 3, 5, 9) 3 247031/679140 threshold 15333
(1, 3, 5, 9) 5 9379/905520 threshold 497028
(1, 3, 5, 9) 9 59921/5433120 threshold 143658
(0, 1, 3, 4, 13) 0 3287/147147 threshold 115498
(0, 1, 3, 4, 13) 1 299071/509355 threshold 9300
(0, 1, 3, 4, 13) 3 89708/282975 threshold 27557
(0, 1, 3, 4, 13) 4 9823/138915 threshold 78114
(0, 1, 3, 4, 13) 13 39386/14189175 threshold 112401
(0, 1, 2, 3, 11, 12) 0 754069/11205810 threshold 20092
(0, 1, 2, 3, 11, 12) 1 57784/124509 threshold 8801
(0, 1, 2, 3, 11, 12) 2 29747/509355 threshold 105067
(0, 1, 2, 3, 11, 12) 3 353363/873180 threshold 7496
(0, 1, 2, 3, 11, 12) 11 13193/3201660 threshold 260417
(0, 1, 2, 3, 11, 12) 12 47239/33617430 threshold 754466
B 1 -6/7 stable at 4733
B 3 -111896/169785 stable at 104625
B 5 -550211/339570 stable at 152697
B 7 -948653/679140 stable at 177125
B 9 -923/3430 stable at 256236
B 11 3596/33957 stable at 38301
B 13 8599/67914 stable at 2465
uniform threshold 754466
slabs 170
(1, 3, 5, 9) 1 106 434265/64
(1, 3, 5, 9) 3 242 169065/8
(1, 3, 5, 9) 5 1353 606645/32
(1, 3, 5, 9) 9 647 295035/64
(0, 1, 3, 4, 13) 0 868 16830
(0, 1, 3, 4, 13) 1 261 39780
(0, 1, 3, 4, 13) 3 429 58344
(0, 1, 3, 4, 13) 4 719 36465
(0, 1, 3, 4, 13) 13 622 1071
(0, 1, 2, 3, 11, 12) 0 406 11050
(0, 1, 2, 3, 11, 12) 1 305 43095
(0, 1, 2, 3, 11, 12) 2 992 57460
(0, 1, 2, 3, 11, 12) 3 256 158015/6
(0, 1, 2, 3, 11, 12) 11 1321 14365/2
(0, 1, 2, 3, 11, 12) 12 2111 18785/3
B 1 63
B 3 526
B 5 822
B 7 1048
B 9 1426
B 11 587
B 13 162
threshold 2111
```

## finite.out

```
1 TV 0.35268365421426645 B5 -9.723905063190777 P4 -0.11949021674296399
7 TV 0.06802061519000926 B5 -6.254929873433854 P4 0.033952465848665625
20 TV 0.02959926075838536 B5 -3.5778779454494964 P4 0.040444968840024347
100 TV 0.0034893877950155005 B5 -1.7168376788736905 P4 0.02344274301901396
700 TV 5.8435366705503886e-05 B5 -1.6218500886039307 P4 0.022348990875179477
1000 TV 6.410572152027534e-05 B5 -1.6205313205799026 P4 0.022337164071760927
1024 TV 4.961435307262529e-05 B5 -1.6213487973329594 P4 0.022346907639607748
2000 TV 8.682157300500041e-06 B5 -1.620430551499922 P4 0.02233909543172192
```

## verify.out

```
(1, 3, 5, 9) 1 1113559/1811040 threshold 3608
(1, 3, 5, 9) 3 247031/679140 threshold 15333
(1, 3, 5, 9) 5 9379/905520 threshold 497028
(1, 3, 5, 9) 9 59921/5433120 threshold 143658
(0, 1, 3, 4, 13) 0 3287/147147 threshold 115498
(0, 1, 3, 4, 13) 1 299071/509355 threshold 9300
(0, 1, 3, 4, 13) 3 89708/282975 threshold 27557
(0, 1, 3, 4, 13) 4 9823/138915 threshold 78114
(0, 1, 3, 4, 13) 13 39386/14189175 threshold 112401
(0, 1, 2, 3, 11, 12) 0 754069/11205810 threshold 20092
(0, 1, 2, 3, 11, 12) 1 57784/124509 threshold 8801
(0, 1, 2, 3, 11, 12) 2 29747/509355 threshold 105067
(0, 1, 2, 3, 11, 12) 3 353363/873180 threshold 7496
(0, 1, 2, 3, 11, 12) 11 13193/3201660 threshold 260417
(0, 1, 2, 3, 11, 12) 12 47239/33617430 threshold 754466
B 1 -6/7 stable at 4733
B 3 -111896/169785 stable at 104625
B 5 -550211/339570 stable at 152697
B 7 -948653/679140 stable at 177125
B 9 -923/3430 stable at 256236
B 11 3596/33957 stable at 38301
B 13 8599/67914 stable at 2465
uniform threshold 754466
slabs 170
(1, 3, 5, 9) 1 106 434265/64
(1, 3, 5, 9) 3 242 169065/8
(1, 3, 5, 9) 5 1353 606645/32
(1, 3, 5, 9) 9 647 295035/64
(0, 1, 3, 4, 13) 0 868 16830
(0, 1, 3, 4, 13) 1 261 39780
(0, 1, 3, 4, 13) 3 429 58344
(0, 1, 3, 4, 13) 4 719 36465
(0, 1, 3, 4, 13) 13 622 1071
(0, 1, 2, 3, 11, 12) 0 406 11050
(0, 1, 2, 3, 11, 12) 1 305 43095
(0, 1, 2, 3, 11, 12) 2 992 57460
(0, 1, 2, 3, 11, 12) 3 256 158015/6
(0, 1, 2, 3, 11, 12) 11 1321 14365/2
(0, 1, 2, 3, 11, 12) 12 2111 18785/3
B 1 63
B 3 526
B 5 822
B 7 1048
B 9 1426
B 11 587
B 13 162
threshold 2111
360 exact quadratic-bound checks
```
