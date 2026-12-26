# Exact replay: compact prime residue slots

Compile `slots.cpp` with `g++ -O3 -std=c++17 slots.cpp -o slots`, then run `for m in $(seq 2 19); do ./slots $m; done`. The independent Python implementation was also run at 2..6; the separate rational sweep checks the two-puncture core and its 19 far rungs.

```cpp
#include <bits/stdc++.h>
using namespace std;using U=uint32_t;using A=array<U,11>; int m,q,H;vector<A> C;long long nodes=0; vector<A> hits;int pc(U x){return __builtin_popcount(x);}bool subset(A a,A b){for(int i=0;i<11;i++)if(a[i]&~b[i])return false;return true;}int count(A a){int s=0;for(U x:a)s+=pc(x);return s;}
void go(A ds,vector<int> cs){nodes++; bool change=true;A best{};int bn=10000;while(change){change=false;int k=0;bn=10000;for(int ix:cs){const A &row=C[ix];A d{};int n=0,b=-1,slots=0;bool satisfied=false;for(int i=0;i<11;i++){d[i]=ds[i]&row[i];if(d[i]==ds[i]){satisfied=true;break;}if(d[i]){n+=pc(d[i]);b=i;slots++;}}if(satisfied)continue;if(!slots)return;if(slots==1){ds[b]=d[b];change=true;}else{cs[k++]=ix;if(n<bn){best=d;bn=n;}}}cs.resize(k);}
if(cs.empty()){hits.push_back(ds);return;}for(int i=0;i<11;i++)if(pc(ds[i])>1&&pc(ds[i])<bn){best={};best[i]=ds[i];bn=pc(ds[i]);}
for(int i=0;i<11;i++){U d=best[i];while(d){U z=d&-d;d^=z;A e=ds;e[i]=z;go(e,cs);ds[i]^=z;if(!ds[i])return;}}}
int main(int argc,char**argv){m=atoi(argv[1]);q=13*m+1;H=q-1;assert(m<=31);set<A> uniq;int pts=0;for(int b=2;b<=2*H;b++)for(int a=1;2*a<=b;a++)if(gcd(a,b)==1){auto ok=[&](int v){int x=a*v%b;return q*min(x,b-x)<=m*b;};if(ok(1)||ok(H))continue;pts++;A r{};for(int i=0;i<11;i++)for(int k=0;k<m;k++)if(ok(i+2+13*k))r[i]|=1u<<k;uniq.insert(r);}vector<A> rows(uniq.begin(),uniq.end());sort(rows.begin(),rows.end(),[](A a,A b){return count(a)<count(b);});for(A a:rows){bool red=false;for(A b:C)if(subset(b,a)){red=true;break;}if(!red)C.push_back(a);}cout<<"m="<<m<<" points="<<pts<<" minimal="<<C.size()<<endl;A ds;ds.fill((1u<<m)-1);vector<int> cs(C.size());iota(cs.begin(),cs.end(),0);go(ds,cs);cout<<"nodes="<<nodes<<" boxes="<<hits.size()<<endl;for(A a:hits){for(int i=0;i<11;i++){cout<<"[";for(int k=0;k<m;k++)if(a[i]>>k&1)cout<<i+2+13*k<<",";cout<<"]";}cout<<"\n";}}
```

## Exact census
```
m=2 points=297 minimal=57
nodes=3 boxes=1
[2,][3,][4,][5,][6,][7,][8,][9,][10,][11,][12,]
m=3 points=664 minimal=139
nodes=14 boxes=1
[2,][3,][4,][5,][6,][7,][8,][9,][10,][11,][12,]
m=4 points=1200 minimal=247
nodes=50 boxes=1
[2,][3,][4,][5,][6,][7,][8,][9,][10,][11,][12,]
m=5 points=1859 minimal=387
nodes=104 boxes=1
[2,][3,][4,][5,][6,][7,][8,][9,][10,][11,][12,]
m=6 points=2680 minimal=553
nodes=455 boxes=1
[2,][3,][4,][5,][6,][7,][8,][9,][10,][11,][12,]
m=7 points=3660 minimal=752
nodes=589 boxes=1
[2,][3,][4,][5,][6,][7,][8,][9,][10,][11,][12,]
m=8 points=4758 minimal=966
nodes=2132 boxes=2
[2,][3,][4,][5,][6,][7,][8,][9,][10,][11,][12,]
[2,][3,][17,][5,][19,][7,][8,][9,][10,][11,][12,]
m=9 points=6010 minimal=1248
nodes=4554 boxes=1
[2,][3,][4,][5,][6,][7,][8,][9,][10,][11,][12,]
m=10 points=7440 minimal=1515
nodes=7693 boxes=1
[2,][3,][4,][5,][6,][7,][8,][9,][10,][11,][12,]
m=11 points=8921 minimal=1863
nodes=12784 boxes=1
[2,][3,][4,][5,][6,][7,][8,][9,][10,][11,][12,]
m=12 points=10711 minimal=2186
nodes=38224 boxes=1
[2,][3,][4,][5,][6,][7,][8,][9,][10,][11,][12,]
m=13 points=12438 minimal=2553
nodes=20917 boxes=1
[2,][3,][4,][5,][6,][7,][8,][9,][10,][11,][12,]
m=14 points=14549 minimal=2947
nodes=59760 boxes=1
[2,][3,][4,][5,][6,][7,][8,][9,][10,][11,][12,]
m=15 points=16674 minimal=3410
nodes=109535 boxes=1
[2,][3,][4,][5,][6,][7,][8,][9,][10,][11,][12,]
m=16 points=18956 minimal=3902
nodes=166609 boxes=1
[2,][3,][4,][5,][6,][7,][8,][9,][10,][11,][12,]
m=17 points=21255 minimal=4373
nodes=110953 boxes=1
[2,][3,][4,][5,][6,][7,][8,][9,][10,][11,][12,]
m=18 points=24027 minimal=4890
nodes=450686 boxes=1
[2,][3,][4,][5,][6,][7,][8,][9,][10,][11,][12,]
m=19 points=26615 minimal=5392
nodes=399536 boxes=1
[2,][3,][4,][5,][6,][7,][8,][9,][10,][11,][12,]
```

