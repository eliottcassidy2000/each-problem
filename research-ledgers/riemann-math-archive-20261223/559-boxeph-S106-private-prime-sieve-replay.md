# Exact prime private-owner replay

`g++ -O3 cover.cpp -o cover`; run for q in 17,19,23,29,31,37,41,43,47,53. This exhausts sign-class supports, not physical speed sets. `python replay.py` does exact rational physical exit checks, analytic cycle polynomial counts and exact Sturm certificates in SymPy.

```cpp
#include<bits/stdc++.h>
using namespace std;using U=uint64_t;int q,n,k,N;vector<vector<int>>perm;
U apply(U x,int j){U y=0;while(x){int i=__builtin_ctzll(x);x&=x-1;y|=1ULL<<perm[j][i];}return y;}
int main(int argc,char**argv){q=atoi(argv[1]);N=argc>2?atoi(argv[2]):13;n=(q-1)/2;k=(q-1)/14;assert(n<32);perm.resize(k+1);for(int j=1;j<=k;j++)for(int i=1;i<=n;i++){int x=j*i%q;perm[j].push_back(min(x,q-x)-1);}U full=(1ULL<<n)-1;int best=100;U witness=0;long long count=0;map<int,long long>hist;int rmin=100;for(U S=1;S<=full;S++){int r=__builtin_popcountll(S);if(r>N||r*k<n)continue;U lower=0;for(int j=1;j<k;j++)lower|=apply(S,j);U top=apply(S,k);if((lower|top)!=full)continue;count++;rmin=min(rmin,r);int priv=__builtin_popcountll(top&~lower),cheap=max(0,priv-(N-r));hist[cheap]++;if(cheap<best){best=cheap;witness=S;}}cout<<q<<" n="<<n<<" k="<<k<<" min cover="<<rmin<<" min cheap="<<best<<" count="<<count<<" invclasses=";for(int i=0;i<n;i++)if(witness>>i&1)cout<<i+1<<",";cout<<" hist=";for(auto [x,y]:hist)cout<<x<<":"<<y<<",";cout<<endl;}
```

```
17 n=8 k=1 min cover=8 min cheap=3 count=1 invclasses=1,2,3,4,5,6,7,8, hist=3:1,
19 n=9 k=1 min cover=9 min cheap=5 count=1 invclasses=1,2,3,4,5,6,7,8,9, hist=5:1,
23 n=11 k=1 min cover=11 min cheap=9 count=1 invclasses=1,2,3,4,5,6,7,8,9,10,11, hist=9:1,
29 n=14 k=2 min cover=7 min cheap=1 count=842 invclasses=1,2,3,5,6,7,8,9, hist=1:842,
31 n=15 k=2 min cover=9 min cheap=2 count=1315 invclasses=1,2,3,5,6,7,8,9,10, hist=2:1315,
37 n=18 k=2 min cover=9 min cheap=5 count=3791 invclasses=1,2,3,5,7,8,9,10,11,12, hist=5:3791,
41 n=20 k=2 min cover=10 min cheap=7 count=3569 invclasses=1,2,3,5,7,8,9,10,11,12,13, hist=7:3569,
43 n=21 k=3 min cover=9 min cheap=0 count=147693 invclasses=1,3,4,5,7,8,9,10,11,13, hist=0:11270,1:33600,2:50806,3:35364,4:13377,5:3108,6:147,7:21,
47 n=23 k=3 min cover=9 min cheap=0 count=213647 invclasses=1,2,3,5,7,8,9,11,12,13,14,15, hist=0:1012,1:10879,2:47127,3:70702,4:50738,5:24403,6:7429,7:1288,8:69,
53 n=26 k=3 min cover=11 min cheap=0 count=143132 invclasses=1,4,6,7,9,10,11,13,15,16,17,24,25, hist=0:2,1:247,2:2470,3:13897,4:30706,5:42653,6:34294,7:13156,8:5018,9:689,
```

