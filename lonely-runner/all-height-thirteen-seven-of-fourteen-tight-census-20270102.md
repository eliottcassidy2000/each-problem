# All-height 13-speed tight-locus theorem with seven small marked speeds, and prime dilation lifting

Chronological transfer 2571. [Actual S50](https://github.com/eliottcassidy2000/math/commit/0ef5e518f07c9c8722e36ff3a9dec76b3dfbc1da) reports a Lean verification of the arithmetic binding lemma, with the analytic bridge and exhaustive tight locus still missing. Read the actual pinned [BindingPair](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lean/TournamentH7/TournamentH7/LRCBindingPair.lean), [ApexDenominator](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lean/TournamentH7/TournamentH7/LRCApexDenominator.lean), and [UnitGrid14](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lean/TournamentH7/TournamentH7/LRCUnitGrid14.lean). The implication at a primitive denominator-14 time is valid; it does not imply all tight maxima have denominator 14 or automatically exclude covering. No new Lean kernel replay is claimed. In contrast we complete a precise all-height census for a large family including many cores without initial consecutive prefix.

## Theorem

Let V be 13 distinct positive integers. Suppose at least seven of V lie in {1,...,14}. Then M(V)>=1/14, with equality precisely for
 A={1,...,13},
 B={1,...,11,13,24},
 2A={2,4,...,26},
 2B={2,4,...,22,26,48}.
In the primitive family only A and B survive; hence the exact tight denominator is 14 there. For each of A,B the six maximizers are the six unit multiples of 1/14, determined by a literal peak-deck replay. The doubled boards have the scaled phase lifts. The statement bounds no original speed height.

The [prior prefix-seven theorem](https://github.com/eliottcassidy2000/each-problem/commit/37d368b28500703d208dc14a54ad2e04985ebabf) proves this with actual {1,...,7} present. Our theorem exhausts ALL 3,432 seven-subsets of {1,...,14}, including those containing 14 and omitting 1, and combines the exact retained-union improvement with a conservative integer compiler. The proof below is a finite certificate of the explicit restricted all-height statement, not an unrestricted LRC resolution.

## 1. Measure tariff and recursive completeness

Put h=1/14, p=2h=1/7. On every interval J, bad mass of speed v is at most p|J|+p(1-p)/v. To see this, the primitive of the centered indicator minus p on the unit circle has max h(1-2h) at phase h and min -h(1-2h) at 1-h, so its oscillation is exactly p(1-p)=6/49. Integrate after scaling by v. Closed/open endpoints have the same measure.

Fix one of the marked seven-speed seeds C. On [0,1/2], let its finite strict-safe interval bank be J. At any partial superset of C, retain for each original J_i the positive-length interval components that survived, and denote their combined length S_i. The r as-yet unchosen speeds are increasing among themselves, but need NOT exceed the max of C. If there is a completion with M<=h and its least remaining speed v, its bad intervals cover every surviving strip (and hence every S_i in J_i). Necessarily
 S_i <= (r/7)|J_i| + 6r/(49v).
Whenever the positive gap S_i-(r/7)|J_i| is nonzero, this bounds v by its reciprocal times 6r/49. Independently any individual current safe strip I of length L>0 yields the exact bound v <=6r/[7(7-r)L]. Since r<=6, the longest-strip bound always gives a finite integer cap unless no strict-safe interval remains. Retain an early empty bank as a genuine residual; never discard it. Enumerate all increasing remaining speeds up to the minimum cap and intersect the current intervals with the literal safe intervals ((14k+1)/(14v),(14k+13)/(14v)). Interval endpoints represented by rational integer pairs; a positive-length component has a strict point because equality occurs only at finitely many endpoints for each clock. Record r=0 empty banks; strict banks at leaves are not candidates.

Induction on r now proves completeness at unbounded original heights. Crucially the cap only constrains the NEXT smallest speed, not an assumed global cap. For the retained union, compute S_i by the sum of each component's length rounded DOWN to SCALE=10^9 units; upper round r|J_i|/7 in the same units. If this conservative difference is positive, the resulting cap is an upper bound on the exact required cap. Arithmetic is exact integer, with __int128 cross products. No rounded comparison ever rules out a valid candidate.

## 2. Verified census

All C(14,7)=3432 seed banks, 348,436,835 exact recursive node visits in the primary replay. No early empty bank. Only the four named endpoint sets, with the precise seed incidence predicted by inclusion. Counts:
```
part 11 330 [330, 37514, 1230599, 10450476, 12580093, 3720800, 167806] 28187618 [240, 258, 219, 160, 117, 84] 660
part 13 1386 [1386, 170125, 5769057, 49193785, 58941622, 17984126, 808673] 132868774 [321, 308, 251, 174, 129, 99] 1848
part 14 1716 [1716, 224478, 8025600, 71229676, 84163862, 23122325, 612786] 187380443 [274, 289, 249, 172, 132, 96] 2
total 3432 [3432, 432117, 15025256, 130873937, 155685577, 44827251, 1589265] 348436835 [321, 308, 251, 174, 132, 99] 2510 312990677
sha256 a6eb8c117c2364db8be047c0dba01b1e90d9cc79f7738d5f091be2be6eb16871
```
The three partitions are respectively seven of [11], maximum 12 or13, and maximum14. In the last 1,716 seed banks, exactly one seed has nonstrict completions: {2,4,6,8,10,12,14}, giving 2A and 2B. A and B contain no 14. The canonical aggregate JSON digest is included above, for checking a complete replay rather than a progress log.

Independent Python Fraction replay on C={1,...,7} used the exact, unrounded union sum, with roots lengths 3/49, 1/588, 1/140, 1/56, 3/392, 2/147, 1/35, 1/245, 5/196 and same node counts 1,77,1679,11123,12664,3175,353, caps 84,94,86,79,61,48. Turning on last-speed mandatory small-denominator divisibility pruning reduces final children to 71 without changing terminal sets. We did NOT use this prune for the 3432-bank certificate.

An entire second conservative replay at SCALE=10^6 (a deliberately different, weaker rounding) independently classified every seed and confirmed exactly the same terminal incidences and no early residual. Its aggregate:
```
3432 [3432, 432117, 15037216, 131023571, 155777842, 44838553, 1589353] 348702084 [321, 308, 252, 174, 132, 99] 2510
sha256 82236cd541d534ed2c45ec65b273798c6eaa773f08fc0de424ac72faebfc6c1b
```
The two rounded node banks differ, as expected, but the terminal bank agrees. Across both full runs there were 697,138,919 node visits.

## 3. Arbitrary dilation theorem with a small explicit prime exception list

Suppose V contains at least seven distinct speeds in d{1,...,14} for some positive integer d. Let U={v/d : v in V, d|v}, and let E be the exterior speeds v not divisible by d. For each exterior v write D_v=d/gcd(d,v). If E is nonempty and
                        sum_{v in E} ceil(D_v/7)/D_v < 1,
then M(V)>1/14. This is a direct use of the existing [nonunit primitive-lift obstruction](https://github.com/eliottcassidy2000/each-problem/commit/961b8e33128e5b85824157f68c709afa9b1cc9d8), with its previously conditional strict inner witness now supplied by the all-height theorem.

Indeed U contains at least seven of [14] and has fewer than 13 speeds. Extend it to 13 with positive distinct speeds, including one >48. By the theorem that extension is strict, since none of the four terminal sets has speed >48. Hence U has a strict-good open interval. Choose x in it avoiding the finitely many exterior lift equalities. At the d lifts (x+j)/d all divided clocks are strictly safe. Each exterior visits a translated D_v-grid with equal multiplicities; its bad fraction is at most ceil(D_v/7)/D_v. Because x avoids equality walls, the same bound applies to strict safety. The displayed deficit leaves a good lift. If E is empty, scale out d and use the theorem on 13 divided speeds.

In particular whenever **gcd(d,2·3·5·11·17·23·29)=1**, all such nontrivial exterior periods satisfy 6 ceil(D_v/7)<D_v, and there are at most six exteriors. For D>=37, use ceil(D/7)<=(D+6)/7; for D<37 the only allowed nontrivial divisors are 7,13,19,31, all satisfying the exact inequality. Thus for every such d the full tight locus on this dilated seven-of-fourteen family is dA,dB,2dA,2dB (subject to the assumed seed presence); if V primitive and d>1 then strictly good. The result leaves only the named small primary axes for the remaining hard dilation branches. It does not assume exteriors independent or limit their size.

The prior [seven-tail cutoff](https://github.com/eliottcassidy2000/each-problem/commit/6ae1033fb3f0ab585a651b1354eafa1027ab4dba) for the literal [1..6] seed bounds its first remaining speed by 5545. The present theorem covers all of that branch with a seventh speed <=14, but does not cover every six-small-runner bank. The critical case of seven remaining speeds has zero denominator in the single-interval tariff and genuinely needs another argument.

## 4. Reproducibility

C++17 exact integer replay, arguments are a bit mask on [1,14] with seven set bits. Compile and run for all 3432 masks, retaining every result. The code has no speed ceiling; the adaptive maximum cap produced by the full primary run is 321.
```cpp
#include <bits/stdc++.h>
using namespace std;using ll=long long;using i128=__int128_t;
constexpr ll SCALE=1000000000;
struct F{ll a,b;};struct I{F l,r;int id;};
bool lessf(F a,F b){return (i128)a.a*b.b<(i128)b.a*a.b;}
F lo(F a,F b){return lessf(a,b)?a:b;}F hi(F a,F b){return lessf(a,b)?b:a;}
pair<i128,i128> len(I i){return {(i128)i.r.a*i.l.b-(i128)i.l.a*i.r.b,(i128)i.r.b*i.l.b};}
ll flen(I i){auto [n,d]=len(i);return (ll)(n*SCALE/d);}
vector<I> add(const vector<I>& A,ll v){vector<I>B;for(auto i:A){ll k0=(i128)v*i.l.a/i.l.b,k1=(i128)v*i.r.a/i.r.b;for(ll k=k0;k<=k1;k++){F l=hi(i.l,{14*k+1,14*v}),r=lo(i.r,{14*k+13,14*v});if(lessf(l,r))B.push_back({l,r,i.id});}}return B;}
vector<I> roots; vector<ll> S;
ll nodes[20]={},maxcap[20]={},early=0,leaves=0,prune=0;int core,N;
void dfs(const vector<I>& A,int r,ll mask,ll last){
 int dep=N-core-r;nodes[dep]++;
 if(A.empty()){if(r)early++;else leaves++;cout<<(r?"EARLY ":"END ");for(ll v:S)cout<<v<<" ";cout<<" remaining="<<r<<"\n";return;}
 if(!r)return;
 ll cap=LLONG_MAX;vector<ll> mass(roots.size());
 for(auto i:A){auto [n,d]=len(i);ll b=(ll)((i128)6*r*d/((i128)7*(7-r)*n));cap=min(cap,b);mass[i.id]+=flen(i);}
 for(int j=0;j<(int)roots.size();j++){auto [n,d]=len(roots[j]);ll upper=(ll)(((i128)r*n*SCALE+7*d-1)/(7*d));ll gap=mass[j]-upper;if(gap>0)cap=min(cap,(ll)((i128)6*r*SCALE/(49*(i128)gap)));}
 maxcap[dep]=max(cap,maxcap[dep]);ll step=1;
 if(false){ /* no denominator prune */ }
 ll v=(last/step+1)*step;
 if(v>cap)prune++;
 for(;v<=cap;v+=step){if(find(S.begin(),S.begin()+core,v)!=S.begin()+core)continue;ll m=mask;for(int d=2;d<14;d++)if(v%d==0)m|=1ll<<d;S.push_back(v);dfs(add(A,v),r-1,m,v);S.pop_back();}
}
int main(int argc,char**argv){core=7;int sm=atoi(argv[1]);N=13;vector<I>A={{{0,1},{1,2},0}};ll mask=0;for(int v=1;v<=30;v++){if(!(sm>>(v-1)&1))continue;A=add(A,v);S.push_back(v);for(int d=2;d<14;d++)if(v%d==0)mask|=1ll<<d;}for(int j=0;j<(int)A.size();j++)A[j].id=j;roots=A;dfs(A,N-core,mask,0);
 cerr<<"seed="<<sm<<" roots="<<roots.size()<<" early="<<early<<" leaves="<<leaves<<" prune="<<prune<<"\nnodes ";for(int i=0;i<=N-core;i++)cerr<<nodes[i]<<" ";cerr<<"\ncaps ";for(int i=0;i<N-core;i++)cerr<<maxcap[i]<<" ";cerr<<endl;
}
```
The primary program reports node counts, caps, and leaves for each seed. Re-run with SCALE=1000000 for independent conservative rounding. The combined checker sorts endpoint sets, verifies exactly the subset incidences of A,B,2A,2B, and computes the digest of canonical rows.
```python
from fractions import Fraction as F
from math import floor,ceil
from collections import Counter
h=F(1,14);C=2*h*(1-2*h);N=13
def add(A,v):
 B=[]
 for l,u,i in A:
  for k in range(floor(l*v),floor(u*v)+1):
   a=max(l,F(k,v)+h/v);b=min(u,F(k+1,v)-h/v)
   if a<b:B.append((a,b,i))
 return B
J=[(F(0),F(1,2),0)]
for v in range(1,8):J=add(J,v)
J=[(a,b,i) for i,(a,b,_) in enumerate(J)]
R=[b-a for a,b,_ in J];nodes=Counter();caps=Counter();ends=[];early=[]
def visit(S,A,r):
 depth=6-r;nodes[depth]+=1
 if not A:
  (early if r else ends).append(tuple(S));return
 if r==0:return
 bound=min(floor(r*C/((1-2*h*r)*(b-a))) for a,b,i in A)
 masses=[F(0)]*len(R)
 for a,b,i in A:masses[i]+=b-a
 for j,s in enumerate(masses):
  L=s-2*h*r*R[j]
  if L>0:bound=min(bound,floor(r*C/L))
 caps[depth]=max(caps[depth],bound)
 for v in range(S[-1]+1,bound+1):visit(S+[v],add(A,v),r-1)
visit(list(range(1,8)),J,6)
print('root lengths',*[str(x) for x in R])
print('nodes',*[nodes[i] for i in range(7)])
print('caps',*[caps[i] for i in range(6)])
print('early',early,'ends',ends)
assert not early and ends==[tuple(range(1,14)),tuple(list(range(1,12))+[13,24])]

```

This closes a substantial explicit subset of the S50 census claim, including the often overlooked near-prefix and covering seeds, with an exact all-height bound. It does not assert the remaining global cardinality-13 tight locus or a full proof of LRC(14).
