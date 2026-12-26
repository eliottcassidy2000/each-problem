# Transfer 473 — the seven-small and eight-small covering residuals close exactly

Frozen source record index 4037, [kind-pasteur S128 cont.51](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L4927-L4931). This source explicitly distinguishes the weak target M>1/14 from sharp 14/183 and leaves the |P|≤8 multi-killer branch open. Read [THM-724 proof report](https://github.com/eliottcassidy2000/math/blob/efc4edd7f5cd04225245fb3fe9608650141f8fc2/agents/broadcast/MSG-2173-from-mac-mini-2026-07-12-mac-mini-s69-thm-724-single-k.md) and [THM-726 proof report](https://github.com/eliottcassidy2000/math/blob/efc4edd7f5cd04225245fb3fe9608650141f8fc2/agents/broadcast/MSG-2177-from-mac-mini-2026-07-13-mac-mini-s70-thm-726-multi-ki.md); the reports retain the residual despite titles claiming closure. Here P is defined literally as the subset of speeds ≤12. The result is a complete finite certificate in that stratum, not a general LRC proof.

## Main theorem

For 13 distinct positive integer speeds, assume at least seven are ≤12. Then **M>1/14 except exactly the two known families {1,...,13} and {1,...,11,13,24}, where M=1/14**. In particular no family in these strata covers every divisor 2,...,14 and has M≤1/14. The k=7,8 strata are included, going beyond the previously claimed small-core report. This uses neither a lower-order LRC theorem nor a far-element monotonicity assertion. It is an exhaustive exact search on an analytically finite adaptive tree, with no a priori maximum speed cutoff. k≤6 remains open.

## 1. Why the search is exhaustive

Use [Transfer 472's width fence](https://github.com/eliottcassidy2000/each-problem/commit/4ea6edcb0052bb4e92cb12974c96bb910efd46ed), restated briefly. For r tails of speeds w_1<...<w_r, put α=1/7. For an interval of physical length W, the fraction the j-th danger comb can cover is at most
    f(w_j W) = [α floor(w_j W)+min({w_j W},α)]/(w_j W).
For r≤6 the last possible x with f(x)≥1/r is rα(K+1), K=floor(2(r−1)/(14−2r)). Beyond it every term is strictly too small. For r≤4 improve to rα: for x<1 with x>rα the inequality is strict, and for x≥1 the maximal fraction is 2α/(1+α)=1/4. At r=4 equality occurs only at x=4/7 and x=8/7, too few values for four distinct speeds. Thus in scaled time y=14t a covered interval of length L=14W must satisfy

    w_1 L ≤ 2                         (r=1)
    w_1 L < 2r                        (r=2,3,4)
    w_1 L < 30                        (r=5)
    w_1 L < 72                        (r=6).

For r=2,3 equality at 2r is impossible since any later distinct speed gives f<1/r. At r=5,6 equality at the last possible x is also impossible with distinct speeds. These constants are upper bounds for connected cover and retain the strictness needed in integer caps.

Start with ALL k-subsets of {1,...,12} for k=7,...,12. Numbers not in the root must be >12, so enumerate in strictly increasing order, with previous bound initially 12 even if 12 is absent. Keep the exact open good components of the chosen speeds in [0,14]. For the next tail with r remaining, take the longest current component L>0. If an extension with M≤1/14 exists, all of this open component must be covered by the remaining closed danger intervals, by continuity. The width fence gives the indicated integer cap, including subtraction of one from the integer numerator when strict. For every w from prev+1 to that cap, subtract the scaled closed intervals [(14j−1)/w,(14j+1)/w] for j=0,...,w. This exactly updates the good components. No monotonicity of the optimum under speed growth is assumed. The priority is the smallest unused tail, and all possible continuations within the necessary cap are tested. At r=0 accept precisely when no open component survives. If any proper prefix already has no open components, report it as a premature unresolved branch (potentially infinitely many extensions), never discard it silently. There were zero such branches.

Endpoints are rational with denominators ≤the actual added speeds. Differences are rational, and the cap is exact integer arithmetic. The largest cap attained anywhere in the enumeration was 597, so the integer products are safely within the implementation bounds. This is a constructive finite reduction, not merely testing max speed 597.

## 2. Replays: unrestricted leaf test, not just covering-filtered leaves

| k | initial cores | tested child nodes | maximum caps by r=1,...,6 (0=not used) | zero-good full families |
|--:|--:|--:|--|--|
|7|792|11,631,732|84,92,123,397,597,239|0|
|8|495|254,492|71,78,76,99,149,0|0|
|9|220|28,657|76,62,58,52,0,0|0|
|10|66|3,097|62,50,47,0,0,0|0|
|11|12|234|52,37,0,0,0,0|1 (GW)|
|12|1|12|24,0,0,0,0,0|1 (AP)|

Total **11,918,224 child nodes** in the unrestricted replay. At the two zero-good terminal families, t=1/14 gives all distances ≥1/14 (all speeds are nonzero mod 14), proving equality. Every other branch lacks a full covering, hence has strict margin. There was also a separate run restricting only the final speed to multiples of the lcm of all still missing divisors 2,...,14; all six strata returned zero covering terminals, consistent with the unrestricted result. Neither AP nor GW has a multiple of 14. That lcm filter is not used in the decisive unrestricted replay.

For independent validation, 6,000 randomly seeded families of speeds 1..600 were compared against a naive full rational union of all danger intervals, with exact agreement of every interval endpoint. The decisive replay is deterministic; random checks are implementation cross-checks only.

## 3. The next stratum (exactly six small speeds): a necessary compactness horn

The density argument ceases to give a one-tail cutoff at r=7: total danger density is exactly one. But for any interval I of length W covered by seven danger combs with a=min speed, the total redundancy of coverage is at most 7α(1−α)/a=(1−α)/a. Indeed each comb exceeds its mean αW by at most α(1−α)/speed, directly from the sawtooth above. Each pair's intersection measure inside I is at most the total redundancy (pointwise a simultaneous double coverage consumes at least one excess cover).

For b≥2(r−1)a=12a and r=7, every complete slow tooth of length α/a inside I has fast coverage at least
    α²/a − α(1−α)/b ≥ α²/(2a).
This follows by applying the complementary residual interval bound (minimum covered mass exceeds α times length minus the same maximum discrepancy). There are at least aW−2 full slow teeth. Combining with the redundancy cap yields aW≤2+2(1−α)/α²=86. Consequently if aW>86 all seven tail speeds must lie in [a,12a). At this stratum the first target becomes either a≤86/W, a finite absolute first-tail bound, or a compact-ratio horn with quantitatively tiny pair overlaps on each core component. This is not a bound on a in the latter horn. For six small speeds the exact 924-root width scan has minimum largest component 1/44 (unique {1,4,7,9,10,11}); so a>3784 enters the compact horn uniformly. The remaining problem is an actual shared-phase pair-overlap estimate, not more unconstrained cover counts. In the small-first-tail horn the recursive r≤6 method still needs a full run.

## 4. Archive connections

- [CRT-dependent composite collars](https://github.com/eliottcassidy2000/math/commit/11fd04679fc033bc7e33b3aaeacece487f5850dc) recovered via [13](https://github.com/eliottcassidy2000/numerology/blob/main/13/README.md) and [prime gap admissibility](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/prime-gap-admissibility/archive-notes.md): the same divisor can hit one collar twice. Counting divisibility alone is not a physical phase test; the main experiment uses no divisibility pruning.
- [Thirteen-element A5 Hecke integral cone](https://github.com/eliottcassidy2000/math/commit/be8789d1d566cf985fe7794d166c88f0ac790cef): one local inequality can be redundant in one slice and binding in another. Here the integer width cap depends on the actual interval and remaining tail count; the r=7 wall changes the nature of the cone.
- [64-row additive-seam empty-direction closure](https://github.com/eliottcassidy2000/math/blob/e729d6a0dd6f135fdc69d14a5148b1c7b52b54f5/research/additive_seam_exact_64_empty_direction_closure.md) via [A203069 frontier translation](https://github.com/eliottcassidy2000/translations/blob/main/additive-seam/a203069-odd-sum-frontier-and-empty-direction-closure.md): keep physical surviving support, not scalar tests alone; no unbounded row-map assumption. The current adaptive interval tree likewise carries every literal open component through every tail.
- [Peer's rank-two improper gate law](https://github.com/eliottcassidy2000/each-problem/commit/ec8a6dc1d61f0d8e7fa49cff7ad0ea479656630e) explicitly separates a zero-residue leading term from actual primitive exceptions. The seven-tail compact horn similarly needs a **marked relation bank** proving nonzero pair overlap on the actual core interval. Can a finite Fourier bank force the required relation structure when aW is large? This is an explicit next test, not a general result.

## 5. Full deterministic replay (C++17; run with k=7,8,9,10,11,12)

```cpp
#include <bits/stdc++.h>
using namespace std;
using I=long long;using J=__int128_t;
struct F{I a,b; F(I a=0,I b=1):a(a),b(b){}};
bool operator<(F x,F y){return J(x.a)*y.b<J(y.a)*x.b;}
bool operator<=(F x,F y){return !(y<x);}
F operator-(F x,F y){I g=gcd(x.b,y.b);I a=x.a*(y.b/g)-y.a*(x.b/g),b=x.b/g*y.b;I d=gcd(a,b);return F(a/d,b/d);}
using V=vector<pair<F,F>>;
V sub(const V&c,I w){
 V out;
 for(auto [l,r]:c){
  I j0=max(0LL,(I)((J(l.a)*w-l.b+14*l.b-1)/(14*l.b)));
  I j1=min(w,(I)((J(r.a)*w+r.b)/(14*r.b)));F p=l;
  for(I j=j0;j<=j1;++j){
   F u(14*j-1,w),v(14*j+1,w);
   if(v<=p)continue;if(r<=u)break;
   if(p<u)out.push_back({p,min(u,r)});
   p=max(p,v);if(r<=p)break;
  }
  if(p<r)out.push_back({p,r});
 }
 return out;
}
long long nodes[7]={},caps[7]={},premature=0,found=0;
int k;vector<I> seq;
void dfs(const V&c,int r,I prev){
 if(!r){if(c.empty()){found++;cerr<<"FOUND ";for(auto w:seq)cerr<<w<<",";cerr<<"\n";}return;}
 if(c.empty()){premature++;cerr<<"PREMATURE r="<<r<<" ";for(auto w:seq)cerr<<w<<",";cerr<<"\n";return;}
 F W;for(auto [l,h]:c)W=max(W,h-l);
 I num=r<=4?2*r:r==5?30:72;
 I cap=(I)((J(num)*W.b-(r>1))/W.a);
 caps[r]=max(caps[r],cap);
 if(cap<=prev)return;
 for(I w=prev+1;w<=cap;w++){
  nodes[r]++;seq.push_back(w);
  dfs(sub(c,w),r-1,w);seq.pop_back();
 }
}
int main(int argc,char**argv){
 k=atoi(argv[1]);assert(7<=k&&k<=12);
 int nr=0;
 for(int m=0;m<(1<<12);m++){
  if(__builtin_popcount((unsigned)m)!=k)continue;
  V c={{F(0),F(14)}};seq.clear();
  for(int j=0;j<12;j++)if(m>>j&1){I w=j+1;seq.push_back(w);c=sub(c,w);}
  dfs(c,13-k,12);nr++;
 }
 cout<<"roots "<<nr<<" nodes ";for(auto x:nodes)cout<<x<<",";
 cout<<" caps ";for(auto x:caps)cout<<x<<",";
 cout<<" premature "<<premature<<" found "<<found<<"\n";
}
```

The replay uses the same arithmetic and recursion as the executed version, with unused divisibility-mask bookkeeping removed. The exact full interval check can be reproduced by building all intervals for the chosen speeds, sorting by lower endpoint, merging overlaps/touches and taking the complementary intervals in [0,14]. For the six-small minimum-width statement, enumerate all 924 subsets of size six of [1..12] and apply that same direct merge. Source scope: full 13-speed problem, seven-wall and unrestricted Erdős #151 remain open.
