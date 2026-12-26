# Transfer 557 exact replay

Compile `triples.cpp` by `g++ -std=c++17 -O3 triples.cpp -o triples`; run for k=1,2,3,4. Five is not claimed. Every arithmetic endpoint comparison is exact.

## C++
```cpp
#include<bits/stdc++.h>
using namespace std;using I=long long;using Z=__int128_t;
struct Q{I p,q;}; bool operator<(Q a,Q b){return (Z)a.p*b.q<(Z)b.p*a.q;} Q sub(Q b,Q a){Z p=(Z)b.p*a.q-(Z)a.p*b.q,q=(Z)b.q*a.q;assert(p>=0&&p<LLONG_MAX&&q<LLONG_MAX);return {(I)p,(I)q};} using G=vector<pair<Q,Q>>;
G add(const G&g,I v){G out;for(auto [a,b]:g){I k0=max((I)0,(I)((Z)a.p*v/a.q)-1),k1=min(v-1,(I)((Z)b.p*v/b.q)+1);for(I k=k0;k<=k1;k++){Q l=max(a,Q{13*k+1,13*v}),r=min(b,Q{13*k+12,13*v});if(l<r)out.push_back({l,r});}}return out;}
Q longest(const G&g){Q L{0,1};for(auto [a,b]:g)L=max(L,sub(b,a));return L;}
bool good(const vector<I>&V,I m){I H=13*m,q=H+1;for(I b=2;b<=2*H;b++)for(I a=1;2*a<=b;a++)if(gcd(a,b)==1){bool safe=true;for(I v:V){I r=(Z)a*v%b;if((Z)q*min(r,b-r)<=(Z)m*b){safe=false;break;}}if(safe)return false;}return true;}
int k;vector<I> countv,capv;I maxm=0,tests=0,wild=0,hits=0;vector<vector<I>> hv;
void rec(vector<I>&C,const G&g,int R,I last){int depth=k-__builtin_popcount((unsigned)R);countv[depth]++;if(g.empty()){wild++;return;}Q L=longest(g);if(!R){I M=(Z)2*L.q/(169*L.p);maxm=max(maxm,M);for(I m=max((I)2,(last+12)/13);m<=M;m++){tests++;C.push_back(13*m);if(good(C,m)){hits++;auto cp=C;sort(cp.begin(),cp.end());hv.push_back(cp);}C.pop_back();}return;}int b=__builtin_popcount((unsigned)R)+1;I bound=(Z)22*b*L.q/(13*(13-2*b)*L.p);capv[depth]=max(capv[depth],bound);assert(bound<100000000);for(int r=2;r<=12;r++)if(R>>(r-2)&1){I lo=max((I)1,(last+1-r+12)/13);for(I j=lo;j<=(bound-r)/13&&r+13*j<=bound;j++){I v=r+13*j;C.push_back(v);rec(C,add(g,v),R^(1<<(r-2)),v);C.pop_back();}}}
void printv(vector<I>&v){for(I a:v)cout<<a<<",";}int main(int argc,char**argv){k=atoi(argv[1]);assert(k<=5&&k>=1);countv.resize(k+1);capv.resize(k+1);int seen=0;for(int R=0;R<(1<<11);R++)if(__builtin_popcount((unsigned)R)==k){vector<I>C;G g={{{0,1},{1,2}}};for(int r=1;r<=12;r++)if(r==1||!(R>>(r-2)&1)){C.push_back(r);g=add(g,r);}rec(C,g,R,0);if(++seen%50==0){cout<<"progress "<<seen<<" ";printv(countv);cout<<" caps ";printv(capv);cout<<" maxm "<<maxm<<" tests "<<tests<<" wild "<<wild<<" hits "<<hits<<endl;}}
cout<<"DONE "<<k<<" counts ";printv(countv);cout<<" caps ";printv(capv);cout<<" maxm "<<maxm<<" tests "<<tests<<" wild "<<wild<<" hits "<<hits<<endl;for(auto &v:hv){printv(v);cout<<endl;}}
```

