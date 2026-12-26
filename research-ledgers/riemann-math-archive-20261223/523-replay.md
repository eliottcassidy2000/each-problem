# Transfer 523 replay
Extract scripts; run python chain523.py, python freiman523.py, python freiman25.py, python biap523.py. All exact except exploratory search code (not used in proof).

## search523.py

```
from fractions import Fraction as F
from math import gcd,lcm
from itertools import combinations
from random import Random
def mu(V,q=7):
 L=lcm(*V)*2*q;C=[(0,L)]
 for v in sorted(V):
  z=L//(2*q*v);p=2*q*z
  D=[]
  for a,b in C:
   k=(a-z)//p
   while k*p-z<b:
    l=max(a,k*p-z);r=min(b,k*p+z)
    if l<r:D.append((l,r))
    k+=1
  C=D
 return F(sum(b-a for a,b in C),L)
if __name__=='__main__':
 R=Random(523)
 for k in [3,4,5]:
  cutoff=F(1,7*13**(k-1));best=cutoff;arg=tuple(13**i for i in range(k))
  for _ in range(30000):
   if _%2:
    V=sorted(R.sample(range(1,300),k))
   else:
    V=[R.randint(1,6)]
    for i in range(k-1):V.append(V[-1]*R.randint(1,15)+R.randint(0,3))
    if len(set(V))<k:continue
   m=mu(V)
   if m<best:best=m;arg=V;print(k,'new',best,arg,flush=True)
  print(k,'best',best,arg,flush=True)
```

## chain523.py

```
from search523 import mu
from math import prod,gcd
from fractions import Fraction as F
from itertools import product
from random import Random
def n(q,m):return 2*(m//(2*q))+int(m%(2*q)!=0)
def rho(q,M):return F(prod(n(q,m) for m in M),q*prod(M))
def hist(q,M):
 N=2*q
 # at stage 0 uniform per cell, count bad first/last cell
 W=[[0]*(len(M)+2) for _ in range(N)]
 for j in range(N):W[j][int(j in (0,N-1))]=1
 for i,m in enumerate(M):
  X=[[0]*(len(M)+2) for _ in range(N)]
  for j in range(N):
   for k in range(N):
    a=(k-m*j)%N
    count=(m-1-a)//N+1 if a<m else 0
    for c in range(i+2):X[k][c+int(k in (0,N-1))]+=W[j][c]*count
  W=X
 return [F(sum(w[c] for w in W),N*prod(M)) for c in range(len(M)+2)]
def actual(q,V):
 L=2*q*__import__('math').lcm(*V);E={}
 for v in V:
  z=L//(2*q*v)
  for j in range(v):
   for a,s in [((2*q*j-1)*z%L,1),((2*q*j+1)*z%L,-1)]:E[a]=E.get(a,0)+s
 H=[0]*(len(V)+1);c=len(V);last=0
 for a,s in sorted(E.items()):
  H[c]+=a-last;c+=s;last=a
 H[c]+=L-last
 return [F(x,L) for x in H]
R=Random(523)
for z in range(500):
 q=R.randint(2,15);M=[R.randint(2,9) for _ in range(R.randint(1,4))]
 V=[1]
 for m in M:V.append(V[-1]*m)
 h=hist(q,M);assert h==actual(q,V) and h[-1]==rho(q,M)==mu(V,q)
 assert h[-1]>=F(1,q*(2*q-1)**len(M))
print('500 exact all-count histograms')
for q in range(2,51):
 for m in range(2,10*q):
  assert F(n(q,m),m)>=F(1,2*q-1)
  assert (F(n(q,m),m)==F(1,2*q-1))==(m==2*q-1)
print('all pair multiplier floors through q=50')
print('q7 worst chain histogram',hist(7,[13,13,13]))
```

## freiman523.py

```
from math import gcd
from itertools import combinations
from collections import Counter
H=23;D=46
T=sorted({(q,p) for q in range(2,D+1) for p in range(1,q//2+1) if gcd(p,q)==1})
B=[sum(1<<i for i,(q,p) in enumerate(T) if 14*min(v*p%q,(-v*p)%q)>=q) for v in range(H+1)]
# count success including all 13-subsets of [1,23], proof uses only min=1
C=Counter();F=0
for V in combinations(range(2,H+1),12):
 X=B[1]
 for v in V:X&=B[v]
 if not X:
  F+=1;print('failure',(1,)+V);break
 q,p=T[(X&-X).bit_length()-1];C[q]+=1
assert F==0
print('fixed min1 height23 all',sum(C.values()),'denominator distribution',sorted(C.items()),'max',max(C))
```

