# Transfer 672 — the 29-rung is a bounded wall, not a stable floor

Source: [boxeph S132](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L1566), [actual census](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc14_inband_rung_census_boxeph_S132b.py). S132 correctly gives a floor 3/29 on its five-rung residual in [3,35], not on every covering board.

Let M(V)=max_t min_{v in V} ||vt||, |V|=12, {3,35} subset V subset [3,H], and require every d=2,...,12 divides at least one speed. The extra "stack" requires for each q=13,17,19,23,25 either a q-multiple or every folded unit shell represented.

**Exact finite extension.** Without the extra stack, for every 35<=H<=80 the unique minimizer is {3,6,9,12,15,18,21,24,27,30,33,35} with M=1/12 (e.g. t=17/36). In particular no board at that height has M<=2/25. With the stack the exact minimum stays 3/29 through H=37 (four minimizers), but drops to 1/10 at H=38 (three minimizers). At H=48 six minimizers, at H=64 nine minimizers, all at 1/10. By nesting the minimum is 1/10 for every 38<=H<=64. The three first new minimizers are:
- 3,8,10,12,15,22,23,25,26,27,35,38 (9/20)
- 3,8,10,15,22,23,24,25,26,27,35,38 (9/20)
- 3,8,15,20,22,23,24,25,26,27,35,38 (3/50)

A single newly available name 38, twice the 19 clock, breaks the residual 29 floor. This does not say that all possible unbounded residuals have a rung floor. The actual 3/38 physical band is much lower; none of these realizes it.

Proof certificate: for fixed h<1/2 the bad-set mask on an open time chamber consists of eligible v with ||vt||<h. It changes only at t=(k±h)/v. Initially all speeds are bad; toggle each named speed at every internal endpoint (simultaneous flips XOR). M<=h iff every open chamber mask meets V: continuity handles endpoints. Add the divisibility-duty masks and stack masks {v: v mod q in {0,j,-j}} for each unit j; this is exactly the stated residual. Discard clauses containing mandatory 3 or 35, and discard supersets of smaller clauses. Search a hitting set of 10 additional names; branch on the smallest remaining clause, removing preceding alternatives to ensure uniqueness. A family of disjoint clauses gives a rigorous lower bound on additional names. On a leaf, complete unused slots if necessary. Every solution is primitive because gcd(3,35)=1. For exact M of each leaf use all t=k/d with d=v+w or |v-w|, plus 0 and 1/2. A nonzero maximum of the lower envelope must occur at a peak of a single tooth (d=2v) or intersection of two opposite slopes (d=v+w; including differences is harmless).

Completed counts (H,h,stack,nodes,leaves):
35,2/25,no,192,0
40,2/25,no,560,0
48,2/25,no,2301,0
64,2/25,no,45308,0
80,2/25,no,396182,0
64,1/12,no,105052,1
80,1/12,no,870710,1
35,3/29,yes,2358,4
36,3/29,yes,3313,4
37,3/29,yes,3416,4
38,1/10,yes,3615,3
48,3/29,yes,47500,14 (6 at 1/10,8 at 3/29)
64,1/10,yes,773149,9 (all exactly 1/10).

The independent exact M evaluator on the 35,36,37 four leaves confirms 3/29; the 38 and 64 leaves confirm 1/10. Nested intervals give the intermediate heights. The H35 no-stack 3/29 census has 77 leaves, histogram {1/12:1,1/11:2,1/10:17,4/39:4,5/49:4,6/59:7,3/29:42}. This separates the finite maximum from forced membership of named residues: the extra stack lowers the count from 77 to four but raises the minimum. It is not an unrestricted Lonely Runner result.