## Outputs
```
DONE 1 counts 11,20, caps 58,0, maxm 6 tests 16 wild 0 hits 0
progress 50 50,239,133, caps 94,92,0, maxm 20 tests 36 wild 0 hits 1
DONE 2 counts 55,264,146, caps 94,92,0, maxm 20 tests 38 wild 0 hits 1
1,2,3,5,7,8,9,10,11,12,17,19,104,
progress 50 50,586,1178,264, caps 140,140,96,0, maxm 4 tests 14 wild 0 hits 0
progress 100 100,1091,2044,414, caps 140,140,100,0, maxm 4 tests 22 wild 0 hits 0
progress 150 150,1640,3064,612, caps 140,140,100,0, maxm 4 tests 33 wild 0 hits 0
DONE 3 counts 165,1818,3383,708, caps 140,140,107,0, maxm 7 tests 47 wild 0 hits 0
progress 50 50,1517,17061,11330,871, caps 165,262,220,167,0, maxm 5 tests 18 wild 0 hits 0
progress 100 100,2849,30620,18306,1402, caps 201,321,274,214,0, maxm 7 tests 31 wild 0 hits 0
progress 150 150,4054,42001,23867,1645, caps 201,321,274,214,0, maxm 7 tests 31 wild 0 hits 0
progress 200 200,5157,51990,28305,1796, caps 201,321,274,214,0, maxm 7 tests 31 wild 0 hits 0
progress 250 250,6573,67987,38417,2471, caps 220,352,296,214,0, maxm 7 tests 49 wild 0 hits 0
progress 300 300,7912,82491,47964,3306, caps 220,352,296,214,0, maxm 8 tests 74 wild 0 hits 0
DONE 4 counts 330,8615,88959,50642,3450, caps 220,352,296,214,0, maxm 8 tests 74 wild 0 hits 0
```

## Independent Fraction implementation
```python
from fractions import Fraction as F
from itertools import combinations
from math import gcd
import sys,time
lam=F(1,13); c=2*lam*(1-2*lam)
# Strict safe components restricted to half circle; reflection may halve central component.
# For tariff use actual half-circle components; lower component widths still sound.
def add(G,v):
 out=[]
 for a,b in G:
  k0=max(0,(a*v).numerator//(a*v).denominator-1);k1=min(v-1,(b*v).numerator//(b*v).denominator+1)
  for k in range(k0,k1+1):
   l=max(a,(k+lam)/v);r=min(b,(k+1-lam)/v)
   if l<r:out.append((l,r))
 return out

def cap(G,k):
 L=max(b-a for a,b in G)
 # Also use total measure (usually weaker), using components independently.
 mass=sum(b-a for a,b in G)
 return int(min(k*c/((1-2*k*lam)*L),k*c*len(G)/((1-2*k*lam)*mass)))

def max_at(V,m):
 q=13*m+1;H=q-1
 # pin plus exact global upper threshold m/q
 for b in range(2,2*H+1):
  for a in range(1,b//2+1):
   if gcd(a,b)>1:continue
   if all(q*min(a*v%b,b-a*v%b)>m*b for v in V):return False
 return True
k=int(sys.argv[1]);counts=[0]*(k+1);caps=[0]*(k+1);mc=0;tests=0;hits=[];wild=[];start=time.time();seen=0

def rec(C,G,R,last):
 global mc,tests
 depth=k-len(R);counts[depth]+=1
 if not G:
  wild.append((C,R));return
 if not R:
  L=max(b-a for a,b in G);M=int(2*lam/(13*L));mc=max(mc,M)
  for m in range(max(2,(last+12)//13),M+1):
   tests+=1
   if max_at(C+[13*m],m):hits.append((m,tuple(sorted(C+[13*m]))))
  return
 bound=cap(G,len(R)+1);caps[depth]=max(caps[depth],bound)
 for r in R:
  lo=max(1,(last+1-r+12)//13)
  for j in range(lo,(bound-r)//13+1):
   v=r+13*j
   rec(C+[v],add(G,v),tuple(x for x in R if x!=r),v)
for R in combinations(range(2,13),k):
 C=[v for v in range(1,13) if v not in R];G=[(F(0),F(1,2))]
 for v in C:G=add(G,v)
 rec(C,G,R,0);seen+=1
 if seen%25==0:print('progress',seen,counts,caps,mc,tests,len(hits),len(wild),'secs',time.time()-start,flush=True)
print('DONE',k,counts,caps,mc,tests,hits,'wild',len(wild),wild[:5],flush=True)
```

