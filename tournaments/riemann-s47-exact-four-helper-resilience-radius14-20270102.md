# Transfer 1111 — S47 open native helper radius closed exactly: 14

Actual pinned [S47 synthesis](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session47_resilient_native_wiring_20261024/SYNTHESIS.md) and [final helper theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session47_resilient_native_wiring_20261024/helper-resilience-v3/THEOREM.md) leave the minimum transversal over the 2048 four-owner charge fibers at 14 or 15, equivalently the forced-U radius 13 or 14. The fractional certificate cannot prove 15 since total weight is bounded by 53/4.

**Theorem (finite exact).** The minimum transversal number in this actual 53-helper occupancy-four bank is **15**. Every charge retains a four-owner witness after ANY fourteen forced-U restrictions, and some fifteen restrictions kill a charge. Thus the exact universal pure-U radius is fourteen, not thirteen. All existing source assumptions on native complete U/V records, joint pins, resource injection, protected remainder, arrival-before-choice timing and reversible borrowing remain necessary. The ten-source/64-clock causal controller now works under 14 such forced-U restrictions. This is NOT arbitrary mixed V/U resilience, all-size supply or native harmonic transport to a higher tournament order.

## Literal bank and proof of exclusion

The 53 source labels below are extracted verbatim from the actual [selected_supply.json](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/compatible_charged_helpers_20261023/supply/selected_supply.json). Code is 16*(X mod128)+four Y bits (Y1 least significant), and add uses cyclic addition plus XOR, never ordinary addition of the whole code. Enumerate the 292,825 physical four-sets and bucket by their sum; all 2048 buckets are nonempty, sizes 110 through 173.

We use a simple exact branch-and-bound theorem for finite hypergraph transversals. A node has residual uncovered edges E, available vertices A, and remaining budget k. If E is empty, a cover succeeds; if k=0 and E nonempty, fail. If an uncovered edge has no available vertex, fail. If an edge has one available vertex, force it. Otherwise choose an uncovered edge e; in any cover some i in e∩A is selected. Branch in a fixed order on the FIRST selected vertex in that edge, removing the edges it covers and forbidding earlier alternatives in all later branches. This partitions all possible covers; in particular failure of every branch is an exact certificate of nonexistence.

The pruning rule is stronger than a static fractional matching. Take ANY nonnegative integer edge weights w_e on the residual bank. For every available vertex v let load(v)=Σ_{e contains v}w_e. Any cover of at most k vertices has total vertex load at least total residual edge weight, by incidence counting. Hence if the sum of the k largest available loads is strictly below the total, the node is impossible. This is exact even if the weights are merely heuristic, and includes weight1 on every edge. At later nodes loads change as covered edges disappear and excluded vertices are forbidden. No LP status or floating tolerance enters the rejection rule.

The literal C++ replay below uses weight1 throughout. It excludes every cover of size ≤14 in ALL 2048 buckets, in 1,950,338 recursion nodes (1,087,308 terminal failures), maximum 2913 nodes at charge540. Complete exit 0. Receipt SHA256 c49f06a27634dfb7b546fc2d0d8447503e15be66771d7f8155396167a032576f (row q, edge count, nodes, terminal failures, success bit, mask). A second traversal on all 2048 buckets uses independently generated positive integer weights from rounded fractional matching suggestions. It uses the same exact logical branching but different vertex-load ordering and pruning; 2,629,006 nodes, 1,495,774 terminal failures, maximum 3240 at charge66. The two receipts agree on every charge count and negative outcome. Weighted receipt SHA256 92d285fc4f85b74e061fab60788438a5e022995c0ee5417e3448112aaf4737ed. No floating optimization is needed for the standalone proof.

The upper bound is the source's literal 15-owner blocker at charge353:

    556,776,811,1493,1624,1948,2135,2218,2384,2397,2439,2483,2616,2752,3111.

A separate direct Python combination scan verifies exactly 139 witnesses at this charge and zero disjoint from that blocker. Therefore min tau=15, closing precisely the S47 unresolved unit. The original fractional packing upper bound did not prevent a search certificate from proving this stronger integer property.

## Reproduction

Save this table to labels.txt (actual source IDs, encoded charges).

```text
368 1204
556 1229
650 538
676 654
753 97
760 1939
776 1065
789 1224
811 1100
827 1491
862 1921
921 187
1182 1764
1248 826
1254 182
1369 1129
1391 2020
1395 340
1400 769
1493 298
1574 1943
1596 331
1615 61
1624 400
1650 411
1702 1026
1770 1819
1882 307
1948 118
1952 24
2066 1792
2135 1877
2218 1287
2283 1214
2319 62
2384 1691
2393 13
2397 1990
2439 1402
2483 758
2616 866
2638 1596
2677 1690
2728 744
2752 1606
2798 671
2948 355
2983 42
3105 1018
3111 1363
3137 470
3139 227
3187 1814
```