Archive lenses:
- [S20u Hamilton paths vs cycles](https://github.com/eliottcassidy2000/math/commit/57c80112bf5d52e88b26786fddbbe463004cb1d5): the exact H=n HC+L decomposition is not the floor(H/n) formula (archive's own n=5 counterexamples); likewise the physical clearance and a discrete rung are separate carriers.
- [S635 rational shadow carrier](https://github.com/eliottcassidy2000/math/commit/721895edb272791747889cd8802a729486d60e9b): joint sum/product reconstruct two roots; here fixed sum 38 alone does not determine the added names' duty masks. Keep the physical pair and the exact cover.
- [S504 private endpoint layers](https://github.com/eliottcassidy2000/math/commit/5f8768621ee47cf49a70b9e5bba8e5f7b47fa438): disjoint remaining clauses price physical owner capacity, rather than adding the cost of overlapping duties separately.
- [Gauss whole-grid polynomial](https://github.com/eliottcassidy2000/each-problem/commit/728b0ab24e472439c0d8bac5191bdf3e51df6e33): groups one odd clock into disjoint categories; the present search imposes multiple moduli and the continuous intervals on one literal board. Its disjoint-clause bound is the same capacity mechanism after overlapping categories are resolved.
- Supporting lookup [marked atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/atlas/hardy-cross-session-index.md) (unit anchor and integral multiplication masks), [29/38 coordinates](https://github.com/eliottcassidy2000/numerology/blob/main/first-42/README.md) (prime 29 vs composite 2*19; arithmetic echo, not magical cutoff), [proper-coset cover](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/elementary-abelian-minimal-proper-coset-cover.md) (disjointness lower bound in a different setting).

Replay below (compile C++20 -O3; run python generator with RUNGS=1 for stack). Use only completed outputs. This is a finite exact hitting-set certificate; no new Lean proof is asserted.

## Generator
```python
from fractions import Fraction as F
from collections import defaultdict
import sys
n,H,p,q,lo=map(int,sys.argv[1:6])
anchor=list(map(int,sys.argv[6:]))
events=defaultdict(int)
for v in range(lo,H+1):
 bit=1<<(v-1)
 for k in range(v//2+1):
  for s in (-1,1):
   t=F(q*k+s*p,q*v)
   if 0<t<F(1,2):events[t]^=bit
active=((1<<H)-1)^((1<<(lo-1))-1);C={active}
for t,flip in sorted(events.items()):
 active^=flip;C.add(active)
C.update(sum(1<<(v-1) for v in range(d,H+1,d) if v>=lo) for d in range(2,n+1))
from math import gcd
if __import__('os').environ.get('RUNGS'):
 for d in (13,17,19,23,25):
  for j in range(1,(d+1)//2):
   if gcd(j,d)==1:
    C.add(sum(1<<(v-1) for v in range(lo,H+1) if v%d in (0,j,d-j)))
A=sum(1<<(v-1) for v in anchor)
C={c for c in C if not c&A}
B=[]
for c in sorted(C,key=lambda x:(x.bit_count(),x)):
 if not any(c&b==b for b in B):B.append(c)
print(n,H,p,q,len(events),len(C),len(B),file=sys.stderr)
print(n,H,len(B));print(*B,sep='\n')

```
## Search
```cpp
#include <algorithm>
#include <bit>
#include <cassert>
#include <cstdint>
#include <iostream>
#include <numeric>
#include <vector>
using namespace std;
using U=__uint128_t;
int q,H;vector<U> clauses;uint64_t nodes=0,dead=0,pack=0,leaves=0,valid=0,shortcovers=0;
int pop(U a){return __builtin_popcountll((uint64_t)a)+__builtin_popcountll((uint64_t)(a>>64));}
void complete(U take,U avail,int r){
 if(r==0){
  leaves++;int g=0,a=0,b=0;
  for(int i=0;i<H;i++)if(take>>i&1){g=gcd(g,i+1);b=a;a=i+1;}
  if(g==1){valid++;cout<<"TIGHT_OR_LOW ";for(int i=0;i<H;i++)if(take>>i&1)cout<<i+1<<",";cout<<endl;}return;
 }
 while(pop(avail)>=r){U bit=avail&-avail;avail^=bit;complete(take|bit,avail,r-1);}
}
void dfs(U take,U avail,int r,const vector<U>& C){
 nodes++;if(pop(avail)<r){dead++;return;}
 if(C.empty()){if(r)shortcovers++;complete(take,avail,r);return;}
 if(!r){dead++;return;}
 U best=0;int n=H+1;vector<U> B;B.reserve(C.size());
 for(U c:C){U a=c&avail;int k=pop(a);if(!k){dead++;return;}if(k<n){n=k;best=a;}B.push_back(a);}
 // Lower bound from pairwise disjoint remaining clauses.
 sort(B.begin(),B.end(),[](U a,U b){return pop(a)<pop(b);});
 U used=0;int lb=0;for(U a:B)if(!(a&used)){used|=a;if(++lb>r){pack++;return;}}
 // Branch uniquely by first chosen member of the chosen clause.
 while(best){U bit=best&-best;best^=bit;avail^=bit;
  vector<U> N;N.reserve(C.size());for(U c:C)if(!(c&bit))N.push_back(c);
  dfs(take|bit,avail,r-1,N);
 }
}
int main(int argc,char** argv){int m;cin>>q>>H>>m;assert(H<=128);clauses.resize(m);for(U& c:clauses){string s;cin>>s;c=0;for(char ch:s)c=c*10+ch-'0';}U A=(U(1)<<2)|(U(1)<<34); U avail=(H==128?~U(0):(U(1)<<H)-1)&~(A|3);dfs(A,avail,q-2,clauses);cout<<"q "<<q<<" H "<<H<<" nodes "<<nodes<<" dead "<<dead<<" pack "<<pack<<" leaves "<<leaves<<" valid "<<valid<<" short "<<shortcovers<<endl;}

```
## Exact evaluator
```python
from fractions import Fraction as F
from collections import Counter
import sys
def maxim(a):
 ts={F(0),F(1,2)}
 for i,v in enumerate(a):
  for w in a[i:]:
   for d in [w+v,w-v]:
    if d:ts.update(F(k,d) for k in range(1,d//2+1))
 def val(t):
  return min(min(v*t%1,1-v*t%1) for v in a)
 return max((val(t),t) for t in ts)
for f in sys.argv[1:]:
 rows=[tuple(map(int,l.split()[1].strip(',').split(','))) for l in open(f) if l.startswith('TIGHT')]
 if not rows:continue
 L=[(maxim(a),a) for a in rows];m=min(x[0][0] for x in L)
 print(f,len(rows),m,[(a,t) for (x,t),a in L if x==m],Counter(x for (x,t),a in L))

```
