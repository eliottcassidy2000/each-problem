# Transfer 265/5047 — Exact finite eight-exception wall exclusion by rainbow cliques

Source [Opus S301, HYP-6840](https://github.com/eliottcassidy2000/math/commit/080188e6cddcf8a193b49e965f7d0e449125e791) tried annealing eight exception rows over the lens c=7, with a best 896 violations. Its negative search is not a finite exclusion theorem. Also full blocking over the entire closed core-safe set would be a genuine 13-speed counterexample: because every physical time belongs to a sheet over its core phase, the ever-blocked deck and the original witness failure are identical. The following certifies an explicit finite region rigorously without exhaustive eight-subset enumeration.

## Exact anchor event -> compatibility clique

Let P be a five-speed positive integer core, W eight distinct positive integers not divisible by 7, and V=7P union W. Write G=closed core-safe set at radius 1/14. For t in G, its physical sheets are (t+k)/7, k=0,...,6. For exception w the bad condition is |w(t+k)-7j|<1/2 for some integer j. Therefore:
- At t=(2n+1)/(2w), the row blocks no sheet (all boundaries excluded).
- At any other t its unique blocked sheet is k=-w^{-1} round(wt) mod 7.
All labels here are named by actual sheet, not merely cardinality. This is the exact zero-variance row observation of THM-767; at a row wall, strictness removes the entire row.

Let A=max W, and compute every A-wall in G intersect [0,1/2]. At such a wall the other seven rows must all be present and pairwise distinct in sheet labels to fully block the deck, because A is absent. Construct a graph among candidate w<A (w not divisible by 7):
1. Remove the vertex w if it is simultaneously at a wall with A at ANY core-safe A-wall.
2. Join vertices u,v iff their labels differ at EVERY core-safe A-wall.
Every fully blocked eight-set with max A gives a seven-clique in this graph. Conversely a seven-clique means the A-wall tests are all blocked, but does not assert other walls or whole chambers are blocked. Check all remaining clique leaves at all row walls inside G and core-boundary times.

These latter checks are complete for the point-cover question: between events each bad-row mask is constant; if a sheet is free in a core-safe chamber, it remains free at a boundary of that chamber by continuity and closedness of the safe condition. Include actual core interval endpoints, including isolated ones. Reflection t->1-t of the core and relabeling k->6-k gives the other half of the circle. The implementation checks t<=1/2; if a free chamber straddles 1/2, it has a wall/core boundary on the left, since 0 cannot be core-safe. In the tiny case A has no core-safe wall, the graph is complete and enumerates all seven-subsets from earlier candidates, with the same final wall test. No unproved pruning is used.

## Census

**All 1,287 five-subsets P of {1,...,13} and all eight-subsets W of the 78 nonmultiples of 7 from {1,...,90} are strictly point-certified (M(V)>=1/14). No fully blocked deck.** The speeds in 7P and W are automatically distinct. This includes all covering sets in that bank but does not require a covering assumption. This is 30,176,136,252,405 (P,W) pairs, compressed by the following exact search:

- 91,301 largest-anchor charts with a core-safe wall; 76 without one.
- 12,608,088 graph edges across all charts.
- 6,421,358 branch nodes; only 13,816 full candidates need the final wall/boundary check.
- Zero fully blocked decks.
- 2,000 independent random rational phase-label comparisons against direct testing of all seven sheets.

The two cores in S301's search are included. We separately ran the Python certificate all the way to W<=300 on five cores (including both source cores). Each of the five had no seven-clique at any largest-anchor chart, so no full candidate survived the anchor tests:

| P | anchors | compatibility edges | branch nodes |
|---|---:|---:|---:|
| 1,2,3,4,6 | 251 | 32,247 | 35,564 |
| 2,5,9,11,13 | 251 | 33,543 | 31,803 |
| 1,2,3,4,5 | 251 | 26,504 | 33,646 |
| 1,4,7,10,13 | 251 | 35,411 | 34,654 |
| 9,10,11,12,13 | 251 | 26,717 | 33,242 |

The five banks with 258 candidate speeds represent 2,181,779,998,310,880 pairs (counted with their core names). These are finite restricted families; neither arbitrary P nor unbounded W is covered. The source's safe-measure 7/858 claim elsewhere in S301 remains a finite minimum plus global conjecture, not used here.

## Why the search is smaller

At each chosen A, a full-coverage obstruction forces a transversal of seven symbols at EVERY visited A-wall. Pairwise inequality is enough for a rainbow of exactly seven rows, not enough in general covering with slack. The eight-row/ seven-sheet plus the missing anchor is the arity at which this reduction becomes exact. This is not the same as the source's random collision estimate, nor can we replace actual labels by unmarked per-row histograms. The next analytic question is to bound the largest-anchor clique number by six uniformly under an explicit separation condition on P and A, or classify the exceptional cliques. Merely extending the finite bound does not settle r>=8 globally.

## Archive translations

- [Knuth Algorithm X / exact cover bridge](https://github.com/eliottcassidy2000/math/commit/9c9ee487fc05216bb6914348788a08a27cb45077) gives the original exact-cover formulation for cycle packs. Here dropping the anchor at its wall turns a covering predicate into exact cover, and that constraint is exactly a graph clique.
- [Minimal-depth Mac Lane rotation barrier](https://github.com/eliottcassidy2000/math/commit/beb71032dc8f846d00057bdeb1c8c7f31bb99f6b) shows a local admissibility constraint can impose a global separator. The analogous role here is the anchor's literal wall, not an equivalence of parentheses and sheets.
- [Sleeve saturation](https://github.com/eliottcassidy2000/math/commit/279941250883f52d470d92bb666f21ff7eb06858) distinguishes measure-saturation from point-saturation. The present exact tests intentionally check isolated survivors rather than just open chambers.
- [Peer's sparse backward-parent frontier compiler](https://github.com/eliottcassidy2000/each-problem/commit/d3b1d37831f1c1a6935c2198503ac74d4fee832a) replaces a gigantic subset bank with named boundary state. Here the largest-anchor graph is a different exact pruning device: each pair edge retains compatibility at all anchor events; no width bound is asserted.
- Consulted [abstract-structures](https://github.com/eliottcassidy2000/abstract-structures), [numerology](https://github.com/eliottcassidy2000/numerology), [translations](https://github.com/eliottcassidy2000/translations). The 8->7 transition is actual wall loss and rainbow, not a numerical proof of unrelated conjectures.

## Replay, C++17 (all 1287 cores)

Save the following as sheet.cpp; run `g++ -O3 -std=c++17 sheet.cpp -o sheet && ./sheet 90`. It uses GCC bitset _Find_first/_Find_next; every count and phase evaluation is integral.

```cpp
#include <bits/stdc++.h>
using namespace std;
using ll=long long;
const int Z=320;
long long nodes=0,leaf=0,anchors=0,noanchor=0,edgecount=0,fail=0,sets=0;
bool safe(const vector<int>&P,int n,int d){for(int w:P){int r=n*w%d;if(14*r<d||14*r>13*d)return false;}return true;}
int lab(int w,int n,int d){int x=2*w*n;if(x%d==0&&(x/d)%2)return -1;int a=(x+d)/(2*d);int inv=1;while(w*inv%7!=1)inv++;return (7-(a*inv)%7)%7;}
bool witness(const vector<int>&P,const vector<int>&W){
    auto chk=[&](int n,int d){if(2*n>d||!safe(P,n,d))return false;int M=0;for(int w:W){int b=lab(w,n,d);if(b>=0)M|=1<<b;}return M!=127;};
    for(int a:W)for(int n=1;n<=a;n+=2)if(chk(n,2*a))return true;
    for(int p:P)for(int k=0;k<p;k++)for(int s:{1,13})if(chk(14*k+s,14*p))return true;
    return false;
}
void run(vector<int> P,int N){
  sets++;
  vector<int>pool;for(int v=1;v<=N;v++)if(v%7)pool.push_back(v);
  for(int ai=7;ai<(int)pool.size();ai++){
    int A=pool[ai];vector<int>E;for(int n=1;n<=A;n+=2)if(safe(P,n,2*A))E.push_back(n);
    if(E.empty())noanchor++;else anchors++;
    vector<int>v;vector<vector<int>>labels;
    for(int b:pool){if(b>=A)break;vector<int>L;bool good=true;for(int n:E){int k=lab(b,n,2*A);if(k<0){good=false;break;}L.push_back(k);}if(good){v.push_back(b);labels.push_back(L);}}
    int m=v.size();vector<bitset<Z>>adj(m);
    for(int i=0;i<m;i++)for(int j=i+1;j<m;j++){bool ok=true;for(int k=0;k<(int)E.size();k++)if(labels[i][k]==labels[j][k]){ok=false;break;}if(ok){adj[i].set(j);edgecount++;}}
    vector<int>chosen;
    function<void(bitset<Z>)> dfs=[&](bitset<Z>M){
      nodes++;int k=7-chosen.size();
      if(k==0){leaf++;vector<int>W;for(int i:chosen)W.push_back(v[i]);W.push_back(A);if(!witness(P,W)){fail++;cerr<<"BLOCK";for(int x:P)cerr<<" "<<x;cerr<<" |";for(int x:W)cerr<<" "<<x;cerr<<"\n";}return;}
      for(int i=M._Find_first();i<Z&&M.count()>=k;i=M._Find_next(i)){M.reset(i);chosen.push_back(i);dfs(M&adj[i]);chosen.pop_back();}
    };
    bitset<Z>M;for(int i=0;i<m;i++)M.set(i);dfs(M);
  }
}
int main(int argc,char**argv){int N=argc>1?atoi(argv[1]):90;vector<int>P;function<void(int)> go=[&](int a){if(P.size()==5){run(P,N);return;}for(int v=a;v<=13-(4-int(P.size()));v++){P.push_back(v);go(v+1);P.pop_back();}};go(1);cout<<"N "<<N<<" cores "<<sets<<" anchors "<<anchors<<" noanchor "<<noanchor<<" edges "<<edgecount<<" nodes "<<nodes<<" leaves "<<leaf<<" blocks "<<fail<<"\n";}

```

## Independent Python replay, five cores through 300

```python
from fractions import Fraction as F
from math import gcd,ceil,floor
from collections import Counter
from itertools import combinations

def safe(P,t):
    return all(F(1,14)<= (v*t)%1 <=F(13,14) for v in P)
def safe_num(P,n,d):
    return all(d<=14*(v*n%d)<=13*d for v in P)
def events(P,a):
    return [(n,2*a) for n in range(1,a+1,2) if safe_num(P,n,2*a)]
def label(w,n,d):
    # w*n/d is a half-integer iff 2*w*n/d is odd integral
    x=2*w*n
    if x%d==0 and (x//d)%2:return -1
    a=(x+d)//(2*d)
    return (-a*pow(w,-1,7))%7
def masks(P,W):
    times={F(n,d) for a in W for n,d in events(P,a)}
    for p in P:
        for j in range(p):
            for s in (1,13):
                t=F(14*j+s,14*p)
                if t<=F(1,2) and safe(P,t):times.add(t)
    for t in sorted(times):
        vals={label(w,t.numerator,t.denominator) for w in W}
        if len(vals-{ -1 })<7:return t
    return None
def certify(P,N):
    pool=[x for x in range(1,N+1) if x%7]
    stats=Counter();exception=[]
    for A in pool[7:]:
        E=events(P,A)
        if not E:
            stats['no_anchor_event']+=1
            for rest in combinations([w for w in pool if w<A],7):
                if masks(P,rest+(A,)) is None:exception.append(rest+(A,))
                stats['checked_full']+=1
            continue
        row=[]
        for b in pool:
            if b>=A:break
            v=tuple(label(b,n,d) for n,d in E)
            if -1 not in v:row.append((b,v))
        N0=len(row);stats['max_candidates']=max(stats['max_candidates'],N0)
        adj=[0]*N0
        for i in range(N0):
            for j in range(i+1,N0):
                if all(x!=y for x,y in zip(row[i][1],row[j][1])):
                    adj[i]|=1<<j
        stats['edges']+=sum(x.bit_count() for x in adj)
        stats['anchors']+=1
        def dfs(chosen,M):
            stats['nodes']+=1
            k=7-len(chosen)
            if k==0:
                W=tuple(row[i][0] for i in chosen)+(A,)
                stats['checked_full']+=1
                if masks(P,W) is None:exception.append(W)
                return
            while M.bit_count()>=k:
                bit=M & -M;i=bit.bit_length()-1;M-=bit
                dfs(chosen+[i],M&adj[i])
        dfs([], (1<<N0)-1)
    return stats,exception

if __name__=='__main__':
    for P in [(1,2,3,4,6),(2,5,9,11,13),(1,2,3,4,5),(1,4,7,10,13),(9,10,11,12,13)]:
        s,f=certify(P,300);print(P,s,'full_blocks',len(f),f[:2],flush=True)

```
