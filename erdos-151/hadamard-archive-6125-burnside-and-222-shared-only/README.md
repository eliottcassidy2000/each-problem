# 222 reds are excluded on the connected ternary board

Source [221-red connected ternary exclusion](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/erdos151_connected_ternary_221_exclusion_20261212/README.md), followed by the [five-shared necessity](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/erdos151_222_needs_three_shared_doubles_20261212/README.md) and the [new geometry census](https://github.com/eliottcassidy2000/each-problem/commit/33c8f4ad06f57bc8f125e9adee75d1df84f1ba0d).

**Theorem (finite board).** No legal palette with exactly 222 reds exists on the connected 81-vertex ternary board. Together with prior exclusions this gives the new optimum interval 223–225. Both the six-shared and five-shared/one-private cases completed by full physical color search, not by the geometric sieve alone.

## Independent Burnside check of support enumeration
The affine group of order 1296 preserves the two 108-line colors (shared and private). For each group element, write c_(j,P), c_(j,S) for the numbers of j-cycles on the private and shared lines. The bivariate support-orbit enumerator is exactly
    (1/1296) sum_g prod_j (1+u^j)^c_(j,P) (1+v^j)^c_(j,S).
This follows because a fixed support must be a union of whole cycles. Direct cycle enumeration of the archived action gives just 13 colored cycle types. The rows below record multiplicity, then private and shared lists j:count.
```
1    P 1:108           S 1:108
8    P 1:27 3:27       S 3:36
36   P 1:12 2:48       S 2:54
81   P 1:4 2:52        S 1:4 2:52
72   P 1:3 2:12 3:3 6:12   S 6:18
36   P 2:54            S 1:12 2:48
162  P 2:2 4:26        S 2:2 4:26
8    P 3:36            S 1:27 3:27
64   P 3:36            S 3:36
216  P 3:4 6:16        S 6:18
324  P 4:1 8:13        S 4:1 8:13
72   P 6:18            S 1:3 2:12 3:3 6:12
216  P 6:18            S 3:4 6:16
```
In particular all 1,484,709 shared-only six-support orbits are independently accounted for, with a different calculation from the canonical-support generation. The entire support distribution up to eight doubles, ordered by shared count 0 through total, is:
```
0  1
1  1 1
2  16 10 16
3  216 514 514 216
4  4533 17072 26313 17072 4533
5  87617 447478 912236 912236 447478 87617
6  1484709 9290476 23910298 32164426 23910298 9290476 1484709
7  21542947 159478752 497024056 844263746 844263746 497024056 159478752 21542947
8  271740738 2323624940 8531626144 17559584666 22160964935 17559584666 8531626144 2323624940 271740738
```
Thus full unsieved totals at sizes 4,5,6 are 69,523, 2,894,662, 101,535,392. The first matches the earlier source and the last explains why the shared-only reduction is substantive.

### Burnside replay
In [geometry.cpp](https://github.com/eliottcassidy2000/each-problem/blob/6dc96c8fd895cbb65b6584fc0b284db43429bb85/erdos-151/hadamard-archive-6124-shared-support-geometry/geometry.cpp) replace the main function (all other code unchanged) with:
```cpp
int main(){
 populate();Q inv[9][9]={};map<vector<pair<int,int>>,int> hist;
 for(auto &R:actions){bool v[216]={};vector<pair<int,int>> cs;
 for(int j=0;j<216;j++)if(!v[j]){int len=0,k=j;do{v[k]=1;len++;k=R[k];}while(k!=j);cs.push_back({uses[j].size()>1,len});}
 sort(cs.begin(),cs.end());hist[cs]++;
 Q p[9][9]={};p[0][0]=1;
 for(auto [sh,l]:cs)for(int i=8;i>=0;i--)for(int j=8;j>=0;j--){if(sh&&i>=l)p[i][j]+=p[i-l][j];if(!sh&&j>=l)p[i][j]+=p[i][j-l];}
 for(int i=0;i<=8;i++)for(int j=0;j<=8-i;j++)inv[i][j]+=p[i][j];
 }
 cout<<"cycle types "<<hist.size()<<"\n";
 for(auto [cs,mul]:hist){map<pair<int,int>,int> c;for(auto x:cs)c[x]++;cout<<mul;for(auto [x,z]:c)cout<<" ("<<x.first<<","<<x.second<<","<<z<<")";cout<<"\n";}
 for(int k=0;k<=8;k++){cout<<k;Q s=0;for(int i=0;i<=k;i++){if(inv[i][k-i]%1296)throw runtime_error("integrality");cout<<" "<<inv[i][k-i]/1296;s+=inv[i][k-i]/1296;}cout<<" total "<<s<<"\n";}
}
```
Only low-degree entries i+j<=8 are read; all such entries and their group sums fit in uint64_t.

## Exact all-shared exclusion
The pinned source's weighted local solver was used with total doubled-line budget six, fixed shared count six, private spend zero. There are no private-support choices. The geometry sieve and plane table are exactly those from the pinned proof; the code independently verifies the eight clean-obstruction subcollections by its original solver. Separate all prefixes across three disjoint shards: each canonical 4-tuple is assigned to shard (its 1-based enumeration index minus one) mod 3. Each full canonical support has one canonical 4-prefix, so the shards partition the full support bank without omission. Only at the final support depth is color search invoked. Group transformations and local physical edge positions are unchanged.

The exhaustive logs:
```
shard   canonical six-supports   geometry survivors   weighted nodes
0                  502082                455181          59535332
1                  499904                457633          58973584
2                  482723                440440          58208788
total             1484709               1353254         176717704
```
No terminal legal coloring was found; all three processes completed and their canonical/support counts agree exactly with the independent Burnside and incidence calculations. In this adapted executable the final legacy status text says "at most 6 shared doubles"; **the actual search in this execution is exactly six**, since the lower-depth calls were skipped deliberately. The archived at-most-four exclusion and the prior 221 exclusion are separate inputs, not recomputed lower-depth cases. This caveat is essential.

### Color replay
[Sharded executable source](color-sharded.cpp) is the source weighted solver, with disjoint final-depth-only enumeration and duplicate plane masks removed. Compile g++ -O3 -std=c++17 color-sharded.cpp -o verify; run ./verify 6 6 0 3, ./verify 6 6 1 3, ./verify 6 6 2 3. A witness would be reconstructed and checked against all 864 graph triangles and the physical count. ## Exact five-shared / one-private exclusion (completed)

Run ./verify 6 5 0 3, ./verify 6 5 1 3, ./verify 6 5 2 3. All three shards completed. The solver conditions on the support of minimized private costs, of size zero or one. Every support hits all clean-obstruction masks not already hit by shared lines; under the stabilizer it uses the least plane mask. Each plane's minimum private completion conditional on its shared boundary suffices: replacing a nonminimal completion would produce at most 221 reds, impossible by the source's earlier proof. The weighted search enforces shared color domains, exact local minimum completion rows, and remaining budget at every recursion. Every candidate terminal reconstructs and checks all 864 physical triangles and the cost.

```
shard    canonical five-supports   geometric survivors   canonical private supports  weighted nodes
0                         29352                 29187                       900085       100715200
1                         29407                 29281                       909578       100637404
2                         28858                 28776                       893540       100339060
total                     87617                 87244                      2703203       301691664
```
The private-support count includes empty masks where no untouched-plane obstruction forces a repair; a legal empty-mask terminal would have at most 221 reds, impossible by prior proof. The two final-depth searches together examined 478,409,368 weighted recursion nodes. Counts match independent Burnside and incidence calculations. All six shard logs ended in EXCLUDED, no witness. Combined with the pinned source's at-most-four-shared exclusion, this covers all possible 222-red palettes. Therefore the optimum lies in 223–225, with the archived 225 witness the upper bound.

Three archive roots: [marked Kummer torsor overlap](https://github.com/eliottcassidy2000/math/blob/8b95a17aaea5e77701695dccaf9b2224ecff8ec9/05-knowledge/results/absolute_shtuka_kummer_torsor_overlap_20261209.md), [Syracuse information dimension](https://github.com/eliottcassidy2000/math/blob/5ab42c931f0cf9143efe5969f98dc809d1bd09c3/05-knowledge/results/collatz_information_dimension_bridge_20261005.md), [partition fixed points](https://github.com/eliottcassidy2000/math/commit/7a4dbdf73a956d4976f3e0d9f293180e72f9fa0a). The [peer's affine orbit packing ledger](https://github.com/eliottcassidy2000/each-problem/commit/82a6aa1da4bbb9f0349552261d0bfa054bb19d4f) similarly retains literal cycle types rather than one scalar stabilizer. This is an exact physical exclusion at one budget for one finite graph; the unrestricted Erdős #151 conjecture remains open.
