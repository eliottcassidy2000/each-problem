# Transfer 701 — a cubic deletion-size certificate for every punctured integer interval

Source: [death-star S59i, HYP-7940→7950](https://github.com/eliottcassidy2000/math/commit/dd765c3103544f328a7050dfab54b63f01058f9c), then [renumbered HYP-7970](https://github.com/eliottcassidy2000/math/commit/4ce0d2d3defd63d417ac31051136f1542b9203fb), and its [actual completed proof](https://github.com/eliottcassidy2000/math/commit/bfa7a6fb12030c24f957f5f8e3185dcc94abed38): the LRCEChannelCert Lean module uses full pair-sum grids, with a zero-axiom 3/23 checker. The old monolithic 31-speed checker ran into a memory ceiling. Here we derive a different, exact compressed certificate **for arbitrary deletion sets in [1,N]**, whose number of marked probes is O(d³), d = number of omitted speeds, rather than depending on the integer interval height. It extends [699 lower-hole chains](https://github.com/eliottcassidy2000/each-problem/commit/37037ab3f5c0db06e7e3a8bee44935c64b64b09e) and [700 one-upper-hole chart](https://github.com/eliottcassidy2000/each-problem/commit/da2d52cbd25414ba0bf8e6e90c13c62b6e4da793) to any number of upper and lower omissions, by pricing the FIRST fold or paired owner instead of an arbitrary wrapped trajectory. We do not claim a new Lean formalization here.

## 1. Definitions and theorem

Let N>=2, nonempty D⊂[1,N] with V=[1,N] without D nonempty. Put d=|D|, E={j∈D:2j>N}, e=|E|. For each i∈D let H_i be the length of its initial deletion chain i,2i,...,H_i i. Let u_i be the smallest positive integer with gcd(N+u_i,i)=1. The bank below gives the exact Lonely Runner maximum M(V), and lists every maximizing time via inverse marks or full small-modulus unit orbits.

**Small modulus bank:** for each U∈E and integer 1<=k<=2e, use q=U/k if integral, q>=2, floor(N/q)=k, and all q,2q,...,kq belong to D. At each such q test p=1 and the inverses of every unit label i∈D. Include their reflected partners if recovering the full deck.

**Straight chain bank:** for each i∈D define
```
h*=min(H_i,floor((N−u_i)/i)).
```
If h*>=1, test q=N+h*i+u_i, with p=i^{-1} mod q.

**First-event bank:** for each i∈D, 1<=r<=min(d,H_i+1), and j∈D, set
```
q=r i+j.
```
Test when N<q<=2N and gcd(i,q)=1, again pi≡1 mod q. Negative reflection need not be tested for scalar maximum.

All these are literal times, so take the highest clearance. They are complete. Upper bounds on the candidate count are one chain per i, at most 2e² possible small q with <=d+1 probes each, and at most d³ first-event triples. Thus O(d³) candidate pairs, plus the cost of finding the least coprime u_i (we do not claim that naive gcd-increment searches are independent of N). Repeated candidates can of course be merged.

## 2. Why this suffices: the first event charges exactly one equation

Every maximum has reduced time p/q with q<=2N (envelope intersection of opposite slopes, or a cusp of a triangular wave). Every nonempty genuine deletion increases the original AP optimum 1/(N+1): if an upper hole U exists, time 1/U gives at least 1/U; if all holes are lower use 699. For N=2 both singleton cases directly agree.

For q<=N, positive clearance requires every multiple of q to be deleted. Let U=kq be the largest multiple, necessarily in E. Since floor(N/(2q))=floor(k/2), exactly ceil(k/2) multiples lie in the upper half, so k<=2e. At such a q, if rank one is retained then the clearance is 1/q, which p=1 meets or exceeds. If rank one is absent the smaller representative of ±p^{-1} mod q is in D, so the inverse bank is complete. If global M=1/q at a viable small q, ALL reduced p/q attain it because no zero rank remains and no time can exceed M. Otherwise all its maximizing times are listed in the inverse bank.

For N<q<=2N, any global maximum must clear rank one (otherwise ≤1/(N+1)). Choose the smaller owner i=min(p^{-1} mod q, −p^{-1} mod q)∈D and reflect to take pi≡1. Let h be the length of the initial missing residue-rank prefix. Necessarily h<=d: each missing rank has at least one deleted owner (smaller residue <=q/2<=N), and those owners are disjoint between ranks. The value is (h+1)/q.

Call a missing rank straight and unpaired when its literal positive multiple r i is <q/2 and its other owner q−r i lies outside [1,N]. Suppose the first r−1 missing ranks are straight and unpaired. Then i,2i,...,(r−1)i∈D. At the first deviation within the missing prefix, there are only two possibilities:

- **Fold:** r i>q/2. Since the previous multiple and i are each <=q/2, r i<=q. Equality r i=q is impossible (i unit and r<=d<N<q), so the smaller owner is j=q−r i, necessarily in D.
- **Paired:** r i<q/2 and its other owner j=q−r i<=N is also deleted.

A missing self-antipodal rank q/2 cannot lie in the initial missing prefix: that would erase every positive rank, and no retained speed hits zero since q>N. Thus these two cases are exhaustive. They give the identical equation
```
q=r i+j,     i,j∈D,     r<=min(d,H_i+1).
```
The first-event bank includes that q with the actual inverse i. There is no need to understand or bound the later sequence of wraps at all. This is the central compression beyond the one-upper result.

If no event occurs anywhere in the initial missing prefix, all h multiples of i belong to D with q>N+hi. The least eligible coprime modulus is Q(h)=N+hi+u_i. Necessarily h<=h* above. For any such h, the time inverse to i at Q(h) has its first h ranks absent: hi<=N<Q(h), and Q(h)>N+hi>=2hi, with other owners outside [1,N]. Its clearance is at least (h+1)/Q(h), not less than the original. The ratio (h+1)/(N+hi+u_i) is strictly increasing in h because N+u_i>i. Thus the single maximal h* suffices. For a time to be globally maximizing in this straight case, equality requires h=h* and q=Q(h*). This proves not just a lower bound but the completeness of the exact maximum and its deck.

## 3. Checking clearance with no scan of the retained interval

For any candidate reduced p/q, verify zero rank by checking q,2q,...<=N in D. If any is retained, clearance zero. Otherwise for r=1,2,... inspect the two residue progressions
```
v≡±r p^{-1} mod q, 1<=v<=N.
```
Stop at the first retained v; the height is r/q. The checks at missing ranks are all on distinct deleted sites, since every v has a unique residue magnitude. Include zero-rank checks, and there are at most **d+1 membership probes per candidate**, even when N is enormous. At self-antipodal residues the duplicate progression is simply omitted. No hidden scan of N or of all residue ranks is required. This is a compact arithmetic certificate for an exact maximum: verify the bank generators, the first retained owner for each candidate, and the maximizing witness. A naive full pair-sum grid does not exploit that the input is almost an AP. The source's formal Pinch-chain soundness suggests how to port this sparse bank, but we don't claim that port has been made.

An all-retained AP D empty uses its known formula and does not need this bank. General arbitrary positive integer sets CAN be written as punctured intervals, but then d may be large; this is not a polynomial-in-number-of-runners algorithm at arbitrary heights, nor does it prove the LRC lower bound.

## 4. Exact arbitrarily tall examples

The following examples are ENTIRE finite integer intervals with specified omissions. The compact algorithm never enumerates the retained interval:

- N=1,000,000,000,039, D={1,2,4,1,000,000,000,038,1,000,000,000,039}. 28 marked probes give M=3/1,000,000,000,040, with maximizing reflected times ±1/1,000,000,000,040.
- N=1,000,000,000,000,037, D={3,6,9,12,1,000,000,000,000,035,1,000,000,000,000,036,1,000,000,000,000,037}. 74 marked probes give M=5/1,000,000,000,000,048, with numerator 333,333,333,333,349 and its reflection 666,666,666,666,699.

The second example has denominator beyond the quadrillion, yet the certificate is 74 probes with at most eight membership tests each. Both are exact proofs by the classified bank, rather than extrapolations from tiny cases.

## 5. Connections and scope

- [Opus S363 dilation invariance](https://github.com/eliottcassidy2000/math/commit/3da711d23e2c45df51bdeee6e5fdce4b162a0e41) refutes any absolute minimum-speed cutoff for the old moment relaxation. Here the budget is the number of physical DELETIONS rather than the absolute carrier height; the distinction is indispensable.
- [KPS S20ch H-convexity and creative metagraph metrics](https://github.com/eliottcassidy2000/math/commit/987e006cff0165dd193b4fab2ebfe5bea1f9d183) shows a scalar statistic can forget which paths connect the boards. This bank uses the first named fold or paired owner, not the total deleted count alone; the latter controls complexity but cannot recover the optimum.
- [Opus S431 weighted carry height](https://github.com/eliottcassidy2000/math/commit/ec6bbbd3c8dd3e47773db1f833143740077a518e) keeps representation and coefficient value separate. The congruence q=r i+j here is the literal first carry/paired event; recording only the final missing-rank count would lose the equation that cuts the search.
- [Gauss tight-grid distinction](https://github.com/eliottcassidy2000/each-problem/commit/2cbc6f191659428af1943650ce9f56618647b4d6) separates safe grid times from a phase code and Lebesgue measure. Our complete marked-deck rule likewise distinguishes a small modulus's entire unit orbit from isolated marked inverse times.

The supporting searches for owner certificate (abstract-structures), missing rank (numerology) and first reflection (translations) gave no indexed matches. Actual archive/peer sources were consulted. The one-upper three-rank wrap cap is still sharper than this generic O(d³) bank; the general question of a wrap-length bound purely in terms of number of upper omissions is separate. But the exact evaluator no longer waits for that bound.

## 6. Exact replay

All 32,738 nonempty proper deletion subsets for N=2..14: 6,927,230 reduced-grid evaluations versus 2,145,371 bank probes, 7,153,941 membership checks, all 80,921 maximizing marks match. An additional 2,000 random deletion sets (N=15..60, up to 12 holes) agree on all 9,018 maximizing marks: 3,848,984 brute rational evaluations versus 168,826 bank probes and 457,260 membership checks. Independent Python large-height examples above run in under a tenth of a second in this environment.

```cpp
#include <bits/stdc++.h>
using namespace std;using ll=long long;
int norm(ll x,int q){int r=x%q;return min(r,q-r);}
struct F{ll a,b;};bool lt(F a,F b){return a.a*b.b<b.a*a.b;}bool eq(F a,F b){return a.a*b.b==b.a*a.b;}
struct Stats{ll cases=0,grid=0,bank=0,marks=0,checks=0,maxbank=0;};
void run(int N,const vector<int>& D,Stats &s){
 vector<bool> del(N+1);for(auto d:D)del[d]=true;
 if(D.empty()||D.size()==N)return;
 int d=D.size(),e=count_if(D.begin(),D.end(),[&](int a){return 2*a>N;});
 set<pair<int,int>> P;set<int> small;
 auto push=[&](int i,int q){if(q<=N||q>2*N||gcd(i,q)>1)return;int p=1;while((ll)i*p%q!=1)p++;P.insert({p,q});P.insert({q-p,q});};
 for(int U:D)if(2*U>N)for(int k=1;k<=2*e;k++)if(U%k==0){int q=U/k;if(q<2||N/q!=k)continue;
 bool ok=true;for(int j=q;j<=N;j+=q)if(!del[j]){ok=false;break;}
 if(!ok)continue;
 small.insert(q);P.insert({1,q});
 for(int i:D)if(gcd(i,q)==1){int p=1;while((ll)i*p%q!=1)p++;P.insert({p,q});P.insert({q-p,q});}
 }
 for(int i:D){
  int H=1;while((H+1)*i<=N&&del[(H+1)*i])H++;
  int u=1;while(gcd(N+u,i)>1)u++;
  int h=min(H,(N-u)/i);if(h>=1)push(i,N+h*i+u);
  for(int r=1;r<=min(d,H+1);r++)for(int j:D)push(i,r*i+j);
 }
 auto rank=[&](int p,int q){int inv=1;while((ll)inv*p%q!=1)inv++;
  for(int v=q;v<=N;v+=q){s.checks++;if(!del[v])return 0;}
  for(int r=1;r<=q/2;r++){
   int a=(ll)r*inv%q,b=q-a;
   for(int v=a;v<=N;v+=q){s.checks++;if(!del[v])return r;}
   if(a!=b)for(int v=b;v<=N;v+=q){s.checks++;if(!del[v])return r;}
  }assert(false);return 0;
 };
 F want{0,1},best{0,1};set<pair<int,int>> seen,all;
 for(auto[p,q]:P){F f{rank(p,q),q};if(lt(want,f)){want=f;seen.clear();}if(eq(want,f))seen.insert({p,q});s.bank++;}
 assert(want.a>0);
 for(int q:small)if(eq(want,{1,q}))for(int p=1;p<q;p++)if(gcd(p,q)==1)seen.insert({p,q});
 for(int q=2;q<=2*N;q++)for(int p=1;p<q;p++)if(gcd(p,q)==1){
  int a=q;for(int v=1;v<=N;v++)if(!del[v]){a=min(a,norm((ll)p*v,q));if((ll)a*best.b<best.a*q)break;}
  F f{a,q};if(lt(best,f)){best=f;all.clear();}if(eq(best,f))all.insert({p,q});s.grid++;
 }
 if(!eq(want,best)||seen!=all){cerr<<"FAIL N="<<N<<" D=";for(int i:D)cerr<<i<<",";cerr<<" got "<<want.a<<"/"<<want.b<<" exact "<<best.a<<"/"<<best.b<<" size "<<seen.size()<<","<<all.size()<<"\n";abort();}
 s.cases++;s.marks+=all.size();s.maxbank=max(s.maxbank,(ll)P.size());
}
int main(){Stats s;
 for(int N=2;N<=14;N++)for(int mask=1;mask<(1<<N)-1;mask++){vector<int>D;for(int i=1;i<=N;i++)if(mask>>(i-1)&1)D.push_back(i);run(N,D,s);}
 cout<<"all subsets cases "<<s.cases<<" grids "<<s.grid<<" bank "<<s.bank<<" owner checks "<<s.checks<<" maxbank "<<s.maxbank<<" maxima "<<s.marks<<"\n";
 s=Stats{};mt19937 rng(701);
 for(int z=0;z<2000;z++){int N=15+rng()%46,d=1+rng()%min(12,N-1);vector<int>D(N);iota(D.begin(),D.end(),1);shuffle(D.begin(),D.end(),rng);D.resize(d);sort(D.begin(),D.end());run(N,D,s);}
 cout<<"random cases "<<s.cases<<" grids "<<s.grid<<" bank "<<s.bank<<" owner checks "<<s.checks<<" maxbank "<<s.maxbank<<" maxima "<<s.marks<<"\n";
}
```

Large-height certificate evaluator:

```python
from math import gcd
from fractions import Fraction as F
def solve(N,D):
 D=set(D);d=len(D);E={x for x in D if 2*x>N};P=set();small=set()
 def test(i,q):
  if N<q<=2*N and gcd(i,q)==1:
   a=pow(i,-1,q);P.update(((a,q),(q-a,q)))
 for U in E:
  for k in range(1,2*len(E)+1):
   if U%k:continue
   q=U//k
   if q<2 or N//q!=k or any(j not in D for j in range(q,N+1,q)):continue
   small.add(q);P.add((1,q))
   for i in D:
    if gcd(i,q)==1:
     a=pow(i,-1,q);P.update(((a,q),(q-a,q)))
 for i in D:
  H=1
  while (H+1)*i in D:H+=1
  u=1
  while gcd(N+u,i)>1:u+=1
  h=min(H,(N-u)//i)
  if h>=1:test(i,N+h*i+u)
  for r in range(1,min(d,H+1)+1):
   for j in D:test(i,r*i+j)
 def rank(a,q):
  inv=pow(a,-1,q)
  if any(j not in D for j in range(q,N+1,q)):return 0
  for r in range(1,q//2+1):
   z=r*inv%q
   if any(v not in D for x in {z,q-z} for v in range(x,N+1,q)):return r
  raise AssertionError
 M=max(F(rank(a,q),q) for a,q in P)
 A=sorted((a,q) for a,q in P if F(rank(a,q),q)==M)
 print(N,sorted(D),'bank',len(P),'M',M,'witnesses',A)
 if any(M==F(1,q) for q in small):print('small modulus complete unit bank also present')
solve(10**12+39,[1,2,4,10**12+38,10**12+39])
solve(10**15+37,[3,6,9,12,10**15+35,10**15+36,10**15+37])
```
