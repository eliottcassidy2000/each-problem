# Transfer 661 — second twelve-speed spectral rung at all heights in the seven-small-name stratum

Source [boxeph S121](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L2351-L2354) finds the compact runner-up M=1/12 through H=16/17 and observes the necessary witness-blocking cascade. The cascade gives M>=1/d when a divisor d is absent, not equality in general. Here we obtain the exact next spectral rung for all heights in a much broader dense-core stratum, and for all primitive sets through H=64.

## 1. Exact near-floor theorem

For a set A of twelve distinct positive integers put M=max_t min ||v t||. If at least SEVEN names in [1,12] are in A, then

    M(A)<=2/25 iff A is one of
    A0={1,2,...,12}, M=1/13;
    A1={1,2,3,5,7,8,9,10,11,12,17,19}, M=2/25;
    A2={1,2,...,11,24}, M=2/25.

This statement has NO height cap, no primitivity assumption, no residue-cover assumption and no general LRC premise. The three displayed sets are primitive. In particular the second spectral value in this entire stratum is 2/25, with exactly two witnesses. The bound is stronger than 652's result at 1/13 (which excludes all non-AP sets in this stratum).

For A1 the only maximizing clock in the half circle is 6/25, with signed binders +17,-8. For A2 it is 2/25, with +1,-24. Both are witnessed explicitly by the residues at those times, and the coverage certificate gives the matching upper bound. The clocks come from the exact pair-sum pinch denominator 25; these are two distinct physical carriers of one scalar spectral rung.

## 2. All-height finite recursion

Set h=2/25 and alpha=2h=4/25. The exact interval tooth upper envelope on an interval of length L is
   [alpha floor(kL)+min(alpha,{kL})]/k.
The largest killed fraction in unit interval j of kL occurs at j+alpha and declines with j. If R remaining owners are all too fast, their combined bad mass is <L. Specifically the last peak at or above 1/R is j=floor((R-1)alpha/(1-R alpha)), so at least one speed is <= T_R/L with T_R=R alpha(j+1). For R=1..5, the thresholds in scaled coordinate 25t are respectively 4,8,12,32,80. (The R=5 equality at the last peak is retained.) This is the exact envelope of transfer652 adapted to the second spectral floor rather than the tight floor.

For each set of r omitted actual names of [1,12], r=1..5, enter the recursion with the original core's full strict-good intervals. Process distinct exterior speeds >12 in ascending order. At each node compute the longest surviving strict-good interval L; every successful completion must have its next speed <=floor(T_R/L). Branch over precisely that finite bank, intersecting the actual open safe arcs. If the good set vanishes before the last speed is inserted, this would have to be reported as an unrestricted remaining family; no such partial dead node occurs. At final depth the only successes are those listed above.

Exact depthwise branch counts and maximum next-speed caps:

r | initial cores | branches by depth | caps | complete successes
---|---:|---|---|---
1 | 12 | 81 | 44 | hole 12, add 24
2 | 66 | 491,629 | 45,44 | holes 4,6; add 17,19
3 | 220 | 1774,6097,3302 | 54,80,57 | none
4 | 495 | 14085,25446,47747,11567 | 106,85,80,76 | none
5 | 792 | 55404,1704305,280074,319760,35886 | 174,265,156,103,80 | none.

r=1..3 independently replayed with Python Fraction endpoints; r=3..5 the exact integer C++ run gives the same overlapping r3 count. C++ represents 25t as the fraction (25j+2)/v or (25j+23)/v at boundaries. Touching open intervals may be merged because isolated missing points do not change strict-witness existence or the necessity of covering the closure by future closed teeth. The observed caps make stored integer products safe; comparisons use 128-bit arithmetic. All r<=5 branches terminate finitely, so no untested large-height family is hidden in the dense-core conclusion.

## 3. Unrestricted finite box and the compact-to-second transition

Independently, form exact atomic-cell clauses for all candidate speeds [1,H], keeping inclusion-minimal bad masks plus the divisor witnesses for all d with d*h<1. (Strict safety is open, so a strict witness persists on an atom.) The exhaustive transversal recursion of 651 then selects exactly 12 speeds, filters gcd=1, and verifies each remaining maximum by pair-sums/individual apices. At H=64, threshold 2/25, the generator has 2,002 interior half-circle endpoint cuts, 1,954 distinct masks, 613 minimal clauses. The search visits 692,477 nodes, 10 raw leaves and exactly three primitive rows: A0,A1,A2. Hence the second spectral value is exactly 2/25 for the full primitive box with 19<=H<=64, first appearing at H19 (A1). At H24 the second witness A2 appears. For 13<=H<=18 there is no fraction strictly between 2/25 and 1/12 with reduced denominator <=2H<=36; together with the H64 certificate and the existence of [1..11] plus 13 at 1/12 this retains the compact runner-up 1/12 through H18. This is a finite-box statement, not a global second gap for all twelve-speed sets.

