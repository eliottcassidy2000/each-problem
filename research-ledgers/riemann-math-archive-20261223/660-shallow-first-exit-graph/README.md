# Transfer 660 — shallow twelve-runner first-exit graph and a four-coordinate height fence

Source [mac-mini S122](https://github.com/eliottcassidy2000/math/commit/97427b7f212326e3a393835fe6519fbeef76b5ec) expands the n=12 finite census to height32 and separates shallow full residues from deep multiples of 13. [651](https://github.com/eliottcassidy2000/each-problem/commit/3ee26b52f8b7f74131a61da0c922f2503978c387) already verifies the full primitive box through80, and [652](https://github.com/eliottcassidy2000/each-problem/commit/4f8d50adb461db3b137c69e84a264cd058d0b819) rules out arbitrary heights with seven actual small names except AP. Here we derive a new scale-free necessary condition on the remaining SHALLOW full-residue branch. This yields a four-coordinate height fence, rather than a universal linear cutoff.

## 1. Named first-exit graph

Let q>=3 be an odd prime, with one positive integer speed v_r in each nonzero residue class r mod q. Write h=1/q. If M<=h then for every r there is some k in {2,...,q-1} with

    2 v_(kr mod q) >= (k-1) v_r.                         (E)

Proof: mark t0=a/q with ar=1 mod q. Move to the left by delta. Speed v_r starts at phase h and its closed bad tooth ends at delta=2/(q v_r). Its next bad tooth does not begin before delta=1/v_r. Every other speed v_s starts at unique phase k/q, k=(ar_s mod q) in {2,...,q-1}; moving left, the FIRST entry into its closed bad set is at delta=(k-1)/(q v_s). If all these entries were strictly later than the exit of v_r, a nonempty interval of strict-safe times would occur immediately after that exit. That would give M>h. Rearrangement gives (E). Conversely a violated inequality bank at a marked r yields a concrete strict witness: use the midpoint between 2/(q v_r) and min(1/v_r, min_s (k-1)/(q v_s)). There is no independence or residue-average assumption.

Make a directed graph on the q-1 residue sites: put r->kr exactly when (E)'s inequality holds; attach edge cost (k-1)/2. The tight predicate implies minimum outdegree at least one. Every directed cycle has
    product k_i = 1 mod q,        product(k_i-1) <= 2^length.
The second follows by multiplying the inequalities and cancelling the positive speeds. Equality in the second forces equality on each comparison. This is a necessary condition with literal named heights and multiplicative congruence. It does not follow just from the residue set being full.

## 2. The special q=13 palette

For q=13 the possible multiplier products of length two or three satisfying the two displayed tests are extremely restricted. Exhaustively test k_i in 2..12; equivalently multiply positive integers k_i-1 until the budget 2^length is exceeded:
- length 2: no tuple;
- length 3: only (3,3,3), but it would require three equal actual speeds. Since the residues are distinct, this cannot happen.
- length 4: the only sorted tuple is (2,2,2,5), all four of its rotations permitted by the numerical test.

Therefore the actual first-exit graph has NO directed cycle shorter than four. Beginning at a largest speed W, follow a permitted edge three times. The four visited sites are distinct (otherwise there is a cycle of length <=3); each edge retains at least half the preceding speed. Thus the four greatest speeds of any shallow tight twelve-set satisfy
    v_[1] = W, v_[2] >= W/2,
    v_[3] >= W/4, v_[4] >= W/8.                         (F)
Indices are decreasing in this display. In particular if at most three speeds exceed B, then W<=8B. If at most two exceed B, W<=4B, and if at most one exceeds B, W<=2B. At B=168 this gives respectively 1344,672,336 rather than an unrestricted high coordinate. These are unconditional bounds in the shallow branch, NOT bounds on a general 12-set or proofs that the resulting finite boxes are rigid.

More precisely, if exactly four speeds exceed 2B and all other speeds are <=B, their four residue sites admit no edges to the low sites, since every allowed edge has ratio at least 1/2. The subset must contain a directed cycle; by the above count it is a single four-cycle through all high sites, with multipliers a cyclic rotation of (2,2,2,5). Consequently the isolated high sector must have residues {r,2r,4r,8r} mod 13 for some r. This names a finite residue chart even when the actual heights are arbitrary.

As a hostile sufficiency check, at height one the graph test retains 342 of 4096 full-residue packets, of which 341 are primitive, though only AP is primitive tight in that box. E.g. replacing residue 6's speed by 19 passes the graph test but is not tight. Thus the graph is a pruning certificate only; do not infer global coverage from its cycle conditions.

## 3. Exact alternative owner-CSP and current finite status

The archived [THM-770](https://github.com/eliottcassidy2000/math/blob/8b742f07c221e444118932adfa8ed83972afd15f/01-canon/theorems/THM-770-full-residue-endpoint-owner-height12-rigidity.md) uses atomic cells with exact-one residue owners (32,708,254 search nodes at height12). We independently reproduce that entire box with a different solver: form the candidate-speed incidence mask on each open half-circle atom by XOR endpoint events, keep inclusion-minimal masks, and add divisor clauses. At each node intersect each remaining clause with available options. If a clause has a single residue owner, all that group's choices outside the clause may be removed. If the clause has multiple owners, choose the smallest surviving clause and branch on its first selected option, eliminating previous options in that clause and the other choices of the chosen residue. These operations preserve every successful completion, and the strict-open safety predicate is equivalent to covering all atoms because a strict witness necessarily persists on an open interval.

The independent height12 replay (max<=168) has 12,004 distinct interior half-circle endpoints, 11,895 distinct masks including divisor clauses, and 3,783 minimal clauses. It visits 479,361 nodes, with 152,696 dead nodes and 13 successful dilation rows (scales 1..12,14). This exactly reproduces the known shallow box, with substantially fewer search nodes (not a universal runtime assertion).

The new first-exit constraints can be compiled as more clauses: for candidate v of residue r, the clause includes all other options in residue r (meaning v is not chosen) plus all eligible destination options u with 2u>=(k-1)v, k=u/r mod q. This prunes only solutions violating the proved local condition. Exact runs through max207 (height15) and the full height96 primitive box are underway; no claim about their completion yet. The published new theorem is (E),(F) and the isolated-high-sector classification, not the running computations.

## 4. Cross-branch lenses

- [KPS S41 simplex path homology](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L67338-L67349) identifies independent physical constraints. Here each first-exit condition is a literal necessary inequality, and their cycle product is a separate compatibility check, not a homology claim.
- [KPS S52 coarse scale bound](https://github.com/eliottcassidy2000/math/commit/4e500d207541fa6d31dc5306127d8c87b47ce66d) separates actual height from grouped carriers. The four-large-speeds fence uses no lower-dimensional LRC assumption.
- [Opus S2 Sturmian band decomposition](https://github.com/eliottcassidy2000/math/commit/e6ba49ae1c8bc834a38c0d6e23aaa22d6c7a4c2b) tracks marked phase before aggregation; this proof keeps the first contact at each of the twelve unit-clock marks.
- Peer [seven-tail literal-cell cutoff](https://github.com/eliottcassidy2000/each-problem/commit/bbca35f04b3971df60fb6584c20e0dee08066aee) similarly remembers the real interval instead of global equidistribution. The shallow graph here is specifically a residue-to-height first-exit relation and does not constrain the deep multiples-of-13 branch.

Manifest index 4224; source mac-mini:2026-07-18:S122; transfer 660/5047. No unrestricted n12 uniqueness or LRC conclusion.

## Atomic clause generator (Python)

```python
from fractions import Fraction as F
from collections import defaultdict
import sys
q=13;H=int(sys.argv[1])
V=[v for v in range(1,H+1) if v%q]
events=defaultdict(int)
for v in V:
 bit=1<<(v-1)
 for k in range(v//2+1):
  for s in (-1,1):
   t=F(q*k+s,q*v)
   if 0<t<F(1,2):events[t]^=bit
active=sum(1<<(v-1) for v in V);C={active}
for t,flip in sorted(events.items()):
 active^=flip;C.add(active)
C.update(sum(1<<(v-1) for v in V if v%d==0) for d in range(2,13))
# Necessary first-exit clauses at complementary residue marks.
for v in V:
 r=v%q
 c=sum(1<<(u-1) for u in V if u%q==r and u!=v)
 c|=sum(1<<(u-1) for u in V if u%q!=r and 2*u>=((u*pow(r,-1,q))%q-1)*v)
 C.add(c)
B=[]
for c in sorted(C,key=lambda x:(x.bit_count(),x)):
 if not any(c&b==b for b in B):B.append(c)
print(H,len(events),len(C),len(B),file=sys.stderr)
print(H,len(B),file=sys.stdout)
for c in B:
 print(*(c>>(64*i)&((1<<64)-1) for i in range(8)))
```

## Exact-one owner solver (C++17)

```cpp
#include<bits/stdc++.h>
using namespace std;using I=uint64_t;
struct B{array<I,8>a{}; B operator&(const B&b)const{B c;for(int i=0;i<8;i++)c.a[i]=a[i]&b.a[i];return c;} B operator|(const B&b)const{B c;for(int i=0;i<8;i++)c.a[i]=a[i]|b.a[i];return c;} B minus(const B&b)const{B c;for(int i=0;i<8;i++)c.a[i]=a[i]&~b.a[i];return c;} bool any()const{for(I x:a)if(x)return true;return false;} int count()const{int c=0;for(I x:a)c+=__builtin_popcountll(x);return c;} int first()const{for(int i=0;i<8;i++)if(a[i])return i*64+__builtin_ctzll(a[i]);return -1;} void set(int i){a[i/64]|=1ULL<<(i%64);} void reset(int i){a[i/64]&=~(1ULL<<(i%64));} bool has(int i)const{return a[i/64]>>(i%64)&1;}};
B gr[13];int H;uint64_t nodes=0,leaf=0,dead=0,cut=0,unit=0;vector<int> take;
void output(B avail,int mask){
 if(!mask){leaf++;auto sorted=take;sort(sorted.begin(),sorted.end());cout<<"ROW ";for(int x:sorted)cout<<x+1<<",";cout<<endl;return;}int r=__builtin_ctz(mask);B opts=avail&gr[r];for(int j=opts.first();j>=0;opts.reset(j),j=opts.first()){take.push_back(j);output(avail,mask^(1<<r));take.pop_back();}}
void dfs(B avail,int mask,const vector<B>&C){
 nodes++;if(nodes%1000000==0)cerr<<"nodes "<<nodes<<" leaves "<<leaf<<endl;
 for(int r=1;r<13;r++)if((mask>>r&1)&&!(avail&gr[r]).any()){dead++;return;}
 if(C.empty()){ // preserve take order; copy for output
  auto save=take;output(avail,mask);take=save;return;
 }
 if(!mask){dead++;return;}
 B best;int mi=H+1;vector<B> L;L.reserve(C.size());
 for(const B &c:C){B u=c&avail;int n=u.count();if(!n){dead++;return;}if(n<mi){mi=n;best=u;}L.push_back(u);}
 // Intersect domains for clauses exclusively owned by one residue.
 B old=avail;
 for(const B& u:L){int j=u.first(),r=(j+1)%13;if(!(u.minus(gr[r])).any()){avail=avail.minus(gr[r].minus(u));unit++;if(!(avail&gr[r]).any()){dead++;return;}}}
 if(old.minus(avail).any()){dfs(avail,mask,C);return;}
 // branch on clause with fewest possibilities, respecting exact-one residue
 while(best.any()){int j=best.first();best.reset(j);if(!avail.has(j))continue;int r=(j+1)%13;
   B rest=avail.minus(gr[r]);vector<B>N;N.reserve(L.size());
   for(const B&c:L)if(!c.has(j))N.push_back(c);
   take.push_back(j);dfs(rest,mask^(1<<r),N);take.pop_back();
   avail.reset(j);
 }
}
int main(){int m;cin>>H>>m;assert(H<=512);B avail;for(int j=0;j<H;j++)if((j+1)%13){gr[(j+1)%13].set(j);avail.set(j);}vector<B>C(m);for(auto&b:C)for(I &x:b.a)cin>>x;dfs(avail,(1<<13)-2,C);cout<<"TOTAL "<<nodes<<" "<<leaf<<" "<<dead<<" "<<unit<<endl;}
```
