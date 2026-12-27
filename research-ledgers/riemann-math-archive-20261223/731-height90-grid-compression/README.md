# Transfer 731 — Sharp rational witness ceiling through height 90; grid compression and certificate lower bounds

Source: [klein S320b2 administrative re-close](https://github.com/eliottcassidy2000/math/commit/d3658f089108fdc8369f9393d4edf94030ab4572). This record is a partial monitor letter (w56 complete, eight chunks running); it adds no independent theorem beyond the subsequent finished S320 census. We extend the actual pinning method from [transfer 730](https://github.com/eliottcassidy2000/each-problem/commit/e7999572c79cf93bbe40b7b92786f6b278e260fb), not its historical progress count.

## I. Height 90 — sharp ceil 56 over the whole plateau

The exact at-most-13 hitting-set search of transfer 730, with B=90 and Q=56, returned

    B=90 Q=56 clauses=482 minimal=455
    sat=0 nodes=209008045 leaves=0 prune=170818401

Thus **every 13-subset of [1,90] has a time with reduced denominator <=56 attaining margin >=1/14**. By the AP dilation witness obstruction d=4, this is the *exact minimum universal denominator ceiling* for each 52<=B<=90. At B=91 the family 7{1,...,13} instead requires denominator 98, so the plateau terminates there; no assertion that 98 is sufficient at B=91. This is floor verification; the classification of M<3/41 remains verified through 80, not extended to 90 here.

The proof computation uses the same integer clause partition, budget cap, pairwise-disjoint residual-clause lower bound and final common-intersection test as transfer 730. Every rational row is retained modulo reflection and inclusion-subsumption. The full repeat uses the code below (no grid input, no trace needed) or directly the preceding transfer's fast implementation.

## II. Sixteen literal grids already suffice at height 80

Before compression the Q<=56 bank is the union of the 28 complete grids with moduli 29..56, since every q<=28 divides some number in that range. Keeping only the following 16 grids still yields a complete certificate at B=80:

    40,41,42,44,45,46,47,48,49,50,51,52,53,54,55,56.

For each grid modulus g retain all reduced rational representatives with denominators dividing g. We started with the 17 grids above plus 39; the 17-grid run certified UNSAT at 320 of the full bank's inclusion-minimal clauses (31,808,345 nodes). Deleting grid39, the 16-grid bank retains only 308 of those 448 full-bank minimal rows. It is already UNSAT (32,965,095 nodes; 26,336,631 explicit prunes). This suffices for the actual 16 grids because each tested row belongs literally to one of them. Dropping more rows can only weaken the test. The selection used full-bank representative labels; it is unnecessary for a contradiction that all available grid rows are kept.

We tested a number of deletions from the 16-grid bank using a fresh exact clause generator (subsumption *after* restricting to the requested grids). Some produce immediate covers, e.g. omit grid40 and the speed set {41,44,46,47,48,49,50,51,52,53,54,55,56} kills the other 15 grids. Omitting grid51 produces {13,41,44,47,48,49,50,52,53,54,55,56,80}. Therefore usage frequency alone is not a sound compression procedure. In particular selecting the 400 most frequently used rows of the full 448-row proof failed: the GW tight family survived that truncated bank. It was a valid failure of that particular selection, not a counterexample to LRC.

The 16-grid bank is an upper bound, not a claimed minimum. Any bank of <=13 grid moduli all <=B must fail: take the moduli themselves as speeds, pad up to 13 distinct positive integers <=B. Thus this bank is within two grids of the trivial 14-grid lower bound. (Individual rational times and whole grids are different cost models.)

The proposal to discard low rational denominators and keep only reduced q>=28 is also false: the speed set {22,25,29,31,33,37,39,41,46,47,51,53,59} kills EVERY reduced rational time of denominator 28..56, despite having smaller-denominator witnesses. This was directly checked over all such times, not inferred from globally subsumed rows.

## III. At least 21 individual rational witness times are necessary

Construct the disjointness graph of the minimal bad-speed clauses of the full Q<=56 bank, joining two exactly if their sets of bad speeds are disjoint. The maximum clique is precisely 7 at both B80 and B90:
- B80: 448 vertices, 12,829 edges, 276 recursive clique nodes; a 7-clique has times 23/55,14/51,5/38,11/25,8/27,1/13,1/14.
- B90: 455 vertices, 8,811 edges, 176 recursive nodes; a 7-clique has times 23/55,7/53,18/41,11/40,8/27,1/14,1/13.

The maximum for all raw clauses equals that of the minimal ones: replace each member of any disjoint family by a contained minimal nonempty clause; disjointness preserves distinctness. All clauses are nonempty because q<=56<=B.

Now let a proposed universal bank have m<=20 individual rational times with denominator<=56. Form the graph joining clauses with nonempty intersection. In a maximal matching of this overlap graph, unmatched clauses are pairwise disjoint, hence at most seven; letting u denote their number, m-u is even. For each matched pair one speed in its intersection kills both times, and for each unmatched clause choose one speed. The total is <=(m+u)/2 <= floor((m+7)/2) <=13 for m<=20. If some chosen speeds coincide, even fewer are required. Pad to 13 distinct speeds, all <=B. Thus such a bank cannot prove LRC for the entire bounded universe. This gives the exact *packing-derived* lower bound 21 on the number of individual times; not a minimality claim for an actual 21-time bank. Any bank of <=20 times fails even if the choice of times was optimized with knowledge of B but not V.

General new obstruction (arbitrary real times): if B>=14^r, any r marked times have a common bad speed v<=14^r. Apply pigeonhole to the 14^r+1 phase points (jt_1,...,jt_r) mod1 for 0<=j<=14^r in 14^r half-open cubes of side 1/14. The difference of two in one cube gives strict ||vt_i||<1/14 for all i. Partition up to 13r fixed proposed times into at most 13 groups of size<=r; pick a common speed per group, merge duplicates and pad. Therefore for any B>=14 a universal fixed bank of real times requires at least

    13 floor(log_14 B)+1

individual times. This strengthens the fixed-grid obstruction by specifying the entire information budget. It is compatible with a small flexible witness chosen *after* the speed set is known.

## Three archive lenses and peer

- [opus S90de literal grid symmetry versus class skeleton](https://github.com/eliottcassidy2000/math/commit/f4ff52bb433c262ffa141540e5aeb273929ec4d4): its marked tiling involution distinguishes individual tiles from their quotient classes. Our reflection halves the phase row bank but does not permit dropping arbitrary high-denominator rows.
- [kind-pasteur S20o recursive inner tournament and boundary wire](https://github.com/eliottcassidy2000/math/commit/36a1380f24d814c5069d73bce306ec51483f7c32): the inner pattern alone does not determine the full Hamilton count. Likewise an UNSAT clause core transports to an enlarged speed universe only if its actual extra allowed speeds have been accounted for.
- [opus S115 subfamily-cap formalization and scale-invariant AP rung](https://github.com/eliottcassidy2000/math/commit/7a23c5741f4ac4ad1e48b5b888563c457a1517a8): the actual proved cap is monotonicity under adding speeds, not a general proof that a retained sub-AP determines M. Here monotonicity is exact for hitting sets in the opposite direction; the dilation invariant determines the sharp witness-denominator obstruction.
- [Gauss adaptive 14V grid failure](https://github.com/eliottcassidy2000/each-problem/commit/fb01a28ac9ef95bb9bace6e4d01c0b261bf4ec96): our 16-grid result directly answers why a union of flexibly chosen denominators matters. That result is bounded-height; the pigeonhole tradeoff explains why no fixed finite collection of individual times can cover all heights. The question for the two-owner overlap lattice from transfer 729 is local rather than global: the overlap-dependent witness grid is not claimed to inherit this whole-window result.

Supporting repos abstract-structures, numerology and translations were searched for clause hitting certificate; no indexed matches returned. Source repo untouched.

## Code and replay

The fast solver of transfer 730 was used at B90 (g++ -O3 -march=native -std=c++17; ./lrc 90 56). For the selected rows and explicit proof tracing use the following variant. Input optional third argument is the plain text list of a q pairs. Generate the 16-grid file by enumerating q<=56 dividing at least one of the listed moduli, a=1..q//2 coprime to q. Use ./lrc_trace 80 56 bank.dat. The exact maximum clique proof (greedy coloring upper bound on ordered prefixes, no floating point) follows separately.

```cpp
#include <bits/stdc++.h>
using namespace std;
using U=__uint128_t; using L=unsigned long long;
int B,Q,K=13; long long nodes=0,leaves=0,prune=0;
int count(U x){return __builtin_popcountll((L)x)+__builtin_popcountll((L)(x>>64));}
int ct(U x){return (L)x?__builtin_ctzll((L)x):64+__builtin_ctzll((L)(x>>64));}
U bit(int i){return U(1)<<i;}
struct Row{U c;int id;int a,q;};
vector<long long> usage;vector<Row> mini;
void used(int id){++usage[id];}
bool dfs(U allowed,U chosen,int k,const vector<Row>& in){
 ++nodes;
 if(in.empty()){++leaves;cout<<"WITNESS";for(int i=0;i<B;i++)if(chosen&bit(i))cout<<" "<<i+1;cout<<endl;return true;}
 if(k==0){++prune;used(in[0].id);return false;}
 vector<Row> rem;U pick=0;int piv=-1,best=1000;U common=allowed;vector<int> commonProof;
 for(auto row:in){U a=row.c&allowed;int s=count(a);if(!s){++prune;used(row.id);return false;}if(s<best){best=s;pick=a;piv=row.id;}row.c=a;rem.push_back(row);if((common&a)!=common){common&=a;commonProof.push_back(row.id);}}
 if(k==1){if(common){++leaves;cout<<"WITNESS";chosen|=bit(ct(common));for(int i=0;i<B;i++)if(chosen&bit(i))cout<<" "<<i+1;cout<<endl;return true;}++prune;for(int x:commonProof)used(x);return false;}
 U unioned=0;vector<int> pack;
 for(auto row:rem)if(!(row.c&unioned)){unioned|=row.c;pack.push_back(row.id);if((int)pack.size()>k){++prune;for(int x:pack)used(x);return false;}}
 used(piv);
 vector<pair<int,int>> order;
 for(U a=pick;a;a&=a-1){int i=ct(a);int f=0;for(auto row:rem)f+=bool(row.c&bit(i));order.push_back({-f,i});}
 sort(order.begin(),order.end());
 for(auto [f,i]:order){U b=bit(i);allowed^=b;vector<Row> sub;for(auto row:rem)if(!(row.c&b))sub.push_back(row);if(dfs(allowed,chosen|b,k-1,sub))return true;}
 return false;
}
int main(int argc,char**argv){B=atoi(argv[1]);Q=atoi(argv[2]);vector<Row> clauses;
 for(int q=2;q<=Q;q++)for(int a=1;2*a<=q;a++)if(gcd(a,q)==1){U c=0;for(int v=1;v<=B;v++){int r=v*a%q;r=min(r,q-r);if(14*r<q)c|=bit(v-1);}clauses.push_back({c,0,a,q});}
 sort(clauses.begin(),clauses.end(),[](Row a,Row b){int x=count(a.c),y=count(b.c);return x!=y?x<y:a.c!=b.c?a.c<b.c:tie(a.q,a.a)<tie(b.q,b.a);});
 for(auto c:clauses){bool red=false;for(auto d:mini)if((d.c&c.c)==d.c){red=true;break;}if(!red){c.id=mini.size();mini.push_back(c);}}
 usage.assign(mini.size(),0);
 vector<Row> selected=mini;
 if(argc>=4){ifstream fi(argv[3]);int a,q;set<pair<int,int>> keep;while(fi>>a>>q)keep.insert({a,q});selected.clear();for(auto row:mini)if(keep.count({row.a,row.q}))selected.push_back(row);}
 cerr<<"B="<<B<<" Q="<<Q<<" clauses="<<clauses.size()<<" minimal="<<mini.size()<<" selected="<<selected.size()<<endl;
 bool sat=dfs(B==128?~U(0):bit(B)-1,0,K,selected);
 cout<<"sat="<<sat<<" nodes="<<nodes<<" leaves="<<leaves<<" prune="<<prune<<endl;
 if(!sat){vector<tuple<long long,int,int>> top;for(auto row:mini)if(usage[row.id])top.push_back({usage[row.id],row.a,row.q});sort(top.rbegin(),top.rend());cout<<"used="<<top.size()<<endl;for(auto [u,a,q]:top)cout<<a<<" "<<q<<" "<<u<<endl;}
}
```

```python
from math import gcd
B=80;Q=56
rows={}
for q in range(2,Q+1):
 for a in range(1,q//2+1):
  if gcd(a,q)==1:
   M=sum(1<<(v-1) for v in range(1,B+1) if 14*min(a*v%q,q-a*v%q)<q)
   rows.setdefault(M,(a,q))
mini=[]
for M in sorted(rows,key=lambda x:(x.bit_count(),x)):
 if not any(M&N==N for N in mini):mini.append(M)
N=len(mini)
adj=[sum(1<<j for j,y in enumerate(mini) if not x&y) for x in mini]
print('N',N,'edges',sum(x.bit_count() for x in adj)//2,flush=True)
best=[];calls=0
def expand(P,C):
 global best,calls
 calls+=1
 # greedy coloring upper bounds on prefix clique size
 order=[];colors=[];k=0;U=P
 while U:
  k+=1;V=U
  while V:
   b=V&-V;i=b.bit_length()-1
   order.append(i);colors.append(k);U^=b;V^=b;V&=~adj[i]
 for i,c in zip(reversed(order),reversed(colors)):
  if len(C)+c<=len(best):return
  if len(C)+1>len(best):best=C+[i]
  Q=P&adj[i]
  if Q:expand(Q,C+[i])
  P^=1<<i
expand((1<<N)-1,[])
print('max',len(best),'calls',calls,'clique',[rows[mini[i]] for i in best])
```

Change B from 80 to 90 for the second packing check. At each recursive node the color classes in the residual disjointness graph are independent sets; a clique uses at most one vertex per color, hence the reverse prefix-color bound is valid. The recursive candidate restriction to neighbors and removal of already processed vertices exhausts all cliques. This is a separate finite computation from the LRC hitting proof.

## Final compression: FIFTEEN grids suffice at height 80

The independent grid-restricted generator (restrict rational denominators to divisors of selected grids *before* subsumption) further removed grid45 from the 16-grid bank. The final certificate uses exactly

    40,41,42,44,46,47,48,49,50,51,52,53,54,55,56.

Its 293 minimal rows give UNSAT in 33,626,677 nodes (26,860,678 explicit prunes, zero covers). This improves the 16-grid upper bound to 15, within ONE grid of the general 14-grid lower bound. We have not excluded a 14-grid choice. The exact fresh restricted generator is included below; compile then pass a file containing the fifteen grid moduli separated by spaces as argument three. Run at B80 Q56.

```cpp
#include <bits/stdc++.h>
using namespace std;
using U=__uint128_t; using L=unsigned long long;
int B,Q,K=13; long long nodes=0,leaves=0,prune=0;
int count(U x){return __builtin_popcountll((L)x)+__builtin_popcountll((L)(x>>64));}
int ct(U x){return (L)x?__builtin_ctzll((L)x):64+__builtin_ctzll((L)(x>>64));}
U bit(int i){return U(1)<<i;}
struct Row{U c;int id;int a,q;};
vector<long long> usage;vector<Row> mini;
void used(int id){++usage[id];}
bool dfs(U allowed,U chosen,int k,const vector<Row>& in){
 ++nodes;
 if(in.empty()){++leaves;cout<<"WITNESS";for(int i=0;i<B;i++)if(chosen&bit(i))cout<<" "<<i+1;cout<<endl;return true;}
 if(k==0){++prune;used(in[0].id);return false;}
 vector<Row> rem;U pick=0;int piv=-1,best=1000;U common=allowed;vector<int> commonProof;
 for(auto row:in){U a=row.c&allowed;int s=count(a);if(!s){++prune;used(row.id);return false;}if(s<best){best=s;pick=a;piv=row.id;}row.c=a;rem.push_back(row);if((common&a)!=common){common&=a;commonProof.push_back(row.id);}}
 if(k==1){if(common){++leaves;cout<<"WITNESS";chosen|=bit(ct(common));for(int i=0;i<B;i++)if(chosen&bit(i))cout<<" "<<i+1;cout<<endl;return true;}++prune;for(int x:commonProof)used(x);return false;}
 U unioned=0;vector<int> pack;
 for(auto row:rem)if(!(row.c&unioned)){unioned|=row.c;pack.push_back(row.id);if((int)pack.size()>k){++prune;for(int x:pack)used(x);return false;}}
 used(piv);
 vector<pair<int,int>> order;
 for(U a=pick;a;a&=a-1){int i=ct(a);int f=0;for(auto row:rem)f+=bool(row.c&bit(i));order.push_back({-f,i});}
 sort(order.begin(),order.end());
 for(auto [f,i]:order){U b=bit(i);allowed^=b;vector<Row> sub;for(auto row:rem)if(!(row.c&b))sub.push_back(row);if(dfs(allowed,chosen|b,k-1,sub))return true;}
 return false;
}
int main(int argc,char**argv){B=atoi(argv[1]);Q=atoi(argv[2]);vector<Row> clauses; vector<int> grids;if(argc>=4){ifstream f(argv[3]);int q;while(f>>q)grids.push_back(q);}
 for(int q=2;q<=Q;q++)for(int a=1;2*a<=q;a++)if(gcd(a,q)==1 && (grids.empty()||any_of(grids.begin(),grids.end(),[&](int d){return d%q==0;}))){U c=0;for(int v=1;v<=B;v++){int r=v*a%q;r=min(r,q-r);if(14*r<q)c|=bit(v-1);}clauses.push_back({c,0,a,q});}
 sort(clauses.begin(),clauses.end(),[](Row a,Row b){int x=count(a.c),y=count(b.c);return x!=y?x<y:a.c!=b.c?a.c<b.c:tie(a.q,a.a)<tie(b.q,b.a);});
 for(auto c:clauses){bool red=false;for(auto d:mini)if((d.c&c.c)==d.c){red=true;break;}if(!red){c.id=mini.size();mini.push_back(c);}}
 usage.assign(mini.size(),0);
 vector<Row> selected=mini;
 cerr<<"B="<<B<<" Q="<<Q<<" clauses="<<clauses.size()<<" minimal="<<mini.size()<<" selected="<<selected.size()<<endl;
 bool sat=dfs(B==128?~U(0):bit(B)-1,0,K,selected);
 cout<<"sat="<<sat<<" nodes="<<nodes<<" leaves="<<leaves<<" prune="<<prune<<endl;
 if(!sat){vector<tuple<long long,int,int>> top;for(auto row:mini)if(usage[row.id])top.push_back({usage[row.id],row.a,row.q});sort(top.rbegin(),top.rend());cout<<"used="<<top.size()<<endl;for(auto [u,a,q]:top)cout<<a<<" "<<q<<" "<<u<<endl;}
}
```