## freiman25.py

```
from math import gcd
from itertools import combinations
from collections import Counter
H=25;D=50
T=sorted({(q,p) for q in range(2,D+1) for p in range(1,q//2+1) if gcd(p,q)==1})
B=[sum(1<<i for i,(q,p) in enumerate(T) if 14*min(v*p%q,(-v*p)%q)>=q) for v in range(H+1)]
# count success including all 13-subsets of [1,23], proof uses only min=1
C=Counter();F=0
for V in combinations(range(2,H+1),12):
 X=B[1]
 for v in V:X&=B[v]
 if not X:
  F+=1;print('failure',(1,)+V);break
 q,p=T[(X&-X).bit_length()-1];C[q]+=1
assert F==0
print('fixed min1 height25 all',sum(C.values()),'denominator distribution',sorted(C.items()),'max',max(C))
```

## biap523.py

```
from math import gcd
from collections import Counter
# d=1 residual: a=1,2, b> a+k-1 (ordered disjoint intervals);
# d>=2 residual: first block multiples d, scaled min a=1 or2,
# other block start b not divisible by d; gcd(b,d)=1; d*k<14
V=set()
for k in range(1,13):
 l=13-k
 for a in [1,2]:
  for b in range(a+k,168):
   V.add(tuple(range(a,a+k))+tuple(range(b,b+l)))
  for d in range(2,14):
   if d*k>=14:continue
   if a==2 and not(d==2 and k==1):continue
   for b in range(1,168):
    if gcd(b,d)!=1:continue
    W=tuple(sorted([d*(a+i) for i in range(k)]+[b+d*i for i in range(l)]))
    assert len(set(W))==13
    V.add(W)
H=max(map(max,V));print('residual cards',len(V),'height',H,flush=True)
T=[(q,p) for q in range(2,121) for p in range(1,q//2+1) if gcd(p,q)==1]
B=[sum(1<<i for i,(q,p) in enumerate(T) if 14*min(v*p%q,(-v*p)%q)>=q) for v in range(H+1)]
C=Counter()
for W in V:
 X=-1
 for v in W:X&=B[v]
 assert X,W
 q,p=T[(X&-X).bit_length()-1];C[q]+=1
print('all pass',sum(C.values()),'max denominator',max(C),sorted(C.items()))
```

## chain.out

```
500 exact all-count histograms
all pair multiplier floors through q=50
q7 worst chain histogram [Fraction(7986, 15379), Fraction(6072, 15379), Fraction(96, 1183), Fraction(72, 15379), Fraction(1, 15379)]
```

## freiman.out

```
fixed min1 height23 all 646646 denominator distribution [(3, 455), (4, 6188), (5, 18472), (6, 49025), (7, 48024), (8, 106338), (9, 83745), (10, 67209), (11, 67209), (12, 97207), (13, 58048), (14, 22363), (15, 2212), (16, 1977), (17, 6475), (18, 992), (19, 3460), (20, 1070), (21, 2563), (22, 1605), (23, 1212), (24, 388), (25, 361), (26, 41), (27, 7)] max 27
```

## freiman25.out

```
fixed min1 height25 all 2704156 denominator distribution [(2, 1), (3, 1820), (4, 18562), (5, 50296), (6, 121878), (7, 285481), (8, 239251), (9, 499303), (10, 382942), (11, 328591), (12, 179488), (13, 352959), (14, 124531), (15, 15537), (16, 12425), (17, 33349), (18, 3652), (19, 25095), (20, 4429), (21, 10905), (22, 4616), (23, 5789), (24, 619), (25, 1654), (26, 767), (27, 188), (31, 26), (32, 2)] max 32
```

## biap.out

```
residual cards 6254 height 310
all pass 6254 max denominator 39 [(4, 207), (6, 644), (8, 276), (9, 406), (10, 775), (11, 669), (12, 770), (13, 698), (14, 700), (15, 173), (16, 76), (17, 68), (18, 53), (19, 107), (20, 68), (21, 150), (22, 142), (23, 102), (24, 21), (25, 71), (26, 41), (27, 12), (28, 11), (32, 1), (33, 1), (34, 1), (35, 4), (36, 1), (37, 4), (39, 2)]
```
