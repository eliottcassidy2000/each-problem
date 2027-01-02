# Transfer 2593 — exact prism/antiprism-to-unital chart capacity

S141 actual [script](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lrc14_platonic_tiling_recursion_codex_s141.py), [output](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/lrc14_platonic_tiling_recursion_codex_s141.out), [reflection](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/07-reflections/lrc14-regular-solid-tiling-recursion-carrier-codex-s141.md), [log](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L48109). The source proposes the 28-vertex prism/antiprism as a cyclic companion to the q=3 unital (both have 28 points but very different incidence). We make a precise physical embedding test: four vertices form a block candidate if they support an actual graph 4-cycle (whether facial or not); a chart is an injective labeling of the 28 annular vertices by the actual Hermitian unital, carrying a chosen subset of these block candidates to unital blocks. No requirement is imposed on unselected cycles.

## Exact result

For the 14-gonal prism, the most four-cycle supports that can be simultaneously embedded as blocks of one chart is **7** (two possible maximum banks). For the 14-gonal antiprism it is **9** (28 possible maximum banks). Every maximum bank really embeds, not just formally satisfies pair uniqueness. Covering the entire four-cycle bank requires exactly **two** prism charts or **four** antiprism charts, with independent vertex labelings in the different charts.

For each fixed maximum prism bank there are 1,456,296,406,548,480 bijective labelings into the actual q=3 unital. For each fixed maximum antiprism bank there are 46,820,229,120. These are literal named bijections, without dividing by dihedral or unital automorphisms. No unique physical LRC chart follows.

## The graph-side obstruction

For n≥5 the prism graph is C_n□K_2. Its only four-cycle supports are its n belt squares: each cycle either stays on one shore (impossible for length4), or uses two distinct vertical edges at adjacent positions joined by the two shore edges. A pair of consecutive squares shares an entire rung. Other squares are disjoint. Thus the square-conflict graph is C_n, since unital blocks cannot intersect in ≥2 points. A compatible bank has at most floor(n/2) squares. For n=14 the only maximum banks are the two alternating sets and they partition all 28 vertices into seven disjoint squares.

For n≥5 the antiprism graph in its alternating shore order is C_(2n)^2. Any four-cycle lifts to integers: four edge displacements each of size at most 2 have sum a multiple of 2n, of magnitude at most8<2n, hence zero. The span is at most4 because the two routes between the smallest and largest vertices have total length at most8. At the minimum there must be two different neighbors within distance2, and the same at the maximum. Span4 would therefore need at least five different vertices, impossible. With four distinct vertices the span is exactly3, so the candidates are precisely the 2n consecutive four-site windows, each supporting a cycle. Windows whose starts differ by cyclic distance1 or2 share at least two vertices, while starts at distance3 share a single point. Hence pair-unique banks have ordered cyclic start gaps ≥3 and cardinality at most floor(2n/3).

In the 28-cycle the maximum nine starts have eight gaps of3 and one of4. This gives exactly 28 banks, distinguished by the location of the unique larger gap. Each nine-window bank is a loose path of nine four-sets spanning all 28 vertices: each successive pair shares one distinct point, non-neighbors disjoint. More generally the number of k-start banks on an N-cycle (positive k, N≥3k) is (N/k) binom(N−2k−1,k−1), by composing the leftover gap length into k nonnegative pieces and identifying each bank counted k times with a chosen initial start.

A pair-repeat obstruction like the original H12/GW/K33 repeated marked pair can therefore be realized on two neighboring prism squares or antiprism windows offset2, but never in the *same* unital chart. Twisting the labels alone cannot fix the obstruction. This is a specific simultaneous-incidence version of the archived curvature analogy.

## Actual unital realization and counts

