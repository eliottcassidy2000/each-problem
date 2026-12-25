# Transfer 298 — Boxeph S24: interior harmonic/LCM cut for the compact-core sweep

Source [S24](https://github.com/eliottcassidy2000/math/commit/2583e999746d8f3f2280628f6e27d2009d8d8a6f), [THM-885 current canon](https://github.com/eliottcassidy2000/math/blob/a495b1a3a73a98df038bbb111f88c73bb34bf7f3/01-canon/theorems/THM-885-covering-case-decomposition-j56-sweep.md). Frozen manifest index 3862. The header's assertion j<=6 proved is not the later recorded verdict: the S31 covering-only j=6 sweep was terminated after 8.5h with <5 of 264 roots per shard. THM-2923 later proves the seven-in-[14] six-slot rung at radius 1/14 by a different exact Hunter recursion (not a 1/13 strengthening). Our work returns to the stronger 1/13 compact-core question with a new exact interior-stage cut; it is not a closure of j=6.

## 1. The cluster reciprocal charge

Let rho be the target lonely radius, d=2rho, 0<d<1. Let G be the closed good set of the fixed prefix. Suppose m remaining distinct positive speeds w_1<...<w_m have open danger arcs B_w={t:||wt||<rho} covering G. Assume md<1. Then
    sum_j 1/w_j >= D_m(G)/(d(1−d)),
    D_m(G)=max_{0<=a<=b<=1} (|G intersect [a,b]|−md(b−a)).
This is stronger than the old fragmentation bound m/( (1−md) ellmax) times d: D_m>= (1−md)ellmax; equivalently w_1<=md(1−d)/D_m, before charging distinctness or arithmetic. It applies to any prefix carrier, not merely an interval.

Proof: for one period of the danger indicator minus its mean d, the primitive is piecewise linear with range exactly d(1−d). On a window [a,b] this bounds the signed integral by d(1−d)/w. A union cover implies |G intersect [a,b]| <= sum |B_w intersect [a,b]|; subtract md times the span. Maximize over windows. The maximizing interval can be chosen with endpoints of good components (positive slope inside, negative in gaps). In chronological components [a_i,b_i], a linear Scan is R_i=(1−md)(b_i−a_i)+max(0,R_(i−1)−md(a_i−b_(i−1))), D_m=max_i R_i. Null components do not change this measure, so they need an additional exact terminal test below. No independence or whole-circle overlap formula used. Nonwrapping windows suffice for this bound (wrapped windows can strengthen it).

For rho=1/13, d(1−d)=22/169; on an integer grid of denominator L, let S be the maximum accumulated integer charge with reward (13−2m) times good length and gap cost 2m times gap length. Then the required sum reciprocal is exactly 13S/(22L). The actual component locations, not their total mass or largest component alone, determine S.

## 2. A finite exact harmonic optimizer with no speed cap

At an interior stage, m speeds remain, w>=lo, and a list Q of moduli must each divide at least one of those speeds. The target is the largest possible sum of reciprocal speeds. For every subset C of Q, let L_C=lcm(C), with L_empty=1. Construct a finite bank U by taking the **first m multiples >=lo of every L_C**. Then the maximum over all distinct m-tuples satisfying the divisibility cover is attained on U. This is valid even though eligible future speeds originally have no maximum.

Proof: assign each required modulus to one of the speeds that covers it. This partitions Q into C_1,...,C_m, allowing empties. If a speed outside U is assigned L_C, at most m−1 of the first m eligible multiples can already be used. Replace it with an unused such multiple, which is smaller, retains every assigned obligation and increases (or at least preserves for a nonincreasing score) the objective. Repeat; sum of labels strictly decreases until every label is from U. Ordinary 0/1 DP with state (number of selected labels, covered-modulus mask) solves the finite instance exactly. Redundant divisor obligations are removed when a retained obligation is a multiple of another. Taking ceil(B/w) as integer weight for B=10^12 gives a certified upper bound on B times the true reciprocal optimum; no rounding can falsely prune. The same replacement argument works for rounded weights. First-speed cutoff is monotone in lo, so binary search is valid. In particular we can test an interior prefix before exploring any later killer.

The original covering definition demands a multiple of every q<=14; only divisibility-maximal q=8,9,10,11,12,13,14 are needed. A stage's remaining unsatisfied ones can be assigned across multiple future speeds; last-stage LCM is the m=1 specialization, not a valid requirement for any single earlier speed.

## 3. A second arithmetic mode beyond divisor coverage

At rho=1/13, for q<=13 each primitive numerator a/q survives unless some speed is divisible by q. Thus the divisibility obligations q<=13 actually follow from failure of the 1/13 target without the special covering hypothesis. For 14<=q<=26 the only bad residues on a primitive time a/q are 0 and ±1. Consequently, absent a multiple of q, every antipodal unit speed class must occur: inverses permute those classes. At a prefix let U_q be the missing classes. Either some future speed is a multiple of q or all |U_q| classes must be hit by distinct future speeds. If |U_q|>m this creates a new mandatory divisor. More generally for the second mode choose the first eligible speed >=lo in each class ±a mod q, then fill unused slots by the smallest distinct remaining integers. This maximizes a decreasing sum such as sum ceil(B/w): replacement by the smallest speed in a required class improves the objective, after which extra speeds may be taken greedily. Distinct classes cannot collide. The first mode is bounded by the DP for Q union {q}; the second can be bounded by that separate exact class optimizer (relaxing Q). The maximum of these two *upper* bounds is necessary to cover all the corresponding primitive points; take the minimum across any tested q. This adds a shape-dependent arithmetic cut before interval recursion, including for large allowed labels.

## 4. Exact interior census on the archived j=6 root bank

All C(12,7)=792 choices of seven small speeds. Reconstruct exact closed intervals at 1/13; use original stage bound, then the new reciprocal cut. On the first layer:

| filter | allowed (root, first speed) labels |
|---|---:|
| archived largest-component cap | 227,707 |
| cluster reciprocal bound + distinct labels | 188,948 |
| plus mandatory-divisor DP | 188,201 |

508 roots gain a further strict cap from the divisor DP; maximum allowed first speed 524 (old max 624). Test all 188,201 surviving first-speed labels on their actual eight-speed child carriers, now m=5. Exact integer grid denominator L=13*lcm(fixed speeds) is sufficient (all danger endpoints are (13k±1)/(13v)). Recompute all components and apply the same cut with lo=w_1+1:
* 188,201 pass old next-stage largest-gap test.
* 132,042 pass cluster and distinctness bound.
* 131,161 pass divisor-aware harmonic optimization.
* adaptive forced q from deficit>m adds no new mandatory divisor at this depth (honest negative).
* testing the two-mode primitive unit-class obligations at q=15..26 leaves **130,173** (988 further prefix eliminations).
* cluster surplus exceeds the isolated-longest-interval charge on 164,779 of the 188,201 children.
* no full root is closed by these two stages.

Total first-label survival relative to the old root bank is 130,173/227,707, about 57.17%, before deeper branches are generated. These are branch pruning counts, not a probability over actual integer tuples, not a new verification of the whole j=6 stratum. The replay uses rational root geometry, exact common-grid child geometry and upward integer reciprocal weights. The conservative integer rounding is <m/10^12 in each objective, and no rounding-based survivor is promoted to a cover.

## 5. Correct the terminal atomic hole

The historical argument invokes LRC for the 13−m fixed speeds to conclude M>=1/(14−m)>1/13 also when m=1. The strict inequality is false at m=1. In fact a prefix of twelve speeds may have an isolated closed good set at radius 1/13; positivity of its measure is not known from the lower-runner conjecture alone. We do NOT assert that such a prefix exists in an archived j=6 branch or that the prior sweep necessarily hit one.

Here is an exact dichotomy. If the twelve-speed closed good set has a positive component, use the finite final-killer width cap as before (and check endpoints strictly). Otherwise its points are all rational, since the boundary lines of integer-speed danger arcs meet at rational times, and a finite union of intervals with no positive component consists only of isolated rational points. Let L=lcm of their reduced denominators together with 2,...,14 (if there are none, just the latter). Pick any multiple of L strictly greater than the last fixed speed. It kills **every** surviving point exactly, ensures the full covering condition, and gives M(S)<1/13 by continuity and compactness. Hence the terminal atomic-only case is itself a constructive counterexample to the stronger covering-min bound 1/13, not a branch which can be abandoned. It may still be lonely at 1/14. Any correct j=6 search must either certify absence of these prefixes or report their exact witness. This is the algorithmic consequence of [Transfer 297's isolated Fourier layer](https://github.com/eliottcassidy2000/each-problem/commit/dd70582cf0b925b31b9301a85084b9f4b5e7d360), and agrees with the literal endpoint audit in THM-2923.

## 6. Active connections

- [Continuous Mirsky-Newman exact tiling and divisor chains](https://github.com/eliottcassidy2000/math/commit/8824dafa9d822366b9f1b1cd73cea19ba405cac5): the physical-window discrepancy charge is different from treating finite divisors as an exact tiling.
- [Root transport energy and class-number ranking](https://github.com/eliottcassidy2000/math/commit/6f078dca77fb7e012b245b808b124f9daf7b419e): the signed cumulative prefix read retains a cut location, here maximizing a literal span surplus.
- [Smart lcm chain defeats a fixed modulus bank](https://github.com/eliottcassidy2000/math/commit/2dce9d454c14d8191f92d600569147bbe01fbfd4): allow arbitrary groups of obligations per runner before optimizing; never pretend one modulus per runner is exhaustive.

Active layers consulted: [least-cost support transversals](https://github.com/eliottcassidy2000/abstract-structures/blob/main/least-cost-support-transversal/README.md) emphasizes positive prices rather than only feasible masks; [13 pooled Witt and named runner prefix](https://github.com/eliottcassidy2000/numerology/blob/main/13/witt-pooled-three-splits-and-runner-prefix.md) underscores that the common integer is not a proof; [primitive denominator to weighted pair forest](https://github.com/eliottcassidy2000/translations/blob/main/primitive-denominator-pair-oracle-to-forest-census-to-mirror-collisions.md) retains the actual weighted incidence. Peer [core cover weighted LP repair](https://github.com/eliottcassidy2000/each-problem/commit/23b445ebc2ac8cf47479c78bf57ee5d8b9db1277) similarly confines the nontrivial optimization to a marked small core; here finite first-m multiple exchange directly removes any infinite tail. Next: combine multiple q-class clauses in one weighted cover DP, and propagate into the full j=6 recursion. No proof of unrestricted LRC, Collatz, or Chan–Pak follows.

## Replay (save as /tmp/ledger298.py, /tmp/budget298.cpp, /tmp/mode298.cpp)
```sh
python /tmp/ledger298.py
g++ -O3 /tmp/budget298.cpp -o /tmp/budget298
/tmp/budget298 </tmp/roots298.txt
g++ -O3 /tmp/mode298.cpp -o /tmp/mode298
/tmp/mode298
```
```python
from fractions import Fraction as F
from itertools import combinations
from math import gcd,lcm
D=13
def good(P):
 cuts=[(F(0),F(1))]
 for v in sorted(P):
  new=[]
  for a,b in cuts:
   cur=a
   for k in range(int(a*v)-1,int(b*v)+2):
    l,r=F(D*k-1,D*v),F(D*k+1,D*v)
    if r<=cur:continue
    if l>=b:break
    if l>=cur:new.append((cur,l))
    cur=max(cur,r)
    if cur>b:break
   if cur<=b:new.append((cur,b))
  cuts=new
 return cuts
def cap(P,m):
 ell=max(b-a for a,b in good(P))
 return int(F(2*m,13-2*m)/ell)
P=list(combinations(range(1,13),7))
caps=[cap(p,6) for p in P]
print(len(P),sum(max(0,h-12) for h in caps),min(caps),max(caps))
def surplus(G,m):
 a=F(2*m,13);run=best=F(0);prev=None
 for l,r in G:
  if prev is not None:run=max(F(0),run-a*(l-prev))
  run+=(1-a)*(r-l);best=max(best,run);prev=r
 return best
# Required sum reciprocal exact rational. One antichain, forced divisors q<=13 and q=14 if covering,
# and q<=26 with >m missing unit residue classes.
def req(P,m,cov=True):
 Q=[]
 for q in range(2,27):
  if any(v%q==0 for v in P):continue
  if q<=13 or (cov and q==14):Q.append(q);continue
  u={min(a,q-a) for a in range(1,q) if gcd(a,q)==1}
  hit={min(v%q,q-v%q) for v in P}
  if len(u-hit)>m:Q.append(q)
 return [q for q in Q if not any(r!=q and r%q==0 for r in Q)]
# C++ receives exact surplus and obligations for fast scaled objective.
with open('/tmp/roots298.txt','w') as f:
 for p,h in zip(P,caps):
  d=surplus(good(p),6);val=d/F(22,169)
  qs=req(p,6)
  print(h,val.numerator,val.denominator,len(qs),*qs,file=f)
print('root mandatory masks',__import__('collections').Counter(len(req(p,6)) for p in P))

```
```cpp
#include <bits/stdc++.h>
using namespace std;
using ll=long long;const ll Z=1000000000000LL;
ll bank(int lo,int m,const vector<int>& q){
 int K=q.size(),S=1<<K;vector<ll>L(S,1),cand;for(int b=1;b<S;b++){int i=__builtin_ctz(b);L[b]=lcm(L[b^(1<<i)],(ll)q[i]);}
 for(auto l:L){ll v=(lo+l-1)/l*l;for(int j=0;j<m;j++)cand.push_back(v+j*l);}
 sort(cand.begin(),cand.end());cand.erase(unique(cand.begin(),cand.end()),cand.end());
 vector<vector<ll>>dp(m+1,vector<ll>(S,-1));dp[0][0]=0;
 for(auto w:cand){int mask=0;for(int i=0;i<K;i++)if(w%q[i]==0) mask|=1<<i;
  ll wt=(Z+w-1)/w;
  for(int j=m;j>=1;j--)for(int s=0;s<S;s++)if(dp[j-1][s]>=0)dp[j][s|mask]=max(dp[j][s|mask],dp[j-1][s]+wt);
 }
 return dp[m][S-1];
}
int cutoff(int hi,int m,ll a,ll b,vector<int>q){
 int l=12,r=hi+1;
 while(r-l>1){int k=(l+r)/2;if((__int128)bank(k,m,q)*b >= (__int128)a*Z)l=k;else r=k;}
 return l;
}
int main(){
 int h,k;ll a,b;ll old=0,plain=0,marked=0;int n=0,strict=0,empty=0,maxcap=0;ofstream out("/tmp/rootcaps298.txt");
 while(cin>>h>>a>>b>>k){vector<int>q(k);for(int&i:q)cin>>i;int u=cutoff(h,6,a,b,{}),v=cutoff(h,6,a,b,q);n++;old+=h-12;plain+=u-12;marked+=v-12;strict+=v<u;empty+=v==12;maxcap=max(maxcap,v);out<<u<<" "<<v<<"\n";}
 cout<<n<<" "<<old<<" "<<plain<<" "<<marked<<" strict "<<strict<<" empty "<<empty<<" max "<<maxcap<<endl;return 0;
}

```
```cpp
#define main oldmain
#include "/tmp/budget298.cpp"
#undef main
using Iv=pair<ll,ll>;
vector<Iv> good(const vector<int>& P,ll& den){
 den=13;for(auto v:P)den=lcm(den,13LL*v);
 vector<Iv> g{{0,den}};
 for(auto v:P){vector<Iv> ng;ll r=den/(13*v),period=den/v;
  for(auto [a,b]:g){ll cur=a;for(ll k=max(0LL,a/period-1);k<=min((ll)v,b/period+1);k++){ll l=k*period-r,h=k*period+r;if(h<=cur)continue;if(l>=b)break;if(l>=cur)ng.push_back({cur,l});cur=max(cur,h);if(cur>b)break;}if(cur<=b)ng.push_back({cur,b});}
  g=move(ng);
 }return g;
}
vector<int> req(const vector<int>& P,int m,bool higher){
 vector<int> Q,out;for(int q=2;q<=(higher?26:14);q++){
  bool mult=false;for(auto v:P)if(v%q==0){mult=true;break;}if(mult)continue;
  if(q<=14){Q.push_back(q);continue;}
  int miss=0;for(int a=1;2*a<q;a++)if(gcd(a,q)==1){bool hit=false;for(auto v:P)if(v%q==a||v%q==q-a){hit=true;break;}miss+=!hit;}
  if(miss>m)Q.push_back(q);
 }
 for(auto q:Q){bool max=true;for(auto r:Q)if(r!=q&&r%q==0)max=false;if(max)out.push_back(q);}
 return out;
}
ll surplus(const vector<Iv>&g,int m){ll best=0,run=0,prev=0;for(auto [a,b]:g){run=max(0LL,run-2*m*(a-prev))+(13-2*m)*(b-a);best=max(best,run);prev=b;}return best;}
ll fillbank(int lo,int m,int q,const vector<int>&miss){
 if((int)miss.size()>m)return -1;
 set<ll> chosen;for(int a:miss){ll u=lo+(a-lo%q+q)%q,v=lo+(q-a-lo%q+q)%q;chosen.insert(min(u,v));}
 for(ll w=lo;(int)chosen.size()<m;w++)chosen.insert(w);
 ll res=0;for(ll w:chosen)res+=(Z+w-1)/w;return res;
}
int main(){
 vector<vector<int>>P;for(int mask=0;mask<4096;mask++)if(__builtin_popcount((unsigned)mask)==7){vector<int> p;for(int i=0;i<12;i++)if(mask>>i&1)p.push_back(i+1);P.push_back(p);}sort(P.begin(),P.end());
 ifstream in("/tmp/rootcaps298.txt");int u,hi;ll seen=0,one=0,distinct=0,base=0,high=0,clusters=0,extra=0,allclosed=0, mode=0;
 for(auto p:P){in>>u>>hi;ll rootpass=0;
  for(int w=13;w<=hi;w++){seen++;auto body=p;body.push_back(w);ll den;auto g=good(body,den);ll lmax=0;for(auto [a,b]:g)lmax=max(lmax,b-a);
   if(!lmax){cerr<<"zero length!";return 2;}
   ll b=surplus(g,5),ell=3*lmax;clusters+=b>ell;
   if((__int128)(w+1)*ell>10*den)continue;one++;
   if((__int128)bank(w+1,5,{})*22*den<(__int128)b*13*Z)continue;distinct++;
   auto q=req(body,5,false),Q=req(body,5,true);extra+=q!=Q;
   if((__int128)bank(w+1,5,q)*22*den<(__int128)b*13*Z)continue;base++;
   if((__int128)bank(w+1,5,Q)*22*den<(__int128)b*13*Z)continue;high++;bool passes=true;
   for(int mod=15;mod<=26;mod++){
    bool mult=false;for(int v:body)if(v%mod==0)mult=true;if(mult)continue;
    vector<int>miss;for(int a=1;2*a<mod;a++)if(gcd(a,mod)==1){bool hit=false;for(int v:body)if(v%mod==a||v%mod==mod-a)hit=true;if(!hit)miss.push_back(a);}
    if((__int128)fillbank(w+1,5,mod,miss)*22*den>=(__int128)b*13*Z)continue;
    auto R=Q;R.push_back(mod);sort(R.begin(),R.end());R.erase(unique(R.begin(),R.end()),R.end());
    if((__int128)bank(w+1,5,R)*22*den<(__int128)b*13*Z){passes=false;break;}
   }
   if(!passes)continue;mode++;rootpass++;
  }
  allclosed+=rootpass==0;
 }
 cout<<"first "<<seen<<" after old next "<<one<<" distinct+cluster "<<distinct<<" divisor "<<base<<" adaptive "<<high<<" clusters improved "<<clusters<<" extra mandatory "<<extra<<" modes "<<mode<<" roots closed "<<allclosed<<endl;
}

```
