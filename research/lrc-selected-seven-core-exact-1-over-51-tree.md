# Selecting seven of thirteen: the 1/51 pair-overlap tree

The [1/52 selection result](https://github.com/eliottcassidy2000/each-problem/commit/9be40bc78ef186f30a01b4794ef5961726533b0b) asks whether the borderline 1/51 cuts are eliminated by retaining their internal shores. Yes. For any thirteen distinct positive integer speeds, seven can be selected with a spanning tree whose six bad-set pair overlaps at threshold 1/14 are each at least **1/51**. The selected seven have strict safe mass at least **2/17**, and maximum clearance at least **19/238**. This is not an intersection with the remaining six safe sets.

Use the parent's exact pair overlap after coprime reduction to A<B:
```
w=(4 A B+f(A+B)−f(B−A))/(196 A B),   f(t)=r(14−r), r=t mod 14.
```
Its floor w≥1/49−12/(49AB) implies no strictly low pair has AB≥306. The exact oriented low-ratio bank R then has 178 elements. If the good-edge graph has no component of size seven, grouping components gives an all-low cut with shore sizes k and 13−k, k=4,5,6, as in the parent proof. Normalize one speed in the smaller shore to one. All opposite speeds lie in R. Each of the k−1 further smaller-shore speeds z restricts that opposite shore to R∩zR. The possible z belong to R/R; there are 598 nonunit labels with intersection size at least seven. Keep the literal intersection for each k−1 combination.

The extra check is on the opposite shore, not the cut. For each final intersection H, take every possible (13−k)-subset; join two vertices there iff their ratio is **not** in R. Every such subset arising from an all-low cut has a component of size at least seven:
```
smaller shore k               4        5      6
distinct final intersections 64       30      0
opposite subsets tested   149056      470      0
without a seven-component     0        0      0
```
Hence the assumed bad component partition is impossible. A spanning tree can be trimmed to seven vertices. The standard tree upper bound for the union of the seven bad sets (sum individual measures minus the six tree intersections) yields safe mass 6/51=2/17. Removing equality points does not change this measure. Widening the threshold by δ increases the bad union by at most 14δ; letting δ approach (2/17)/14 proves clearance at least 19/238. This uses aligned speeds as in the parent ratio formula, not arbitrary phases.

## Exact replay in JavaScript

The following uses integer arithmetic on the small numerators and denominators; all intermediates are within the exact integer range of a JS Number. Opposite-shore adjacency is determined by membership in the same reduced-ratio bank, without tolerance.

~~~js
const run=undefined;
const t=run(51);
if(t.R!==178||t.C!==598 ||
   t.res.some(x=>x.bad) ||
   JSON.stringify(t.res.map(x=>x.inter))!=="[64,30,0]" ||
   JSON.stringify(t.res.map(x=>x.subs))!=="[149056,470,0]")
   throw Error(JSON.stringify(t));
console.log(t);
~~~

## Archive bridges

- [Exact spread-AP residual](https://github.com/eliottcassidy2000/math/commit/6c0586d1a59a06021f6de69aad369024165a8848): reduce scale before an exact rational check; here the primitive ratio cut gives the finite search.
- [Newton skeleton coverage](https://github.com/eliottcassidy2000/math/commit/fd07ee5a9726d36cb88d465498cd07ed7caf093d): a simple lower-order count can hide the actual support. Keeping the graph on the opposite shore is the extra check.
- [Named tournaplex face maps](https://github.com/eliottcassidy2000/math/commit/0f700a8e2aefd4bf9444da70d3e55f953a43789c): retain literal induced restrictions rather than their marginal incidence counts. Here only the restricted graph exposes the component that defeats an all-low cut.
- The [marked-read atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/atlas/2026-12-12-shannon-marked-reads-and-common-witnesses.md) recommends keeping the common witness rather than replacing it with pairwise summaries; the opposite-shore check implements that distinction.

The borderline 1/51 cut check closes. No claim is made for 1/50 or a common time for all thirteen.
