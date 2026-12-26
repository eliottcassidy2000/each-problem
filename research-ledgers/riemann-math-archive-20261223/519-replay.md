# Transfer 519 replay

Run centered519.py for the exact centered sweeps and scalar cancellation. Run mst519.py, multipart519.py, phase519.py for threshold certificates. All calculations use exact fractions. The saturation pass is joint518.cc from 518, same 14,100 input roots, with full totals below; independently replay the 96 additional root keys in the main note using the 518 tail gate. Full and reduced action logs are below.

## centered519.py

```python
from fractions import Fraction as F
from math import gcd
from itertools import combinations
from random import Random
def cov(a,b,q,r):
 g=gcd(a,b);A=a//g;B=b//g;u=r*A%q;v=r*B%q
 h=min(u,v) if ((r*A)//q-(r*B)//q)%2==0 else max(0,u+v-q)
 return F(q*h-u*v,q*q*A*B)
def sweep(a,b,f):
 E={F(0),F(1)}
 for v in [a,b]:
  for k in range(v):
   for s in [-1,1]:E.add((F(k,v)+s*f/(2*v))%1)
 E=sorted(E);return sum(y-x for x,y in zip(E,E[1:]) if all(min((v*(x+y)/2)%1,1-(v*(x+y)/2)%1)<f/2 for v in [a,b]))
R=Random(519)
for _ in range(1800):
 q=R.randint(2,40);r=R.choice([i for i in range(1,q) if gcd(i,q)==1]);a,b=R.randint(1,120),R.randint(1,120)
 assert sweep(a,b,F(r,q))==F(r,q)**2+cov(a,b,q,r)
 assert (cov(a,b,q,r)==0)==((a//gcd(a,b))%q==0 or (b//gcd(a,b))%q==0)
print('1800 exact centered sweeps')
def partitions(n,m=1):
 if not n:yield ()
 for a in range(m,n+1):
    for z in partitions(n-a,a):yield (a,)+z
for q,r,n,X,Y in [(7,1,6,(1,3,8,36),(8,96)),(13,2,8,(1,2,9,11,24),(15,27,44))]:
 for k in range(2,n):
    assert all(sum(x*(x-1)//2 for x in P)%q!=0 or max(P)==1 for P in partitions(k))
 V=X+tuple(q*y for y in Y)
 A=sum(cov(a,b,q,r) for a,b in combinations(X,2));B=sum(cov(a,b,q,r) for a,b in combinations(Y,2))
 assert A==-B and A!=0 and sum(cov(a,b,q,r) for a,b in combinations(V,2))==0
 assert all(sweep(a,b,F(r,q))==F(r,q)**2+cov(a,b,q,r) for a,b in combinations(V,2))
 print('minimum scalar-cancellation arity',q,r,n,V,A,B)
V=(78,154,234,780,1001,1014)
assert max(V)==13*min(V)
assert sum(cov(a,b,7,1) for a,b in combinations(V,2))==0
assert any(cov(a,b,7,1) for a,b in combinations(V,2))
print('comparable scalar cancellation',V)
```

## mst519.py