```python
from math import gcd,comb
from fractions import Fraction as F
from random import Random
N=13
# Cover polynomial on doubling cycles; omitted edges form independent sets.
def poly_mul(a,b):
 c=[0]*(len(a)+len(b)-1)
 for i,x in enumerate(a):
  for j,y in enumerate(b):c[i+j]+=x*y
 return c
for q in (29,31,37,41):
 n=(q-1)//2;l=1;x=2
 while x not in (1,q-1):x=x*2%q;l+=1
 P=[F(l,l-j)*comb(l-j,j) for j in range(l//2+1)];Q=[1]
 for _ in range(n//l):Q=poly_mul(Q,P)
 print(q,'cycle',l,'min',n//l*((l+1)//2),'cover types',sum(Q[n-N:]))
# Direct random multiset verification, physical first-exit and strict safe intervals.
rng=Random(559);tested=0;exitchecks=0;intervalchecks=0
for q in (17,19,23,29,31,37,41,43,47,53):
 n=(q-1)//2;k=(q-1)//14
 for _ in range(500):
  V=rng.sample([v for v in range(1,250) if v%q],N);H=max(V);lo=min(V);gamma=F(lo,H)
  C=0;P=[]
  for a in range(1,n+1):
   r=[v*a%q for v in V];bad=[i for i,x in enumerate(r) if min(x,q-x)<=k]
   if not bad:C+=1;continue
   if len(bad)==1:
    i=bad[0];x=r[i];u=V[i]
    if min(x,q-x)!=k:continue
    P.append((a,u,1 if x==k else -1));t=F(a,q)+F(1 if x==k else -1,q*(u+H));want=(F(k)+F(u,H+u))/q
    actual=min(min((v*t)%1,1-(v*t)%1) for v in V);assert actual>=want,(q,V,a,t,want,actual);exitchecks+=1
  if k==1:assert 2*C+len(P)>=2*n-N
  elif k==2:assert C+len(P)>=n-N
  lam=F(1,14);d=lam-F(k,q);s=F(k+1,q)-lam
  if k<=2:
   # Check midpoint of every positive first-exit interval.
   for a,u,sgn in P:
    if d/u<s/H:
     t=F(a,q)+sgn*(d/u+s/H)/2
     assert all(min((v*t)%1,1-(v*t)%1)>lam for v in V);intervalchecks+=1
  tested+=1
print('random boards',tested,'balanced exit checks',exitchecks,'strict interval checks',intervalchecks)
V=[16,17,19,20,21,22,23,24,25,26,27,28,90]
for q in range(2,30):
 assert all(any(14*min(v*a%q,q-v*a%q)<q for v in V) for a in range(1,q) if gcd(a,q)==1)
t=F(235,3422);assert min(min((v*t)%1,1-(v*t)%1) for v in V)==F(132,1711)
print('all through q29 blocked, exact off-clock witness',t,F(132,1711))
# Price the multiplicities of selected edge classes; histogram of cheap private owners.
from collections import Counter
from sympy import Poly,symbols,oo
z=symbols('z')
def independence(l,t):
 A=[1];P=[l*comb(l-i,i)//(l-i) for i in range(l//2+1)]
 for _ in range(t):A=poly_mul(A,P)
 return A
def histogram(l,t,N):
 n=l*t;h=Counter()
 for s,c in enumerate(independence(l,t)):
  r=n-s
  if r>N:continue
  for p in range(s+1):
   E=N-r-s+p;a=r-p
   if E<0:continue
   W=comb(E+a-1,a-1) if a else int(E==0)
   if W:h[p]+=c*comb(s,p)*W
 return h
def roots(h):
 P=Poly(sum(c*z**(p-min(h)) for p,c in h.items()),z)
 return P.count_roots(-oo,0)==P.degree()
for q,l in [(29,14),(31,5),(37,18),(41,10)]:
 h=histogram(l,(q-1)//(2*l),13);assert roots(h);print('hist',q,sum(h.values()),sorted(h.items()))
checks=0
for l in range(3,15):
 for N in range((l+1)//2,3*l+1):
  h=histogram(l,1,N);assert roots(h);checks+=1
for l in range(3,10):
 for t in range(2,5):
  for N in range(t*((l+1)//2),2*l*t+1):
   h=histogram(l,t,N);assert roots(h);checks+=1
print('exact Sturm real-rootedness cases',checks)
```

```
29 cycle 14 min 7 cover types 842
31 cycle 5 min 9 cover types 1315
37 cycle 18 min 9 cover types 3791
41 cycle 10 min 10 cover types 3569
random boards 5000 balanced exit checks 14471 strict interval checks 3573
all through q29 blocked, exact off-clock witness 235/3422 132/1711
hist 29 217154 [(1, 3262), (2, 38892), (3, 97048), (4, 66164), (5, 11480), (6, 308)]
hist 31 177465 [(2, 9240), (3, 58125), (4, 80100), (5, 28125), (6, 1875)]
hist 37 72864 [(5, 26226), (6, 36792), (7, 9504), (8, 342)]
hist 41 20020 [(7, 13320), (8, 6360), (9, 340)]
exact Sturm real-rootedness cases 834
```