## Direct rational replay
```python
from fractions import Fraction as F
from math import gcd
C=(1,2,3,5,7,8,9,10,11,12,17,19)
def maxima(V):
 H=max(V);best=F(0);T=[]
 for b in range(2,2*H+1):
  for a in range(1,b//2+1):
   if gcd(a,b)!=1:continue
   h=F(min(min(a*v%b,b-a*v%b) for v in V),b)
   if h>best:best=h;T=[F(a,b)]
   elif h==best:T.append(F(a,b))
 return best,T
print('core',maxima(C))
for m in range(2,21):print(m,*maxima(C+(13*m,)))
```

## Independent Python slot search
```python
from fractions import Fraction as F
from math import gcd
import sys,time
n=13;m=int(sys.argv[1]);q=n*m+1;H=q-1
# fixed 1,H; candidates indexed by residue slots
D=[sum(1<<(v-1) for v in range(r,H,n)) for r in range(2,n)]
U=sum(D); clauses=set(); points=0
for b in range(2,2*H+1):
 for a in range(1,b//2+1):
  if gcd(a,b)>1:continue
  if q*min(a%b,b-a%b)<=m*b or q*min(a*H%b,b-a*H%b)<=m*b:continue
  points+=1;mask=0
  for v in range(2,H):
   if (U>>(v-1))&1 and q*min(a*v%b,b-a*v%b)<=m*b:mask|=1<<(v-1)
  clauses.add(mask)
cs=[]
for c in sorted(clauses,key=int.bit_count):
 if not any(c&d==d for d in cs):cs.append(c)
print('m',m,'points',points,'clauses',len(cs),'sizes',list(map(int.bit_count,cs[:20])),flush=True)
nodes=0;hits=[]
# exact slot search, propagate unit-slot constraints, then branch shortest clause
# branch over a satisfying literal, excluding earlier alternatives

def go(D,cs):
 global nodes
 nodes+=1
 while True:
  U=sum(D);done=[];new=[];changed=False;best=None
  for c in cs:
   d=c&U
   if not d:return
   if any(x&d==x for x in D):continue
   loc=[i for i,x in enumerate(D) if x&d]
   if len(loc)==1:
    i=loc[0];D[i]&=d;changed=True
   else:
    new.append(d)
    if best is None or d.bit_count()<best.bit_count():best=d
  cs=new
  if not changed:break
 if not cs:
  import itertools
  for vs in itertools.product(*[[i+1 for i in range(H) if (x>>i)&1] for x in D]):hits.append(tuple(sorted((1,H,*vs))))
  return
 # use smallest clause, or smallest non-singleton domain if shorter
 best=min([best]+[x for x in D if x.bit_count()>1],key=int.bit_count)
 while best:
  z=best&-best;best^=z;i=next(i for i,x in enumerate(D) if x&z)
  E=D.copy();E[i]=z;go(E,cs);D[i]^=z
  if not D[i]:break

go(D,cs);print('nodes',nodes,'hits',len(hits),flush=True)
for h in sorted(hits):print(h,'cover14',all(any(v%d==0 for v in h) for d in range(2,15)))
```

```
m 2 points 297 clauses 57 sizes [2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2]
nodes 3 hits 1
(1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 26) cover14 False
m 3 points 664 clauses 139 sizes [3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3]
nodes 10 hits 1
(1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 39) cover14 False
m 4 points 1200 clauses 247 sizes [4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4]
nodes 41 hits 1
(1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 52) cover14 False
m 5 points 1859 clauses 387 sizes [4, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5]
nodes 85 hits 1
(1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 65) cover14 False
m 6 points 2680 clauses 553 sizes [6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 7]
nodes 354 hits 1
(1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 78) cover14 False
```