```python
from fractions import Fraction as F
from math import gcd,isqrt
from itertools import combinations
def cov(a,b,q=7):
 g=gcd(a,b);A=a//g;B=b//g;r=F(B%q,q);s=F(A%q,q)
 h=min(r,s) if (A//q-B//q)%2==0 else max(F(0),r+s-1)
 return (h-r*s)/(A*B)
def bank(eps,ratio=None):
 # universal deficit <= 1/(4AB)
 bound=int(F(1,4)/eps)
 V={}
 for a in range(1,isqrt(bound)+1):
    for b in range(a+1,bound//a+1):
     if gcd(a,b)>1 or ratio and b>ratio*a:continue
     d=-cov(a,b)
     if d>=eps:V[F(b,a)]=d
 return V
def clique_witness(V,t,k):
 # any bad clique can be dilated to start at 1, so remaining vertices are ratios in V >=t
 R=[a for a,d in V.items() if d>=t];N=len(R);R.sort()
 if k==2:return [F(1),R[0]] if R else None
 A=[0]*N
 for i,a in enumerate(R):
  for j in range(i+1,N):
   if V.get(R[j]/a,F(0))>=t:A[i]|=1<<j
 def rec(X,s):
  if len(s)==k-1:return [F(1)]+[R[i] for i in s]
  if X.bit_count()<k-1-len(s):return None
  while X:
   i=(X&-X).bit_length()-1;X^=1<<i
   if X.bit_count()+1<k-1-len(s):break
   C=rec(X&A[i],s+[i])
   if C:return C
  return None
 return rec((1<<N)-1,[])
def bounds(eps,ratio=None):
 V=bank(eps,ratio);ds=sorted(set(V.values()));D=[];print('ratios',ratio,'N',len(V),'thresholds',len(ds))
 for k in range(2,8):
  lo=-1;hi=len(ds)
  while hi-lo>1:
   m=(lo+hi)//2
   if clique_witness(V,ds[m],k):lo=m
   else:hi=m
  d=eps if lo<0 else ds[lo];D.append(d)
  print(k,d, float(d),clique_witness(V,d,k))
 print('Hunter lower',F(6,49)-sum(D),float(F(6,49)-sum(D)))
 return D
if __name__=='__main__':
 bounds(F(1,4900),13)
 bounds(F(1,4900))
```

## multipart519.py

```python
from mst519 import *
from collections import Counter
def multipart(V,t,k,n=7,ratio=None):
    R=sorted([a for a,d in V.items() if d>=t]);U=set(R)|{1/a for a in R}
    ri={a:i for i,a in enumerate(R)};N=len(R)
    # necessary degree: smallest component size <=floor(n/k)
    if 2*N<n-n//k:return None
    A=[0]*N
    for i,a in enumerate(R):
        for z in R:
            j=ri.get(a*z)
            if j is not None:A[i]|=1<<j
    def bad(a,b):return b/a in U
    def extend(reps):
        if k==n:return [[a] for a in reps]
        C=[]
        for j,r in enumerate(reps):
            other=[a for h,a in enumerate(reps) if h!=j]
            P={other[0]*u for u in U if other[0]*u>r}
            if ratio:P={a for a in P if a<=ratio}
            P.difference_update(reps)
            for a in other[1:]:P.intersection_update({a*u for u in U})
            C.extend((a,j) for a in P)
        C.sort()
        G=[[a] for a in reps];used=set(reps)
        def more(i,t):
            if not t:return [g[:] for g in G]
            if len(C)-i<t:return None
            for h in range(i,len(C)):
                a,j=C[h]
                if a in used or any(not bad(a,b) for z,g in enumerate(G) if z!=j for b in g):continue
                used.add(a);G[j].append(a)
                ans=more(h+1,t-1)
                if ans:return ans
                G[j].pop();used.remove(a)
            return None
        return more(0,n-k)
    def rec(X,s):
        if len(s)==k-1:return extend([F(1)]+[R[i] for i in s])
        if X.bit_count()<k-1-len(s):return None
        while X:
            i=(X&-X).bit_length()-1;X^=1<<i
            if X.bit_count()+1<k-1-len(s):break
            ans=rec(X&A[i],s+[i])
            if ans:return ans
        return None
    return rec((1<<N)-1,[])
def calc(eps,ratio=None):
 V=bank(eps,ratio);ds=sorted(set(V.values()));D=[]
 for k in range(2,8):
    lo=-1;hi=len(ds)
    while hi-lo>1:
        m=(lo+hi)//2
        if multipart(V,ds[m],k,ratio=ratio):lo=m
        else:hi=m
    d=eps if lo<0 else ds[lo];D.append(d)
    print(k,d,multipart(V,d,k,ratio=ratio),flush=True)
 print('Hunter lower',F(6,49)-sum(D),float(F(6,49)-sum(D)),flush=True)
 return D
if __name__=='__main__':
 calc(F(1,4900),13)
 calc(F(1,4900))
```

