# Transfer 736 — corrected escape atlas, sharp denominator and supplemental bank

Source: [klein S323c archive](https://github.com/eliottcassidy2000/math/commit/cac58b6c33368d80ac1f37641b3f624c15359a9a). Recompute the corrected 59-survivor atlas rather than trusting the old prune. We study 13 distinct positive moving speeds, height B. For V, write M(V)=max_t min_{v in V}||vt||. A witness at reduced a/q satisfies 41 min(av mod q,q-av mod q) >= 3q for every v. Q41-survivors have no such witness at denominators <=41.

The historical filter is gcd(V)=1, max(V)>12 min(V), and some DISTINCT pair sum s satisfies s/14 < floor(s/14)+1 < 3s/41. This is a filter, not a general characterization of all nontight boards.

## Exact census

The Q41 search yields these unique full 13-sets (terminal spare supersets expanded and deduplicated).

|B|all|filtered|nontight|last filtered first exit|last nontight first exit|
|---:|---:|---:|---:|---:|---:|
|55|419|59|413|48|52|
|64|1007|107|1001|48|81|
|72|2480|309|2472|52|81|
|80|5652|778|5643|53|81|

Here tight means a dilation of [1..13] or [1..11,13,24]. For the filtered class, first exit histograms:
* 55: 43:27,44:1,45:23,46:2,47:2,48:4 (exact reproduction).
* 64: 43:62,44:3,45:33,46:3,47:2,48:4.
* 72: 42:3,43:215,44:22,45:50,46:3,47:4,48:4,52:8.
* 80: 42:36,43:481,44:53,45:164,46:12,47:13,48:7,52:9,53:3.

For all nontight boards:
* 55: 42:8,43:196,44:36,45:94,46:16,47:45,48:7,49:10,52:1.
* 64: 42:16,43:567,44:61,45:242,46:31,47:63,48:7,49:12,52:1,81:1.
* 72: 42:81,43:1456,44:214,45:500,46:48,47:130,48:8,49:24,52:9,81:2.
* 80: 42:519,43:3210,44:343,45:1192,46:99,47:217,48:14,49:26,51:3,52:10,53:8,81:2.

Sharpness is literal: e.g. B55 unfiltered (2,6,8,14,20,22,24,26,32,34,38,46,54) first exits at 5/52; B64 (3,6,9,12,15,18,21,24,27,33,36,39,60) exits at 8/81. The second tripled founder at B72 likewise waits until 81. B72 filtered (5,10,15,20,25,35,40,45,50,55,60,65,69) exits at 19/52; B80 filtered (6,12,18,24,30,36,42,48,54,60,61,66,78) at 14/53. Thus the old q48 fence survives height64 but not height65, and the full nontight fence is 81 through height80. No claim at unrestricted height.

## Optimal supplemental witness banks

After Q41, restrict new grid denominators to [42,48]. At B55 and B64 the unique minimum grid bank is {43,45,46,47,48}; 42 and 44 can be dropped. For each of these five denominators there is a literal family admitting no other denominator in the band. The five witnesses are entries printed by the verification below. Enlarging the permitted denominator range reduces the number of necessary grids: filtered B72 with [42,52] minimum five {43,48,50,51,52}; B80 with [42,53] minimum four {46,51,52,53}. These are not uniqueness claims for the latter two. 

Individual rational TIMES rather than grids require 9 at B55 and 11 at B64 (half-circle reflection, reduced denominators 42..48). B55 take 8/45,12/47,23/47,19/48,3/46,20/43,13/43,16/47,21/46. B64 add 10/47 and 22/47. Lower bound: below are 11 literal B64 families with pairwise disjoint time-witness sets. The indicated subset gives 9 for B55. This makes the optimum independent of trusting an optimization solver.

packing 59 9 15
(4, 8, 12, 16, 20, 24, 28, 32, 36, 40, 44, 52, 55) [(1, 48), (5, 48), (11, 48), (13, 48), (17, 48), (19, 48), (23, 48)]
(3, 12, 22, 23, 26, 27, 28, 29, 32, 35, 38, 41, 50) [(3, 46), (11, 47)]
(3, 9, 21, 23, 24, 25, 26, 27, 29, 30, 33, 36, 39) [(3, 47), (19, 47), (23, 47)]
(2, 17, 19, 29, 31, 33, 42, 44, 46, 48, 50, 52, 54) [(4, 47), (12, 47), (18, 47)]
(1, 11, 26, 27, 37, 38, 41, 44, 46, 47, 48, 49, 50) [(13, 43)]
(3, 22, 23, 26, 29, 32, 35, 36, 37, 38, 41, 47, 50) [(19, 43), (8, 45)]
(1, 10, 22, 23, 24, 25, 26, 27, 34, 35, 37, 40, 47) [(20, 43), (14, 45), (16, 45)]
(1, 5, 19, 20, 22, 23, 24, 25, 34, 35, 45, 52, 54) [(10, 43), (16, 47)]
(1, 4, 8, 12, 16, 20, 28, 32, 36, 40, 44, 48, 52) [(21, 46)]
packing 107 11 13
(4, 22, 23, 25, 27, 31, 34, 35, 40, 48, 52, 56, 58) [(1, 44), (17, 45), (7, 46), (22, 47)]
(4, 20, 22, 25, 26, 34, 37, 38, 41, 48, 59, 62, 63) [(3, 43), (10, 47), (13, 47)]
(4, 8, 12, 16, 20, 24, 28, 32, 36, 40, 44, 52, 55) [(1, 48), (5, 48), (11, 48), (13, 48), (17, 48), (19, 48), (23, 48)]
(3, 22, 23, 25, 26, 28, 29, 32, 35, 38, 41, 54, 60) [(18, 43), (3, 46), (14, 47)]
(3, 9, 21, 23, 24, 25, 26, 27, 29, 30, 33, 36, 39) [(3, 47), (19, 47), (23, 47)]
(3, 22, 23, 26, 29, 32, 35, 36, 37, 38, 41, 47, 50) [(19, 43), (8, 45)]
(2, 17, 19, 29, 31, 33, 42, 44, 46, 48, 50, 52, 54) [(4, 47), (12, 47), (18, 47)]
(1, 11, 26, 27, 37, 38, 41, 44, 46, 47, 48, 49, 50) [(13, 43)]
(1, 10, 22, 23, 24, 25, 26, 27, 34, 35, 37, 40, 47) [(20, 43), (14, 45), (16, 45)]
(1, 5, 19, 20, 22, 23, 24, 25, 34, 35, 45, 52, 54) [(10, 43), (16, 47)]
(1, 4, 8, 12, 16, 20, 28, 32, 36, 40, 44, 48, 52) [(21, 46)]

## Completeness and replay

For each reduced time a/q, q<=41, form the clause C={v<=B:41 dist_q(av)<3q}. A survivor meets every clause. Drop clauses containing a smaller one. Branch on the least available clause; assign each set to the first selected member in the chosen ordering. Disjoint clauses cost distinct speeds, so a disjoint packing larger than remaining slots certifies rejection. For one remaining speed intersect the remaining clauses. Once all clauses are hit, enumerate every full superset of the chosen set of appropriate size, deduplicating; allowing even previously excluded members at this terminal step is safe because the chosen set already hits every clause. Conversely every survivor belongs to a branch by first selected membership. No heuristic arithmetic prune.

The full deterministic C++ search:
```cpp
#include <bits/stdc++.h>
using namespace std;
using U=__uint128_t; using L=unsigned long long;
int B,Q,K=13,P=1,R=14; vector<U> clauses; long long nodes=0,leaves=0,prune=0; 
int count(U x){return __builtin_popcountll((L)x)+__builtin_popcountll((L)(x>>64));}
int ct(U x){return (L)x?__builtin_ctzll((L)x):64+__builtin_ctzll((L)(x>>64));}
U bit(int i){return U(1)<<i;}
bool dfs(U allowed,U chosen,int k,const vector<U>& in){
 ++nodes;
 if(in.empty()){++leaves;cout<<"COVER spare="<<k;for(int i=0;i<B;i++)if(chosen&bit(i))cout<<" "<<i+1;cout<<endl;return false;}
 if(k==0){++prune;return false;}
 vector<U> rem;U pick=0;int best=1000; U common=allowed; 
 for(U c:in){U a=c&allowed;int s=count(a);if(!s){++prune;return false;}if(s<best){best=s;pick=a;}rem.push_back(a);common&=a;}
 if(k==1){for(U a=common;a;a&=a-1){++leaves;cout<<"COVER spare=0"; U ch=chosen|bit(ct(a));for(int i=0;i<B;i++)if(ch&bit(i))cout<<" "<<i+1;cout<<endl;}if(!common)++prune;return false;}
 // greedy disjoint clause packing, smallest first
 U unioned=0;int lb=0;
 // Greedy disjoint original row order is valid; no sorting needed.
 for(U c:rem)if(!(c&unioned)){unioned|=c;if(++lb>k){++prune;return false;}}
 // rank candidate by coverage count
 vector<pair<int,int>> order;
 for(U a=pick;a;a&=a-1){int i=ct(a);int freq=0;for(U c:rem)freq+=bool(c&bit(i));order.push_back({-freq,i});}
 sort(order.begin(),order.end());
 for(auto [f,i]:order){
   U b=bit(i);allowed^=b;vector<U> sub;for(U c:rem)if(!(c&b))sub.push_back(c);
   if(dfs(allowed,chosen|b,k-1,sub))return true;
 }
 return false;
}
int main(int argc,char**argv){B=atoi(argv[1]);Q=atoi(argv[2]);if(argc>3)P=atoi(argv[3]);if(argc>4)R=atoi(argv[4]);
 for(int q=2;q<=Q;q++)for(int a=1;2*a<=q;a++)if(gcd(a,q)==1){U c=0;for(int v=1;v<=B;v++){int r=v*a%q;r=min(r,q-r);if(R*r<P*q)c|=bit(v-1);}clauses.push_back(c);}
 sort(clauses.begin(),clauses.end(),[](U a,U b){return count(a)!=count(b)?count(a)<count(b):a<b;});
 vector<U> mini;
 for(U c:clauses){bool redundant=false;for(U d:mini)if((d&c)==d){redundant=true;break;}if(!redundant)mini.push_back(c);}
 cerr<<"B="<<B<<" Q="<<Q<<" clauses="<<clauses.size()<<" minimal="<<mini.size()<<endl;
 bool sat=dfs(B==128?~U(0):bit(B)-1,0,K,mini);
 cout<<"sat="<<sat<<" nodes="<<nodes<<" leaves="<<leaves<<" prune="<<prune<<endl;
}

```
Run each B=55,64,72,80 with ./r736 B 41 3 41 > r736_B_41.out (substitute B). Node counts 1470542,6388948,25592326,155290221; terminal leaves 419,962,2375,5536. All arithmetic integral. The Python replay below expands full sets, checks the filter, finds first exits and enumerates all grid subsets. It also verifies upper and lower individual-time certificates.
```python
from math import gcd
from fractions import Fraction as F
from collections import Counter
from itertools import combinations
def read(f,B):
 V=set()
 for l in open(f):
  if l.startswith('COVER'):
   spare=int(l.split()[1].split('=')[1]);v=tuple(map(int,l.split()[2:]))
   assert len(v)+spare==13
   for extra in combinations(sorted(set(range(1,B+1))-set(v)),spare):
    V.add(tuple(sorted(v+extra)))
 return sorted(V)
def filt(v):
 return gcd(*v)==1 and v[-1]>12*v[0] and any(s*F(1,14)<(s//14+1)<s*F(3,41) for a,b in combinations(v,2) for s in [a+b])
def witness(v,q):
 return tuple(a for a in range(1,q//2+1) if gcd(a,q)==1 and all(41*min(a*w%q,q-a*w%q)>=3*q for w in v))
def tight(v):
 d=gcd(*v);w=tuple(x//d for x in v);return w==tuple(range(1,14)) or w==tuple(range(1,12))+(13,24)
def bankopt(A,Q=range(42,49)):
 masks={q:sum(1<<i for i,v in enumerate(A) if witness(v,q)) for q in Q}
 allmask=(1<<len(A))-1
 for k in range(len(masks)+1):
  sols=[]
  for qs in combinations(masks,k):
   a=0
   for q in qs:a|=masks[q]
   if a==allmask:sols.append(qs)
  if sols:return k,sols,masks
 return None
for B,cap,expected in [(55,48,5),(64,48,5),(72,52,5),(80,53,4)]:
 V=read(f'r736_{B}_41.out',B);A=[v for v in V if filt(v)]
 print(B,len(V),len(A))
 for L in [A,[v for v in V if not tight(v)]]:
  H=Counter(next(q for q in range(42,2*B+1) if witness(v,q)) for v in L)
  print(H)
 k,sols,masks=bankopt(A,range(42,cap+1));assert k==expected
 print(k,sols)
 if B<=64:
  times=[(8,45),(12,47),(23,47),(19,48),(3,46),(20,43),(13,43),(16,47),(21,46)]
  if B==64:times += [(10,47),(22,47)]
  assert all(any(a in witness(v,q) for a,q in times) for v in A)
  for q in (43,45,46,47,48):
   print(q,next(v for v in A if witness(v,q) and not any(witness(v,r) for r in range(42,49) if r!=q)))
```
The disjoint families printed above can be tested directly with witness(). The packing is a lower bound even if it is not maximum.

## Cross-archive transfer
* [Signed Tanner/dessin audit](https://github.com/eliottcassidy2000/math/commit/024ad64d70093797feb57980893d3910c0667022): a dense Ferrers carrier can have an equitable degree quotient but chain-valued common-neighbor profiles. Here first-exit histograms do not determine common coverage; the actual incidence masks do.
* [A000568 partition calculation](https://github.com/eliottcassidy2000/math/commit/c815f63b390aa5cbcf3a17f91d082c9e7640d3c0): Burnside fixed tournaments require odd permutation cycles, not arbitrary partitions. Similarly the spare-set expansion may be quotiented only after exact membership; reflection of time is legitimate, dropping distinct speed sets with the same first denominator is not.
* [Window and tail glue](https://github.com/eliottcassidy2000/math/commit/112bf4d487c08cbdb93667ab1e226284ce29e249): a finite rational base and actual unbounded tail demand distinct proof obligations.
* [Gauss's AP13 one-drop grid-bank tradeoff](https://github.com/eliottcassidy2000/each-problem/commit/3031af8055d32376c0a92fab3d9d04e960938cef): compare the tradeoff at 1..5 grids with the marked denominator/time distinction here. Can a determinant-two Farey mediant repair remove additional rational probes by certifying their full coverage incidence, not just their adjacency?

The supporting-repository indexed search for escape-atlas hitting banks returned no matching files. This remains a bounded computation, not a proof of the unrestricted lonely runner conjecture.
