# Correcting S127: AP-only tight rigidity and the stated residual measure floor are false

Rotation 3597, stable ID kps:2026-07-10:S127. [Source session](https://github.com/eliottcassidy2000/math/commit/6e1a2c5819652d966ecd4ad5dd68dcfadf988808). Read its actual pinned Lean definitions in [LRCTightRigidity](https://github.com/eliottcassidy2000/math/blob/6e1a2c5819652d966ecd4ad5dd68dcfadf988808/04-computation/lean/TournamentH7/TournamentH7/LRCTightRigidity.lean), [LRCResidualMeasureFloor](https://github.com/eliottcassidy2000/math/blob/6e1a2c5819652d966ecd4ad5dd68dcfadf988808/04-computation/lean/TournamentH7/TournamentH7/LRCResidualMeasureFloor.lean), and [LRC14GrandAssembly](https://github.com/eliottcassidy2000/math/blob/6e1a2c5819652d966ecd4ad5dd68dcfadf988808/04-computation/lean/TournamentH7/TournamentH7/LRC14GrandAssembly.lean). The conditional Lean reductions are not faulty merely because their premises are false. The two premises themselves must be replaced. No counterexample to the closed Lonely Runner conjecture is claimed, and no new Lean build is claimed.

## 1. Known non-AP tight family, exact equality locus and the stronger false premise

Our exact strict-ruler search recovers the set

    T={1,2,3,4,5,6,7,8,9,10,11,13,24}.

It has zero safe measure, and its closed safe locus in [0,1) is exactly {1,3,5,9,11,13}/14. This is a **known Goddyn–Wong example**, not a new tight instance: their [Tight Instances of the Lonely Runner](https://www.sfu.ca/~goddyn/Papers/063tight_lonely_runner.pdf), Theorem 2.3 and their tight-instance census, explicitly cover it. Their theorem says the single acceleration r→mr of [1,N−1] is tight under the relevant gcd condition; here N=14,r=12,m=2 and 2,3 share factors with12. [Tao's discussion](https://terrytao.wordpress.com/2017/01/10/some-remarks-on-the-lonely-runner-conjecture/) also describes the construction. The n-speed family below is that same theorem's special case, with an independent elementary Farey proof yielding the exact equality-time locus.

The Schur difference count is 67, rather than choose(13,2)=78: 55 pairs within [1,11], 10 pairs involving 13 and that interval, one involving 24 and 11, and one involving 24 and 13. Thus the archived missing implication mu=0→Schur maximality is FALSE, not simply an open analytic step. The archived search ≤18 did not reach this standard counterexample.

**More importantly the actual bundled residual-measure floor is false as written**, not just the AP-uniqueness hypothesis. Take S=2T={2,4,...,22,26,48}. Multiplication of all speeds by2 preserves zero safe measure (the doubling map on the circle preserves Haar measure). The twelve closed witnesses are times a/28 and their translates by1/2 for a∈{1,3,5,9,11,13}. Yet S satisfies every `IsResidual` guard in the pinned Lean file:

1. All 13 positive and distinct.
2. Covering every integer 2≤q≤14: T already contains a multiple of each 2..13, and 2T includes14. This is precisely the assembly's covering range.
3. Gap 48>13·2.
4. No dominant runner: 48≤13·26 and every other speed is ≤48.
5. Max48≥23.
6. No detuned harmonic: the gcd of any twelve speeds is 2 (if 2 survives, immediate; if excluded, 4 and 6 survive). Hence any g dividing twelve divides all thirteen.
7. No coarse decomposition: at speed2, with v=Lk+a, k nonzero integer, |a|≤A≤L/182, L positive integer, we have 2≥L−A≥181L/182, so L≤364/181<3. Thus A<1, all integer a=0, and the thirteen distinct speeds demand thirteen distinct k, contradicting the allowed twelve.
8. No nontrivial common residue in the sense of the source: a divisor of all differences must divide 4−2=2, hence divide every speed and the common residue representative.

So `SafeMeasureFloor` and `SafeIntervalFloor` are literally false for a scale-equivalent known tight family. `ResidualObligation` still holds for this family because it only demands a (closed) lonely time. The unconditional repair of this obstruction is to normalize gcd before testing covering, or explicitly dispatch the known tight dilates, or use the weaker alternative "positive strict measure OR a certified isolated closed witness". A primitive-covering positive-measure theorem is NOT established here; additional primitive tight configurations may exist. The source's `TightRigidity` itself needs the known non-AP tight exceptions even on the primitive domain. None of these corrections invalidates the kernel-pure conditional implication; they rule out trying to prove its false sufficient hypothesis.

## 2. Elementary all-order Farey proof for the accelerated next-to-last speed

Let n≥6 denote the number of moving speeds, delta=1/(n+1), and

    T_n={1,...,n−2,n,2(n−1)}.

Then T_n is tight if and only if n≡1 mod6. Moreover in that tight class the full closed-safe locus is exactly {a/(n+1): gcd(a,n+1)=1}. The tightness classification is a special case of the cited Goddyn–Wong theorem; the following proof independently exposes the endpoint-owner geometry and the exact locus.

The core [1,n−2] has Farey order n−2. In a gap with adjacent p/q<r/s (unit determinant), its closed-safe subinterval is

    [l,u]=[p/q+delta/q, r/s−delta/s].

It is empty if q+s>n+1, a point if equality, of positive length otherwise. To verify there are no hidden core constraints: any other reduced fraction with denominator≤n−2 lies outside the Farey gap; separation from the corresponding endpoint is ≥1/(qv) or ≥1/(sv), more than sufficient when q,s<n+1. Multiples of endpoint denominators simply have greater distance. Since q+s≥n−1, only three cases matter.

- q+s=n+1: the unique point is the mediant with reduced denominator n+1. Every speed in T_n has nonzero residue mod n+1 (including 2(n−1)≡n−3), so all such primitive points are closed safe.
- q+s=n: n·t−(p+r) varies between −delta/q and delta/s. Neither q nor s is 1 (the other would exceed n−2), so n covers the entire interval by a STRICT bad arc.
- q+s=m=n−1: the displacement of m·t from p+r lies between −2delta/q and 2delta/s. Hence 2m covers strictly when q,s≥5 (and covers weakly at the endpoints for denominator4). If m is divisible by6, coprimality excludes 2,3,4 as either denominator. Remaining possibilities are q,s≥5 or one denominator1. By reflection we handle q=1: the interval is [delta,(1−delta)/(n−2)]. Speed n covers up to (1+delta)/n, and 2m covers from (2−delta)/(2m) through the right end. The first two intervals overlap strictly for n>4, while the right endpoint is strictly covered since its displacement from 2 is 4delta/(n−2)<delta for n≥7. At the left endpoint only closed equality survives, t=1/(n+1). Reflection adds 1−delta. This proves the stated closed locus, since all primitive denominator-(n+1) points are safe.

If m is NOT divisible by6, choose q=2 if m is odd, otherwise q=3 if 3 does not divide m. Set s=m−q. These are positive coprime denominators ≤n−2, with a Farey-neighbor gap of order n−2 (construct by Bézout). At l=p/q+delta/q the 2m displacement from its integer mark has magnitude 4delta/q, strictly greater than delta and <1/2 for n≥6. The n displacement is p/q−delta/q mod1, at distance at least (1−delta)/q>delta. Both are strict and remain so slightly into the nondegenerate core-safe interval. This is a strict witness. Exact scans for n=6..59 reproduce the classification and the complete isolated locus.

## 3. Exact bounded classification through 80, beyond the source's 18

For N≤80 consider actual strict-failure masks at every reduced rational t=a/q with 2≤q≤180, 1≤a≤q/2. A 13-set with no strict witness must hit every mask B= {v≤N : 14(av mod q) ≤ q OR ≥13q}. Remove duplicate masks and all masks containing another one. A hitting set search then branches on the first chosen element of a smallest remaining mask, forbidding preceding candidates in its branch. Greedily collecting pairwise disjoint unhit masks gives a valid lower bound on the still-needed selections. Each leaf is exact (budget failure, empty residual mask, or a fully hitting set). The search has no solver or numerical assumption and does not enumerate the nominal 315 trillion 13-subsets.

| N | minimal masks | nodes | covers of ≤13 |
|---:|---:|---:|---:|
|30|109|369|3|
|40|226|3,103|4|
|50|344|21,781|5|
|60|523|141,497|6|
|80|952|4,188,832|9|

All nine N80 survivors have exactly thirteen speeds: six dilates c[1,13] (c=1,...,6), three dilates cT (c=1,2,3). Every one is actually tight by the above argument and circle packing for AP. Hence **every other 13-set with max≤80 has a strict witness at denominator≤180**. Every 13-set in this window has a CLOSED witness (including the nine tight cases). This is an exact independent bounded census; no claim of priority or unbounded uniqueness. The program's threshold q≤180 suffices by construction, it need not enumerate every possible time. The source's old [S203 closed-window certificate](https://github.com/eliottcassidy2000/each-problem/commit/8a37a140b520c513f7e02f301f0f832d84a63024) solved a different, weaker closed question; the present strict classification also identifies actual equality exceptions.

### Exact replay, C++17 with 128-bit masks (all N≤80)

```cpp
#include <bits/stdc++.h>
using namespace std;using M=__uint128_t;
int pop(M x){return __builtin_popcountll((uint64_t)x)+__builtin_popcountll((uint64_t)(x>>64));}
int bit(M x){return (uint64_t)x?__builtin_ctzll((uint64_t)x):64+__builtin_ctzll((uint64_t)(x>>64));}
int N,Q;vector<M> rows;set<M> covers;unsigned long long nodes=0,packed=0,emptyc=0;int minCover=14;bool timeout=false;double start;
void dfs(M on,M off,vector<M> R){
 if(++nodes%1000000==0){cerr<<"nodes "<<nodes<<" covers "<<covers.size()<<" budget "<<13-pop(on)<<"\n";if((double)clock()/CLOCKS_PER_SEC-start>150){timeout=true;return;}}
 if(timeout)return;int budget=13-pop(on);if(budget<0)return;
 if(R.empty()){covers.insert(on);minCover=min(minCover,pop(on));return;}
 vector<pair<int,M>> A;A.reserve(R.size());for(M b:R){b&=~off;if(!b){emptyc++;return;}A.push_back({pop(b),b});}
 sort(A.begin(),A.end());M seen=0;int k=0;for(auto [s,b]:A)if(!(seen&b)){seen|=b;if(++k>budget){packed++;return;}}
 if(!budget)return;
 M b=A[0].second;
 // rank by number of active rows hit, descending
 vector<pair<int,int>> v;
 for(M z=b;z;z&=z-1){int i=bit(z);M x=M(1)<<i;int hits=0;for(auto [s,c]:A)hits+=bool(c&x);v.push_back({-hits,i});}
 sort(v.begin(),v.end());
 for(auto [_,i]:v){M x=M(1)<<i;vector<M> B;B.reserve(A.size());for(auto [s,c]:A)if(!(c&x))B.push_back(c);dfs(on|x,off,move(B));off|=x;if(timeout)return;}
}
int main(int argc,char**argv){N=atoi(argv[1]);Q=atoi(argv[2]);set<M> all;
 for(int q=2;q<=Q;q++)for(int a=1;a<=q/2;a++)if(gcd(a,q)==1){M x=0;for(int v=1;v<=N;v++){int r=v*a%q;if(14*r<=q||14*r>=13*q)x|=M(1)<<(v-1);}all.insert(x);}
 vector<pair<int,M>> A;for(M x:all)A.push_back({pop(x),x});sort(A.begin(),A.end());
 for(auto [s,x]:A){bool dom=false;for(M y:rows)if((x&y)==y){dom=true;break;}if(!dom)rows.push_back(x);}
 cerr<<"N "<<N<<" Q "<<Q<<" unique "<<all.size()<<" minimal "<<rows.size()<<"\n";start=(double)clock()/CLOCKS_PER_SEC;dfs(0,0,rows);cout<<"N "<<N<<" Q "<<Q<<" nodes "<<nodes<<" packed "<<packed<<" empty "<<emptyc<<" covers "<<covers.size()<<" min "<<minCover<<" timeout "<<timeout<<"\n";for(M x:covers){for(int i=0;i<N;i++)if(x>>i&1)cout<<i+1<<",";cout<<"\n";}
}

```

Run at N=30,40,50,60,80, Q=180. Each completed with timeout=false; minimum cover size13. If a timed run reports timeout=true, it cannot certify the window. Disjoint lower bound is sound by the count of separate physical labels needed. Minimal mask deletion is sound by inclusion. At each branch, the earliest selected element of the chosen hit mask is fixed, and earlier candidates excluded, preserving all possible covers. If a leaf had a smaller cover, its supersets would need further enumeration; here there are none. The nine returned exact masks are direct lower/upper certificates with the analytic tightness proof.

## Three archive links and peer bridge

- [Cyclic interval gain matroid](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/gauss-cyclic-interval-gain-matroid-physical-capacity.md) retains actual end owners and winding across the seam, just as the two Farey denominators mark distinct tight-cover owners. The non-AP tight family cannot be treated as a single rank-one AP block.
- [Top-window owner to nonzero-phase tail binding](https://github.com/eliottcassidy2000/translations/blob/main/lonely-runner/top-window-owner-to-nonzero-phase-tail-binding.md) notes that a nonzero phase may bind a different slope from the original minimum owner. The Farey cases switch owners between n and 2(n−1); identifying them would falsely infer the AP uniqueness.
- [48 fifth Farey digit versus Mondrian panel count](https://github.com/eliottcassidy2000/numerology/blob/main/48/weighted-farey-digit-threshold-and-two-mondrian-panels.md): here 48 is the largest speed of the scaled tight residual family. The unrelated fifth-digit threshold and two 24-panel tiling offer a question about scale-then-normalize equivalence, not an equality of the three models.
- [Peer Klein S287](https://github.com/eliottcassidy2000/each-problem/commit/3056952700612482b1127c60575e62b7a98b0dae) explicitly separates weak and strict 7-clock slots for AP and GW; the source's scale-gapped rigidity failure is exactly why those weak slots must not be deleted by a positive-measure assumption. [S286 first-shadow obstruction](https://github.com/eliottcassidy2000/each-problem/commit/e6547030b038925a1b05947604d98e8a15708bf5) likewise shows why named finite shadow kills are not by themselves global coverage.

The unbounded closed LRC remains open. The next work should target the primitive residual with possible isolated tight witnesses retained, not prove the false unnormalized floor.