## phase519.py

```python
import mst519
from fractions import Fraction as F
from math import gcd
from multipart519 import calc
def mincov(a,b,q=7):
 g=gcd(a,b);A=a//g;B=b//g;r=F(B%q,q);s=F(A%q,q)
 return (max(F(0),r+s-1)-r*s)/(A*B)
mst519.cov=mincov
if __name__=='__main__':
 print('all phases comparable',flush=True);calc(F(1,4900),13)
 print('all phases unrestricted',flush=True);calc(F(1,4900))
```

## mst519.out

```
ratios 13 N 151 thresholds 90
2 6/637 0.009419152276295133 [Fraction(1, 1), Fraction(13, 1)]
3 1/392 0.002551020408163265 [Fraction(1, 1), Fraction(8, 3), Fraction(12, 1)]
4 1/1078 0.0009276437847866419 [Fraction(1, 1), Fraction(18, 11), Fraction(9, 2), Fraction(12, 1)]
5 1/3136 0.00031887755102040814 [Fraction(1, 1), Fraction(8, 5), Fraction(22, 5), Fraction(36, 5), Fraction(64, 5)]
6 1/4900 0.00020408163265306123 None
7 1/4900 0.00020408163265306123 None
Hunter lower 1220049/11211200 0.10882412230626516
ratios None N 446 thresholds 161
2 6/637 0.009419152276295133 [Fraction(1, 1), Fraction(13, 1)]
3 2/441 0.0045351473922902496 [Fraction(1, 1), Fraction(9, 4), Fraction(27, 1)]
4 5/2646 0.001889644746787604 [Fraction(1, 1), Fraction(9, 2), Fraction(12, 1), Fraction(54, 1)]
5 1/1764 0.0005668934240362812 [Fraction(1, 1), Fraction(18, 11), Fraction(9, 2), Fraction(36, 5), Fraction(180, 1)]
6 1/3136 0.00031887755102040814 [Fraction(1, 1), Fraction(16, 9), Fraction(32, 11), Fraction(8, 1), Fraction(64, 5), Fraction(320, 1)]
7 1/4900 0.00020408163265306123 None
Hunter lower 2903609/27518400 0.105515182568754
```

## multipart519.out

```
2 3/490 [[Fraction(1, 1)], [Fraction(10, 3), Fraction(11, 3), Fraction(11, 2), Fraction(10, 1), Fraction(11, 1), Fraction(12, 1)]]
3 1/1078 [[Fraction(1, 1)], [Fraction(16, 11), Fraction(11, 6), Fraction(24, 5), Fraction(22, 3), Fraction(26, 3)], [Fraction(8, 3)]]
4 2/6615 [[Fraction(1, 1)], [Fraction(18, 11)], [Fraction(32, 11), Fraction(9, 2), Fraction(27, 5), Fraction(27, 4)], [Fraction(12, 1)]]
5 1/4900 None
6 1/4900 None
7 1/4900 None
Hunter lower 166609/1455300 0.11448429877001305
2 4/539 [[Fraction(1, 1), Fraction(121, 9), Fraction(121, 6), Fraction(121, 3), Fraction(44, 1), Fraction(143, 3)], [Fraction(11, 3)]]
3 1/392 [[Fraction(1, 1), Fraction(6, 1), Fraction(81, 8), Fraction(243, 4), Fraction(90, 1)], [Fraction(9, 4)], [Fraction(27, 1)]]
4 1/1078 [[Fraction(1, 1), Fraction(78, 11), Fraction(169, 1), Fraction(234, 1)], [Fraction(13, 3)], [Fraction(39, 2)], [Fraction(52, 1)]]
5 2/4557 [[Fraction(1, 1), Fraction(289, 1), Fraction(527, 1)], [Fraction(17, 9)], [Fraction(51, 4)], [Fraction(68, 3)], [Fraction(153, 1)]]
6 1/3822 [[Fraction(1, 1)], [Fraction(16, 13), Fraction(208, 1)], [Fraction(8, 3)], [Fraction(12, 1)], [Fraction(64, 3)], [Fraction(96, 1)]]
7 1/4900 None
Hunter lower 14420327/130330200 0.1106445551376427
```

