# Transfer 1600 — the first three Hamilton heights at fixed cycle-packing rank

Source [Oracle May 30 S5](https://github.com/eliottcassidy2000/math/commit/1603cfbc569df6a769a773b7e40c914c499d88c6), chronological actual 1336/raw 1337. The historical session extended H≥3^k to k=5,6 and removed an inconsistent converse-counting axiom. The [earlier sharp first gap](https://github.com/eliottcassidy2000/each-problem/commit/e92b682e9620f8d5c4722da6778b571edc4773b0) and [unique-top equality](https://github.com/eliottcassidy2000/each-problem/commit/7fa064307316aa5a948f760905573ab11ec49a96) establish important restrictions. Here we classify the first **three** distinct attained heights at each fixed rank, without assuming uniqueness of a maximum pack.

We use the classical odd-cycle formula H(T)=Σ_P 2^{|P|} over sets of disjoint simple directed odd cycles (cycles modulo rotation). Rank k is the largest number of disjoint odd cycles, equal to the largest number of disjoint directed triangles because every directed odd cycle in a tournament contains a directed triangle on its support. H is Hamilton path count.

## Theorem

For every k≥2 the three smallest distinct possible Hamilton counts at rank k are

3^k, 5·3^{k−1}, 17·3^{k−2}.

Equality classes, including arbitrary singleton spectators:
* First: ordinal join of k directed triangles and singleton vertices.
* Second: ordinal join of k−1 directed triangles, one strong four-vertex tournament and singleton vertices.
* Third: ordinal join of k−2 directed triangles, the six-vertex board formed from two directed triangles with all cross-arcs in one direction except one return arc, and singleton vertices.

No claim here restricts smaller-rank realizations of the same integer, so this is a sharp Chan–Pak rank obstruction, not a scalar nonattainment theorem.

## Proof

Select k vertex-disjoint directed triangles C_1,…,C_k. Their subpacks already give 3^k. For every additional individual odd cycle meeting r of these selected triangles, its extensions by subsets of the remaining selected triangles give weight 2·3^{k−r}. These contributions for distinct additional cycles are disjoint because each counted pack contains exactly one additional cycle.

**Case A: a nonconstant contact board between two selected triangles.** Their induced six-vertex tournament U is strongly connected: the two directed triangles are strong, and there are arcs in both cross directions. On all 512 cross-contact masks with the two cyclic orientations fixed, the exact minimum H(U) at nonconstant contact is 17, attained precisely at masks with one or eight of the nine arcs oriented from the first to the second. A complete tiny integer replay is given below; constant masks give 9, next value after 17 is 23. Every odd-cycle packing within U extends by any subset of the other k−2 selected triangles, so H(T)≥17·3^{k−2}.

If equality holds, H(U)=17 and no odd cycle outside the list of cycles internal to U and the remaining selected triangles is possible: its singleton packing alone would strictly increase H. All vertices outside U must be uniform toward it, because a vertex with mixed contact toward a strongly connected set makes a directed triangle using that vertex and two vertices of the set (take a transition from its outneighbor to its inneighbor along a directed path inside the strong set). The same argument makes every remaining selected triangle a module. Contract those strong blocks. If the quotient contains a directed triangle, lifting it yields an additional odd cycle, contradiction. Hence the quotient is transitive, giving the asserted ordinal join. Conversely, the specified join has H=17·3^{k−2}, rank k.

**Case B: every contact board between selected triangles is constant.** Each additional directed triangle touches zero, one, two or three selected triangle blocks. Touching zero would contradict rank k. Touching three creates a directed triangle of blocks, hence all 27 transversal directed triangles; their collective weight is at least 27·2·3^{k−3}=18·3^{k−2} on top of 3^k (when k≥3), already exceeding 17·3^{k−2}.

Let t be the number of additional directed triangles touching exactly one selected block. If t≥2 then H≥3^k+4·3^{k−1}=21·3^{k−2}.

Suppose t≤1 and there is a triangle touching exactly two selected blocks. Because the inter-block contact is constant, its third vertex must be a singleton outside the selected blocks, with one endpoint in each of the two blocks. Mixed contacts between that singleton and a selected triangle create a directed triangle touching exactly one selected block. Thus the singleton can have mixed contact to at most one of the two selected blocks. If both contacts uniform, there are nine transversal triangles (and H≥27·3^{k−2}); if one mixed, at least three such triangles and necessarily t=1, giving H≥3^k+2·3^{k−1}+6·3^{k−2}=21·3^{k−2}. No additional triangle touching two blocks is possible below this bound.

Consequently below 21·3^{k−2} in Case B, the only directed triangles are the k selected ones and possibly a single extra triangle touching exactly one selected block. If there is no extra triangle, each selected triangle is a module by the mixed-contact argument; contracting gives a transitive tournament (or else it lifts a new triangle). Thus H=3^k. If there is exactly one extra triangle Q touching C, it shares two vertices with C: if it shares only one and either outside vertex has mixed contact to C, a distinct extra triangle with two vertices of C appears; if both contacts uniform, replacing the one C vertex by any other C vertex yields at least three extra triangles. The union C∪Q of size four is strongly connected, as the two directed cycles intersect. Outside contact to this union must be uniform and likewise to every other selected triangle, since mixed contact would create another triangle. The quotient is transitive. A strong four-vertex tournament with exactly two directed triangles has H=1+2·2=5, and no other odd cycles are possible there. Therefore H=5·3^{k−1}. Both cases are attained by the stated joins, completing the theorem.

## Exhaustive six-site replay (integer arithmetic, 512 masks)

Independent reviewer passed the all-order proof and separately reproduced the full six-site histogram and equality masks.

```js
function ham(A){
 const n=A.length,M=1<<n,P=Array.from({length:M},()=>Array(n).fill(0));
 for(let i=0;i<n;i++)P[1<<i][i]=1;
 for(let s=1;s<M;s++)for(let i=0;i<n;i++)if(P[s][i])
  for(let j=0;j<n;j++)if(!(s>>j&1)&&A[i][j])P[s|1<<j][j]+=P[s][i];
 return P[M-1].reduce((a,b)=>a+b,0);
}
let hist={};
for(let mask=0;mask<512;mask++){
 let A=Array.from({length:6},()=>Array(6).fill(0));
 for(let k of [0,3])for(let i=0;i<3;i++)A[k+i][k+(i+1)%3]=1;
 let k=0;for(let i=0;i<3;i++)for(let j=3;j<6;j++){
  A[i][j]=mask>>k++&1;A[j][i]=1-A[i][j];
 }
 let H=ham(A),w=mask.toString(2).replace(/0/g,"").length;
 if((w===0||w===9)!==(H===9)||(H===17)!==(w===1||w===8)||(w!==0&&w!==9&&H<17))
  throw Error("bound");
 hist[H]=(hist[H]||0)+1;
}
```

Histogram H:count 9:2, 17:18, 23:36, 27:12, 29:90, 31:36, 33:72, 37:144, 41:36, 43:36, 45:30. This is an exhaustive finite lemma embedded in an all-order proof, not an extrapolation of an order-six histogram.

## Source audit: two numerical corrections

The old Oracle source's converse-count discussion has no small-order exception: both 3-vertex classes are self-converse (the transitive one by reversing its linear order). In fact every order admits a self-converse transitive tournament. The prior [signed Burnside audit](https://github.com/eliottcassidy2000/each-problem/commit/5abe061e8ce327b52588e4119a39243f6b8d4d1c) addresses the full counting formula.

Its Paley(7) example's H=189 is correct, but the written alpha tuple (28,18,14,?) is not. Explicit cycle enumeration on Z/7 with steps {1,2,4}, rooted at least vertex and with no repeated vertices, yields counts of simple cycles 14 (length 3), 42 (length 5), 24 (length 7), and exactly seven disjoint pairs of odd cycles. Thus alpha=(80,7,0,…), 1+2·80+4·7=189. The claim of a 3-cycle packing on 7 vertices is impossible even without enumeration. The abstract axiomatic Paley maximization is not an all-order Paley extremality proof.

## Connections

- [Complementary six-site triangle pairs](https://github.com/eliottcassidy2000/math/commit/1aaf0ab0a55a14fabcb46559d5a3176287a4e2d2): fixing two disjoint cycles makes their 512 cross contacts the decisive finite local bank.
- [Shifted independence basis](https://github.com/eliottcassidy2000/math/commit/a1726ae866e7a4cd0ab333cd6e79ba5476029d64): the three attainable heights arise from named subpack families, not only scalar independence coefficients.
- [Earlier single-core signature gaps](https://github.com/eliottcassidy2000/math/commit/72bce8b3c58556d276127e52b2dc792ac461da83) treat rank-one near-kills; the present proof instead constrains every possible rank-k max pack via contacts. It complements the peer logarithmic [growing positive-pair budget barrier](https://github.com/eliottcassidy2000/each-problem/commit/d31385ba467427137f76cc0fcc8b1dd44ee8e31d) by identifying the first three attained values on fixed rank.

Open: the fourth height and its equality classes, and whether this hierarchy can force a global rank-independent obstruction for Chan–Pak targets. No unconditional Chan–Pak or Collatz proof.
