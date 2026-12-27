# Transfer 662 — covering-spectrum correction and exact third rung of the dense twelve-speed spectrum

Source [boxeph S122](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L2225) reports covering-restricted rigidity margin 3/299 for max speed <=18 (the subsequent H20 check addresses uniqueness at 1/13). Here covering means each d=2,...,12 divides at least one speed. It is necessary at M<=1/13. The 2/23 runner-up is **not** the covering runner-up from H19 onward: both second-rung examples in [661](https://github.com/eliottcassidy2000/each-problem/commit/e9cee8f8dc0e275b96d9c2e5e73731b209d5b267) are covering. The distinction is already visible at H19, without moving outside the compact regime.

## All-height actual-name third rung

For any twelve distinct positive integers A containing at least seven actual names in [1,12], M(A)<=3/37 iff A is one of:
- [1..12], M=1/13;
- [1,2,3,5,7,8,9,10,11,12,17,19], M=2/25;
- [1..11] plus 24, M=2/25;
- [1..11] plus 36, M=3/37;
- [1,2,3,4,5,6,7,8,9,11,20,36], M=3/37.

All five are primitive and covering. The two 3/37 witnesses both attain their maximum exactly at t=±3/37; speed 1 and speed 36 bind from opposite sides. The reduced denominator alone cannot distinguish the two physical boards. The threshold and maximum checks use no conjecture.

Proof: adapt 661's exact interval cover recursion at h=3/37, alpha=2h=6/37. For R remaining speeds ordered increasingly, take a longest surviving open good interval of length L. The maximum proportion eliminated by a speed v is at most (alpha floor(vL)+min(alpha,{vL}))/(vL). On each cell j<=vL<=j+1 the largest proportion occurs at j+alpha; peaks decrease. For R alpha<1 the last peak at or above 1/R is j=floor((R−1)alpha/(1−R alpha)). Therefore at least one remaining speed v <= R alpha(j+1)/L, including equality. In coordinates 37t the five caps are 6,12,18,48,120 divided by the longest interval length in those coordinates. Branch all distinct exterior speeds >12 up to that cap; intersect strict-good arcs (37j+3)/v <37t<(37j+34)/v. If all intervals disappear before the last insertion, the arbitrary remaining tails would have to be recorded; none do. Cases with zero holes are the AP. Complete replay:

r | branch counts | max caps | successes
---|---|---|---
1 | 111 | 66 | holes 12, add 24 or 36
2 | 549,839 | 48,66 | holes 4,6 add 17,19; holes 10,12 add 20,36
3 | 1877,7213,4442 | 56,84,66 | none
4 | 14700,28593,60266,16295 | 110,89,87,90 | none
5 | 56971,1863281,331761,411439,54668 | 180,278,164,108,91 | none

The r=1..3 branch counts and output rows were independently reproduced with Fraction arithmetic. The exact C++ code below uses integer fraction endpoints with 128-bit comparisons; all observed caps ensure arithmetic fits signed 64-bit storage. No height cap. For each surviving board, compute maximin on all positive single-runner apices and opposite-slope intersections j/(v+w) in [0,1/2]. On a linear-envelope segment a maximum is at such a turning point; two slopes cannot tie with opposite signs without such a denominator. Lower/upper bounds now match.

## Covering-restricted census through H64

For h=2/23 explicitly require the divisibility clauses d=2,...,12 in addition to the exact finite atom clauses. The old h-based necessary divisibility bank alone only requires d<=11 here. Sweep all endpoints (k±h)/v in (0,1/2); retain inclusion-minimal active bad masks. A set hits every mask iff it has no strict witness. Strict witness set is open, hence excluding all atom interiors suffices. Enumerate every size12 transversal uniquely by first selected bit in the smallest remaining clause; pairwise disjoint residual clauses bound remaining selection budget. Filter gcd=1 and compute maximin on each accepted row independently.

H40: 779 endpoints,748 masks,218 minimal clauses,37,022 nodes,213 raw leaves,134 primitive. H64: 1975 endpoints,1935 masks,610 minimal clauses,4,162,454 nodes,689 raw leaves,368 primitive. The nine values and multiplicities through H64 are:
1/13:1; 2/25:2; 3/37:2; 4/49:1; 5/61:1; 1/12:112; 4/47:3; 3/35:2; 2/23:244.
At H18: AP and three 2/23 competitors. At H19: AP, one 2/25, seven 2/23. At H20: AP, one 2/25, thirteen 2/23. Therefore the corrected covering-rigidity margin from H19 through H64 is 2/25−1/13=1/325. The two further sub-1/12 values at H64 come from [1..11]+48 and [1..11]+60, respectively; this fits the known single-killer balance, not a universal ladder classification. The same two examples travelling along the second/third rungs differ in their named binders or named support rather than scalar denominator.

Separate h=3/37 coverage run H64: 2015 endpoints,1967 masks,608 minimal clauses; 914,813 nodes,12 leaves, exactly five primitive rows above. (Any set achieving M<=3/37 necessarily covers d<=12 because 12*(3/37)<1.) Thus the third rung is also exact in the full primitive H64 box, appearing first at H36. In addition, the second-rung H80 job from 661 finished: 3113 endpoints,3054 masks,959 minimal clauses,8,621,536 nodes,13 raw leaves,3 primitive rows precisely AP and two 2/25 rows. H96 tight job not used in these conclusions.

## Cross-archive reading and peer connection
- [Jensen table S209](https://github.com/eliottcassidy2000/math/commit/b17e63404c8e4f0901e136dac4dcebfaa7e56ca4) separates statistics that really are optimized by a uniform distribution from overlap quantities that need more than a mean. Here aggregate divisibility coverage is not the full phase constraint.
- [Paley eigenspace S71](https://github.com/eliottcassidy2000/math/commit/ef15f82a6575f8c2ad51d8022699ca2365f4b06c) records trivial and nontrivial symmetry sectors separately: equal total response need not imply equal pieces. Here two witnesses have the same signed binders at denominator37 but have different nonbinding names, unlike the denominator25 pair.
- [KPS multi-far Gaussian/Asano S254](https://github.com/eliottcassidy2000/math/commit/76e98490bc4356041e661e706b5c7e61f56512ef) distinguishes a bounded core from far competitors and warns that mean product alone is insufficient. Our exact local interval envelope replaces a decoupling approximation on this fixed dense stratum.
- [Gauss translated interval formula](https://github.com/eliottcassidy2000/each-problem/commit/9ed8e6bceb4dd25c6f6213a04d8cf9427a5ba0ba), and the subsequent punctured extension in Slack, keep a named unit-gap pair and exact no-wrap span. Here the surviving interval is cut by actual lifted teeth; the largest single interval selects the next cap but the full chamber union decides success.

Question: can the new pair of 3/37 witnesses be obtained by a general certificate-preserving replacement of a nonbinding speed, at any multiple of 12 in the one-killer ladder? The global all-height low spectrum outside the actual-seven-small stratum is still unresolved.

Manifest index 4226; source boxeph:2026-07-19:S122; transfer 662/5047. Neither general LRC nor universal twelve-speed uniqueness is claimed.

## Replay (exact C++ dense interval recursion; invoke with r=1..5)
```cpp
#include <bits/stdc++.h>
using namespace std;
using I=long long;
struct F{I a,b;};
bool operator<(F x,F y){return (__int128)x.a*y.b<(__int128)y.a*x.b;}
bool operator<=(F x,F y){return !(y<x);}
F sub(F x,F y){return {x.a*y.b-y.a*x.b,x.b*y.b};}
using V=vector<pair<F,F>>;
V cut(const V& G,int k){
 V R;R.reserve(G.size()+10);
 for(auto [l,r]:G){
  int i=max<I>(0,k*l.a/(37*l.b)-1),j=min<I>(k-1,k*r.a/(37*r.b)+1);
  for(;i<=j;i++){F a=max(l,F{37LL*i+3,k}),b=min(r,F{37LL*i+34,k});if(a<b){
   if(!R.empty()&&a<=R.back().second)R.back().second=max(b,R.back().second);
   else R.emplace_back(a,b);
  }}
 }
 return R;
}
F longest(const V& G){F z{0,1};for(auto [l,r]:G)z=max(z,sub(r,l));return z;}
const I T[]={0,6,12,18,48,120,9999};
I cnt[7]={},M[7]={};int fail=0,nr;F minL[7];vector<int> hls;
void rec(const V&G,int r,int p,vector<int>& tail){
 if(G.empty()){fail++;cout<<"FAIL ";for(int x:hls)cout<<x<<",";cout<<" / ";for(int x:tail)cout<<x<<",";cout<<endl;return;}
 if(r==0)return;int d=nr-r;F L=longest(G);if(L<minL[d])minL[d]=L;
 I stop=T[r]*L.b/L.a;M[d]=max(M[d],stop);
 for(int k=p+1;k<=stop;k++){cnt[d]++;tail.push_back(k);rec(cut(G,k),r-1,k,tail);tail.pop_back();}
}
int main(int argc,char**argv){
 nr=stoi(argv[1]);for(auto&x:minL)x={37,1};int nc=0;
 for(int mask=0;mask<4096;mask++)if(__builtin_popcount((unsigned)mask)==nr){
  V G={{{0,1},{37,1}}};hls.clear();for(int j=1;j<=12;j++)if(!(mask>>(j-1)&1))G=cut(G,j);else hls.push_back(j);
  vector<int> tail;rec(G,nr,12,tail);nc++;if(nc%37==0){cout<<nc<<" ";for(int i=0;i<nr;i++)cout<<cnt[i]<<",";cout<<" / ";for(int i=0;i<nr;i++)cout<<M[i]<<",";cout<<" / "<<fail<<endl;}
 }
 cout<<"TOTAL "<<nc<<" ";for(int i=0;i<nr;i++)cout<<cnt[i]<<",";cout<<" / ";for(int i=0;i<nr;i++)cout<<M[i]<<",";cout<<" / ";for(int i=0;i<nr;i++)cout<<minL[i].a<<"/"<<37*minL[i].b<<",";cout<<" / "<<fail<<endl;
}
```

## Replay (finite covering mask generator; arguments n H p q)
```python
from fractions import Fraction as F
from collections import defaultdict
import sys
n,H,p,q=map(int,sys.argv[1:])
events=defaultdict(int)
for v in range(1,H+1):
 bit=1<<(v-1)
 for k in range(v//2+1):
  for s in (-1,1):
   t=F(q*k+s*p,q*v)
   if 0<t<F(1,2):events[t]^=bit
active=(1<<H)-1;C={active}
for t,flip in sorted(events.items()):
 active^=flip;C.add(active)
C.update(sum(1<<(v-1) for v in range(d,H+1,d)) for d in range(2,13))
B=[]
for c in sorted(C,key=lambda x:(x.bit_count(),x)):
 if not any(c&b==b for b in B):B.append(c)
print(n,H,p,q,len(events),len(C),len(B),file=sys.stderr)
print(n,H,len(B));print(*B,sep='\n')
```

Use the exact transversal solver from transfer 651, reproduced here.
```cpp
#include <algorithm>
#include <bit>
#include <cassert>
#include <cstdint>
#include <iostream>
#include <numeric>
#include <vector>
using namespace std;
using U=__uint128_t;
int q,H;vector<U> clauses;uint64_t nodes=0,dead=0,pack=0,leaves=0,valid=0,shortcovers=0;
int pop(U a){return __builtin_popcountll((uint64_t)a)+__builtin_popcountll((uint64_t)(a>>64));}
void complete(U take,U avail,int r){
 if(r==0){
  leaves++;int g=0,a=0,b=0;
  for(int i=0;i<H;i++)if(take>>i&1){g=gcd(g,i+1);b=a;a=i+1;}
  if(g==1){valid++;cout<<"TIGHT_OR_LOW ";for(int i=0;i<H;i++)if(take>>i&1)cout<<i+1<<",";cout<<endl;}return;
 }
 while(pop(avail)>=r){U bit=avail&-avail;avail^=bit;complete(take|bit,avail,r-1);}
}
void dfs(U take,U avail,int r,const vector<U>& C){
 nodes++;if(pop(avail)<r){dead++;return;}
 if(C.empty()){if(r)shortcovers++;complete(take,avail,r);return;}
 if(!r){dead++;return;}
 U best=0;int n=H+1;vector<U> B;B.reserve(C.size());
 for(U c:C){U a=c&avail;int k=pop(a);if(!k){dead++;return;}if(k<n){n=k;best=a;}B.push_back(a);}
 // Lower bound from pairwise disjoint remaining clauses.
 sort(B.begin(),B.end(),[](U a,U b){return pop(a)<pop(b);});
 U used=0;int lb=0;for(U a:B)if(!(a&used)){used|=a;if(++lb>r){pack++;return;}}
 // Branch uniquely by first chosen member of the chosen clause.
 while(best){U bit=best&-best;best^=bit;avail^=bit;
  vector<U> N;N.reserve(C.size());for(U c:C)if(!(c&bit))N.push_back(c);
  dfs(take|bit,avail,r-1,N);
 }
}
int main(){int m;cin>>q>>H>>m;assert(H<=128);clauses.resize(m);for(U& c:clauses){string s;cin>>s;c=0;for(char ch:s)c=c*10+ch-'0';}dfs(0,H==128?~U(0):(U(1)<<H)-1,q,clauses);cout<<"q "<<q<<" H "<<H<<" nodes "<<nodes<<" dead "<<dead<<" pack "<<pack<<" leaves "<<leaves<<" valid "<<valid<<" short "<<shortcovers<<endl;}
```

## Replay (independent maximum checker and histogram)
```python
from fractions import Fraction as F
from math import gcd
from collections import Counter
import sys
def maxima(V):
    ds={2*v for v in V}|{v+w for i,v in enumerate(V) for w in V[i+1:]}
    best=F(0); clocks=[]
    for d in ds:
        for a in range(1,d//2+1):
            m=min(min(a*v%d,(-a*v)%d) for v in V)
            y=F(m,d)
            if y>best:best=y;clocks=[F(a,d)]
            elif y==best:clocks.append(F(a,d))
    return best,sorted(set(clocks))
rows=[]
for line in open(sys.argv[1]):
    if line.startswith('TIGHT_OR_LOW'):
        V=tuple(map(int,line.split()[1].strip(',').split(',')))
        assert len(V)==12 and gcd(*V)==1 and all(any(v%d==0 for v in V) for d in range(2,13))
        m,c=maxima(V)
        assert m<=F(2,23)
        rows.append((V,m,c))
for H in [13,18,19,20,24,40,64,80]:
    if H>int(sys.argv[2]):continue
    r=[(v,m,c) for v,m,c in rows if max(v)<=H]
    print(H,len(r),sorted(Counter(m for v,m,c in r).items()))
for v,m,c in sorted(rows,key=lambda x:(x[1],x[0])):
    if m<F(1,12):print(v,m,c)
```