The height15 shallow computation from [660](https://github.com/eliottcassidy2000/each-problem/commit/45fb8527287aa17cb7806847cea45b9712b256b6) is NOW COMPLETE: full nonzero residue transversals modulo 13 in [1,207], i.e. all lift heights <=15. There are 18,202 interior endpoints, 18,073 distinct masks and 5,827 minimal clauses, the exact search has 2,340,203 nodes, 777,003 dead nodes and 16 successful rows. They are precisely c*[1..12] for 1<=c<=17, c!=13. Both the original solver and the version explicitly adding first-exit graph clauses return identical rows and node counts (the extra clauses are subsumed at this box by atom clauses). So shallow primitive rigidity now extends beyond the historical lift-height12 bound of THM-770. This is a finite-exact extension, not the global shallow trigger. The H80 second-spectral run and H96 tight run are still running as of this receipt; their partial rows are not used as conclusions.

## 4. Archive lenses and peer bridge

- [Codex S508 concurrent gauge bundles](https://github.com/eliottcassidy2000/math/commit/234bb14469d7b44703481208b039fd1887ea65e6) suggests updating overlapping computed certificates when their results resolve. The independent owner-CSP result is preserved next to, not substituted for, the source's height12 calculation.
- [Death-star S1 pair-sum band compiler](https://github.com/eliottcassidy2000/math/commit/9f80fae84ddeed7fc71285323c202892a1012bd6) keeps the exact physical denominator. Here both near-minimizers have denominator25 but different named straddlers.
- [Mac-mini S18 binding 7/89](https://github.com/eliottcassidy2000/math/commit/d9239399e06d6455919f802291ffbb79b034abca) separates the packing numerator from the pair denominator; the new 2/25 examples are the analogous low spectrum in the twelve-moving-speed setting.
- Peer [seven-tail overlap surplus cap](https://github.com/eliottcassidy2000/each-problem/commit/6ae1033fb3f0ab585a651b1354eafa1027ab4dba) uses an exact finite next-owner budget before evaluating future phases. Our floor is different, but the same discipline closes the all-height 5-tail stratum.

Manifest index 4225; source boxeph:2026-07-19:S121; transfer 661/5047. No unrestricted tight-set, spectrum-conjecture or LRC solution.

## Replays

### Fraction owner recursion
```python
from fractions import Fraction as F
from itertools import combinations
h=F(2,25)
def cut(G,k):
 out=[]
 for l,r in G:
  for j in range(max(0,int(l*k)-1),min(k-1,int(r*k)+1)+1):
   a=max(l,(j+h)/k);b=min(r,(j+1-h)/k)
   if a<b:out.append((a,b))
 return out
C=0;D=[0,0];sol=[]
for r in (1,2,3):
 cnt=[0]*r;caps=[0]*r;sol=[]
 def rec(G,k,tail,rem):
  if not G:
   sol.append((holes,tail));return
  if not rem:return
  W=max(b-a for a,b in G)
  # alpha=2h=4/25; r<=3 so last peak j=0, T=2h*rem.
  j=int((rem-1)*2*h/(1-rem*2*h));T=rem*2*h*(j+1);top=int(T/W)
  d=r-rem;caps[d]=max(caps[d],top)
  for v in range(k+1,top+1):
   cnt[d]+=1;rec(cut(G,v),v,tail+(v,),rem-1)
 for holes in combinations(range(1,13),r):
  G=[(F(0),F(1))]
  for j in range(1,13):
   if j not in holes:G=cut(G,j)
  rec(G,12,(),r)
 print(r,cnt,caps,sol,flush=True)
```

### Integer owner recursion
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
  int i=max<I>(0,k*l.a/(25*l.b)-1),j=min<I>(k-1,k*r.a/(25*r.b)+1);
  for(;i<=j;i++){F a=max(l,F{25LL*i+2,k}),b=min(r,F{25LL*i+23,k});if(a<b){
   if(!R.empty()&&a<=R.back().second)R.back().second=max(b,R.back().second);
   else R.emplace_back(a,b);
  }}
 }
 return R;
}
F longest(const V& G){F z{0,1};for(auto [l,r]:G)z=max(z,sub(r,l));return z;}
const I T[]={0,4,8,12,32,80,504};
I cnt[7]={},M[7]={};int fail=0,nr;F minL[7];vector<int> hls;
void rec(const V&G,int r,int p,vector<int>& tail){
 if(G.empty()){fail++;cout<<"FAIL ";for(int x:hls)cout<<x<<",";cout<<" / ";for(int x:tail)cout<<x<<",";cout<<endl;return;}
 if(r==0)return;int d=nr-r;F L=longest(G);if(L<minL[d])minL[d]=L;
 I stop=T[r]*L.b/L.a;M[d]=max(M[d],stop);
 for(int k=p+1;k<=stop;k++){cnt[d]++;tail.push_back(k);rec(cut(G,k),r-1,k,tail);tail.pop_back();}
}
int main(int argc,char**argv){
 nr=stoi(argv[1]);for(auto&x:minL)x={25,1};int nc=0;
 for(int mask=0;mask<4096;mask++)if(__builtin_popcount((unsigned)mask)==nr){
  V G={{{0,1},{25,1}}};hls.clear();for(int j=1;j<=12;j++)if(!(mask>>(j-1)&1))G=cut(G,j);else hls.push_back(j);
  vector<int> tail;rec(G,nr,12,tail);nc++;if(nc%25==0){cout<<nc<<" ";for(int i=0;i<nr;i++)cout<<cnt[i]<<",";cout<<" / ";for(int i=0;i<nr;i++)cout<<M[i]<<",";cout<<" / "<<fail<<endl;}
 }
 cout<<"TOTAL "<<nc<<" ";for(int i=0;i<nr;i++)cout<<cnt[i]<<",";cout<<" / ";for(int i=0;i<nr;i++)cout<<M[i]<<",";cout<<" / ";for(int i=0;i<nr;i++)cout<<minL[i].a<<"/"<<25*minL[i].b<<",";cout<<" / "<<fail<<endl;
}
```

### Atomic threshold clause generator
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
C.update(sum(1<<(v-1) for v in range(d,H+1,d)) for d in range(2,(q-1)//p+1))
B=[]
for c in sorted(C,key=lambda x:(x.bit_count(),x)):
 if not any(c&b==b for b in B):B.append(c)
print(n,H,p,q,len(events),len(C),len(B),file=sys.stderr)
print(n,H,len(B));print(*B,sep='\n')
```
Use the transversal solver from Transfer 651.