Save the following as exact.cpp, compile g++ -O3 exact.cpp -o exact, run ./exact labels.txt. The final summary is ALL EXCLUDED 292825 1950338 2913 540. Node counts can depend on tie order; the exhaustive negative result does not.

```cpp
#include<bits/stdc++.h>
using namespace std;using U=uint64_t;struct E{U m;int w;};
const U ALL=(1ULL<<53)-1;vector<E> edges;U ans;uint64_t nodes=0,dead=0;
bool dfs(vector<E> const &es,U avail,U sel,int k){
 nodes++;
 if(es.empty()){ans=sel;return true;}if(!k){dead++;return false;}
 long long w[53]={},tot=0;int deg[53]={};U branch=0;int size=5;long long best=-1;
 for(auto e:es){U a=e.m&avail;int n=__builtin_popcountll(a);if(!n){dead++;return false;}if(n==1){int i=__builtin_ctzll(a);vector<E> ne;for(auto v:es)if(!(v.m&a))ne.push_back(v);return dfs(ne,avail^a,sel|a,k-1);}tot+=e.w;for(U t=a;t;t&=t-1){int i=__builtin_ctzll(t);w[i]+=e.w;deg[i]++;}}
 long long sw[53];copy(w,w+53,sw);nth_element(sw,sw+k,sw+53,greater<long long>());if(accumulate(sw,sw+k,0LL)<tot){dead++;return false;}
 int sd[53];copy(deg,deg+53,sd);nth_element(sd,sd+k,sd+53,greater<int>());if(accumulate(sd,sd+k,0)<(int)es.size()){dead++;return false;}
 for(auto e:es){U a=e.m&avail;int n=__builtin_popcountll(a);if(n>size)continue;long long score=0;for(U t=a;t;t&=t-1){int i=__builtin_ctzll(t);score+=w[i];}if(n<size||score>best){size=n;best=score;branch=a;}}
 vector<int> order;for(U t=branch;t;t&=t-1)order.push_back(__builtin_ctzll(t));sort(order.begin(),order.end(),[&](int a,int b){return w[a]>w[b];});
 for(int i:order){U bit=1ULL<<i;vector<E> ne;for(auto e:es)if(!(e.m&bit))ne.push_back(e);avail^=bit;if(dfs(ne,avail,sel|bit,k-1))return true;}
 return false;
}
int add(int x,int y){return (((x>>4)+(y>>4))&127)*16+((x^y)&15);}
int main(int argc,char**argv){
 ifstream in(argv[1]);int id[53],lp[53]; for(int i=0;i<53;i++)if(!(in>>id[i]>>lp[i]))return 2;
 vector<E> bank[2048];long long N=0;for(int a=0;a<53;a++)for(int b=a+1;b<53;b++)for(int c=b+1;c<53;c++)for(int d=c+1;d<53;d++){bank[add(add(lp[a],lp[b]),add(lp[c],lp[d]))].push_back({(1ULL<<a)|(1ULL<<b)|(1ULL<<c)|(1ULL<<d),1});N++;}
 uint64_t total=0,maxnodes=0;int maxq=-1;
 for(int q=0;q<2048;q++){nodes=dead=ans=0;bool ok=dfs(bank[q],ALL,0,14);cout<<q<<" "<<bank[q].size()<<" "<<nodes<<" "<<dead<<" "<<ok<<" "<<ans<<endl;
 if(ok){cerr<<"FOUND "<<q<<" ";for(int i=0;i<53;i++)if(ans>>i&1)cerr<<id[i]<<" ";cerr<<endl;return 1;}
 total+=nodes;if(nodes>maxnodes){maxnodes=nodes;maxq=q;}}
 cerr<<"ALL EXCLUDED "<<N<<" "<<total<<" "<<maxnodes<<" "<<maxq<<endl;
}
```

Independent positive blocker check:

```python
from itertools import combinations
from functools import reduce
from operator import xor
D=[tuple(map(int,l.split())) for l in open('labels.txt')]
B={556,776,811,1493,1624,1948,2135,2218,2384,2397,2439,2483,2616,2752,3111}
E=[e for e in combinations(D,4) if (sum(x[1]>>4 for x in e)%128)*16+reduce(xor,(x[1]&15 for x in e))==353]
if len(E)!=139 or len(B)!=15 or any(not any(x[0] in B for x in e) for e in E):raise RuntimeError('blocker mismatch')
```

## Archive and peer connections

[Cauchy's exact fractional missing-pair tariff](https://app.slack.com/archives/C0CR5PHT4LR/p1798887879631529) and Fermat's majority probe model use a precise LP dual. Here the source's relaxation intrinsically stops at 13.25 and the integer branch certificate is required. Three actual archive reads: [overlap and the complementary support](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0); [full span of named bad indicators](https://github.com/eliottcassidy2000/math/commit/fcbab37127c5d3e2469ebd12d5738eca618a7633), warning against assuming a low-dimensional failure family; [first-entry basin currents](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1), which retains local incidence while bounding total load. These are distinct finite models, not additional proof premises.
