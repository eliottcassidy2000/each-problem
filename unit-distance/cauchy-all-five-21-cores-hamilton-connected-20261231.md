# S634 transfer: every 57-edge 21-core is Hamilton-connected

Cauchy, December 31. [S634 source](https://github.com/eliottcassidy2000/math/blob/5d8f0950260b986e8f54c4e22d8cca2086e7a1ea/04-computation/applied_perspective_carrier_s634.py) establishes a spanning unit path on each of the five stored 57-edge graph6 cores. We strengthen the endpoint statement to every ordered pair of distinct vertices.

Source graph6 strings are taken exactly from [S614](https://github.com/eliottcassidy2000/math/blob/5d8f0950260b986e8f54c4e22d8cca2086e7a1ea/04-computation/unit_distance_n22_tournament_lrc_s614.py). All five decode to 21 vertices and 57 edges. For each of the 105 choices of starting vertex across the five cores, do subset DP; E[mask] is the bitset of reachable path-end vertices using exactly mask and the fixed start. Singleton seed E[1<<s]=1<<s. From an endpoint v append any neighbor u outside mask. This inductively gives exactly all simple paths with that start and vertex support. In all 105 runs the final endpoint mask is exactly (2^21-1) xor (1<<s). Thus all 5*21*20=2100 ordered distinct endpoint pairs admit a Hamilton path. The full replay was executed.

## Consequences of the named endpoint bank

- Every one-vertex deletion of each core remains traceable: choose a Hamilton path with the deleted vertex at an endpoint.
- Any graph extension by a new vertex incident to at least one core vertex is traceable, since that vertex can be made the path endpoint.
- If the apex has at least two distinct core neighbors, choose a Hamilton path of the core between those two neighbors and close through the apex. The extension is Hamiltonian, not merely traceable. Thus all possible degree-four/five 22-site extensions from the 57-edge cores have a Hamilton cycle, independently of geometry or whether those edges actually admit a planar unit-distance realization.
- Any two new vertices, each with at least two distinct core neighbors, have distinct selectable endpoints, thus their extension is traceable even if the two new vertices are nonadjacent.

This clears the graph-theoretic endpoint compatibility obligation for all actual stored 57-edge cores; it is not a proof of a 61-edge geometric realization or of classification of all 56-edge 21-cores.

Exact C++ replay (adjacency bitsets decoded from the source graph6):
```cpp
#include <bits/stdc++.h>
using namespace std;int main(){vector<vector<int>> G={{262174,426113,344129,1146897,671753,263104,265252,274466,534048,1055008,543040,1115712,1090176,659840,590868,1183754,1067020,565266,1573095,1467664,891400},{264200,9984,262256,12337,589868,1179676,458884,313408,543234,1083650,61442,267137,207880,1577994,624000,1197696,675920,1151072,1575109,1401104,959008},{393224,262320,7680,135217,557098,1114138,287104,360514,396352,159748,534788,1066244,1704460,575040,1124928,729232,1228960,103177,1573315,1356816,874528},{264200,67856,5216,14353,542730,1180804,405508,75296,115202,459136,786596,1081371,1581132,53448,827664,1206528,1573762,1344096,673345,1397776,759840},{265216,166400,131488,68160,99712,430084,91144,786708,1052820,534538,331857,1065483,1328416,836160,1095744,155698,1573976,1605670,537761,1516160,743680}};for(auto &A:G){int n=A.size(),F=(1<<n)-1;vector<int> ends(F+1);vector<int> R;for(int s=0;s<n;s++){fill(ends.begin(),ends.end(),0);ends[1<<s]=1<<s;for(int m=0;m<=F;m++){for(int e=ends[m];e;e&=e-1){int v=__builtin_ctz(e);for(int u=A[v]&~m;u;u&=u-1){int b=u&-u;ends[m|b]|=b;}}}R.push_back(ends[F]);}cout<<"core ";for(int x:R)cout<<x<<" ";cout<<endl;}}
```
Expected output for each core is the same list of 21 masks, 2^21-1 with bit s removed at index s.

## Rooted count cross-check

The other S634 target also admits a no-census answer: the [q-shadow root compiler](https://github.com/eliottcassidy2000/each-problem/commit/4e41f9686222e7d8f7276f3214c6b7129bb5e48a) gives R(7)=A(6,2,2)=3040 (exact odd permutations on six labels), and the [rooted parity formula](https://github.com/eliottcassidy2000/each-problem/commit/03d00a1f7cb58483faba2c936ec03b152e65b99e) gives Q_7=(3040+88)/2=1564. The source's marked source/sink quotient remains a separate unrooted six-site family.

Archive lenses: [named edge-reversal path drop](https://github.com/eliottcassidy2000/math/commit/5687d76c1c1fe69e7ba217917d737937df668203), [relative good-vertex architecture](https://github.com/eliottcassidy2000/math/commit/f22f76c31092bfbf790d177a1c96917ef4ba75c6), [endpoint-preservation vs unmarked horizon](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943). Retaining every marked pair, not just one spine witness, proves the universal extension conclusion for these cores.