## phase519.out

```
all phases comparable
2 1/49 [[Fraction(1, 1), Fraction(2, 1)], [Fraction(4, 3), Fraction(3, 2), Fraction(3, 1), Fraction(4, 1), Fraction(5, 1)]]
3 1/49 [[Fraction(1, 1)], [Fraction(4, 3), Fraction(3, 2), Fraction(3, 1), Fraction(4, 1), Fraction(5, 1)], [Fraction(2, 1)]]
4 1/49 [[Fraction(1, 1), Fraction(2, 1), Fraction(9, 2), Fraction(9, 1)], [Fraction(3, 2)], [Fraction(3, 1)], [Fraction(6, 1)]]
5 5/588 [[Fraction(1, 1)], [Fraction(3, 2), Fraction(4, 1), Fraction(12, 1)], [Fraction(2, 1)], [Fraction(3, 1)], [Fraction(6, 1)]]
6 3/490 [[Fraction(1, 1)], [Fraction(5, 3), Fraction(2, 1)], [Fraction(5, 2)], [Fraction(10, 3)], [Fraction(5, 1)], [Fraction(10, 1)]]
7 2/441 [[Fraction(1, 1)], [Fraction(4, 3)], [Fraction(2, 1)], [Fraction(3, 1)], [Fraction(4, 1)], [Fraction(6, 1)], [Fraction(12, 1)]]
Hunter lower 53/1260 0.04206349206349207
all phases unrestricted
2 1/49 [[Fraction(1, 1), Fraction(2, 1)], [Fraction(4, 3), Fraction(3, 2), Fraction(3, 1), Fraction(4, 1), Fraction(5, 1)]]
3 1/49 [[Fraction(1, 1)], [Fraction(4, 3), Fraction(3, 2), Fraction(3, 1), Fraction(4, 1), Fraction(5, 1)], [Fraction(2, 1)]]
4 1/49 [[Fraction(1, 1), Fraction(2, 1), Fraction(9, 2), Fraction(9, 1)], [Fraction(3, 2)], [Fraction(3, 1)], [Fraction(6, 1)]]
5 5/588 [[Fraction(1, 1)], [Fraction(3, 2), Fraction(4, 1), Fraction(12, 1)], [Fraction(2, 1)], [Fraction(3, 1)], [Fraction(6, 1)]]
6 3/490 [[Fraction(1, 1)], [Fraction(5, 3), Fraction(2, 1)], [Fraction(5, 2)], [Fraction(10, 3)], [Fraction(5, 1)], [Fraction(10, 1)]]
7 2/441 [[Fraction(1, 1)], [Fraction(4, 3)], [Fraction(2, 1)], [Fraction(3, 1)], [Fraction(4, 1)], [Fraction(6, 1)], [Fraction(12, 1)]]
Hunter lower 53/1260 0.04206349206349207
```

## full518-stats.txt

```
{'roots': 14100, 'closed': 174, 'nodes1': 359486, 'reject1': 345560, 'physical1': 0, 'jointgate1': 455, 'normalgate1': 318773, 'nodes2': 11868928, 'reject2': 11861494, 'physical2': 15826, 'jointgate2': 2233, 'normalgate2': 2927089, 'nodes3': 64889173, 'reject3': 64885604, 'physical3': 66523, 'jointgate3': 24707, 'normalgate3': 4482637, 'nodes4': 92563841, 'reject4': 92563014, 'physical4': 633031, 'jointgate4': 0, 'normalgate4': 0, 'checks': 931091439, 'pcards': 3907701, 'jcards': 359781, 'satCards': 4939275, 'satReject': 372648, 'satGate': 15544, 'satFinite': 25650, 'satTuples': 13631, 'poolCards': 40489, 'poolReject': 7778, 'poolGate': 998, 'parityReject': 9118, 'countReject': 100, 'yes': 4450, 'no': 354, 'unknown': 3, 'cachehit': 174418}
```