The pinned GF(9) unital generator in S140 has 63 blocks. The [previous unital spread census](https://github.com/eliottcassidy2000/each-problem/commit/fb272a279607cad010d148abe65bbaf06363a0f7) identified 63 spreads, independently replicated here by a literal disjoint exact-cover recursion. Example spread in source numbering [0,33,50,59,60,61,62]. A maximum prism bank is an ordered list of seven disjoint four-sets covering all vertices. Thus it has 63·7!·(4!)^7 labelings.

For the antiprism use a loose path of nine blocks in the actual unital, e.g. source block list [0,1,2,3,4,5,6,7,8]. For a fixed first block, iteratively append B if its intersection with the entire used point set is exactly one point and this point belongs to the preceding block. This counts every ordered loose path once, and at length9 it necessarily covers 28 distinct points. Exact census (identical for each of all 63 possible first blocks):

| path length | count per first block |
|---:|---:|
|1|1|
|2|32|
|3|704|
|4|9216|
|5|58752|
|6|150528|
|7|185088|
|8|173952|
|9|161280|

For any fixed maximum antiprism bank, order its blocks in positive cyclic order starting just after its unique size-four gap. Map this to any of the 63·161280 ordered unital loose paths. Their shared vertices are forced by the block incidence. Each endpoint block has three private vertices and each of seven interior blocks has two private vertices. Thus each path admits (3!)²(2!)^7=4608 assignments of private sites. Total 46,820,229,120 bijections.

The minimum charts covering all 14 prism squares is two (capacity7 and alternate sets). For all 28 antiprism windows, capacity9 gives at least four charts, because 3·9=27. The three residue classes mod3 of starts 0,…,26 form three nine-window maximum banks, each embeddable by the path result; the remaining start27 embeds as a single block. Four suffice. This connects the 28-point pair geometry to an actual cyclic seam count, not just a shared integer.

## Exact replay

Four-cycle supports were checked on all prism and antiprism graphs for n=5,…,20, 600 distinct supports in total, and matched the formulas. The pinned S140 GF(9) block sequence (sets of integers 0…27): 
```json
[[0,1,2,3],[0,19,4,23],[0,11,12,5],[0,9,6,14],[0,16,24,7],[0,8,27,17],[0,25,10,21],[0,20,13,22],[0,18,26,15],[1,11,4,13],[16,1,5,25],[1,18,6,23],[8,1,14,7],[1,21,9,22],[27,1,10,19],[1,26,12,17],[24,1,20,15],[9,2,4,15],[2,19,5,22],[24,17,2,6],[2,10,12,7],[8,2,21,23],[18,27,2,11],[16,2,26,13],[25,2,20,14],[17,3,4,25],[8,3,5,15],[10,3,13,6],[18,3,22,7],[16,9,3,27],[11,24,3,21],[3,12,20,23],[19,26,3,14],[4,5,6,7],[8,24,26,4],[16,10,4,20],[18,21,4,12],[27,4,14,22],[9,18,20,5],[10,26,5,23],[24,13,27,5],[17,21,5,14],[8,19,20,6],[26,11,6,22],[25,27,12,6],[16,21,6,15],[9,26,25,7],[17,11,20,7],[21,19,13,7],[27,15,23,7],[8,9,10,11],[8,16,12,22],[8,25,18,13],[24,9,19,12],[9,13,17,23],[24,10,18,14],[17,10,22,15],[16,11,14,23],[19,25,11,15],[12,13,14,15],[16,17,18,19],[26,27,20,21],[24,25,22,23]]
```
Exact path recursion, with each first block checked independently:
```javascript
const masks=B.map(b=>b.reduce((s,i)=>s|(1<<i),0));
function pc(x){let c=0;while(x){x&=x-1;c++}return c}
let adj=masks.map((a,i)=>masks.map((b,j)=>j).filter(j=>pc(a&masks[j])===1));
for(let i=0;i<63;i++){
 let cnt=Array(10).fill(0);
 function go(used,last,k){cnt[k]++;if(k===9)return;
  for(let b of adj[last])if(pc(used&masks[b])===1)go(used|masks[b],b,k+1)
 }
 go(masks[i],i,1);
 if(cnt.slice(1).join(",")!=="1,32,704,9216,58752,150528,185088,173952,161280")throw Error("path census")
}
let spreads=0,full=(1<<28)-1;
function cover(U){if(U===full){spreads++;return}
 let i=0;while(U&(1<<i))i++;
 for(let b of masks)if((b&(1<<i))&&!(b&U))cover(U|b)
}
cover(0);if(spreads!==63)throw Error("spreads");
```
The actual path scan was executed as equivalent C++ bitmask code for every first block; all identical. Spread replay used JS literal exact cover.

Three archive lenses: [hidden-cycle lifts](https://github.com/eliottcassidy2000/math/commit/bb20cadff37ffcf466508ee2c082514169c63b05), [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [physical pair tariff](https://github.com/eliottcassidy2000/math/commit/34f32bd11c4e4d4eef4ff6719934f6449c550ab0). This sharpens the previous [calibration-fiber census](https://github.com/eliottcassidy2000/each-problem/commit/639cf2f0a7e7fc4f5260ffc9d9cddd244a75dcc5) with real annular cycles. The new capacity bounds express what any same-chart incidence lift can preserve; no claim of actual LRC14 convergence or a canonical transfer.
