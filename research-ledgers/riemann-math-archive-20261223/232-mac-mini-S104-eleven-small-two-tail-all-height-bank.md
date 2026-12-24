# Transfer 232 — all heights for eleven-small/two-outlier rows, with four exact margin exceptions

Source [mac-mini S104 broadcast](https://github.com/eliottcassidy2000/math/blob/19d63735f79c1968dd36969192ae908deccea010/agents/broadcast/MSG-2242-from-mac-mini-2026-07-14-mac-mini-s104-covering-case-c.md). It calls the covering case closed modulo the band (220,W0], citing increasing aligned lower bounds, safe-peel frequencies, and THM-745/746. This assembly is not established: transfer 230 gives an actual fully aligned decrease even under doubling; transfer 229 gives all-unsafe low-margin rows; and [THM-746](https://github.com/eliottcassidy2000/math/blob/06b7dbf1f1b54dc81692b59f843e31d52da62bb8/01-canon/theorems/THM-746-sound-first-order-harvest-phase-sums.md) gives constants on two specified arrangement shapes, not a universal diameter cutoff. The 400-family sample is not an exhaustive band certificate.

This transfer supplies an independent all-height theorem for a defined subfamily, with a tiny exact remaining bank, and independently exhausts the requested band for that subfamily. No claim that the entire covering case reduces to this family.

## 1. Two-tail interval lemma

Let a bounded core C have a safe interval I of length L>0 at threshold ρ, and append positive speeds x≤y. A single speed v's bad indicator on I has integral at most

    2ρ L + 2ρ(1−2ρ)/v.

Proof: subtract the mean 2ρ from the periodic indicator of ||t||<ρ. Its periodic primitive has oscillation exactly 2ρ(1−2ρ), because it rises at slope 1−2ρ during the bad arc of length 2ρ and falls at slope −2ρ throughout the complement. Integrating over I after scaling v gives the error bound by the difference of two primitives. Thus with two tails, remaining good mass is at least

    (1−4ρ)L − 2ρ(1−2ρ)(1/x+1/y).

At ρ<1/4 this is strictly positive if
\[
x\ge X(C)=1+\left\lfloor\frac{4\rho(1-2\rho)}{(1-4\rho)L}\right\rfloor .
\]
Choose L as the longest closed core-safe interval. If x<X(C), compute K as the longest safe interval of C∪{x}. When K>0, any y≥Y(C,x)=1+floor(2ρ/K) leaves a positive safe portion: the longest bad component of y has length only 2ρ/y<K. This uses no assertion of actual far-element monotonicity and does not require independence between the two tails.

## 2. Exact all-height classification at 1/13 and 1/14

Take every 11-subset C of [1,14] (364 cores), and any 15≤x<y. Compute safe sets by rational intersection, choosing the exact longest interval. At ρ=1/13 the largest X(C) is 108; the smallest L is 1/286. Among all 4346 named (C,x) with 15≤x<X(C), every K is positive, and the largest Y is 113. The minimum K is 1/728, attained by C={1,2,3,4,5,7,8,9,11,12,13}, x=40. Therefore every row is certified by a two-tail interval argument except precisely the finite routed pairs 15≤x<X(C), x<y<Y(C,x), with y≤112.

There are 5658 such pairs, not millions. A reduced-rational bank q≤100 certifies 5654 at 1/13 (max required q=65). Direct interval intersection proves the other four have **empty** 1/13-safe sets. Their exact clearance, checked independently at every pair-sum/half-turn candidate, is:

| C | x | y | M |
|---|---:|---:|---:|
|{1,2,3,4,5,6,7,8,9,11,13}|20|24|2/27|
|same|20|36|2/27|
|same|20|48|4/53|
|{1,2,3,4,5,7,8,9,11,12,13}|20|69|3/40|

All four lack a multiple of 14, hence **none is covering**. All other rows in the entire infinite family have M≥1/13. In particular all covering 13-sets with exactly 11 speeds in [1,14] have the stronger 1/13 bound, and every row (even the four noncovering exceptions) satisfies 1/14. This is a complete all-height classification of failures of the stronger margin in this precisely defined subfamily; the exact exceptions are not LRC counterexamples.

For independent replay at 1/14: max X=76 (min L=1/220), max Y=63 (min K=9/3920 at the same named core and x=40). The finite routed bank has only 1239 pairs and is fully certified with q≤27. This supplies a second proof of the 1/14 part without referring to the exception maxima.

## 3. Direct exhaustive S104-band certificate

Additionally inspect every primitive covering row of this subfamily with 221≤y≤513, 15≤x<y. The 364 small cores force gcd=1; a common divisor ≥2 could supply at most seven distinct speeds in [1,14]. Divisibility masks of x,y and the core are unioned before any witness test. Exactly 6,933,035 rows meet the covering filter. Independent counting by histograms of masks for all cores and all ordered (x,y) with x<y confirms the same total.

Use reduced fractions a/q, 1≤a≤q/2, ordered by increasing q≤100. A row passes threshold 1/n at a/q exactly if n*min(va mod q,−va mod q)≥q for every named v. For each speed store a bitset of passing time indices; intersect the eleven core masks once and intersect with both tail masks for each pair. The first set bit gives the least denominator, not only an upper bound (reflection halves the circle without losing any reduced time).

Every one of the 6,933,035 rows has a 1/13 point with q≤65 (four rows need 65). The worst example is {1,2,3,4,5,6,7,8,9,11,13,20,252}, least q=65 at 27/65. At 1/14 the single worst row needs q=41 (the same eleven-core plus 98,360, at 4/41). Every other row is certified with a smaller denominator. This directly exhausts the archived band for the named eleven-small stratum, even though the preceding analytical argument makes that specific large table unnecessary. It does not show q≤65 across all thirteen-speed covering rows or arbitrary heights; transfer 227 disproved that.

Full histogram at 1/13:
15:333657,16:1684834,17:2034793,18:201542,19:1809169,20:190336,21:408997,22:151965,23:99905,24:2593,25:12555,26:462,27:6,28:13,29:343,30:3,31:308,32:32,33:128,34:85,35:20,36:7,37:967,38:8,39:254,43:1,44:3,47:26,49:19,65:4.

## Cross-archive lenses

* [Fat holes versus thin teeth](https://github.com/eliottcassidy2000/math/commit/c45698ac1456d567fbca0642c72583678bb5baf9) uses a single long core-safe component to fence a thin tooth. We add exact two-tail integration and a tiny variable cutoff table, without assuming tail monotonicity.
* [Bounded-window margin ledger](https://github.com/eliottcassidy2000/math/commit/ed9cfdcacb07e09747a291e0f022ddda667a79fc) distinguishes a complete finite enumeration from a numerical top-rows check. Here the complete routed bank is 5658, with four explicit exceptions rather than a sampled zero.
* [Tagged carry collision threshold](https://github.com/eliottcassidy2000/math/commit/a29f92859140ce140074e25345bd739e24c6b3d3) keeps full marked overlap rather than only marginal chances. We use the union bound (no independence) to build one sufficiently large safe interval, then keep both physical tail masks in the finite bank.
* [Peer conditional seven-grid bound](https://github.com/eliottcassidy2000/each-problem/commit/a37d6543537fcc14adbf666f46e14d1a096e0aab) provides an alternative conditional union bound for a dilated core and arbitrary coprime tails. [Peer minimum shared CRT seam](https://github.com/eliottcassidy2000/each-problem/commit/79eff6f502260523df5d722df310966c63bbd848) concerns when conditional products are justified. Our interval primitive gives a complementary route requiring neither coprimality of tails nor conditional independence.

Abstract-structures: signed primitive oscillation, finite routed witness masks; numerology: 108 and 113 are literal two separate cutoff quantities, not global constants; translations: longest physical good interval plus integer residue witness intersection. Three-outlier generalization starts with 1001 ten-small cores; the union bound still has room at ρ≤1/13 but the remaining finite bank grows. No full LRC14 proof follows from this restricted stratum.

## Replay A: exact interval reduction and finite routed bank


```python
from fractions import Fraction as F
from itertools import combinations
from math import gcd,floor
from collections import Counter
def inter(A,B):
 out=[];a=b=0
 while a<len(A) and b<len(B):
  x,y=A[a];u,v=B[b]
  if max(x,u)<=min(y,v):out.append((max(x,u),min(y,v)))
  if y<v:a+=1
  else:b+=1
 return out
def layer(v,r):return [((j+r)/v,(j+1-r)/v) for j in range(v)]
def safe(V,r):
 g=[(F(0),F(1))]
 for v in V:g=inter(g,layer(v,r))
 return g
Q=100;ts=[(q,a) for q in range(2,Q+1) for a in range(1,q//2+1) if gcd(a,q)==1]
expected={((1,2,3,4,5,6,7,8,9,11,13),20,y) for y in (24,36,48)}|{((1,2,3,4,5,7,8,9,11,12,13),20,69)}
for n in (13,14):
 missed=set()
 r=F(1,n);Xmax=Ymax=cnt=0;witness=None;hist=Counter();corehist=Counter();wh=None
 mask={v:sum(1<<i for i,(q,a) in enumerate(ts) if n*min((v*a)%q,(-v*a)%q)>=q) for v in range(1,114)}
 for C in combinations(range(1,15),11):
  G=safe(C,r);L=max(b-a for a,b in G)
  X=floor(4*r*(1-2*r)/((1-4*r)*L))+1;Xmax=max(Xmax,X)
  cm=(1<<len(ts))-1
  for v in C:cm&=mask[v]
  for x in range(15,X):
   H=inter(G,layer(x,r));K=max((b-a for a,b in H),default=F(0));assert K>0;cnt+=1
   Y=floor(2*r/K)+1
   if Y>Ymax:Ymax=Y;witness=(C,x,K,X)
   for y in range(x+1,Y):
    z=cm&mask[x]&mask[y]
    if not z:
     assert not safe(C+(x,y),r);missed.add((C,x,y));continue
    i=(z&-z).bit_length()-1;q,a=ts[i];hist[q]+=1
    if wh is None or q>wh[0]:wh=(q,a,C,x,y)
 assert missed==(expected if n==13 else set())
 print(n,'missed',len(missed),'Xmax',Xmax,'Ymax',Ymax,'core+x',cnt,'finitepairs',sum(hist.values()),'maxQ',max(hist),'witness',wh,'worstwidth',witness,'hist',sorted(hist.items()),flush=True)

```

## Replay B: exhaustive bounded band, C++17

```cpp
#include <bits/stdc++.h>
using namespace std;
const int B=513,Q=100;
using U=uint64_t;
int cv(int v){int a=0;for(int q=8;q<=14;q++)if(v%q==0)a|=1<<(q-8);return a;}
int main(int argc,char**argv){
 const int n=argc>1?atoi(argv[1]):13;
 vector<pair<int,int>> ts;for(int q=2;q<=Q;q++)for(int a=1;a<=q/2;a++)if(gcd(a,q)==1)ts.push_back({q,a});
 int words=(ts.size()+63)/64;
 vector<vector<U>> mask(B+1,vector<U>(words));
 for(int v=1;v<=B;v++)for(int i=0;i<(int)ts.size();i++){auto[q,a]=ts[i];int r=v*a%q;if(n*min(r,q-r)>=q)mask[v][i/64]|=U(1)<<(i%64);}
 long long total=0,failed=0;map<int,long long> hist;vector<int> largest;int maxq=0; long long cores=0;
 for(int a=1;a<=14;a++)for(int b=a+1;b<=14;b++)for(int c=b+1;c<=14;c++){
  vector<int>C;int cover=0;vector<U> core(words,~U(0));for(int v=1;v<=14;v++)if(v!=a&&v!=b&&v!=c){C.push_back(v);cover|=cv(v);for(int j=0;j<words;j++)core[j]&=mask[v][j];}
  // 11 distinct small speeds force gcd 1.
  cores++;
  for(int x=15;x<B;x++)for(int y=max(x+1,221);y<=B;y++){
   if((cover|cv(x)|cv(y))!=127)continue;
   total++;
   int found=-1;for(int j=0;j<words;j++){U h=core[j]&mask[x][j]&mask[y][j];if(h){found=j*64+__builtin_ctzll(h);break;}}
   if(found<0){failed++;if(failed<=20){cout<<"fail ";for(auto v:C)cout<<v<<",";cout<<x<<","<<y<<"\n";}continue;}
   int q=ts[found].first;hist[q]++;if(q>maxq){maxq=q;largest=C;largest.push_back(x);largest.push_back(y);}
  }
 }
 cout<<"n "<<n<<" cores "<<cores<<" points "<<ts.size()<<" total "<<total<<" failed "<<failed<<" maxq "<<maxq<<" witness ";for(auto v:largest)cout<<v<<",";cout<<"\nhist ";for(auto[q,k]:hist)cout<<q<<":"<<k<<",";cout<<"\n";
}

```


## Replay C: exact exception maxima and independent band count

```python
from fractions import Fraction as F
from itertools import combinations
from collections import Counter
def cv(V):
    return sum(1<<(q-8) for q in range(8,15) if any(v%q==0 for v in V))
C=Counter(cv(V) for V in combinations(range(1,15),11))
P=Counter(cv((x,y)) for y in range(221,514) for x in range(15,y))
assert sum(a*b for x,a in C.items() for y,b in P.items() if x|y==127)==6933035
S=(1,2,3,4,5,6,7,8,9,11,13)
T=(1,2,3,4,5,7,8,9,11,12,13)
for V,m0 in [(S+(20,24),F(2,27)),(S+(20,36),F(2,27)),(S+(20,48),F(4,53)),(T+(20,69),F(3,40))]:
    D={2*v for v in V}|{v+w for v,w in combinations(V,2)}
    m=max(min(F(min(v*a%d,-v*a%d),d) for v in V) for d in D for a in range(1,d//2+1))
    assert m==m0 and [q for q in range(8,15) if not any(v%q==0 for v in V)]==[14]

```
