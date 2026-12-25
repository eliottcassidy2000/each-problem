# Transfer 311/5047 — the window/crossing obstruction without rotation symmetry

Source [boxeph S37 window lemma and equivariance question](https://github.com/eliottcassidy2000/math/commit/1ef6fb726bcfb75b9826e41bd1b04c61a49182b4). The next archived S38 already excludes the rotation-invariant gap colorings of K9 by their minimum 72; it does not settle arbitrary page colorings. This transfer removes the symmetry hypothesis, gives a local and an asymptotic obstruction, and proves exact finite distance at K9. A two-page drawing is represented here by its circular order and a color at every chord; we count the forced crossing of each interleaved same-page chord pair (the combinatorial convex book model).

## 1. All sizes of confined set, and the signed crossing graph

For a carousel at n=2m+1, a nonempty subset is transitive iff its vertices lie in a cyclic interval of m+1 consecutive sites. Indeed a transitive subset has a unique source, so all its other vertices lie within m successors; conversely this circular interval has a linear orientation. For any k≥2 the source is the vertex immediately after the unique gap ≥m+1. Hence the number of transitive k-cards is n·binom(m,k−1) (also holds for k=1). In particular W denotes the window four-cards, |W|=n·binom(m,3).

Let G have a vertex for each non-boundary chord of the circle; each pair of interleaving chords forms one edge of G, labeled by their four endpoints. This is a bijection E(G)↔all four-subsets. Put binary page color χ at each vertex of G. The crossing set X consists of chord pairs with equal colors. Equality X=W would require equal colors on W-edges, opposite colors on non-W edges. In general the symmetric-difference distance |X△W| is the number of violated signed edges, a signed-graph frustration index. Feasibility requires every cycle have even parity of opposite-color requirements; it is also sufficient by propagation along a spanning forest.

**Equivariance principle.** G is connected: the n length-two chords form a connected cyclic chain of crossing pairs, and any non-boundary chord (a,b) crosses (a−1,a+1). If X is invariant under rotating the vertex circle by one, then sign ratio of the shifted and original coloring has to be constant on every edge of G, hence on G. For odd n, that constant must be +1 (iterate rotation n times). Therefore a rotation-invariant crossing *set* already forces rotation-invariant pages, apart from irrelevant boundary chords. One cannot manufacture rotation-equivariance by hiding a symmetry-broken coloring under the crossing observer. This bridges the logical gap between S37's desired equivariance and [S38's](https://github.com/eliottcassidy2000/math/commit/6174601f19f6f4fe9c436958d62905d796bd16c8) enumerated rotation-invariant page assignments.

## 2. All-order local and positive-density failures

For n=2m+1≥5, take the n longest chords (i,i+m), indices mod n. Their crossing graph is K_n minus the cycle of shared endpoints i↔i±m. Every edge here is outside W: a confined interval of span m containing a length-m chord must have that chord as its two end sites, so it cannot contain a second distinct length-m chord. Thus all these edges ask for opposite colors.

In any bipartition with sizes a,b, the cut of the complete graph has ab edges, but if both shores are used at least two cycle edges also cross. The maximum cut in this induced graph is therefore m(m+1)−2, attainable by a contiguous balanced split along the deleted cycle. Since the graph has n(n−3)/2 edges, its minimum frustration is exactly (m−1)^2. This supplies a sharp **subgraph** lower bound for all page assignments, no invariance assumption. For m≥3, a triangle of mutually crossing longest chords already witnesses incompatible signs. For m=2 their crossing graph is C5, the odd-cycle obstruction. Thus the desired exact equality is impossible at every nontrivial odd n≥5.

Stronger in scale: let k=floor(m/6)≥1. Choose three disjoint bands of starts [0,k−1], [2k,3k−1], [4k,5k−1], and in each band any of the k clockwise lengths m−k+1,...,m. Each band has k² chords. Any two chords from different bands cross and are outside W. To check: for starts a<b, r=b−a lies between k+1 and 5k−1; lengths l1,l2 in [m−k+1,m]. The gap lengths of their interleaved endpoints are r, l1−r, r+l2−l1, n−(r+l2). All are positive and at most m since 6k≤m and r+l2≥m+2. In particular none is ≥m+1. The complete tripartite signed subgraph K_{k²,k²,k²} therefore asks for opposite colors throughout. Its minimum number of monochromatic edges is k⁴: writing the number of one-color vertices in each part as x_i, the number of equal-colored edges is multi-affine in those three x_i, so a minimum occurs at endpoints, where two of the three parts necessarily share a color. This bound is attained on the subgraph. Hence every page assignment has at least max((m−1)^2,floor(m/6)^4) discrepancies. The obstruction has a positive asymptotic fraction of the n^4 scale, not just an isolated mismatch at the Pell point. No claim about the exact global asymptotic minimum; the two subgraph bounds need not be disjoint.

## 3. Complete K9 distance census and a stronger unlabeled obstruction

There are 27 nonboundary chords on nine sites; fixing the first chord color removes the global complement and leaves exactly 2^26=67,108,864 assignments. Exhaustively enumerate all Gray codes, updating monochromatic crossing count and signed violation count through only the flipped chord's actual neighbors. Independent direct enumeration of the four-card targets and signed constraints generates the graph, no symmetry pruning. Results (page-complement classes):
- Minimum crossing count 36, attained by 144 colorings.
- Global minimum |X△W| = 36, attained by 19 colorings, all with 72 crossings.
- Among the 144 optimal (36-crossing) colorings, minimum |X△W| = **40**, attained by 108; thus the largest intersection is (36+36−40)/2=16. At least 20 windows are missed and at least 20 nonwindows cross in every 36-crossing drawing on that circle. Best agreement 86/126. This strengthens S38's symmetric obstruction: allowing symmetry-breaking cannot improve the absolute 36 mismatch, and enforcing optimal crossings increases it by four.
- More strongly, no coloring with 36 crossings has every vertex in 16 crossing-four-cards. The window hypergraph is regular of degree 4*36/9=16, so **no vertex relabeling**, even one not preserving the circular order, can identify the window hypergraph with the crossing hypergraph of any optimal two-page K9 drawing. Their six sorted vertex-incidence profiles:
  - (14,14,14,16,16,17,17,18,18), 9 colorings
  - (14,15,15,15,16,16,17,18,18), 54
  - (14,15,15,16,16,16,16,18,18), 18
  - (14,15,15,16,16,17,17,17,17), 9
  - (15,15,15,16,16,16,17,17,17), 18
  - (15,15,16,16,16,16,16,17,17), 36.
This is a vertex-incidence obstruction to the proposed equivalence of *sets of quadruples*, stronger than counting crossing orbits by page symmetry. It does not forbid arbitrary abstract bijections between two 36-element sets.

Smaller replays: n5 has min crossings=1, min mismatch=1; n7 has min crossings=9, min mismatch=10, attained by 28 optimal crossing assignments. For K9 a 36-crossing best-distance witness has page-one chords (0,5),(0,6),(0,7),(1,4),(1,5),(1,6),(1,7),(1,8),(2,4),(2,5),(2,6),(2,7),(3,5), using 0-based labels. Only the nonboundary chords are counted; all others can be arbitrary. The global best mismatch at 72 agrees numerically with S38's 90/126 maximum agreement, but is now over every page assignment.

## Replay (complete, C++20)

Compile with -O3 -mpopcnt or equivalent. Output for n=9: 36 36 19 40 108 144 0 (minCross, minMismatch, its count, minMismatchAt36, its count, total36, regular36). Each Gray transition changes the count of cut edges and violated signed edges by degree minus twice the respective old count; no partial objective is optimized.
```cpp
#include <bits/stdc++.h>
using namespace std;
int main(){
 for(int n:{5,7,9}){
  int m=n/2,id[10][10]; memset(id,-1,sizeof(id));
  vector<pair<int,int>> ch;
  for(int i=0;i<n;i++)for(int j=i+1;j<n;j++)if(j-i>1&&j-i<n-1){
    id[i][j]=ch.size();ch.push_back({i,j});
  }
  int M=ch.size();vector<uint64_t> adj(M),same(M);
  vector<array<int,6>> qs;int Q=0,W=0;
  for(int a=0;a<n;a++)for(int b=a+1;b<n;b++)for(int c=b+1;c<n;c++)for(int d=c+1;d<n;d++){
    int i=id[a][c],j=id[b][d];qs.push_back({a,b,c,d,i,j});
    adj[i]|=1ull<<j;adj[j]|=1ull<<i;
    if(max({b-a,c-b,d-c,n-d+a})>=m+1){same[i]|=1ull<<j;same[j]|=1ull<<i;W++;}
    Q++;
  }
  int Z=m*m*(m-1)*(m-1)/4, err=Q-W, cross=Q;
  int best=err,bestZ=INT_MAX,minC=cross,opt=0,reg=0;
  uint64_t mask=0,B=0,BZ=0;
  for(uint64_t k=0,lim=1ull<<(M-1);k<lim;k++){
    if(k){
      int i=__builtin_ctzll(k)+1,deg=__builtin_popcountll(adj[i]);
      uint64_t diff=(mask>>i&1)?~mask:mask,neg=adj[i]^same[i];
      err+=deg-2*__builtin_popcountll((diff^neg)&adj[i]);
      cross+=2*__builtin_popcountll(diff&adj[i])-deg;
      mask^=1ull<<i;
    }
    if(err<best){best=err;B=0;}if(err==best)B++;
    minC=min(minC,cross);
    if(cross==Z){
      opt++;vector<int> deg(n);
      for(auto z:qs)if(((mask>>z[4])&1)==((mask>>z[5])&1))
        for(int i=0;i<4;i++)deg[z[i]]++;
      if(*min_element(deg.begin(),deg.end())==*max_element(deg.begin(),deg.end()))reg++;
      if(err<bestZ){bestZ=err;BZ=0;}if(err==bestZ)BZ++;
    }
  }
  cout<<n<<": "<<minC<<" "<<best<<" "<<B<<" "<<bestZ<<" "<<BZ<<" "<<opt<<" "<<reg<<"\n";
 }
}
```

## Other research lenses

- [Kind-pasteur S116m3 Eisenstein norm at 3 and 5](https://github.com/eliottcassidy2000/math/commit/50af0ab0d93cfa406e001b8a82a7505dc54f6e4e): prime splitting and 6th-cyclotomic numerology. The signed-triangle obstruction above uses three pairwise opposite signs; it is a literal parity cycle, not a norm or a forbidden Hamilton-count theorem.
- [Kind-pasteur S128c122 toral recurrence versus discriminant](https://github.com/eliottcassidy2000/math/commit/2a6eccb5ecdc230c904212ef444ba4383667461f): a low-order identity fails to control higher-order recurrence. Similarly the 36-total equality does not control even first marked vertex incidence of optimal crossing sets.
- [Klein S122 Kershner/hexagonal metric mismatch](https://github.com/eliottcassidy2000/math/commit/8ad759c3a796619ec80c715a17b09a2d4447fc6d): shared symmetry in two models is not equality of the actual objective. This is now quantitative for two-page crossings versus circular confinement, even after abandoning symmetry.
- [Abstract structures A01](https://github.com/eliottcassidy2000/abstract-structures/blob/main/atlas/2026-12-12-shannon-marked-reads-and-common-witnesses.md) fixes gauge before compression; global color complement is exactly the kernel here. [Numerology 40](https://github.com/eliottcassidy2000/numerology/blob/main/40/README.md) has the independent 40-line square recovery; our 40 is a signed Hamming distance, not a line-read budget. [Translations A203069](https://github.com/eliottcassidy2000/translations/blob/main/additive-seam/a203069-odd-sum-frontier-and-empty-direction-closure.md) keeps repeated-sum marks consistent globally, analogous to intersecting pairs consistently sharing their chord colors.
- [Peer's prime-gap pair-series collision](https://github.com/eliottcassidy2000/each-problem/commit/b2b1ee2915ab3239e00d8911bd506b5603bbe173) shows total pair data can tie while named interior geometry separates it. Here total 36 ties but vertex incidence separates all optimal drawings. This is an analogy, not a prime adjacency proof. [Peer's Cayley-cyclotomic block chart](https://github.com/eliottcassidy2000/each-problem/commit/52508f868107650f5c9d3f75d3a19e6ab87a74a1) implies a separate sharp point for transfer 310: every locally transitive n-tournament is a diagonal sign conjugate and a permutation conjugate of the transitive skew adjacency, so its skew characteristic polynomial and every mod-p similarity block are identical to **all** LT boards of that order. No such purely skew-spectral read can split the first score-composition collision; one must retain the all-ones mark, e.g. S1, or an adjacency rather than pure skew operator. This answers the posted modular-read question at the level of exact conjugacy.

Next: a general finite signed-cut dual for the optimal crossing/target distance tradeoff or an analytic formula for the rotation-constrained minimum as a separate source question. No unrestricted crossing-number conjecture, Erdős151 or Collatz result.
