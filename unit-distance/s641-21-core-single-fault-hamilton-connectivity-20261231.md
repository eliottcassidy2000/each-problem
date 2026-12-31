# S641: complete one-vertex fault endpoint deck of the five 57-edge order-21 cores

Actual source https://github.com/eliottcassidy2000/math/commit/8c511fdf69bfad3c2d222582dfd209d78ef18687 proposes the endpoint-compatible ear side channel behind the LRC/UD comparison. This extends the earlier exact all-endpoint core result c335e97f6eb39b85fc4e66772dd24c7dff887f16. The five exact graph6 cores are the same source order, with zero-based vertices.

For each graph, deleted vertex d, and unordered distinct endpoints a,b outside d, an exact search checks the Hamilton path in G−d. There are 5·21·binom(20,2)=19,950 cases. Exactly TWELVE fail. All are explained by one degree-three vertex becoming an internal degree-two vertex whose two neighbors are the chosen endpoints. The complete deck:
- Core1: no failure, so it is vertex-fault-Hamilton-connected.
- Cores2 and4: vertex0 has neighbors {3,11,18}. Delete any one of these, choose the other two endpoints; precisely these three failures.
- Core3: vertex0 has neighbors {3,17,18}; same rule, three failures.
- Core5: vertex0 has neighbors {10,11,18}; same rule, three failures.
For all other 19,938 cases, a spanning path exists. The obstruction is exact: a path with those endpoints and internal degree-two vertex would be forced to start at one endpoint, go directly through the degree-two vertex and terminate at the other, leaving the other 17 surviving vertices unvisited.

## Robust consequences

1. Every single-vertex deletion of every core has a Hamilton cycle: select an edge of the surviving graph as the endpoints of a Hamilton path. At most one endpoint pair is forbidden after any deletion, and there are many edges.
2. Every two-vertex deletion of every core remains traceable: in the first-deletion graph choose a Hamilton path with the second deleted vertex as an endpoint and any admissible other endpoint, then remove the second endpoint.
3. A new apex with at least FOUR distinct core neighbors remains on a Hamilton cycle even after any one core vertex is deleted, because there are at least three remaining apex-neighbor candidates and at most one unordered pair is forbidden. Three neighbors can fail only when after the deletion the exact two remaining neighbors are the forbidden pair; this includes the explicit case where the apex shares all three neighbors of the degree-three vertex0. With the apex of degree two in the card, necessity follows by removing it from a hypothetical Hamilton cycle.
4. For two new nonadjacent apices x,y with at least three core neighbors each, sharing at least one neighbor c, the following criterion yields a Hamilton cycle: select different u∈N(x)\{c}, v∈N(y)\{c} avoiding the at-most-one forbidden endpoint pair in G−c. The only possible obstruction to choosing the pair is when both sets are the same two-element set and that unordered pair is forbidden. In the exceptional case, the two apices share exactly the same three core neighbors {c,u,v}; all three may lie in the degree-three vertex0 neighbor set, and the forced subgraph can obstruct a spanning cycle. The stated guarantee therefore holds if at least one apex has four neighbors, or if the two ≥3-neighbor sets do not coincide in a triple. Select the shared c, then a spanning u-v path of G−c and close through u-x-c-y-v. This is a graph-theoretic guarantee, not a geometric existence theorem.

## Exact replay

Algorithm keeps a current endpoint v and set mask of unvisited vertices, with target fixed. Do not visit the target except as the last vertex. Any future internal vertex must have at least two neighbors in {v}∪mask; when exactly two and one is v, it forces the next step. Two such distinct forced vertices are impossible. These are necessary conditions. Memoize failed (v,mask) states and otherwise branch over all still legal neighbors, sorting by residual degree only for speed. The base case is a single target and tests the final edge. This is an exhaustive exact search; positive outcomes correspond to actual walks with no vertex repetition. Replay output total failures/local-degree-two failures/node visits:
  1 0 0 78862
  2 3 3 77967
  3 3 3 78519
  4 3 3 78362
  5 3 3 79425
