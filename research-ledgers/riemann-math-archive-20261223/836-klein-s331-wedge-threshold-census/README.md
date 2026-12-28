# Transfer 836 — exact wedge extension to core height 26; 7/89 floor breaks at 23

Source [S331](https://github.com/eliottcassidy2000/math/commit/4b3e0d67c856d63629981d32cdf93d991c047361), actual [THM-1380 and its program](https://github.com/eliottcassidy2000/math/commit/84e513ca52eecd91ab3d77a0046f8d1905564c1d). The archive's K≤18 claim specified primitive covering speed sets of 13 runners, with minimum 7/89 and a stable unique minimizing set through those tested strata. We extend the family by a threshold compiler rather than evaluating the maximum separately on every speed set. **The stronger 7/89 global extrapolation fails; the 1/13 lower floor is confirmed much further.**

Definitions: M(V)=max_{t∈R/Z} min_{v∈V}||vt||. Let C have 12 distinct positive integer speeds, w>max C a thirteenth speed, gcd(C,w)=1, and for every d=2,…,14 at least one speed divisible by d. The wedge requires 13 min C<w<13 max C. Restrict max C≤K.

## 1. Exact result

The following table counts distinct sets, using their uniquely determined largest speed w. “Tight” means M=1/13; each row has zero below 1/13.

| K | Distinct eligible sets | Tight |
|---:|---:|---:|
|13|92|0|
|14|4,226|0|
|15|12,967|0|
|16|45,305|0|
|17|107,603|0|
|18|328,860|0|
|19|664,777|0|
|20|1,861,830|0|
|21|3,393,312|0|
|22|9,062,644|0|
|23|15,298,683|1|
|24|49,126,717|12|
|25|79,073,097|12|
|26|197,213,252|12|

Each entry verified by exact rational endpoint comparisons, with no floating-point witness acceptance. Thus the whole specified wedge has M≥1/13 when max C≤26; no conclusion for unbounded C or unrestricted LRC.

At the stronger threshold 7/89 the exhaustive replay through K=24 gives:
* K≤19: only the original (1,2,3,4,5,6,7,8,9,10,11,13,84) is nonstrict; M=7/89. 
* K=20–22: a second set ties: (1,2,3,4,5,6,7,8,9,11,13,20,84), also M=7/89. Both have a maximizing half-circle time 37/89. Thus uniqueness breaks first at K=20, whereas the old lower floor persists.
* At K=23 the set (1,4,6,10,13,14,16,17,18,19,22,23,60) has M=1/13, violating the stronger 7/89 floor. Half-circle maximizing times are exactly 5/26,7/26,35/78. This is first in this canonical wedge census, not a priority claim about the tight set.
* At K=24 there are 11 more tight sets: C={2,4,…,24} and w=39,65,…,299 (odd multiples of 13 in the wedge). None falls below 1/13. Through K=26 these twelve tight sets exhaust the equality cases.

For C={2,4,…,24}, the ordinary twelve-speed AP bound M(C)=1/13 follows from pigeonholing the 13 sites 0,t,…,12t on the circle after replacing t with 2t; an adjacent gap ≤1/13 yields a speed ≤12 at distance ≤1/13. At t=1/26 the core is safe at this bound and any odd multiple of 13 is at distance 1/2. This explains the exact terminal batch.

## 2. Per-core arithmetic compiler

Fix rational threshold P/Q, 0<P/Q<1/2. By reflection work on [0,1/2]. The closed safe set of C is the union of closed intervals [l,r] obtained by intersecting, for each v∈C, the intervals
    [(Qj+P)/(Qv),(Qj+Q−P)/(Qv)]∩[0,1/2].
They are sorted, with width zero retained. Strict safe sets use interiors; boundary t=1/2 causes no special exception since strict inequalities persist on a left neighborhood.

For one C interval, the additional speed w is safe strictly somewhere in it iff l<r and an integer j satisfies
    wl−(1−P/Q) < j < wr−P/Q.
So compute only floor(left)+1, then compare with the right endpoint. For the closed test, compute ceil(left) and compare ≤ right; this includes zero-width C intervals. These comparisons involve exact signed integer numerators. They are necessary and sufficient by intersecting the two literal safe intervals. One C intersection can be reused for every w; the recursion also reuses its intersections with the preceding partial cores.

Covering is similarly compiled: let L be the lcm of the divisors d=2,…,14 not dividing any member of C, or 1 if none is missing. The covering condition is precisely L|w. Search only multiples of L in the canonical open wedge, filtering gcd(C,w)=1.

Archive count audit: its code permitted w not to be the largest speed, sorted the set afterward, and retested the wedge; duplicate representations then appear. The difference from the archived counts for K=13,…,18 is respectively 0,0,15,106,336,1358. Independently count exactly those extra presentations by enumerating 13-subsets of [1,K] and testing which nonmaximum speed could be the old w. This gives precisely these six differences. The distinct-set count does not invalidate its original bounded lower bound.

## 3. Reproducible integer checker

Run the C++17 code below with arguments `24 7 89` and `26 1 13`. Each nonstrict case is explicitly printed with its closed-test bit, capped at 20 per max-core stratum (no cap binds here). The cumulative counts above are its output; the integer products fit signed 64-bit at these parameter values.

```cpp
#include<bits/stdc++.h>
using namespace std;
struct F{long long a,b;}; struct I{F l,r;};
int cmp(F a,F b){auto v=a.a*b.b-b.a*a.b;return (v>0)-(v<0);}
F mx(F a,F b){return cmp(a,b)>=0?a:b;}F mn(F a,F b){return cmp(a,b)<=0?a:b;}
long long flo(long long a,long long b){return a>=0?a/b:-((-a+b-1)/b);}
long long cei(long long a,long long b){return -flo(-a,b);}
vector<I> safe[41];
int mask[1000], K, P, Q;
long long cnt[41]={},strictbad[41]={},closedbad[41]={},corecnt[41]={},widthcert[41]={}, allex[41]={};
int C[12];
vector<I> meet(const vector<I>&a,const vector<I>&b){
 vector<I> r;size_t i=0,j=0;
 while(i<a.size()&&j<b.size()){
   F l=mx(a[i].l,b[j].l),h=mn(a[i].r,b[j].r);
   if(cmp(l,h)<=0)r.push_back({l,h});
   int c=cmp(a[i].r,b[j].r);if(c<=0)i++;if(c>=0)j++;
 }return r;
}
bool test(const vector<I>&a,int w,bool strict){
 for(auto x:a){
  if(strict&&cmp(x.l,x.r)==0)continue;
  // A=w*l-(1-rho), B=w*r-rho; look for integer j inside (A,B)
  long long an=Q*w*x.l.a-(Q-P)*x.l.b,ad=Q*x.l.b;
  long long bn=Q*w*x.r.a-P*x.r.b,bd=Q*x.r.b;
  long long j=strict?flo(an,ad)+1:cei(an,ad);
  if(strict? j*bd<bn : j*bd<=bn) return true;
 }
 return false;
}
void visit(int i,int lo,int covered,int g,const vector<I>&a){
 if(i==12){
  int hi=C[11],low=max(13*C[0]+1,hi+1);int L=1;
  for(int d=2;d<=14;d++)if(!(covered&(1<<(d-2)))){L=lcm(L,d);if(L>=13*hi)return;}
  int w0=(low+L-1)/L*L; if(w0>=13*hi)return;bool done=false;
  for(int w=w0;w<13*hi;w+=L){
   if(gcd(g,w)!=1)continue;
   if(!done){corecnt[hi]++;done=true;}
   cnt[hi]++;
   if(!test(a,w,true)){
    strictbad[hi]++;
    bool ok=test(a,w,false);if(!ok)closedbad[hi]++;
    if(strictbad[hi]<=20){cout<<"NOT STRICT "<<ok<<" C";for(int i:C)cout<<" "<<i;cout<<" | "<<w<<endl;}
   }
  }
  return;
 }
 for(int c=lo;c<=K-(11-i);c++){
   C[i]=c;auto b=meet(a,safe[c]);visit(i+1,c+1,covered|mask[c],gcd(g,c),b);
 }
}
int main(int argc,char**argv){
 K=atoi(argv[1]);P=atoi(argv[2]);Q=atoi(argv[3]);for(int v=1;v<=K;v++){
  for(int j=0;j<=v/2;j++){
   F l={Q*j+P,Q*v},r=mn({Q*j+Q-P,Q*v},{1,2});
   if(cmp(l,r)<=0)safe[v].push_back({l,r});
  }
 }for(int v=1;v<=13*K;v++)for(int d=2;d<=14;d++)if(v%d==0)mask[v]|=1<<(d-2);
 visit(0,1,0,0,{{{0,1},{1,2}}});
 long long t=0,u=0,v=0,w=0;for(int k=12;k<=K;k++){
  t+=cnt[k];u+=strictbad[k];v+=closedbad[k];w+=corecnt[k];
  cout<<k<<" new="<<cnt[k]<<" total="<<t<<" strictbad="<<u<<" closedbad="<<v<<" cores="<<w<<endl;
 }
}
```

The exact maximum on the two tie examples and the K=23 example can independently be found using denominators a+b for a,b∈V (including a=b). A piecewise-linear min of the distance functions reaches a maximum at an intersection of positive and negative slopes; such times are rational with denominator a+b, including a single-speed peak at a=b. The following independent integer scan gives all stated maximum values and witnesses:

```python
from fractions import Fraction as F
def M(V):
    best=F(0); points=set()
    for d in {a+b for a in V for b in V}:
        for m in range(1,d//2+1):
            r=F(min(min(m*v%d,d-m*v%d) for v in V),d)
            if r>best: best=r; points={F(m,d)}
            elif r==best:points.add(F(m,d))
    return best,points
A=[1,2,3,4,5,6,7,8,9,10,11,13,84]
B=[1,2,3,4,5,6,7,8,9,11,13,20,84]
D=[1,4,6,10,13,14,16,17,18,19,22,23,60]
assert M(A)==M(B)==(F(7,89),{F(37,89)})
assert M(D)==(F(1,13),{F(5,26),F(7,26),F(35,78)})
for w in range(39,300,26): assert M(list(range(2,25,2))+[w])[0]==F(1,13)
```

## 4. Three roots and peer connection

* [Residual wedge charging and integer code tariffs](https://github.com/eliottcassidy2000/abstract-structures/commit/58b8efa1fc14ca8c275c9e656c197f6efed47a6d) charges the actual unused slots rather than the same saturated port twice. Here the gcd/lcm coverage ledger and canonical largest speed give exactly one visit per physical speed set. The two mechanisms are distinct.
* [89 ternary cofactor and Zeckendorf staircase](https://github.com/eliottcassidy2000/numerology/commit/795fd597daa227cd3d7720179702f352c50f1c8f) is an independent numerical echo of 89. Here 89 is the authentic marked denominator of the two tied maxima; neither cofactor count nor staircase proves its optimality. The counterexample at core height 23 shows why that numeral must not be extrapolated as a global constant.
* [Periodic apex wall intervals](https://github.com/eliottcassidy2000/translations/commit/cbf37b0ac4694985eb4e812e23f408224b9694c8) retains positions instead of a scalar mismatch total. Our interval conjunction retains the exact safe endpoints and reduces the new apex to one integer-in-interval query; an aggregate measure cannot in general replace this query.
* The peer's [two-owner strip certificate](https://github.com/eliottcassidy2000/each-problem/commit/c6f6345e8656845be390df5598bf3494ed2bb924) likewise preserves named walls. Here the number of possible w per core is bounded and the full exact core-safe interval can be shared; that does not resolve the unbounded-core obstruction.

Next: the 7/89 uniqueness conjecture must be retired. Determine whether further tight shapes emerge for large cores and exploit symbolic compression of safe components instead of claiming an unbounded wedge proof.