## closed519.txt

```
5 1 5 5 5 5 5 253
5 1 5 5 5 5 5 444
5 5 5 5 5 5 5 73
5 5 5 5 5 5 5 108
5 5 5 5 5 5 5 125
5 5 5 5 5 5 5 129
5 5 5 5 5 5 5 251
5 5 5 5 5 5 5 255
5 5 5 5 5 5 5 269
5 5 5 5 5 5 5 290
5 5 5 5 5 5 5 303
5 5 5 5 5 5 5 306
5 5 5 5 5 5 5 415
5 5 5 5 5 5 5 434
5 5 5 5 5 5 5 435
5 5 5 5 5 5 5 442
5 5 5 5 5 5 5 444
5 5 5 5 5 5 5 446
5 5 5 5 5 5 5 447
5 5 5 5 5 5 5 449
5 5 5 5 5 5 5 450
5 5 5 5 5 5 5 456
5 5 5 5 5 5 5 458
5 5 5 5 5 5 5 459
5 5 5 5 5 5 5 460
5 5 5 5 5 5 5 555
5 5 5 5 5 5 5 558
5 5 5 5 5 5 5 562
5 5 5 5 5 5 5 574
5 5 5 5 5 5 5 578
5 5 5 5 5 5 5 581
5 5 5 5 5 5 5 708
5 5 5 5 5 5 5 710
5 5 5 5 5 5 5 717
5 5 5 5 5 5 5 738
5 5 5 5 5 5 5 754
5 5 5 5 5 5 5 756
5 5 5 5 5 5 5 837
5 5 5 5 5 5 5 838
5 5 5 5 5 5 5 842
5 5 5 5 5 5 5 847
5 5 5 5 5 5 5 849
5 5 5 5 5 5 5 865
5 5 5 5 5 5 5 869
5 5 5 5 5 5 5 876
5 5 5 5 5 5 5 878
5 5 5 5 5 5 5 880
5 5 5 5 5 5 5 883
5 5 5 5 5 5 5 884
5 5 5 5 5 5 5 892
5 5 5 5 5 5 5 893
5 5 5 5 5 5 5 897
5 5 5 5 5 5 5 899
5 5 5 5 5 5 5 901
5 5 5 5 5 5 5 902
5 5 5 5 5 5 5 911
5 5 5 5 5 5 5 913
5 5 5 5 5 5 5 914
5 5 5 5 5 5 5 917
5 5 5 5 5 5 5 919
5 5 5 5 5 5 5 920
5 5 5 5 5 5 5 921
5 5 5 5 5 5 5 923
10 5 5 5 5 10 10 290
10 5 5 5 5 10 10 303
10 5 5 5 5 10 10 431
10 5 5 5 5 10 10 434
10 5 5 5 5 10 10 442
10 5 5 5 5 10 10 444
10 5 5 5 5 10 10 446
10 5 5 5 5 10 10 450
10 5 5 5 5 10 10 458
10 5 5 5 5 10 10 459
10 5 5 5 5 10 10 460
10 5 5 5 5 10 10 582
10 5 5 5 5 10 10 710
10 5 5 5 5 10 10 711
10 5 5 5 5 10 10 838
10 5 5 5 5 10 10 845
10 5 5 5 5 10 10 868
10 5 5 5 10 10 10 431
10 5 5 5 10 10 10 444
10 5 5 5 10 10 10 459
10 5 5 5 10 10 10 711
10 5 5 10 10 10 10 283
10 5 5 10 10 10 10 427
10 5 5 10 10 10 10 431
10 5 5 10 10 10 10 456
10 5 5 10 10 10 10 838
10 5 5 10 10 10 10 861
10 5 10 10 10 10 10 456
11 11 11 11 11 11 11 838
11 11 11 11 11 11 11 845
11 11 11 11 11 11 11 861
15 5 5 5 15 15 15 861
22 11 11 22 22 22 22 434
```

## log0