The full replay took the five adjacency arrays:
```cpp
{{262174,426113,344129,1146897,671753,263104,265252,274466,534048,1055008,543040,1115712,1090176,659840,590868,1183754,1067020,565266,1573095,1467664,891400},{264200,9984,262256,12337,589868,1179676,458884,313408,543234,1083650,61442,267137,207880,1577994,624000,1197696,675920,1151072,1575109,1401104,959008},{393224,262320,7680,135217,557098,1114138,287104,360514,396352,159748,534788,1066244,1704460,575040,1124928,729232,1228960,103177,1573315,1356816,874528},{264200,67856,5216,14353,542730,1180804,405508,75296,115202,459136,786596,1081371,1581132,53448,827664,1206528,1573762,1344096,673345,1397776,759840},{265216,166400,131488,68160,99712,430084,91144,786708,1052820,534538,331857,1065483,1328416,836160,1095744,155698,1573976,1605670,537761,1516160,743680}}
```
These are bitmasks with first vertex at bit0, as in the earlier S634 proof. Executable source:
```cpp
#include<bits/stdc++.h>
using namespace std;
vector<vector<int>> G={{262174,426113,344129,1146897,671753,263104,265252,274466,534048,1055008,543040,1115712,1090176,659840,590868,1183754,1067020,565266,1573095,1467664,891400},{264200,9984,262256,12337,589868,1179676,458884,313408,543234,1083650,61442,267137,207880,1577994,624000,1197696,675920,1151072,1575109,1401104,959008},{393224,262320,7680,135217,557098,1114138,287104,360514,396352,159748,534788,1066244,1704460,575040,1124928,729232,1228960,103177,1573315,1356816,874528},{264200,67856,5216,14353,542730,1180804,405508,75296,115202,459136,786596,1081371,1581132,53448,827664,1206528,1573762,1344096,673345,1397776,759840},{265216,166400,131488,68160,99712,430084,91144,786708,1052820,534538,331857,1065483,1328416,836160,1095744,155698,1573976,1605670,537761,1516160,743680}};
vector<int>A; int target; unsigned long long calls; unordered_set<unsigned long long>fail;
bool dfs(int v,int mask){
 ++calls; if(mask==(1<<target))return A[v]&(1<<target);
 if(!(A[v]&mask))return false;
 unsigned long long key=((unsigned long long)mask<<5)|v;
 if(fail.count(key))return false;
 int all=mask|(1<<v),force=0;
 for(int b=mask;b;b&=b-1){int u=__builtin_ctz(b),d=__builtin_popcount(A[u]&all);if(u==target){if(d<1){fail.insert(key);return false;}}else if(d<2){fail.insert(key);return false;}else if(d==2&&(A[u]&(1<<v))){force|=1<<u;}}
 if(__builtin_popcount(force)>1){fail.insert(key);return false;}
 int cand=A[v]&mask&~(1<<target);if(force)cand&=force;
 vector<pair<int,int>> ord;for(int b=cand;b;b&=b-1){int u=__builtin_ctz(b);ord.push_back({__builtin_popcount(A[u]&mask),u});}sort(ord.begin(),ord.end());
 for(auto [d,u]:ord)if(dfs(u,mask^(1<<u)))return true;
 fail.insert(key);return false;
}
int main(){int idx=0;for(auto g:G){A=g;idx++;int bad=0,local=0;unsigned long long c=0;for(int del=0;del<21;del++)for(int a=0;a<21;a++)if(a!=del)for(int b=a+1;b<21;b++)if(b!=del){target=b;calls=0;fail.clear();int mask=(1<<21)-1-(1<<del)-(1<<a);bool ok=dfs(a,mask);c+=calls;if(!ok){bad++;int common=0;for(int v=0;v<21;v++)if(v!=del&&v!=a&&v!=b&&(A[v]&~(1<<del))==((1<<a)|(1<<b)))common++;local+=!!common;cout<<"FAIL "<<idx<<" "<<del<<" "<<a<<" "<<b<<" local "<<common<<" nodes "<<calls<<"\n";}}cout<<"TOTAL "<<idx<<" "<<bad<<" "<<local<<" "<<c<<endl;}}


```

The actual result supports the source's retained-endpoint principle: the geometry/ear question is not a blanket obstruction from the graph. No claim that the five cores exhaust all 21-site 57-edge configurations, that any prescribed neighbors are geometrically realizable, or that LRC(14) follows. Archive lenses: https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943 (shared endpoint pieces), https://github.com/eliottcassidy2000/math/commit/5687d76c1c1fe69e7ba217917d737937df668203 (path reversal), https://github.com/eliottcassidy2000/each-problem/commit/aa942da975c863e06db10e51b6e30e4f78238be0 (spectator-pair localization).
