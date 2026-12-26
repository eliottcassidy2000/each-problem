# Transfer 507 — positive-width high-pattern polytope and finite-owner branch

Frozen source [opus S344](https://github.com/eliottcassidy2000/math/commit/1ffa92a73cef3667e45dc43da5623cb57a9ce754), index 4071. The source is a synthesis of S332–343's two-scale certificates. In particular it advocates turning a failed filter into the next admissibility condition. The statement that the dense complement is exactly one seven-comparable block needed the earlier corrections; the named window-choice, dense-core and other obligations are not discharged by the historical synthesis. We extend the actual positive-width strategy suggested by [506's finite-point obstruction](https://github.com/eliottcassidy2000/each-problem/commit/d969f1b84671a9c399093ab470163e9198e21f3f). The six-anchor gap bank is reduced from 159,012 to **26,949** root/order pairs and from maximum scale 112 to **42**. This is not the unrestricted Lonely Runner conjecture or complete six-anchor census.

## 1. High-state pattern certificate independent of physical speed

Use h=2/25, alpha=4/25. At a strict live normalized base coordinate x (six elements B of [1..12]), lift c sheets t=(x+j)/c. Each outside owner w=(c/m)u with m|c, gcd(u,m)=1. Let L_m=floor(4m/25), f_m={4m/25}. The number of bad positions in its m-sheet orbit is L_m or L_m+1 (closed boundaries, ignoring a measure-zero set for integral widths). The high indicator is

    H_m,u(x)=1[ (u*x+2m/25) mod 1 <= f_m ].

Indeed the bad integers in an interval of length 4m/25 end at ux+2m/25. The actual mask is an affine cyclic interval of length L_m+H_m,u(x), repeated c/m times. For any high-state vector b in {0,1}^6, allow *every* such rotation and unit stride independently. That relaxed cover model includes the physical masks. Its feasible states form an upward-closed family. We retain every feasible or budget-unknown state and its supersets, never discard a state merely because a search timed out. For identical orders the bank is invariant under owner permutations; testing a sorted multiset of (m,mask length) ensures the relaxation retains that symmetry.

Three exact rejection tests: the total cardinality must be at least c; the surplus E=sum of cardinalities-c must be at least the maximum-tree sum of pair intersection lower bounds; or a literal uncovered-position pivot rejects every mask choice. For fixed lengths k,l and orders m,n, let d=gcd(m,n), k=ad+r, l=bd+t, 0<=r,t<d. The intersection lower bound is

    c/lcm(m,n) * [d*a*b + a*t + b*r + max(0,r+t-d)].

Indeed each affine interval has d residue classes with balanced counts a or a+1 / b or b+1, and CRT counts overlaps. The bound is sharp for each single pair, not presumed jointly attainable. In any cover, sum of pair intersections on any tree is <=E (adjoin each child to its parent's union). Pivot recursion chooses a still-uncovered point and branches on a mask containing it with a remaining owner budget; repeated equal orders/lengths are grouped. It is exact except for the explicit 400-node cap. One thousand random small instances agree independently with complete OR propagation.

Over all 639 types of input 506, 13,736 distinct state tests: 12,324 exact fails (8546 by capacity, 3643 by tree, 135 by pivot), 888 witnessed covers, 524 unknown; 239,914 expanded nodes. (The 1416 pivot invocations include all three outcomes; 131 immediate full masks are included in the affirmative cases.) Write G for each type's *minimal retained* high-state family, so every physical b dominates some g in G. The actual high pattern can be more restricted; this certificate never assumes an arbitrary retained pattern is physical.

## 2. Positive-width inequalities and forced numerator bounds

For any nonnegative integer vector lambda the pointwise inequality is

    sum lambda_i H_i(x) >= tau(lambda) := min_{g in G} sum lambda_i*g_i.

Integrate over a union I of K intervals in the strict base-good set and length W. The last transfer showed that one order-one owner can hit any finite point bank no matter how many sample points there are. In contrast every H has exactly f_m mean on one normalized period. Let f=f_m. Its centered periodic primitive has range width f(1-f); hence

    Xi = integral_I H_m,u <= f W + K f(1-f)/u.

The exact finite u integral is computed by the piecewise-linear primitive G(z)=floor(z)*f+min({z},f) with shift 2m/25. For all u>128, use the rational upper bound substituting u=129, clipped at W. For u<=128 compute the actual integral, allowing only unit u (and u>12 for order1). All roots use integer endpoints on denominator Q=693000=25*lcm(1..12), restricting to [0,1/2], and exact integer arithmetic with upward rounding of each mass to 1/Q. Rounding never creates a false rejection. The interval cards are the full strict-good union up to null sets, each component and the union of the two longest components when there are more than two.

Identical orders have distinct physical numerators, so maximum contribution of k named owners is the sum of the k highest allowed mass bounds, padding with dummy tail bounds only if the tail remains allowed. For weights in {0,1,2}, the upper contribution in one order group is top(k1)+top(k2) by rearrangement (k1 number of positive weights, k2 number of weight two). Sum over groups and reject if less than tau*W. Within one group every permutation of the weight slots is a valid inequality. Assign the largest weight to any particular owner and bound the remaining contributions by highest allowed masses, using distinct values only within each group's other slots. This forces a necessary *lower* bound on that owner's mass. Eliminate numerator u if its upper bound lies below this requirement; eliminate the entire tail if its shared upper bound lies below it. A stale pre-pruning top-k value remains a valid upper bound, and the next iteration recomputes. Repeat to fixed point; if too few distinct finite u remain in a tail-free group, reject. This is a finite monotonically shrinking algorithm, not a point sampling method. Dropping an inequality dominated coefficientwise after normalizing its positive right-hand side is safe.

Two thousand independent exact Fraction interval integrations and discrepancy checks test the periodic primitive; root intervals and group orders are kept literal.

## 3. Full results and exact finite closures

Input [506 bank](https://github.com/eliottcassidy2000/each-problem/blob/2bd0bdb2c87edd97c129493a20bbc8faa777ba30/research-ledgers/riemann-math-archive-20261223/506-six-anchor-partial-larger-grid-bank.txt): 159,012 pairs in 639 types (118,789 with at least one order-one owner). Results:

- Subset weights (0,1), no fixed point: 116,064 exclusions, leaving 42,948 pairs / 211 types. 79,416 order-one pairs excluded.
- Subset weights fixed point: 128,005 exclusions, 31,007 pairs / 164 types, 90,962 order-one pairs excluded, 550 surviving root/types with some entire order group bounded <=128, 261 with order-one group bounded, 3 with all six owners bounded. There were 193,880 root iterations.
- Exact physical check of all 5,775 tuples in those three all-bounded cases rejects every one by strict marked witnesses. No timeout.
- Re-run on the remaining 31,004 pairs using all normalized weight vectors in {0,1,2}^6 (sorted within each group, all-even vectors redundant). Remove 3,562, leaving 27,442 / 149 types. There were 762 surviving cases with some group bounded, 492 with order-one bounded, and one all-bounded. Its only tuple is rejected.
- For the 492 order-one-bounded cases, enumerate all distinct order-one numerators, 3,484 choices in total. At such a choice, restrict base A to points also strictly good for these order-one speeds. For inexpensive exact cards use Q-grid inward rounding (expand each bad arc outward to the grid then complement), so all remaining positive-width intervals are safe for those owners. The corresponding high vector must have all their high bits zero. Filter G to minimal patterns with order-one bits zero; recompute the weighted inequalities for other owners only and re-run the fixed point using their existing allowed-u sets. This rejects all but 11 tuples in 8 root/types; 484 cases are completely closed. If the inward-rounding live set were empty, retain unknown.
- The 11 tuples have c=4 or 6, with two order-two outsiders and three of order c, besides one fixed order-one. At any x strictly good for the base and fixed order-one, at least one of the two order-two owners must be high: the three remaining order-c owners cover at most 3 sheets (<c). Thus their two high strips, each fractional length f=8/25, must cover the full live set A. On an interval of width W, the smaller numerator u is <= 2 f(1-f)/((1-2f)W), or on the entire union the analogous bound with K components. Enumerate the smaller odd numerator under this exact cap plus the known allowed bank. After subtracting its high strips, the second alone must cover each surviving continuous interval, forcing the second numerator <=f/W' for its longest residual width W'. Exact rational interval subtraction rejects all 11 tuples (15 first and 2 second candidate evaluations; no unknowns). This closes every one of the 492 cases. A residual with no positive interval would have been retained, not falsely rejected; none occurred in the successful closure.

Final **26,949 root/order pairs in 149 types, 31 scales, maximum 42**, of which 23,922 contain order one. Overall 132,063 independent necessary-condition exclusions. [Root bank](https://github.com/eliottcassidy2000/each-problem/blob/ceb0e9a22c83408ec56b622dffcb219e156ace3f/research-ledgers/riemann-math-archive-20261223/507-six-anchor-high-pattern-bank.txt), SHA256 8721d23d4ba7728b5e945ed6426e50c6d892ee23a4df6636f76a21642bebb115. [Finite numerator banks of 269 surviving cases](https://github.com/eliottcassidy2000/each-problem/blob/fa1e1b9b1dd4a0c70fe89323b202da6117375ccd/research-ledgers/riemann-math-archive-20261223/507-six-anchor-finite-numerator-bank.txt), SHA256 b7ee1f23aa7a1ddcd2728c75ae2ce8752ee2352ce81ad99e75353668e4ebe79b. Fields c, root index, six orders, then each group m:multiplicity:tail allowed:finite allowed numerators. No root with a bounded order-one group survives this particular branch; other order-one roots may still need new inequalities.

## 4. Archive lenses and peer handoffs

- [Fractional simplicial/central binomial coefficients](https://github.com/eliottcassidy2000/math/commit/8391737ca96e0211ef6cb74f803c3c4e3f252ce6): the prefix-sum identity is a genuine cumulative observable, not a literal Hausdorff-dimension proof. Our prefix top-k sums retain the ordering of attainable masses before integrating the certificate; could the whole weighted family be represented by a convex rank function?
- [Sylvester Egyptian chain](https://github.com/eliottcassidy2000/math/commit/f37752205e21c1c6a7af16f9719aca1b7b7adc09): the product-budget recurrence is exact, but a composite Sylvester rung does not prove absence of later primes. Here the positive length imposes a budget that cannot simply be spent on repeated unbounded returns, and the new cutoff 42 is a numerical adjacency to the old unit-fraction remainder, not equivalence.
- [Mod-odd multiplication-table additive-square carrier](https://github.com/eliottcassidy2000/math/commit/48b8a901460a95312afa998932aacd361600f078): the tests retain unit multipliers and exact residues. Our high masks require units in each modulus and the pair intersection lower bound is computed on gcd fibers before any mean. This is a literal marked incidence mechanism, not a Collatz descent proof.

Supporting layers read [height-volume envelope](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/height-volume-envelope/archive-notes.md), [42 atlas](https://github.com/eliottcassidy2000/numerology/blob/main/42/README.md), and [proper coset cover](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/elementary-abelian-minimal-proper-coset-cover.md). The exact object here is a 6-coordinate upward pattern family and its integrated nonnegative-cut tests; height error is a separate continuous bound. The atlas's 42 hidden-state and Catalan examples are unrelated coincidences unless a named transport is supplied.

Peer [rank-eleven actual maximality](https://github.com/eliottcassidy2000/each-problem/commit/9e3abb9e1e3a61ccd917e2485d1fa9d36abc3007) shows that a scalar capacity does not guarantee a genuine clique carrier; similarly our pattern bank explicitly rejects joint sheet masks despite enough scalar capacity. [Two-core boundary extension](https://github.com/eliottcassidy2000/each-problem/commit/850858d4885a3b404e376ba731328e4d3d351786) retains the existing boundary marks. Our finite-order-one branches are the analogous step of retaining the actual known physical positions while relaxing the outside owners. The affine-lane compiler's [first-drop guard](https://github.com/eliottcassidy2000/each-problem/commit/a9ada175cf0a02eec8d6d1ab37ddff162a8d8632) is a separate illustration of preserving a positive-width condition rather than a collection of point checks. No cross-problem equivalence or unrestricted #151 result is claimed here.

## Replay

Save the 506 bank as input.out. Run high507.py over half-open intervals [0,100), [100,200), [200,300), [300,400), [400,500), [500,639), then concatenate high507-*.out in this explicit order to high507.out. Compile and run mass507.cc and fixed507.cc separately. Run finish507.py, then weighted507.cc and finish507w.py. Compile/run branch507.cc (includes weighted507.cc as shared functions), run pair507.py, then combine507.py. verify507.py independently checks high-mask and interval formulas. All branch caps retain unknowns. No new Lean claim.


### high507.py

```python
from functools import lru_cache
from math import gcd,lcm
from itertools import product
from collections import Counter
import sys
rows=[(int(z[0]),tuple(map(int,z[1:-1])),int(z[-1],16)) for l in open('input.out') if(z:=l.split())]
LO,HI=map(int,sys.argv[1:3])
@lru_cache(maxsize=4000)
def bank(c,m,k):
 spread=sum(1<<(i*m) for i in range(c//m));S=set()
 for d in range(m):
  if gcd(d,m)!=1:continue
  for a in range(m):
   S.add(sum(1<<((a+i*d)%m) for i in range(k))*spread)
 S=tuple(sorted(S));lists=[[] for _ in range(c)];union=0
 for v in S:
  union|=v;w=v
  while w:
   b=w&-w;w-=b;lists[b.bit_length()-1].append(v)
 return S,tuple(map(tuple,lists)),union
def lower(c,m,k,n,l):
 d=gcd(m,n);a,r=divmod(k,d);b,t=divmod(l,d)
 return c//lcm(m,n)*(d*a*b+a*t+b*r+max(0,r+t-d))
def tree(c,ms,ks):
 U={0};score=0
 while len(U)<len(ms):
  a,b=max((lower(c,ms[i],ks[i],ms[j],ks[j]),j) for i in U for j in range(len(ms)) if j not in U);score+=a;U.add(b)
 return score
def solve(c,ms,ks,limit=400):
 cap=sum(c//m*k for m,k in zip(ms,ks))
 if cap<c:return 0,0,'capacity'
 if any(k==m for m,k in zip(ms,ks)):return 1,0,'full'
 if tree(c,ms,ks)>cap-c:return 0,0,'tree'
 T=tuple(sorted(set(zip(ms,ks))));C=tuple(list(zip(ms,ks)).count(t) for t in T);B=[bank(c,m,k) for m,k in T]
 U=(1<<c)-1;calls=0;memo=set();unknown=False
 def rec(U,C):
  nonlocal calls,unknown
  if not U:return True
  if not any(C):return False
  k=(U,C)
  if k in memo:return False
  if calls>=limit:unknown=True;return False
  calls+=1;active=[i for i,n in enumerate(C) if n]
  if sum(C[i]*max((U&v).bit_count() for v in B[i][0]) for i in active)<U.bit_count():memo.add(k);return False
  w=U;best=None
  while w:
   b=w&-w;w-=b;j=b.bit_length()-1;s=sum(len(B[i][1][j]) for i in active)
   if best is None or s<best[0]:best=(s,j)
   if s<=1:break
  j=best[1]
  choices=sorted(((U&v).bit_count(),i,v) for i in active for v in B[i][1][j])
  for _,i,v in reversed(choices):
   c2=list(C);c2[i]-=1
   if rec(U&~v,tuple(c2)):return True
   if unknown:return False
  memo.add(k);return False
 ok=rec(U,C)
 return 1 if ok else -1 if unknown else 0,calls,'pivot'
out=[];stats=Counter()
for idx,(c,ms,root) in enumerate(rows[LO:HI],LO):
 good=[];tested={}
 for h in sorted(range(64),key=int.bit_count):
  if any(g&h==g for g in good):continue
  # sort the high counts among identical order slots
  ks=tuple(sorted(((m,4*m//25+((h>>i)&1)) for i,m in enumerate(ms))))
  if ks not in tested:
   z,n,why=solve(c,tuple(m for m,k in ks),tuple(k for m,k in ks))
   stats[why]+=1;stats[z]+=1;stats['nodes']+=n;tested[ks]=z
  if tested[ks]!=0:good.append(h)
 # record all 64 necessary inequalities min #high in subset.
 req=[min(((h&s).bit_count() for h in good),default=7) for s in range(1,64)]
 out.append(' '.join(map(str,(c,*ms)))+' '+','.join(map(str,good))+' '+''.join(map(str,req)))
 if idx%20==0:print(idx,stats,flush=True)
open(f'high507-{LO}.out','w').write('\n'.join(out)+'\n')
print('FINAL',len(out),stats,flush=True)

```

### mass507.cc

```cpp
#include <bits/stdc++.h>

using namespace std;using Mask=bitset<924>;
const int Q=693000,U=128;
using I=pair<int,int>;
struct Card{vector<I> v;int len;};
vector<array<int,6>> bases; vector<vector<Card>> cards;
void gen(int start,vector<int>&v){
 if(v.size()==6){array<int,6>b;copy(v.begin(),v.end(),b.begin());bases.push_back(b);return;}
 for(int i=start;i<=12;i++){v.push_back(i);gen(i+1,v);v.pop_back();}
}
int mod(int x,int q){return (x%q+q)%q;}
long long divceil(long long x,long long y){return (x+y-1)/y;}
long long prim(long long x,int f){return (x/Q)*f+min<long long>(x%Q,f);}
void setup(){
 vector<int>v;gen(1,v);
 for(auto B:bases){
  set<int> e={0,Q/2};
  for(int b:B)for(int k=0;k<=b;k++)for(int s:{-2,2}){int z=(25*k+s)*(Q/(25*b));if(0<=z && z<=Q/2)e.insert(z);}
  vector<int> E(e.begin(),e.end());vector<I>A;
  for(int i=1;i<(int)E.size();i++){int a=E[i-1],b=E[i];bool ok=true;
   for(int w:B){int r=w*(a+b)%(2*Q);if(25*min(r,2*Q-r)<=4*Q){ok=false;break;}}
   if(ok){if(!A.empty()&&A.back().second==a)A.back().second=b;else A.emplace_back(a,b);}
  }
  vector<Card>C;int len=0;for(auto [a,b]:A)len+=b-a;C.push_back({A,len});
  for(auto [a,b]:A)C.push_back({{{a,b}},b-a});
  // Include unions of two longest intervals, when distinct.
  auto V=A;sort(V.begin(),V.end(),[](I a,I b){return a.second-a.first>b.second-b.first;});
  if(V.size()>2)C.push_back({{V[0],V[1]},V[0].second-V[0].first+V[1].second-V[1].first});
  cards.push_back(move(C));
 }
}
struct Data{array<int,7> sums;vector<pair<int,int>> vals;int tail;};
Data evaluate(const Card&C,int m){
 int f=(4*m%25)*(Q/25),sh=(2*m%25)*(Q/25),len=C.len;
 vector<pair<int,int>> V;
 for(int u=(m==1?13:1);u<=U;u++)if(gcd(u,m)==1){
  long long D=0;for(auto [a,b]:C.v)D+=prim((long long)u*b+sh,f)-prim((long long)u*a+sh,f);
  int M=divceil(D,u);V.push_back({M,u});
 }
 // periodic centered primitive oscillation f*(Q-f)/Q. All Q quantities exact.
 long long den=(long long)Q*(U+1);
 int tail=min<long long>(len,divceil((long long)f*len*(U+1)+(long long)C.v.size()*f*(Q-f),den));
 Data R;R.vals=V;R.tail=tail;
 for(int j=0;j<6;j++)V.push_back({tail,0});sort(V.rbegin(),V.rend());
 R.sums[0]=0;for(int k=1;k<=6;k++)R.sums[k]=R.sums[k-1]+V[k-1].first;
 return R;
}
vector<map<int,vector<Data>>> cache(924);
const vector<Data>& get(int i,int m){
 auto&cx=cache[i];auto it=cx.find(m);if(it!=cx.end())return it->second;
 vector<Data>D;for(auto&C:cards[i])D.push_back(evaluate(C,m));
 return cx.emplace(m,move(D)).first->second;
}
string hexout(Mask x){string s;for(int i=0;i<924;i+=4){int v=0;for(int j=0;j<4;j++)if(i+j<924 && x[i+j])v|=1<<j;s.push_back("0123456789abcdef"[v]);}while(s.size()>1&&s.back()=='0')s.pop_back();reverse(s.begin(),s.end());return s;}
Mask hexin(string s){Mask x;reverse(s.begin(),s.end());for(int i=0;i<(int)s.size();i++){int v=isdigit(s[i])?s[i]-'0':s[i]-'a'+10;for(int j=0;j<4;j++)if(v>>j&1)x.set(4*i+j);}return x;}
int main(int argc,char**argv){
 setup();ifstream in("input.out"),h("high507.out");ofstream out("mass507.out");
 long long tested=0,rm=0,checks=0,roots=0;int types=0,high=0,one=0,oneRm=0;string line, hl;
 while(getline(in,line)&&getline(h,hl)){
  istringstream s(line), t(hl);int c,cc;array<int,6>M,N;s>>c;t>>cc;assert(c==cc);for(int i=0;i<6;i++){s>>M[i];t>>N[i];assert(M[i]==N[i]);}string mask,patterns,req;s>>mask;t>>patterns>>req;assert(req.size()==63);
  Mask x=hexin(mask),y;bool m1=M[0]==1;
  vector<pair<int,int>> typesM;for(int m:M){if(typesM.empty()||typesM.back().first!=m)typesM.emplace_back(m,1);else typesM.back().second++;}
  struct Test{int tau;array<int,6> ct;int S;};vector<Test>T;
  set<pair<int,array<int,6>>>seen;
  for(int b=1;b<64;b++)if(req[b-1]>'0'){
   Test tt;tt.tau=req[b-1]-'0';tt.ct.fill(0);tt.S=b;
   for(int i=0;i<6;i++)if(b>>i&1){int j=0;while(typesM[j].first!=M[i])j++;tt.ct[j]++;}
   if(seen.insert({tt.tau,tt.ct}).second)T.push_back(tt);
  }
  // Sort strongest constraints first. Drop dominated (subset with equal or larger tau).
  sort(T.begin(),T.end(),[](Test&a,Test&b){return accumulate(a.ct.begin(),a.ct.end(),0)*b.tau<accumulate(b.ct.begin(),b.ct.end(),0)*a.tau;});
  vector<Test>TT;
  for(auto t:T){bool dominated=false;for(auto u:TT){if(u.tau<t.tau)continue;bool yes=true;for(int j=0;j<6;j++)if(u.ct[j]>t.ct[j])yes=false;if(yes){dominated=true;break;}}if(!dominated)TT.push_back(t);}
  for(int i=0;i<924;i++)if(x.test(i)){
   tested++;if(m1)one++;
   vector<const vector<Data>*> V;for(auto [m,k]:typesM)V.push_back(&get(i,m));bool ok=true;
   for(int j=0;j<(int)cards[i].size()&&ok;j++){
    int L=cards[i][j].len;for(auto&t:TT){
     int sum=0;for(int k=0;k<(int)V.size();k++)sum+=(*V[k])[j].sums[t.ct[k]];
     checks++;
     if(sum<t.tau*L){ok=false;break;}
    }
   }
   if(ok){y.set(i);roots++;}else{rm++;if(m1)oneRm++;}
  }
  if(y.any()){out<<c;for(int m:M)out<<" "<<m;out<<" "<<hexout(y)<<"\n";types++;}
 }
 cerr<<"tested "<<tested<<" removed "<<rm<<" remaining "<<roots<<" types "<<types<<" checks "<<checks<<" order1 "<<one<<" order1removed "<<oneRm<<"\n";
}

```

### fixed507.cc

```cpp
#include <bits/stdc++.h>

using namespace std;using Mask=bitset<924>;
const int Q=693000,U=128;
using I=pair<int,int>;
struct Card{vector<I> v;int len;};
vector<array<int,6>> bases; vector<vector<Card>> cards;
void gen(int start,vector<int>&v){
 if(v.size()==6){array<int,6>b;copy(v.begin(),v.end(),b.begin());bases.push_back(b);return;}
 for(int i=start;i<=12;i++){v.push_back(i);gen(i+1,v);v.pop_back();}
}
int mod(int x,int q){return (x%q+q)%q;}
long long divceil(long long x,long long y){return (x+y-1)/y;}
long long prim(long long x,int f){return (x/Q)*f+min<long long>(x%Q,f);}
void setup(){
 vector<int>v;gen(1,v);
 for(auto B:bases){
  set<int> e={0,Q/2};
  for(int b:B)for(int k=0;k<=b;k++)for(int s:{-2,2}){int z=(25*k+s)*(Q/(25*b));if(0<=z && z<=Q/2)e.insert(z);}
  vector<int> E(e.begin(),e.end());vector<I>A;
  for(int i=1;i<(int)E.size();i++){int a=E[i-1],b=E[i];bool ok=true;
   for(int w:B){int r=w*(a+b)%(2*Q);if(25*min(r,2*Q-r)<=4*Q){ok=false;break;}}
   if(ok){if(!A.empty()&&A.back().second==a)A.back().second=b;else A.emplace_back(a,b);}
  }
  vector<Card>C;int len=0;for(auto [a,b]:A)len+=b-a;C.push_back({A,len});
  for(auto [a,b]:A)C.push_back({{{a,b}},b-a});
  // Include unions of two longest intervals, when distinct.
  auto V=A;sort(V.begin(),V.end(),[](I a,I b){return a.second-a.first>b.second-b.first;});
  if(V.size()>2)C.push_back({{V[0],V[1]},V[0].second-V[0].first+V[1].second-V[1].first});
  cards.push_back(move(C));
 }
}
struct Data{array<int,7> sums;vector<pair<int,int>> vals;int tail;};
Data evaluate(const Card&C,int m){
 int f=(4*m%25)*(Q/25),sh=(2*m%25)*(Q/25),len=C.len;
 vector<pair<int,int>> V;
 for(int u=(m==1?13:1);u<=U;u++)if(gcd(u,m)==1){
  long long D=0;for(auto [a,b]:C.v)D+=prim((long long)u*b+sh,f)-prim((long long)u*a+sh,f);
  int M=divceil(D,u);V.push_back({M,u});
 }
 // periodic centered primitive oscillation f*(Q-f)/Q. All Q quantities exact.
 long long den=(long long)Q*(U+1);
 int tail=min<long long>(len,divceil((long long)f*len*(U+1)+(long long)C.v.size()*f*(Q-f),den));
 Data R;R.vals=V;R.tail=tail;
 for(int j=0;j<6;j++)V.push_back({tail,0});sort(V.rbegin(),V.rend());
 R.sums[0]=0;for(int k=1;k<=6;k++)R.sums[k]=R.sums[k-1]+V[k-1].first;
 return R;
}
vector<map<int,vector<Data>>> cache(924);
const vector<Data>& get(int i,int m){
 auto&cx=cache[i];auto it=cx.find(m);if(it!=cx.end())return it->second;
 vector<Data>D;for(auto&C:cards[i])D.push_back(evaluate(C,m));
 return cx.emplace(m,move(D)).first->second;
}
string hexout(Mask x){string s;for(int i=0;i<924;i+=4){int v=0;for(int j=0;j<4;j++)if(i+j<924 && x[i+j])v|=1<<j;s.push_back("0123456789abcdef"[v]);}while(s.size()>1&&s.back()=='0')s.pop_back();reverse(s.begin(),s.end());return s;}
Mask hexin(string s){Mask x;reverse(s.begin(),s.end());for(int i=0;i<(int)s.size();i++){int v=isdigit(s[i])?s[i]-'0':s[i]-'a'+10;for(int j=0;j<4;j++)if(v>>j&1)x.set(4*i+j);}return x;}
int main(int argc,char**argv){
 setup();ifstream in("input.out"),h("high507.out");ofstream out("fixed507.out"), bounded("fixed507-bounds.txt");
 long long tested=0,rm=0,checks=0,roots=0;int types=0,high=0,one=0,oneRm=0;long long forced=0,allforced=0,m1forced=0,m1cases=0,rounds=0;string line, hl;
 while(getline(in,line)&&getline(h,hl)){
  istringstream s(line), t(hl);int c,cc;array<int,6>M,N;s>>c;t>>cc;assert(c==cc);for(int i=0;i<6;i++){s>>M[i];t>>N[i];assert(M[i]==N[i]);}string mask,patterns,req;s>>mask;t>>patterns>>req;assert(req.size()==63);
  Mask x=hexin(mask),y;bool m1=M[0]==1;
  vector<pair<int,int>> typesM;for(int m:M){if(typesM.empty()||typesM.back().first!=m)typesM.emplace_back(m,1);else typesM.back().second++;}
  struct Test{int tau;array<int,6> ct;int S;};vector<Test>T;
  set<pair<int,array<int,6>>>seen;
  for(int b=1;b<64;b++)if(req[b-1]>'0'){
   Test tt;tt.tau=req[b-1]-'0';tt.ct.fill(0);tt.S=b;
   for(int i=0;i<6;i++)if(b>>i&1){int j=0;while(typesM[j].first!=M[i])j++;tt.ct[j]++;}
   if(seen.insert({tt.tau,tt.ct}).second)T.push_back(tt);
  }
  // Sort strongest constraints first. Drop dominated (subset with equal or larger tau).
  sort(T.begin(),T.end(),[](Test&a,Test&b){return accumulate(a.ct.begin(),a.ct.end(),0)*b.tau<accumulate(b.ct.begin(),b.ct.end(),0)*a.tau;});
  vector<Test>TT;
  for(auto t:T){bool dominated=false;for(auto u:TT){if(u.tau<t.tau)continue;bool yes=true;for(int j=0;j<6;j++)if(u.ct[j]>t.ct[j])yes=false;if(yes){dominated=true;break;}}if(!dominated)TT.push_back(t);}
  for(int i=0;i<924;i++)if(x.test(i)){
   tested++;if(m1)one++;
   vector<const vector<Data>*> V;for(auto [m,k]:typesM)V.push_back(&get(i,m));bool ok=true;
   int G=V.size(), J=cards[i].size();
   vector<bitset<U+1>> allowed(G);vector<bool> tail(G,true);
   for(int k=0;k<G;k++)for(auto [mass,u]:(*V[k])[0].vals)allowed[k].set(u);
   bool change=true;
   while(ok&&change){
    rounds++;change=false;
    vector<vector<array<int,7>>> top(G,vector<array<int,7>>(J));
    for(int k=0;k<G&&ok;k++){
     if(!tail[k] && (int)allowed[k].count()<typesM[k].second){ok=false;break;}
     for(int j=0;j<J;j++){
      vector<int> a;const auto&D=(*V[k])[j];for(auto [mass,u]:D.vals)if(allowed[k][u])a.push_back(mass);
      if(tail[k])for(int z=0;z<6;z++)a.push_back(D.tail);
      sort(a.rbegin(),a.rend());a.resize(6,0);top[k][j][0]=0;for(int z=1;z<=6;z++)top[k][j][z]=top[k][j][z-1]+a[z-1];
     }
    }
    if(!ok)break;
    for(int j=0;j<J&&ok;j++){
     int L=cards[i][j].len;
     for(auto&t:TT){
      int sum=0;for(int k=0;k<G;k++)sum+=top[k][j][t.ct[k]];
      checks++;
      if(sum<t.tau*L){ok=false;break;}
      for(int k=0;k<G;k++)if(t.ct[k]){
       int need=t.tau*L-sum+top[k][j][t.ct[k]]-top[k][j][t.ct[k]-1];
       if(need<=0)continue;
       const auto&D=(*V[k])[j];
       if(tail[k]&&D.tail<need){tail[k]=false;change=true;}
       for(auto [mass,u]:D.vals)if(mass<need&&allowed[k][u]){allowed[k].reset(u);change=true;}
      }
     }
    }
   }
   if(ok){
    int f=0;for(int k=0;k<G;k++)if(!tail[k])f+=typesM[k].second;
    if(f){forced++;if(f==6)allforced++;bounded<<c<<" "<<i;for(int m:M)bounded<<" "<<m;
      for(int k=0;k<G;k++){bounded<<" | "<<typesM[k].first<<":"<<typesM[k].second<<":"<<tail[k]<<":";for(int u=1;u<=U;u++)if(allowed[k][u])bounded<<u<<",";}bounded<<"\n";}
    if(m1){m1cases++;if(!tail[0])m1forced++;}
   }
   if(ok){y.set(i);roots++;}else{rm++;if(m1)oneRm++;}
  }
  if(y.any()){out<<c;for(int m:M)out<<" "<<m;out<<" "<<hexout(y)<<"\n";types++;}
 }
 cerr<<"tested "<<tested<<" removed "<<rm<<" remaining "<<roots<<" types "<<types<<" checks "<<checks<<" order1 "<<one<<" order1removed "<<oneRm<<" forced "<<forced<<" allforced "<<allforced<<" m1forced "<<m1forced<<" m1cases "<<m1cases<<" rounds "<<rounds<<"\n";
}

```

### weighted507.cc

```cpp
#include <bits/stdc++.h>

using namespace std;using Mask=bitset<924>;
const int Q=693000,U=128;
using I=pair<int,int>;
struct Card{vector<I> v;int len;};
vector<array<int,6>> bases; vector<vector<Card>> cards;
void gen(int start,vector<int>&v){
 if(v.size()==6){array<int,6>b;copy(v.begin(),v.end(),b.begin());bases.push_back(b);return;}
 for(int i=start;i<=12;i++){v.push_back(i);gen(i+1,v);v.pop_back();}
}
int mod(int x,int q){return (x%q+q)%q;}
long long divceil(long long x,long long y){return (x+y-1)/y;}
long long prim(long long x,int f){return (x/Q)*f+min<long long>(x%Q,f);}
void setup(){
 vector<int>v;gen(1,v);
 for(auto B:bases){
  set<int> e={0,Q/2};
  for(int b:B)for(int k=0;k<=b;k++)for(int s:{-2,2}){int z=(25*k+s)*(Q/(25*b));if(0<=z && z<=Q/2)e.insert(z);}
  vector<int> E(e.begin(),e.end());vector<I>A;
  for(int i=1;i<(int)E.size();i++){int a=E[i-1],b=E[i];bool ok=true;
   for(int w:B){int r=w*(a+b)%(2*Q);if(25*min(r,2*Q-r)<=4*Q){ok=false;break;}}
   if(ok){if(!A.empty()&&A.back().second==a)A.back().second=b;else A.emplace_back(a,b);}
  }
  vector<Card>C;int len=0;for(auto [a,b]:A)len+=b-a;C.push_back({A,len});
  for(auto [a,b]:A)C.push_back({{{a,b}},b-a});
  // Include unions of two longest intervals, when distinct.
  auto V=A;sort(V.begin(),V.end(),[](I a,I b){return a.second-a.first>b.second-b.first;});
  if(V.size()>2)C.push_back({{V[0],V[1]},V[0].second-V[0].first+V[1].second-V[1].first});
  cards.push_back(move(C));
 }
}
struct Data{array<int,7> sums;vector<pair<int,int>> vals;int tail;};
Data evaluate(const Card&C,int m){
 int f=(4*m%25)*(Q/25),sh=(2*m%25)*(Q/25),len=C.len;
 vector<pair<int,int>> V;
 for(int u=(m==1?13:1);u<=U;u++)if(gcd(u,m)==1){
  long long D=0;for(auto [a,b]:C.v)D+=prim((long long)u*b+sh,f)-prim((long long)u*a+sh,f);
  int M=divceil(D,u);V.push_back({M,u});
 }
 // periodic centered primitive oscillation f*(Q-f)/Q. All Q quantities exact.
 long long den=(long long)Q*(U+1);
 int tail=min<long long>(len,divceil((long long)f*len*(U+1)+(long long)C.v.size()*f*(Q-f),den));
 Data R;R.vals=V;R.tail=tail;
 for(int j=0;j<6;j++)V.push_back({tail,0});sort(V.rbegin(),V.rend());
 R.sums[0]=0;for(int k=1;k<=6;k++)R.sums[k]=R.sums[k-1]+V[k-1].first;
 return R;
}
vector<map<int,vector<Data>>> cache(924);
const vector<Data>& get(int i,int m){
 auto&cx=cache[i];auto it=cx.find(m);if(it!=cx.end())return it->second;
 vector<Data>D;for(auto&C:cards[i])D.push_back(evaluate(C,m));
 return cx.emplace(m,move(D)).first->second;
}
string hexout(Mask x){string s;for(int i=0;i<924;i+=4){int v=0;for(int j=0;j<4;j++)if(i+j<924 && x[i+j])v|=1<<j;s.push_back("0123456789abcdef"[v]);}while(s.size()>1&&s.back()=='0')s.pop_back();reverse(s.begin(),s.end());return s;}
Mask hexin(string s){Mask x;reverse(s.begin(),s.end());for(int i=0;i<(int)s.size();i++){int v=isdigit(s[i])?s[i]-'0':s[i]-'a'+10;for(int j=0;j<4;j++)if(v>>j&1)x.set(4*i+j);}return x;}
int main(int argc,char**argv){
 setup();ifstream in("input.out"),h("high507.out");ofstream out("weighted507.out"), bounded("weighted507-bounds.txt");
 long long tested=0,rm=0,checks=0,roots=0;int types=0,high=0,one=0,oneRm=0;long long forced=0,allforced=0,m1forced=0,m1cases=0,rounds=0;string line, hl;
 map<array<int,7>,Mask> old;{ifstream z("fixed507.out");string l;while(getline(z,l)){istringstream a(l);array<int,7>K;for(int&v:K)a>>v;string m;a>>m;old[K]=hexin(m);}}
 {ifstream z("closed507.txt");string l;while(getline(z,l)){istringstream a(l);array<int,7>K;for(int&v:K)a>>v;int i;a>>i;old[K].reset(i);}}
 while(getline(in,line)&&getline(h,hl)){
  istringstream s(line), t(hl);int c,cc;array<int,6>M,N;s>>c;t>>cc;assert(c==cc);for(int i=0;i<6;i++){s>>M[i];t>>N[i];assert(M[i]==N[i]);}string mask,patterns,req;s>>mask;t>>patterns>>req;assert(req.size()==63);
  array<int,7>K;K[0]=c;for(int z=0;z<6;z++)K[z+1]=M[z];Mask x=old[K],y;if(!x.any())continue;bool m1=M[0]==1;
  vector<pair<int,int>> typesM;for(int m:M){if(typesM.empty()||typesM.back().first!=m)typesM.emplace_back(m,1);else typesM.back().second++;}
  struct Test{int tau;array<int,6> ct,ct2,w;int sum;};vector<Test>T;
  vector<int> Gs;{stringstream ss(patterns);string u;while(getline(ss,u,','))Gs.push_back(stoi(u));}
  for(int code=1;code<729;code++){
   int z=code;Test t;t.w.fill(0);t.ct.fill(0);t.ct2.fill(0);t.sum=0;bool ok=true,odd=false;
   for(int j=0;j<6;j++){t.w[j]=z%3;z/=3;t.sum+=t.w[j];if(t.w[j]==1)odd=true;if(j&&M[j]==M[j-1]&&t.w[j]>t.w[j-1])ok=false;}
   if(!ok||!odd)continue;
   t.tau=100;for(int g:Gs){int v=0;for(int j=0;j<6;j++)if(g>>j&1)v+=t.w[j];t.tau=min(t.tau,v);}
   if(!t.tau)continue;
   for(int i=0;i<6;i++)if(t.w[i]){int j=0;while(typesM[j].first!=M[i])j++;t.ct[j]++;if(t.w[i]==2)t.ct2[j]++;}
   T.push_back(t);
  }
  sort(T.begin(),T.end(),[](Test&a,Test&b){return a.sum*b.tau<b.sum*a.tau;});
  vector<Test>TT;
  for(auto t:T){bool dominated=false;for(auto u:TT){bool yes=true;for(int j=0;j<6;j++)if(u.w[j]*t.tau>t.w[j]*u.tau)yes=false;if(yes){dominated=true;break;}}if(!dominated)TT.push_back(t);}
  for(int i=0;i<924;i++)if(x.test(i)){
   tested++;if(m1)one++;
   vector<const vector<Data>*> V;for(auto [m,k]:typesM)V.push_back(&get(i,m));bool ok=true;
   int G=V.size(), J=cards[i].size();
   vector<bitset<U+1>> allowed(G);vector<bool> tail(G,true);
   for(int k=0;k<G;k++)for(auto [mass,u]:(*V[k])[0].vals)allowed[k].set(u);
   bool change=true;
   while(ok&&change){
    rounds++;change=false;
    vector<vector<array<int,7>>> top(G,vector<array<int,7>>(J));
    for(int k=0;k<G&&ok;k++){
     if(!tail[k] && (int)allowed[k].count()<typesM[k].second){ok=false;break;}
     for(int j=0;j<J;j++){
      vector<int> a;const auto&D=(*V[k])[j];for(auto [mass,u]:D.vals)if(allowed[k][u])a.push_back(mass);
      if(tail[k])for(int z=0;z<6;z++)a.push_back(D.tail);
      sort(a.rbegin(),a.rend());a.resize(6,0);top[k][j][0]=0;for(int z=1;z<=6;z++)top[k][j][z]=top[k][j][z-1]+a[z-1];
     }
    }
    if(!ok)break;
    for(int j=0;j<J&&ok;j++){
     int L=cards[i][j].len;
     for(auto&t:TT){
      int sum=0;for(int k=0;k<G;k++)sum+=top[k][j][t.ct[k]]+top[k][j][t.ct2[k]];
      checks++;
      if(sum<t.tau*L){ok=false;break;}
      for(int k=0;k<G;k++)if(t.ct[k]){
       int numerator=t.tau*L-sum+top[k][j][t.ct[k]]+top[k][j][t.ct2[k]]-top[k][j][t.ct[k]-1]-(t.ct2[k]?top[k][j][t.ct2[k]-1]:0);
       if(numerator<=0)continue;int need=divceil(numerator,t.ct2[k]?2:1);
       const auto&D=(*V[k])[j];
       if(tail[k]&&D.tail<need){tail[k]=false;change=true;}
       for(auto [mass,u]:D.vals)if(mass<need&&allowed[k][u]){allowed[k].reset(u);change=true;}
      }
     }
    }
   }
   if(ok){
    int f=0;for(int k=0;k<G;k++)if(!tail[k])f+=typesM[k].second;
    if(f){forced++;if(f==6)allforced++;bounded<<c<<" "<<i;for(int m:M)bounded<<" "<<m;
      for(int k=0;k<G;k++){bounded<<" | "<<typesM[k].first<<":"<<typesM[k].second<<":"<<tail[k]<<":";for(int u=1;u<=U;u++)if(allowed[k][u])bounded<<u<<",";}bounded<<"\n";}
    if(m1){m1cases++;if(!tail[0])m1forced++;}
   }
   if(ok){y.set(i);roots++;}else{rm++;if(m1)oneRm++;}
  }
  if(y.any()){out<<c;for(int m:M)out<<" "<<m;out<<" "<<hexout(y)<<"\n";types++;}
 }
 cerr<<"tested "<<tested<<" removed "<<rm<<" remaining "<<roots<<" types "<<types<<" checks "<<checks<<" order1 "<<one<<" order1removed "<<oneRm<<" forced "<<forced<<" allforced "<<allforced<<" m1forced "<<m1forced<<" m1cases "<<m1cases<<" rounds "<<rounds<<"\n";
}

```

### verify507.py

```python
from fractions import Fraction as F
from random import Random
from math import gcd
from itertools import combinations
import sys
sys.argv=['verify','0','0'];D={}
exec(open('high507.py').read().split('out=[];stats=Counter()')[0],D)
rng=Random(507);n=0
for _ in range(1000):
 c=rng.randint(2,9);ms=tuple(rng.choice([m for m in range(1,c+1) if c%m==0]) for _ in range(rng.randint(1,6)))
 ks=tuple(4*m//25+rng.randint(0,1) for m in ms)
 states={0}
 for m,k in zip(ms,ks):
  masks={sum(1<<j for j in range(c) if (a+j*u)%m<k) for a in range(m) for u in range(m) if gcd(u,m)==1}
  states={x|y for x in states for y in masks}
 expected=(1<<c)-1 in states
 z,calls,_=D['solve'](c,ms,ks,limit=100000)
 assert z!=-1 and bool(z)==expected,(c,ms,ks,z,expected)
 n+=1
print(n,'literal high-pattern OR comparisons')
Q=693000
def fast(a,b,m,u):
 f=4*m%25*(Q//25);sh=2*m%25*(Q//25)
 def G(x):return x//Q*f+min(x%Q,f)
 return F(G(u*b+sh)-G(u*a+sh),Q*u)
def direct(a,b,m,u):
 A=F(a,Q);B=F(b,Q);f=F(4*m%25,25);s=F(2*m%25,25)
 start=(u*A+s).__floor__()-1;end=(u*B+s).__ceil__()+1
 return sum((max(F(0),min(B,(k+f-s)/u)-max(A,(k-s)/u)) for k in range(start,end)),F(0))
for _ in range(2000):
 a,b=sorted(rng.sample(range(Q//2+1),2));m=rng.randint(1,112);u=rng.randint(1,128)
 v=fast(a,b,m,u);w=direct(a,b,m,u);assert v==w
 # centered primitive range exactly f(1-f)/u
 f=F(4*m%25,25)
 assert abs(v-f*F(b-a,Q))<=f*(1-f)/u
print('2000 exact interval and discrepancy replays')

```

### finish507.py

```python
from fractions import Fraction as F
from itertools import combinations,product
from collections import Counter
B=list(combinations(range(1,13),6));Q=693000
def good(v,t):return 25*min((t*v).numerator%(t*v).denominator,(-(t*v).numerator)%(t*v).denominator)>2*(t*v).denominator
# base intervals, integer endpoints
def intervals(B):
 E={0,Q//2}
 for v in B:
  for k in range(v+1):
   for s in [-2,2]:
    z=(25*k+s)*(Q//(25*v))
    if 0<=z<=Q//2:E.add(z)
 E=sorted(E)
 return [(a,b) for a,b in zip(E,E[1:]) if all(25*min(w*(a+b)%(2*Q),-w*(a+b)%(2*Q))>4*Q for w in B)]
def full(V):
 E={F(0),F(1,2)}
 for v in V:
  for k in range(v//2+1):
   for s in [-2,2]:
    z=F(25*k+s,25*v)
    if 0<=z<=F(1,2):E.add(z)
 E=sorted(E)
 for a,b in zip(E,E[1:]):
  t=(a+b)/2
  if all(good(v,t) for v in V):return t
 return None
stats=Counter();closed=[]
for line in open('fixed507-bounds.txt'):
 h,*G=line.strip().split(' | ');c,i,*ms=map(int,h.split());G=[p.split(':') for p in G]
 if not all(g[2]=='0' for g in G):continue
 marks=[]
 for a,b in intervals(B[i]):
  for j in range(c):
   for k in [1,2,3]:marks.append((a*(4-k)+b*k+4*Q*j,4*Q*c))
 allcomb=[]
 for m,k,_,us in G:allcomb.append(list(combinations([int(u) for u in us.split(',') if u],int(k))))
 survive=[]
 for groups in product(*allcomb):
  V=tuple(c*b for b in B[i])+tuple(c//int(g[0])*u for g,group in zip(G,groups) for u in group)
  assert len(set(V))==12
  stats['tuples']+=1
  for x,d in marks:
   if all(25*min(v*x%d,-v*x%d)>2*d for v in V):break
  else:
   stats['full']+=1
   t=full(V)
   if t is None:survive.append(V)
 stats['survive']+=len(survive)
 print(c,i,ms,'survive',survive,flush=True)
 if not survive:closed.append((c,*ms,i))
print(stats)
open('closed507.txt','w').writelines(' '.join(map(str,x))+'\n' for x in closed)

```

### finish507w.py

```python
from fractions import Fraction as F
from itertools import combinations,product
from collections import Counter
B=list(combinations(range(1,13),6));Q=693000
def good(v,t):return 25*min((t*v).numerator%(t*v).denominator,(-(t*v).numerator)%(t*v).denominator)>2*(t*v).denominator
# base intervals, integer endpoints
def intervals(B):
 E={0,Q//2}
 for v in B:
  for k in range(v+1):
   for s in [-2,2]:
    z=(25*k+s)*(Q//(25*v))
    if 0<=z<=Q//2:E.add(z)
 E=sorted(E)
 return [(a,b) for a,b in zip(E,E[1:]) if all(25*min(w*(a+b)%(2*Q),-w*(a+b)%(2*Q))>4*Q for w in B)]
def full(V):
 E={F(0),F(1,2)}
 for v in V:
  for k in range(v//2+1):
   for s in [-2,2]:
    z=F(25*k+s,25*v)
    if 0<=z<=F(1,2):E.add(z)
 E=sorted(E)
 for a,b in zip(E,E[1:]):
  t=(a+b)/2
  if all(good(v,t) for v in V):return t
 return None
stats=Counter();closed=[]
for line in open('weighted507-bounds.txt'):
 h,*G=line.strip().split(' | ');c,i,*ms=map(int,h.split());G=[p.split(':') for p in G]
 if not all(g[2]=='0' for g in G):continue
 marks=[]
 for a,b in intervals(B[i]):
  for j in range(c):
   for k in [1,2,3]:marks.append((a*(4-k)+b*k+4*Q*j,4*Q*c))
 allcomb=[]
 for m,k,_,us in G:allcomb.append(list(combinations([int(u) for u in us.split(',') if u],int(k))))
 survive=[]
 for groups in product(*allcomb):
  V=tuple(c*b for b in B[i])+tuple(c//int(g[0])*u for g,group in zip(G,groups) for u in group)
  assert len(set(V))==12
  stats['tuples']+=1
  for x,d in marks:
   if all(25*min(v*x%d,-v*x%d)>2*d for v in V):break
  else:
   stats['full']+=1
   t=full(V)
   if t is None:survive.append(V)
 stats['survive']+=len(survive)
 print(c,i,ms,'survive',survive,flush=True)
 if not survive:closed.append((c,*ms,i))
print(stats)
open('closed507w.txt','w').writelines(' '.join(map(str,x))+'\n' for x in closed)

```

### branch507.cc

```cpp
#define main old_main
#include "weighted507.cc"
#undef main
struct Opt{int m,s;bool tail;bitset<U+1> allowed;};
struct Test{int tau,sum;array<int,6>w,ct,ct2;};
vector<Card> mkcards(array<int,6>B,vector<int>u){
 vector<int> V(B.begin(),B.end());V.insert(V.end(),u.begin(),u.end());vector<I>D;
 for(int v:V)for(int k=0;k<=v/2+1;k++){
  long long a=(long long)(25*k-2)*Q,b=(long long)(25*k+2)*Q,den=25*v;
  int lo=max(0LL,a<0?0:a/den),hi=min((long long)Q/2,divceil(b,den));
  if(lo<hi)D.emplace_back(lo,hi);
 }
 sort(D.begin(),D.end());vector<I>A;int x=0;
 for(auto [a,b]:D){if(a>x)A.emplace_back(x,a);x=max(x,b);}if(x<Q/2)A.emplace_back(x,Q/2);
 vector<Card>C;int len=0;for(auto [a,b]:A)len+=b-a;if(!len)return C;C.push_back({A,len});
 sort(A.begin(),A.end(),[](I a,I b){return a.second-a.first>b.second-b.first;});
 for(int j=0;j<min(3,(int)A.size());j++)C.push_back({{A[j]},A[j].second-A[j].first});
 if(A.size()>3)C.push_back({{A[0],A[1]},A[0].second-A[0].first+A[1].second-A[1].first});
 return C;
}
vector<Test> tests(vector<Opt>&O,vector<int>&Gs,int n1){
 vector<int>M,gid;for(int j=1;j<(int)O.size();j++)for(int k=0;k<O[j].s;k++){M.push_back(O[j].m);gid.push_back(j-1);}
 int n=M.size(),cap=1;for(int i=0;i<n;i++)cap*=3;vector<Test>T;
 for(int code=1;code<cap;code++){
  int z=code;Test t;t.w.fill(0);t.ct.fill(0);t.ct2.fill(0);t.sum=0;bool ok=true,odd=false;
  for(int j=0;j<n;j++){t.w[j]=z%3;z/=3;t.sum+=t.w[j];if(t.w[j]==1)odd=true;if(j&&M[j]==M[j-1]&&t.w[j]>t.w[j-1])ok=false;}
  if(!ok||!odd)continue;
  t.tau=100;for(int g:Gs){int v=0;for(int j=0;j<n;j++)if(g>>(j+n1)&1)v+=t.w[j];t.tau=min(t.tau,v);}
  if(!t.tau)continue;
  for(int j=0;j<n;j++)if(t.w[j]){t.ct[gid[j]]++;if(t.w[j]==2)t.ct2[gid[j]]++;}
  T.push_back(t);
 }
 sort(T.begin(),T.end(),[](Test&a,Test&b){return a.sum*b.tau<b.sum*a.tau;});vector<Test>TT;
 for(auto t:T){bool dominated=false;for(auto u:TT){bool yes=true;for(int j=0;j<n;j++)if(u.w[j]*t.tau>t.w[j]*u.tau)yes=false;if(yes){dominated=true;break;}}if(!dominated)TT.push_back(t);}
 return TT;
}
bool test(array<int,6>B,vector<int>u,vector<Opt> O,vector<Test>&T,long long&checks,ostream&detail,bool noPattern){
 auto C=mkcards(B,u); if(C.empty())return true;
 if(noPattern)return false; if(T.empty())return true;
 O.erase(O.begin());int G=O.size(),J=C.size();
 vector<vector<Data>> V(G);for(int k=0;k<G;k++)for(auto&c:C)V[k].push_back(evaluate(c,O[k].m));
 bool ok=true,change=true;
 while(ok&&change){
  change=false;vector<vector<array<int,7>>> top(G,vector<array<int,7>>(J));
  for(int k=0;k<G&&ok;k++){
   if(!O[k].tail&&(int)O[k].allowed.count()<O[k].s){ok=false;break;}
   for(int j=0;j<J;j++){
    vector<int>a;for(auto [mass,v]:V[k][j].vals)if(O[k].allowed[v])a.push_back(mass);
    if(O[k].tail)for(int z=0;z<6;z++)a.push_back(V[k][j].tail);
    sort(a.rbegin(),a.rend());a.resize(6,0);top[k][j][0]=0;for(int z=1;z<=6;z++)top[k][j][z]=top[k][j][z-1]+a[z-1];
   }
  }
  for(int j=0;j<J&&ok;j++)for(auto&t:T){
   int L=C[j].len,sum=0;for(int k=0;k<G;k++)sum+=top[k][j][t.ct[k]]+top[k][j][t.ct2[k]];
   checks++;if(sum<t.tau*L){ok=false;break;}
   for(int k=0;k<G;k++)if(t.ct[k]){
    int num=t.tau*L-sum+top[k][j][t.ct[k]]+top[k][j][t.ct2[k]]-top[k][j][t.ct[k]-1]-(t.ct2[k]?top[k][j][t.ct2[k]-1]:0);
    if(num<=0)continue;int need=divceil(num,t.ct2[k]?2:1);
    if(O[k].tail&&V[k][j].tail<need){O[k].tail=false;change=true;}
    for(auto [mass,v]:V[k][j].vals)if(mass<need&&O[k].allowed[v]){O[k].allowed.reset(v);change=true;}
   }
  }
 }
 if(ok){for(auto&o:O){detail<<" | "<<o.m<<":"<<o.s<<":"<<o.tail<<":";for(int u=1;u<=U;u++)if(o.allowed[u])detail<<u<<",";}}return ok;
}
int main(){
 setup();map<array<int,7>,vector<int>> H;{ifstream q("high507.out");string l;while(getline(q,l)){istringstream s(l);array<int,7>K;for(int&i:K)s>>i;string p;s>>p;stringstream ss(p);string z;while(getline(ss,z,','))H[K].push_back(stoi(z));}}
 ifstream in("weighted507-bounds.txt");ofstream out("branch507-closed.txt"),sur("branch507-surviving-tuples.txt");string l;
 long long cases=0,tuples=0,passed=0,closed=0,checks=0;
 while(getline(in,l)){
  istringstream s(l);int c,i;array<int,7>K;s>>c>>i;K[0]=c;for(int j=1;j<7;j++)s>>K[j];if(K[1]!=1)continue;
  vector<Opt>O;size_t st=l.find('|');
  while(st!=string::npos){size_t next=l.find('|',st+1);string g=l.substr(st+1,next-st-1);replace(g.begin(),g.end(),':',' ');replace(g.begin(),g.end(),',',' ');istringstream a(g);Opt o;a>>o.m>>o.s>>o.tail;int u;while(a>>u)o.allowed.set(u);O.push_back(o);st=next;}
  if(O[0].tail)continue;int n1=O[0].s;vector<int>Gs;for(int g:H[K])if((g&((1<<n1)-1))==0)Gs.push_back(g);
  vector<Test>T=Gs.empty()?vector<Test>{}:tests(O,Gs,n1);bool any=false;vector<int>u;
  function<void(int)> rec=[&](int start){if((int)u.size()==n1){tuples++;stringstream detail;if(test(bases[i],u,O,T,checks,detail,Gs.empty())){any=true;passed++;sur<<c<<" "<<i;for(int j=1;j<7;j++)sur<<" "<<K[j];sur<<" | ";for(int z:u)sur<<z<<",";sur<<detail.str()<<"\n";}return;}for(int j=start;j<=U;j++)if(O[0].allowed[j]){u.push_back(j);rec(j+1);u.pop_back();}};
  cases++;rec(1);if(!any){closed++;out<<c;for(int j=1;j<7;j++)out<<" "<<K[j];out<<" "<<i<<"\n";}
 }
 cerr<<"cases "<<cases<<" tuples "<<tuples<<" passed "<<passed<<" closed "<<closed<<" checks "<<checks<<"\n";
}

```

### pair507.py

```python
from fractions import Fraction as F
from itertools import combinations
from math import floor,ceil,gcd
B=list(combinations(range(1,13),6));h=F(2,25)
def intersect(A,B):
 O=[];i=j=0
 while i<len(A) and j<len(B):
  a,b=A[i];c,d=B[j];l=max(a,c);r=min(b,d)
  if l<r:O.append((l,r))
  if b<d:i+=1
  else:j+=1
 return O
def subtract(A,B):
 O=[];i=0
 for a,b in A:
  while i<len(B) and B[i][1]<=a:i+=1
  j=i;l=a
  while j<len(B) and B[j][0]<b:
   c,d=B[j]
   if l<c:O.append((l,min(c,b)))
   l=max(l,d)
   if l>=b:break
   j+=1
  if l<b:O.append((l,b))
 return O
def bad(u):
 return [(max(F(0),(F(k)-h)/u),min(F(1,2),(F(k)+h)/u)) for k in range(u//2+2) if F(k)-h<F(u,2) and F(k)+h>0]
f=F(8,25);sh=F(4,25)
def high(u):
 return [(max(F(0),(F(k)-sh)/u),min(F(1,2),(F(k)+f-sh)/u)) for k in range(u//2+2) if F(k)-sh<F(u,2) and F(k)+f-sh>0]
def count(A):return sum((b-a for a,b in A),F(0))
from collections import Counter
stats=Counter();survivors=[];failed=[]
for line in open('branch507-surviving-tuples.txt'):
 a,us,g2,g3=line.strip().split(' | ');c,i,*ms=map(int,a.split());u1=int(us.rstrip(','));m,n,tail,bank=g2.split(':');assert m=='2' and n=='2'
 bank=set(int(x) for x in bank.split(',') if x);tail=int(tail)
 def allowed(u):return u%2==1 and (u in bank or (u>128 and tail))
 A=[(F(0),F(1,2))]
 for b in (*B[i],u1): A=subtract(A,bad(b))
 assert A
 W=max(b-a for a,b in A);L=count(A)
 cap=min(floor(2*f*(1-f)/((1-2*f)*W)),floor(2*len(A)*f*(1-f)/((1-2*f)*L)))
 keep=[]
 for u in range(1,cap+1):
  if not allowed(u):continue
  stats['first']+=1
  R=subtract(A,high(u))
  if not R:keep.append((u,0));continue
  bound=floor(f/max(b-a for a,b in R))
  if bound>1000000:keep.append((u,-1));continue
  for v in range(u+2,bound+1,2):
   if not allowed(v):continue
   stats['second']+=1
   if not subtract(R,high(v)):keep.append((u,v))
 print(c,i,u1,'cap',cap,'survive',keep,flush=True)
 if keep:survivors.append((c,i,*ms,u1,keep))
 else:failed.append((c,i,*ms,u1))
print(stats,'surviving',len(survivors))
open('pair507-surviving.txt','w').writelines(str(x)+'\n' for x in survivors)

```

### combine507.py

```python
from hashlib import sha256
from collections import Counter
def read(p):
 return {tuple(map(int,z[:-1])):int(z[-1],16) for l in open(p) if(z:=l.split())}
old=read('input.out');new=read('weighted507.out')
closed=set()
for p in ['closed507w.txt','branch507-closed.txt']:
 for l in open(p):
  z=tuple(map(int,l.split()));closed.add((z[:-1],z[-1]))
assert not open('pair507-surviving.txt').read()
for l in open('branch507-surviving-tuples.txt'):
 a,*_=l.split(' | ');c,i,*ms=map(int,a.split());closed.add(((c,*ms),i))
assert len(closed)==493
for k,i in closed:
 assert new[k]>>i&1
 new[k]&=~(1<<i)
new={k:v for k,v in new.items() if v}
assert set(new)<=set(old) and all(v&old[k]==v for k,v in new.items())
s=''.join(' '.join(map(str,k))+f' {v:x}\n' for k,v in new.items());open('final507.out','w').write(s)
b=[]
for l in open('weighted507-bounds.txt'):
 a,*_=l.split(' | ');c,i,*ms=map(int,a.split())
 if (new.get((c,*ms),0)>>i)&1:b.append(l)
t=''.join(b);open('final507-bounds.txt','w').write(t)
print('final',len(new),len({k[0] for k in new}),max(k[0] for k in new),sum(v.bit_count() for v in new.values()),len(s),sha256(s.encode()).hexdigest())
print('order1',sum(v.bit_count() for k,v in new.items() if 1 in k[1:]),'remaining finite-cap cases',len(b),len(t),sha256(t.encode()).hexdigest())

```
