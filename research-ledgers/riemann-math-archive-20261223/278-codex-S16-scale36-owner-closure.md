# Rotation 278/5047 — codex S16: primitive AP-centred H6 common scale 36 is empty

**New finite-exact face closure.** [HYP-6820 at pinned current audit](https://github.com/eliottcassidy2000/math/blob/291ddc5e10465e4e94e305387b2217dbf085f901/05-knowledge/hypotheses/HYP-6820-q25-and-n12-uniformity-audit.md) closes the preceding scales through 35 and identifies 36 as the next untreated composite scale. This advances that frontier, using a literal owner-local test rather than metric recursion or a height cut. Chronological source: [codex S16, historical log](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L8694-L8813), whose scale-three computation was improved in [transfer 277](https://github.com/eliottcassidy2000/each-problem/commit/12d04982ea032399e2584159234c83798181e8af). The key preceding proofs are [THM-860 hereditary ramification](https://github.com/eliottcassidy2000/math/blob/291ddc5e10465e4e94e305387b2217dbf085f901/01-canon/theorems/THM-860-primitive-hamming-six-finite-ramification-reduction.md), [THM-1249 scale 35](https://github.com/eliottcassidy2000/math/blob/291ddc5e10465e4e94e305387b2217dbf085f901/01-canon/theorems/THM-1249-scale-thirty-five-hamming-six-five-fibre-obstruction.md).

## Theorem

Let R be any six-element subset of [12], P=[12] minus R, and A=36P union {w_a:a in R}, with each w_a positive, w_a≡36a (mod13), w_a≠36a. If A is primitive, then M(A)>1/13. Consequently no primitive proper AP-centred H6 packet at c=36 has M<=1/13. This is exactly the common-scale-36 face of the sporadic twelve-speed branch. No claim for H5, non-AP-centred or deeper packets, or unrestricted LRC.

Suppose contrary that M(A)<=1/13. Set D_a=36/gcd(36,w_a), u_a=w_a/(36/D_a). THM-860(A) gives the necessary hereditary lcm condition: each of the five-order subwords has lcm 36. The allowed orders are 1,2,3,4,6,9,12,18,36. Since 36=2²3², that means at least two of the six coordinates carry 4 and at least two carry 9. For each prime exponent independently there are 3^6-2^6-6*2^5=473 exponent words, so 473²=223,729 order words. Across the 924 named supports there are 206,725,596 support/order rows. Weighted by Euler phi on each order, the hereditary unit count is 924*(4^6-2^6-6*2*2^5)*(9^6-3^6-6*6*3^5)=1,759,411,196,928. We never enumerate that unit Cartesian product globally.

### Exact one-sided owner mask, direct necessary proof

At owner b in R, consider t_j=(b^{-1} mod13+13j)/(13*36), j=0,...,35. For a retained label a in P, the fractional part of 36 a t_j is a b^{-1}/13 mod1. It is nonzero and cannot be +1/13 since b is missing. If it is -1/13, moving slightly **left** moves it out of the danger interval, since speed positive. Thus every retained speed is strictly safe in a sufficiently short left germ at each t_j. Because the packet allegedly covers the circle at danger threshold <=1/13, at least one replacement must cover an entire left neighborhood near each t_j (if none has the left-germ inequality, a sufficiently short common left interval is safe). For replacement a of order D and normalized unit u, reduce B=u_a mod13D, so B≡Da (mod13), gcd(B,D)=1. Its left-germ mask is exactly

    M(a,D,u;b)={j mod36 : (B*(b^{-1}+13j) mod 13D) <= D
                            OR (B*(b^{-1}+13j) mod 13D)>12D}.

This is the integer representative version of the signed interval (-D,D]. The asymmetry of equality at the two ends is crucial. A hypothetical packet therefore requires the union of the six masks to equal all 36 sites for EVERY b in R, using one shared unit per label. We use only a necessary relaxation, allowing the units to be selected independently at each owner. If even one owner's exact independent unit bank cannot cover, the original packet cannot cover. The congruence lift height never appears.

### Exact normalization

For an owner b choose alpha≡b mod13 and alpha≡1 mod36 by CRT. It is a unit modulo 468. Multiplying the time numerator b^{-1}+13j by alpha sends it to 1+13j' modulo468 by a permutation of the 36 coordinates. Simultaneously transform B to B alpha^{-1} modulo13D; the CRT residue becomes D a/b mod13 and the residue modulo D is unchanged. Hence the literal banks at owner b are isomorphic by one common coordinate permutation to the banks at owner 1 with ratios a/b. This is a proof-state quotient for THIS finite owner test, not a quotient of continuous metric states. Independently checked all 12*12*9=1296 literal provider/owner/order banks bit-for-bit after transport.

### Complete exact census

The number of owners whose sum of mask cardinalities is at least 36 (necessary before testing intersections) has the following histogram. Each order's mask cardinality is independent of its unit; this was checked on the full literal bank.

| owners satisfying scalar bound | labelled support/order rows |
|---:|---:|
|0|2,400,018|
|1|49,776,708|
|2|77,652,252|
|3|56,649,096|
|4|17,848,230|
|5|2,316,960|
|6|82,332|
|Total|206,725,596|

The 82,332 survivors occur on 860 supports. For each one, test all six exact owner-local choices, retaining only maximal masks (within one label a dominated mask can be replaced by its superset). The solver state is remaining labels and uncovered physical sites. If some uncovered point is not in any remaining bank, reject. Also reject if the sum of the maximal possible uncovered-site contributions, one per remaining label, is less than the uncovered count. Otherwise pick an uncovered point having fewest covering label/mask options and branch on all such options. Correctness by induction on number of remaining labels: any successful cover uses at least one option for that point. No probabilistic or numerical approximations.

| owners admitting exact cover separately | scalar surviving rows |
|---:|---:|
|0|80,544|
|1|1,548|
|2|240|
|3 through 6|0|

Every scalar survivor fails at least FOUR owners. Therefore no hypothetical primitive tight or counterexample packet satisfies all six owner obligations. **Scale 36 is closed.**

Three computations agree:
1. C++20 scalar and exact search, normalized cache: 493,992 owner queries, 452,826 cache hits, 41,166 distinct normalized banks, 57,504 memoized branching states.
2. Independent Python/NumPy literal scalar and owner search, WITHOUT normalized owner caching. Direct lcm validation of all 9^6 possible order words against exponent-carrier criterion; direct literal masks on all a,b,D. Same 82,332 rows and every histogram; 1,154,743 local visited states.
3. Separate C++ exact meet-in-middle: union all possibilities on three providers, independently union the other three, deduplicate, then test whether a pair covers all sites. Confirmed full owner histogram using Python's surviving rows, 1,296 literal permutation tests, same 41,166 distinct normalized banks. This does not depend on the search's branching or capacity pruning.

Exact SHA-256 of sources and Python row bank:
- primary C++ 528a0228765106640c297313997c82da0a006df7e191cf7e3cf215c673a27c0e
- literal Python 678f63b19384861432d9c1736723fbc7ea718ddb477b527d6dd17a45591aff1d
- independent C++ referee 65e5fcb5dff734376ce3ff620f16556da89b5aec4209907c84040d24d1472e46
- TSV scalar survivor rows db1f05e5617ed2ae79973b6a762aabc9c266db9ce840c0e674633029bf94a615

## Replays

Primary C++ (run using g++ -O3 -std=c++20):
```cpp
#include <bits/stdc++.h>
using namespace std;using U=uint64_t;
const int c=36; const U F=(1ull<<36)-1;
int D[9]={1,2,3,4,6,9,12,18,36},inv[13],cap[13][9];
vector<U> bank[13][9]; vector<array<int,6>> W;
unordered_map<U,bool> live;
long long states=0,ownerqueries=0,cachehits=0;
struct Search {
 vector<U> B[6]; U unions[6],u[64];unordered_map<U,bool> mem;
 bool go(int m,U T) {
  if(!T)return true;
  if(T&~u[m])return false;
  U key=(T<<6)|m;auto it=mem.find(key);if(it!=mem.end())return it->second;
  int sum=0;for(int i=0;i<6;++i)if(m>>i&1){int mx=0;for(U x:B[i])mx=max(mx,__builtin_popcountll(x&T));sum+=mx;}
  if(sum<__builtin_popcountll(T))return mem[key]=false;
  vector<pair<int,U>> best;
  for(U y=T;y;y&=y-1) {
   U b=y&-y;vector<pair<int,U>> v;
   for(int i=0;i<6;++i)if(m>>i&1)for(U x:B[i])if(x&b)v.emplace_back(i,x&T);
   if(best.empty()||v.size()<best.size())best=move(v);
   if(best.size()==1)break;
  }
  sort(best.begin(),best.end(),[](auto x,auto y){return __builtin_popcountll(x.second)>__builtin_popcountll(y.second);});
  for(auto [i,x]:best)if(go(m^(1<<i),T&~x))return mem[key]=true;
  return mem[key]=false;
 }
 bool run(array<pair<int,int>,6> A){
  for(int i=0;i<6;i++){
   auto [r,d]=A[i];auto V=bank[r][d];for(U m:V){
    bool dominated=false;for(U n:V)if(m!=n&&(m&n)==m){dominated=true;break;}
    if(!dominated)B[i].push_back(m);
   }
   unions[i]=0;for(U x:B[i])unions[i]|=x;
  }
  u[0]=0;for(int m=1;m<64;m++)u[m]=u[m&(m-1)]|unions[__builtin_ctz(m)];
  bool ans=go(63,F);states+=mem.size();return ans;
 }
};
bool owner(const array<int,6>& R,const array<int,6>& w,int b){
 array<pair<int,int>,6>A;for(int i=0;i<6;i++)A[i]={R[i]*inv[b]%13,w[i]};sort(A.begin(),A.end());
 U key=0;for(auto [r,d]:A)key=key*128+(r-1)*9+d; ++ownerqueries;
 auto it=live.find(key);if(it!=live.end()){cachehits++;return it->second;}
 Search s;return live[key]=s.run(A);
}
int main(){
 for(int b=1;b<13;b++)for(int a=1;a<13;a++)if(a*b%13==1)inv[b]=a;
 for(int r=1;r<13;r++)for(int i=0;i<9;i++){
  int d=D[i],n=13*d;
  for(int z=d*r%13;z<n;z+=13)if(gcd(z,d)==1){
   U m=0;for(int t=0;t<c;t++){int a=z*(1+13*t)%n;if(a<=d||a>12*d)m|=1ull<<t;}
   bank[r][i].push_back(m);
  }
  sort(bank[r][i].begin(),bank[r][i].end());bank[r][i].erase(unique(bank[r][i].begin(),bank[r][i].end()),bank[r][i].end());
  cap[r][i]=__builtin_popcountll(bank[r][i][0]);for(U m:bank[r][i])assert(__builtin_popcountll(m)==cap[r][i]);
 }
 for(int x=0;x<531441;x++){int z=x;array<int,6>w;int n4=0,n9=0;
  for(int i=0;i<6;i++){w[i]=z%9;z/=9;n4+=(D[w[i]]%4==0);n9+=(D[w[i]]%9==0);}
  if(n4>=2&&n9>=2)W.push_back(w);
 }
 cout<<"WORDS "<<W.size()<<endl;
 long long H[7]={0},J[7]={0},total=0;int supports=0,idx=0;long long survivors=0;
 for(int a=1;a<=7;a++)for(int b=a+1;b<=8;b++)for(int d=b+1;d<=9;d++)for(int e=d+1;e<=10;e++)for(int f=e+1;f<=11;f++)for(int g=f+1;g<=12;g++){
  array<int,6> R={a,b,d,e,f,g};int rr[6][6];for(int j=0;j<6;j++)for(int i=0;i<6;i++)rr[j][i]=R[i]*inv[R[j]]%13;
  bool has=false;
  for(auto w:W){int n=0;
   for(int j=0;j<6;j++){int s=0;for(int i=0;i<6;i++)s+=cap[rr[j][i]][w[i]];n+=s>=36;}
   H[n]++;
   if(n!=6)continue;total++;has=true;
   n=0;for(int j=0;j<6;j++)n+=owner(R,w,R[j]);J[n]++;
   if(n==6){survivors++;if(survivors<=10){cout<<"SURV";for(int i=0;i<6;i++)cout<<" "<<R[i]<<":"<<D[w[i]];cout<<endl;}}
  }
  supports+=has;idx++;
  if(idx%100==0)cout<<"progress "<<idx<<" scalar "<<total<<" survivors "<<survivors<<" cache "<<live.size()<<" states "<<states<<endl;
 }
 cout<<"scalar hist";for(int i=0;i<7;i++)cout<<" "<<H[i];cout<<endl;
 cout<<"owner hist";for(int i=0;i<7;i++)cout<<" "<<J[i];cout<<endl;
 cout<<"TOTAL "<<total<<" SUPPORTS "<<supports<<" SURV "<<survivors<<" Q "<<ownerqueries<<" CACHED "<<cachehits<<" STATES "<<states<<endl;
}

```

Literal Python:
```python
import numpy as np
from itertools import combinations,product
from math import gcd,lcm
from collections import Counter
from functools import lru_cache
from time import monotonic
c=36;D=[d for d in range(1,c+1) if c%d==0]
def bank(a,b,d):
 # w=(c/d)*B, B=da mod13, B=u mod d; owner left-germ
 out=set()
 for B in range((d*a)%13,13*d,13):
  if gcd(B,d)!=1:continue
  mask=0
  for t in range(c):
   r=(B*(pow(b,-1,13)+13*t))%(13*d)
   if r<=d or r>12*d:mask|=1<<t
  out.add(mask)
 return tuple(sorted(out))
# cardinality independent of units: verify all literal a,b,d
B={};C=np.zeros((13,13,len(D)),dtype=np.int16)
for a in range(1,13):
 for b in range(1,13):
  for i,d in enumerate(D):
   v=bank(a,b,d);B[a,b,i]=v
   sizes={m.bit_count() for m in v}
   assert len(sizes)==1
   C[a,b,i]=sizes.pop()
# direct lcm hereditary and equivalent carrier criterion across all 9^6 order words
W=np.array(list(product(range(len(D)),repeat=6)),dtype=np.int8)
dv=np.array(D)[W]
yes=((dv%4==0).sum(axis=1)>=2)&((dv%9==0).sum(axis=1)>=2)
# verify via lcm along each omitted coordinate using numpy exact
ok=np.ones(len(W),dtype=bool)
for j in range(6):
 ok &= np.lcm.reduce(dv[:,[i for i in range(6) if i!=j]],axis=1)==c
assert np.array_equal(yes,ok)
W=W[yes];print('words',len(W),'total',len(W)*924,flush=True)
rows=[];hist=Counter();t=monotonic()
for k,R in enumerate(combinations(range(1,13),6)):
 X=np.zeros((len(W),6),dtype=np.int16)
 for j,a in enumerate(R):
  X+=C[a,list(R),:][:,W[:,j]].T
 cnt=(X>=c).sum(axis=1)
 hist.update(dict(zip(*np.unique(cnt,return_counts=True))))
 for i in np.flatnonzero(cnt==6):rows.append((R,tuple(map(int,W[i]))))
 if k%100==99:print('scalar',k+1,len(rows),round(monotonic()-t,2),flush=True)
print('scalar done',len(rows),len({r for r,_ in rows}),hist,flush=True)
from pathlib import Path
Path('/tmp/riemann_c36_rows.txt').write_text(repr(rows))
# exact per-owner cover over units; independent relaxation across owners
full=(1<<36)-1
def feasible(b,R,word):
 bs=[]
 for a,i in zip(R,word):
  v=B[a,b,i]
  bs.append(tuple(m for m in v if not any(n!=m and m&n==m for n in v)))
 @lru_cache(None)
 def go(k,T):
  if not T:return True
  union=0;cap=0
  for i,v in enumerate(bs):
   if k>>i&1:
    cap+=max((m&T).bit_count() for m in v)
    for m in v:union|=m
  if T&~union or cap<T.bit_count():return False
  q=T;opts=None
  while q:
   x=q&-q;q^=x
   L=[(i,m&T) for i,v in enumerate(bs) if k>>i&1 for m in v if m&x]
   if opts is None or len(L)<len(opts):opts=L
   if len(opts)==1:break
  return any(go(k^(1<<i),T&~m) for i,m in sorted(set(opts),key=lambda im:-im[1].bit_count()))
 return go(63,full),go.cache_info().currsize
ss=Counter();surv=[];t=monotonic()
for R,w in rows:
 cnt=0
 for b in R:
  ok,n=feasible(b,R,w);cnt+=ok;ss['visits']+=n
 ss[cnt]+=1
 if cnt==6:surv.append((R,w))
print('owner done',ss,'survivors',len(surv),surv[:5],monotonic()-t,flush=True)

```

To generate the referee input from the Python row file:
```python
import ast
R=ast.literal_eval(open('/tmp/riemann_c36_rows.txt').read())
with open('/tmp/riemann_c36_rows.tsv','w') as f:
    for r,w in R: f.write(' '.join(map(str,r+w))+'\n')
```

Independent union meet-in-middle referee:
```cpp
#include <bits/stdc++.h>
using namespace std;using U=uint64_t;
int D[]={1,2,3,4,6,9,12,18,36},iv[13];const U F=(1ull<<36)-1;
vector<U> banks[13][9];
vector<U> literal(int a,int b,int d){
 vector<U>v;
 // independent enumeration over exact unit residues; CRT by searching whole representative
 for(int e=0;e<d;e++)if(gcd(e,d)==1){
  int z=0;while(z%d!=e||z%13!=d*a%13)z++;
  U m=0;
  for(int t=0;t<36;t++){
   int y=z*(iv[b]+13*t)%(13*d);
   if(y<=d||y>12*d)m|=1ull<<t;
  }
  v.push_back(m);
 }
 sort(v.begin(),v.end());v.erase(unique(v.begin(),v.end()),v.end());return v;
}
map<array<pair<int,int>,6>,bool> cache;
bool meet(array<pair<int,int>,6>A){
 sort(A.begin(),A.end());auto it=cache.find(A);if(it!=cache.end())return it->second;
 vector<U> v[2]={{0},{0}};
 // Complete unions over three plus three labelled providers, deduplicate within halves.
 for(int i=0;i<6;i++){
  auto [r,d]=A[i];vector<U>x;
  for(U a:v[i/3])for(U b:banks[r][d])x.push_back(a|b);
  sort(x.begin(),x.end());x.erase(unique(x.begin(),x.end()),x.end());v[i/3]=move(x);
 }
 bool ok=false;
 for(U a:v[0]){for(U b:v[1])if((a|b)==F){ok=true;break;}if(ok)break;}
 return cache[A]=ok;
}
int main(){
 for(int a=1;a<13;a++)for(int b=1;b<13;b++)if(a*b%13==1)iv[a]=b;
 for(int a=1;a<13;a++)for(int i=0;i<9;i++)banks[a][i]=literal(a,1,D[i]);
 // Prove checked normalized permutation on all 1296 literal banks:
 // alpha=1 mod36, alpha=b mod13; maps owner times to numerator 1 mod13.
 int checks=0;
 for(int a=1;a<13;a++)for(int b=1;b<13;b++)for(int i=0;i<9;i++){
  int alpha=1;while(alpha%13!=b)alpha+=36;
  vector<U> v;
  for(U m:literal(a,b,D[i])){
   U u=0;for(int t=0;t<36;t++)if(m>>t&1){
      int y=alpha*(iv[b]+13*t)%468;assert(y%13==1);u|=1ull<<((y-1)/13);
   }v.push_back(u);
  }sort(v.begin(),v.end());
  assert(v==banks[a*iv[b]%13][i]);checks++;
 }
 ifstream f("/tmp/riemann_c36_rows.tsv");array<int,6>R,w;long long H[7]={0},n=0;
 while(f>>R[0]){
  for(int i=1;i<6;i++)f>>R[i];for(int&i:w)f>>i;
  int k=0;
  for(int b:R){array<pair<int,int>,6>A;for(int i=0;i<6;i++)A[i]={R[i]*iv[b]%13,w[i]};k+=meet(A);}
  H[k]++;++n;
 }
 cout<<"literal bank permutation checks "<<checks<<" rows "<<n<<" distinct owner banks "<<cache.size()<<" histogram";
 for(auto x:H)cout<<" "<<x;cout<<endl;
}

```

## Three fresh archive connections and peer

- [Thick cap-two fibres near saturation, Erdős #600](https://github.com/eliottcassidy2000/math/commit/f9d7a3be831bdc9b90b4a0872e6cb6281f2a8da9): paired missing contacts distinguish a scalar capacity from an actual filled fibre. Here the explicit owner union rejects rows with enough total mass; different problems and constraints.
- [Prime-power-plus-one norm clocks and paired lattices](https://github.com/eliottcassidy2000/math/commit/51cd593a3ef755f65d0d0014ff52922e183a34de): retains both prime-power coordinates and determinant phases. Our hereditary grammar is exactly two independent exponent-carrier registers, but common units are not freely chosen across owners.
- [Fricke-point audit and missing Galois coordinates](https://github.com/eliottcassidy2000/math/commit/d2865777edfdb16d8276cda3421de70e70bdd854): a quotient that works at small orders can miss unit conjugates. Here the CRT owner reduction is safe because it preserves the whole one-owner mask bank, with literal 1,296-bank verification, not because geometric symmetry looks similar.
- [Peer's two-block inverse/17-shear classification](https://github.com/eliottcassidy2000/each-problem/commit/ce174f725014a9150c5e0319a6f9e2785ea2eaa1) similarly retains compatibility of labels across a composite step instead of multiplying local counts. The independent 3+3 mask join is the exact Cartesian counterpart here, not a Collatz result.

Consulted abstract-structures (finite capacity vs realization, named quotient), numerology (36=4*9 and 473² arise literally from independent valuations), translations (owner-time CRT permutation vs continuous metric projection). This pushes the common-scale frontier beyond 36; 37 is already excluded by the archive's large-prime criterion. Other composite scales still need proof. The source's near-AP four-slot theorem THM-741 is now fully proved for 2,002 bodies; this result instead advances its separate primitive H6 sibling. Absolute-shtuka, Gilbreath, and global LRC remain open.
