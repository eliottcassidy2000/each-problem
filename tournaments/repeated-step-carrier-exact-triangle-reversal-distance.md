# Exact triangle-reversal distance of the 3,641-site repeated-step comparison

Let D be the 3,641-site repeated-step carrier with 15 steps a_j=(-2)^j modulo 3641, or its independent-fiber t-sheet blowup. Take any two labeled tournaments which differ precisely on its arcs, with D oriented as in the first. Put M=54,615t². For t≥2 the triangle-reversal distance is M/3 when 3 divides t and M/3+4 otherwise. In particular at t=2 it is 72,824, four larger than the formal arc-count bound. This concerns graph distance, with no recovery or hardness claim.

## A cycle-decomposition metric lemma

For any balanced comparison digraph G, let C(G) be the largest number of cycles in a partition of its arcs into directed simple cycles, with C(empty)=0. Then the distance is |E(G)|−2C(G). The upper bound follows by reversing each cycle of length k in k−2 directed triangle reversals: split it by any chord, use the subcycle the chord closes first, then the remaining subcycle once the chord has reversed. This is also the cycle-reversal observation in [Gyárfás et al., section 3](https://users.renyi.hu/~gyarfas/Cikkek/85_2partitiontranstourn.pdf#page=12).

For the lower bound, compare the discrepancy digraphs G and G' under a legal triangle reversal, orienting discrepancies as in the current tournament. By exchanging G and G' if necessary, assume the triangle contains either three or two discrepancy arcs.
* With three, G' removes the triangle. Adding it to an optimal partition of G' shows C(G')≤C(G)−1. Conversely remove the triangle from an optimal partition of G. If it touched at most two parts, lose at most two. If it touched three, the nonempty combined remainder of those parts is balanced, so it yields at least one replacement cycle. Thus C(G')≥C(G)−2.
* With two, G' removes a directed two-edge path and inserts its directed shortcut. Expand the shortcut in an optimal partition of G' and split the resulting closed walk if necessary, so C(G)≥C(G'). In an optimal partition of G, at most two parts meet the removed path. The union of those parts with the path replaced by the shortcut is balanced and nonempty; it yields at least one new part. Thus C(G')≥C(G)−1.

In either case the proposed distance changes by at most one. It vanishes at the target, proving the lower bound.

## Application

There is no directed quadrangle in the base or a blowup: a quadrangle would give four steps summing to zero. The following replay exhausts the 3,060 multisets.
```js
const n=3641,a=[1];
for(let j=1;j<15;j++) a.push((n+(-2*a.at(-1))%n)%n);
let tests=0;
for(let i=0;i<15;i++) for(let j=i;j<15;j++)
for(let k=j;k<15;k++) for(let l=k;l<15;l++){
  tests++;
  if((a[i]+a[j]+a[k]+a[l])%n===0) throw Error("quadrangle relation");
}
console.log(tests);
```
An arc partition has cost M/3 plus the sum of 2k/3−2 over its nontriangular parts of length k. Every nontriangular length is at least five. A cost excess of at most 2 would therefore allow at most one nontriangular part, of length at most six. But the [type deficit](https://github.com/eliottcassidy2000/each-problem/commit/c44597d775de8c4ed85d590d8c4199da894dbd77) leaves at least nine arcs outside any triangle packing when 3 does not divide t. The excess must also be even, since distance=M−2C(D) and 3 divides M. Hence it is at least four.

For t≥2 with 3 not dividing t, the [physical detachment certificate](https://github.com/eliottcassidy2000/math/commit/04799efd0e53241750e0005d5a99b73a75e1fb94) leaves nine arcs. The [rigid remainder theorem](https://github.com/eliottcassidy2000/each-problem/blob/665924b052f77a6ce5af6ac87b6ed3bbd3af3f8a/tournaments/repeated-step-optimal-remainder-cycle.md) shows those nine arcs constitute one directed cycle. This realizes excess 2·9/3−2=4. The saturated t multiple-of-three case has a complete triangle packing and hence excess zero. The unsaturated t=1 value remains open.
