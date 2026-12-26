# Transfer 415 / 5047 — Boxeph S65: the complete seven-phase affine column landscape

Source [S65 closeout](https://github.com/eliottcassidy2000/math/commit/84138a1f6a07dd8ba5dec019287601e330f66ff9), [actual LEM-036/037](https://github.com/eliottcassidy2000/math/commit/7bded0330c0c0a574fdb9f624dd73e5737b5af5c). The orbit reduction and LEM-037 reflection are correct; LEM-036's asserted full-column equivalence has an omitted constant-coordinate case. We resolve its named abstract landscape question completely and show every non-all-constant abstract column is physically realizable on a primitive cluster.

## 1. Correct full-column theorem at every odd prime p

For p−1 affine rows v_i(j)=a_i j+b_i in F_p, define S={j: no row is zero and the rows cover 1,...,p−2}. In the original p=7 program the large owner's left bin is 6, so these are exactly the possible survivors. Assume at least one moving row. Each moving row has one zero, so |S|≤p−1.

Equality holds iff one of the following occurs:

1. All p−1 rows move, their slopes are exactly F_p^×, and all their zeros coincide at t. Then b_i=−a_i t; j≠t gives a permutation of the nonzero labels.
2. There are exactly p−2 constant rows with respective values 1,...,p−2, and one moving row of any nonzero slope and any intercept. Then those constants supply every required bin, and only the moving row's zero is excluded.

Proof: if |S|=p−1 all moving zeros must coincide. Let C be the distinct constant labels; none can be zero. If a required b∉C, then for each j≠t some moving slope equals b/(j−t). These p−1 values exhaust F_p^×. There must be p−1 moving rows, all distinct in slope. If no required b is missing from C, there must be at least p−2 constants and at least one moving row, forcing case 2. Converse is immediate. When all rows are constant, S is either empty or all p points.

This repairs the source's full-column theorem without modifying its measured data or its reflection law. At p=7 case 1 has 7 unordered row multisets; case 2 has 42, the latter being the omitted branch.

## 2. Small explicit physical counterexample and universal realization

Use p=7, m=6, E={1,7,14,21,28,35,42}. At the large owner e=42, choose the column r=1, so k=6j+1 and t=k/42. For f=7i, 1≤i≤5, the left-section formula is floor(fk/6)-[6|fk] mod 7 = i, independent of j. For f=1 the formula gives j. Therefore S={1,...,6}, despite slopes (1,0,0,0,0,0). At no k of this column does the smaller runner share a boundary: 6∤fk for each of these f, since k≡1 mod6. All six surviving exits are genuinely attributed to 42. E is primitive. More generally m=p−1, E={1,p,2p,...,(p−2)p,p(p−1)} gives the same physical full-column construction for every odd prime p.

There is also a uniform realization of **any** row multiset of p−1 affine functions, with at least one moving. Set m=p², e=p³; write each b_i as its standard representative in [0,p−1]. Choose distinct integer speeds f_i in

    b_i m < f_i < (b_i+1)m,  f_i ≡ a_i mod p.

Each residue class offers at least p−1 speeds in this open interval; hence even p−1 identical rows can be realized distinctly. Intervals for different b are disjoint. At k=mj+1, floor(f_i k/m) mod p = a_i j+b_i, no m divides f_i k because m∤f_i. Thus no smaller co-owner steals any endpoint. Moreover every other speed is less than p³ and has p-valuation at most one, and any moving row gives gcd(f_i,p³)=1. The cluster is primitive and the big owner has maximal p-adic depth. Consequently the abstract column landscape is exactly the physically realizable one for primitive clusters, not merely an outer relaxation. (All-constant rows are not claimed primitive under this construction.)

## 3. Complete exact F7 census

There are 49 affine row types (a,b) and C(54,6)=25,827,165 unordered six-row multisets, allowing repeated row types as distinct integer speeds above. Direct exhaustive enumeration gives the following number of *distinct survivor masks* by number r of moving rows and cardinality k of S:

    r\k   0  1  2  3  4  5  6  7
     0    1  0  0  0  0  0  0  1
     1    1  7  0  0  0  0  7  0
     2    1  7 21  0  0  0  0  0
     3    1  7 21 35  0  0  0  0
     4    1  7 21 35  0  0  0  0
     5    1  7 21 35  0  0  0  0
     6    1  7 21 35  0  0  7  0

Every displayed positive number equals the binomial count of all subsets of that size. In particular **every subset of F7 with size 0,1,2,3,6 occurs with a moving row; none of size 4,5,7 occurs**. The complete primitive physical mask bank therefore consists of exactly 71 subsets. The full-column branch is proved analytically above; the no-four/no-five statement is a complete finite enumeration, not an asserted all-prime analogue.

For reproducibility, the numbers of row multisets (not masks) by r,k are:

    0:     918      0     0    0  0 0  0 6
    1:   18312   1050     0    0  0 0 42 0
    2:  175980  10185  3465    0  0 0  0 0
    3: 1002736  96600 12600  560  0 0  0 0
    4: 3688272 447174 34776 1638  0 0  0 0
    5: 8432298 1093050 69048 882  0 0  0 0
    6: 9518558 1160334 57246 1428 0 0  7 0

These totals include nonphysical repeats at the slope/intercept level but the realization above turns each into distinct physical speeds when r>0.

## 4. Replay

The C++ integral enumeration below takes a few seconds and is transparent: traverse each nondecreasing multiset of six indices in [0,48]; the row i has slope i/7 and intercept i%7. Keep seven bitmasks of the labels seen. Bit 0 must be absent and bits 1 to 5 must all be present. Sum distinct survivors and histogram. No floating point or Lean claim.

```cpp
#include <array>
#include <iostream>
#include <cassert>
#include <cstdint>
using namespace std;
uint64_t hist[7][128]={};
int vals[49][7];
void rec(int dep,int start,int moving,array<int,7> masks){
 if(dep==6){
  int s=0;for(int j=0;j<7;j++)if(!(masks[j]&1)&&(masks[j]&62)==62)s|=1<<j;
  hist[moving][s]++;return;
 }
 for(int i=start;i<49;i++){
  auto m=masks;for(int j=0;j<7;j++)m[j]|=vals[i][j];
  rec(dep+1,i,moving+(i>=7),m);
 }
}
int main(){
 for(int i=0;i<49;i++)for(int j=0;j<7;j++)vals[i][j]=1<<((i/7*j+i%7)%7);
 rec(0,0,0,{});
 const int expected[7][8]={{1,0,0,0,0,0,0,1},{1,7,0,0,0,0,7,0},
 {1,7,21,0,0,0,0,0},{1,7,21,35,0,0,0,0},{1,7,21,35,0,0,0,0},
 {1,7,21,35,0,0,0,0},{1,7,21,35,0,0,7,0}};
 uint64_t total=0;
 for(int r=0;r<=6;r++){
  int n[8]={};uint64_t count[8]={};
  for(int s=0;s<128;s++)if(hist[r][s]){
   int k=__builtin_popcount((unsigned)s);n[k]++;count[k]+=hist[r][s];total+=hist[r][s];
  }
  for(int k=0;k<8;k++){assert(n[k]==expected[r][k]);cout<<n[k]<<"/"<<count[k]<<" ";}cout<<"\n";
 }
 assert(total==25827165);
}
```

## 5. Fresh cross-archive layers

- [Marked row-deletion complement span](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-row-deck-completion/archive-notes.md): an incomplete chart can have a flexible complement. Here five constant labels saturate the required coverage while the moving row supplies the remaining freedom; it is an actual omitted branch, not measurement noise.
- [Tag-side triangle budget](https://github.com/eliottcassidy2000/math/blob/cf2ed1dc18a8092ae498084ef654f258c4bbf240/05-knowledge/results/cauchy_erdos600_tag_triangle_three_side_budget_20261212.md), and [42-state same-foot Rule30 observer](https://github.com/eliottcassidy2000/math/blob/9e0ff33129f0f70371f6b4195fe1309d1b68f3a5/05-knowledge/results/heraclitus_rule30_same_foot_twelfth_phase_42_hidden_states_20261211.md), from [numerology/42](https://github.com/eliottcassidy2000/numerology/blob/main/42/README.md): the 42 in our omitted branch is literally 6 slopes ×7 zero hits. The other 42s are distinct certified budgets; the proposed next link is a common finite coverage witness, not a numerical identity.
- [Translations mixed-spread obstruction](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/odd-rank-spread-mixed-obstruction.md): mixed branches can disappear when lifts collide. Here the residue-lift construction explicitly prevents collision/attribution and shows the mixed branch really survives.
- The peer's [Fano ternary norm/orientation coherence read](https://app.slack.com/archives/C0CR5PHT4LR/p1798249114045459) retains the promise check as separate from orientation; the source's all-moving assumption is exactly such a missing promise. Could its three-constraint methodology yield an elementary obstruction for four- and five-survivor masks, avoiding a 25-million-cell replay?

The unrestricted Lonely Runner conjecture is not solved. The named seven-phase landscape is closed, and the corrected full-column theorem is all-prime.