### Python terminal outputs
```
DONE 1 [11, 20] [58, 0] 6 16 [] wild 0 []
DONE 2 [55, 264, 146] [94, 92, 0] 20 38 [(8, (1, 2, 3, 5, 7, 8, 9, 10, 11, 12, 17, 19, 104))] wild 0 []
DONE 3 [165, 1818, 3383, 708] [140, 140, 107, 0] 7 47 [] wild 0 []
DONE 4 [330, 8615, 88959, 50642, 3450] [220, 352, 296, 214, 0] 8 74 [] wild 0 []
```

## Physical successor/energy comparison
```python
from fractions import Fraction as F
from collections import Counter
from math import gcd
n=13;m=8;H=104;l=F(8,105)
A=set(range(1,13))|{H}
V=[A,(A-{4})|{17},(A-{6})|{19},(A-{4,6})|{17,19}]
def intervals(V,l):
 bad=[]
 for v in sorted(V):
  for k in range(v+1):
   a=max(F(0),(F(k)-l)/v);b=min(F(1),(F(k)+l)/v)
   if a<=b:bad.append((a,b,v,k))
 return bad
def gaps(V,l):
 r=F(0);out=[]
 for a,b,v,k in sorted(intervals(V,l)):
  if a>r:out.append((r,a))
  r=max(r,b)
 if r<1:out.append((r,F(1)))
 return out
def maximum(V):
 best=F(0);pts=[]
 for b in range(2,2*max(V)+1):
  for a in range(1,b//2+1):
   if gcd(a,b)>1:continue
   h=F(min(min(a*v%b,b-a*v%b) for v in V),b)
   if h>best:best=h;pts=[F(a,b)]
   elif h==best:pts.append(F(a,b))
 return best,pts
for x in V:
 g=gaps(x,l);print('changed',sorted(x-A),'removed',sorted(A-x),'M',maximum(x),'gapcount',len(g),'length',sum(b-a for a,b in g),'half',[(a,b) for a,b in g if a<F(1,2)])
 # each gap with actual named bounding intervals
 for a,b in g:
  if a>=F(1,2):continue
  ints=intervals(x,l);print('edge',a,b,'L',[(v,k) for lft,r,v,k in ints if r==a],'R',[(v,k) for lft,r,v,k in ints if lft==b]);
print('energy')
for x in V:
 y=x-{H};d=Counter(a+b for a in y for b in y);print(sorted(x-A),sum(k*k for k in d.values()),len(d))
```

## Rational tail and grid check
```python
from fractions import Fraction as F
from itertools import product
from random import Random
from collections import Counter
# The exact rational inequality in the analytic proof.
N=1248;j=50;d=F(1,624)
T=F(2,2*j-1)*F(5,8)**j*(N*d)**(1-2*j)
assert T<F(1,2*624**13) and 13*T<F(1,2)
print('degree',j*(N-1),'tail',T,'lower',F(1,2*624**13))
# Independently test the nonvanishing grid lemma for random homogeneous products.
rng=Random(557);checks=0
for variables in range(2,6):
 for rank in range(1,5):
  for _ in range(100):
   forms=[]
   for i in range(rank):
    a=[rng.randrange(-5,6) for i in range(variables)]
    if not any(a):a[0]=1
    forms.append(a)
   assert any(all(sum(a*b for a,b in zip(f,x))!=0 for f in forms) for x in product((-2,-1,1,2),repeat=variables))
   checks+=1
print('grid products',checks)
for V in [list(range(1,13)),[1,2,3,5,7,8,9,10,11,12,17,19],[3**i for i in range(13)]]:
 c=Counter(x+y for x in V for y in V);print(len(V),'energy',sum(x*x for x in c.values()),'sumset',len(c))
```