```
roots 4 closed 4 nodes1 90 reject1 90 physical1 0 jointgate1 4 normalgate1 85 nodes2 1939 reject2 1939 physical2 467 jointgate2 0 normalgate2 0 nodes3 0 reject3 0 physical3 0 jointgate3 0 normalgate3 0 nodes4 0 reject4 0 physical4 0 jointgate4 0 normalgate4 0 checks 19718 pcards 1520 jcards 0 satCards 1603 satReject 133 satGate 4 satFinite 5 satTuples 0 poolCards 0 poolReject 0 poolGate 0 parityReject 0 countReject 0 yes 0 no 0 unknown 0 cachehit 0
```

## log154

```
roots 10 closed 10 nodes1 577 reject1 577 physical1 0 jointgate1 34 normalgate1 299 nodes2 8825 reject2 8825 physical2 980 jointgate2 4 normalgate2 0 nodes3 19 reject3 19 physical3 19 jointgate3 0 normalgate3 0 nodes4 0 reject4 0 physical4 0 jointgate4 0 normalgate4 0 checks 109466 pcards 5192 jcards 0 satCards 7976 satReject 554 satGate 38 satFinite 33 satTuples 1 poolCards 0 poolReject 0 poolGate 0 parityReject 0 countReject 0 yes 0 no 0 unknown 0 cachehit 0
```

## log308

```
roots 31 closed 31 nodes1 1568 reject1 1568 physical1 0 jointgate1 146 normalgate1 913 nodes2 23946 reject2 23946 physical2 2230 jointgate2 23 normalgate2 63 nodes3 812 reject3 812 physical3 203 jointgate3 0 normalgate3 0 nodes4 0 reject4 0 physical4 0 jointgate4 0 normalgate4 0 checks 348007 pcards 16964 jcards 0 satCards 31052 satReject 1960 satGate 169 satFinite 111 satTuples 2 poolCards 0 poolReject 0 poolGate 0 parityReject 0 countReject 0 yes 0 no 0 unknown 0 cachehit 0
```

## log462

```
roots 7 closed 7 nodes1 184 reject1 184 physical1 0 jointgate1 15 normalgate1 154 nodes2 3476 reject2 3476 physical2 712 jointgate2 5 normalgate2 0 nodes3 66 reject3 66 physical3 65 jointgate3 0 normalgate3 0 nodes4 0 reject4 0 physical4 0 jointgate4 0 normalgate4 0 checks 40550 pcards 2812 jcards 0 satCards 3519 satReject 251 satGate 20 satFinite 13 satTuples 0 poolCards 0 poolReject 0 poolGate 0 parityReject 0 countReject 0 yes 0 no 0 unknown 0 cachehit 0
```

## log616

```
roots 9 closed 9 nodes1 303 reject1 303 physical1 0 jointgate1 17 normalgate1 231 nodes2 5575 reject2 5575 physical2 781 jointgate2 5 normalgate2 0 nodes3 34 reject3 34 physical3 34 jointgate3 0 normalgate3 0 nodes4 0 reject4 0 physical4 0 jointgate4 0 normalgate4 0 checks 71632 pcards 3365 jcards 0 satCards 4714 satReject 335 satGate 22 satFinite 13 satTuples 0 poolCards 0 poolReject 0 poolGate 0 parityReject 0 countReject 0 yes 0 no 0 unknown 0 cachehit 0
```

## log770

```
roots 35 closed 35 nodes1 798 reject1 798 physical1 0 jointgate1 34 normalgate1 612 nodes2 13462 reject2 13462 physical2 2627 jointgate2 38 normalgate2 0 nodes3 365 reject3 365 physical3 363 jointgate3 0 normalgate3 0 nodes4 0 reject4 0 physical4 0 jointgate4 0 normalgate4 0 checks 152028 pcards 8272 jcards 3 satCards 11034 satReject 718 satGate 71 satFinite 11 satTuples 0 poolCards 0 poolReject 0 poolGate 0 parityReject 0 countReject 0 yes 5 no 26 unknown 0 cachehit 0
```

