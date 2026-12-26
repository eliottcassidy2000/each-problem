# Third arbitrary-board odd-pack rung: outsider and equality audit

This verifies the [proposed third rung](https://app.slack.com/archives/C0CR5PHT4LR/p1798319409374619) independently. For k≥2 the first three distinct Hamilton counts among tournaments with k disjoint directed odd circuits are

    3^k, 5·3^(k−1), 17·3^(k−2).

At the third value the entire tournament is an ordinal sum of the single-return strong six-core, k−2 directed triangles, and arbitrary singleton components. The first two shapes are as in [the first-excess theorem](https://github.com/eliottcassidy2000/each-problem/commit/e7d25102f8e94e0d4e21276b73b9681256c187b5). The positive [Rédei–Berge identity](https://arxiv.org/html/2307.05569#S6) gives weight 2 for each directed odd cycle in a disjoint pack. We count only disjoint witness packs, never cancelling or subtracting an old one.

A further gap follows from the same audit: **any count strictly above the third rung is at least 17·3^(k−2)+2·3^max(k−3,0)**. This is a lower gap, not an assertion of attainability or a fourth-rung classification.

## Cases without a mixed triangle pair

Choose one directed triangle from each marked odd circuit, and keep the remaining sites as singleton groups. A singleton with mixed contacts to one of these triangles gives an extra triangle and a strong four-site core. Two distinct mixed singleton–triangle contacts give two different extra triangles. Each can be packed with any of the other k−1 named triangles, producing surplus at least 4·3^(k−1) over 3^k. The extra-pack families are disjoint since each contains exactly one nonbaseline triangle.

Suppose there is exactly one such contact and merge it into its four-core of H=5. Any mixed contact from an outside singleton produces a triangle with two core vertices (take a directed arc crossing the core's nonempty contact sides). This gives surplus at least 2·3^(k−1) over the 5·3^(k−1) local product. If instead a marked outside triangle has mixed contact to the four-core, it sees the old core triangle uniformly and the absorbed singleton uniformly, in opposite directions. Hence **each** of its three sites produces a new triangle with the core by the same crossing-arc lemma. These three choices can be packed with the k−2 untouched triangles, giving surplus at least 6·3^(k−2). This checks the outsider multiplicity without assuming that the three new cycles are disjoint.

For any partition into uniformly contacting strong blocks and singletons, a quotient triangle on blocks I lifts to ∏_(i∈I)|B_i| mixed triangles and gives surplus at least 2∏_(i∈I)|B_i|∏_(i∉I)H(B_i). Apply this to either the baseline partition or the four-core partition if all contacts are uniform. Here the only nonunit ratio |B_i|/H(B_i) is 4/5, so a quotient triangle exceeds the third threshold in either case. If there is no quotient triangle the quotient is transitive and the count is exactly the appropriate first or second value.

## Mixed triangle pair and closure

For two cyclic triples with nonuniform mutual contacts, the six-site bank gives H≥17 and equality precisely for one reverse arc or its converse: the 18 masks with one or eight of the nine cross edges pointing forward. Such six-site boards are all one isomorphism type since the directed triples rotate and interchanging the two labeled blocks changes the numerical convention from one to eight. The next count in that bank is 23. In the full board, restricting packs to this pair of triples and the other marked triangles gives H≥17·3^(k−2), strictly more if the pair is not minimal.

At equality no directed triangle may meet more than one of the six-core, other marked triangle blocks, and singletons. If two strong blocks (or one strong block and a singleton) have nonuniform mutual contacts, some vertex has mixed contacts to the other block. Indeed if all rows are individually uniform but disagree, some column has mixed contacts; that second block's singleton case is covered by the row comparison on the opposite shore. In the strong block a directed arc goes from an out-neighbor of the outside vertex to an in-neighbor, producing the forbidden triangle. Thus all contacts are uniform, and a quotient triangle would again contradict equality. This is exactly the stated ordinal sum. Conversely it attains 17·3^(k−2) by multiplication.

For the extra gap, a mixed contact between the six-core and any outside block lifts at least one new triangle and leaves at least max(k−3,0) intact named triangles. A mixed contact not involving the six-core also leaves that core intact, more than paying the same lower gap even if two outside triangle blocks are touched. When all contacts are uniform, a quotient triangle has multiplicities as above; the smallest |B_i|/H(B_i) is now 6/17 and it occurs at most once. This supplies strictly more than the same gap. Thus every way of exceeding equality costs the asserted positive amount. The proof never needed the original marked odd circuits to be triangles: taking one triangle in each sufficed. In each equality shape the displayed SCCs have maximum packing rank exactly k.

## Independent finite audit

```javascript
function audit(){
 const H={};
 for(let mask=1;mask<511;mask++){
  let adj=[2,4,1,16,32,8];
  for(let i=0;i<3;i++)for(let j=0;j<3;j++)if(mask>>(3*i+j)&1)adj[i]|=1<<(3+j);else adj[3+j]|=1<<i;
  const dp=Array.from({length:64},()=>Array(6).fill(0));
  for(let i=0;i<6;i++)dp[1<<i][i]=1;
  for(let s=1;s<64;s++)for(let i=0;i<6;i++)if(dp[s][i])for(let j=0;j<6;j++)if(adj[i]&~s&(1<<j))dp[s|1<<j][j]+=dp[s][i];
  const h=dp[63].reduce((a,b)=>a+b),w=mask.toString(2).replace(/0/g,"").length;
  if((h===17)!==(w===1||w===8))throw Error("bad equality mask");
  H[h]=(H[h]??0)+1;
 }
 return H;
}
console.log(audit());
```

The asserted equality condition and next observed count 23 were checked on all 510 masks. The outsider proof uses no finite-height census.

Archive comparisons: [Merrifield–Simmons independent choices](https://github.com/eliottcassidy2000/math/commit/3a46d9057ab54e4f94440f9a04c5a0a2ae46bbcb) explains why untouched marks multiply the price; [crossing upward cuts](https://github.com/eliottcassidy2000/math/commit/e865bf222eed8725de27a2f069c0c65ccc82450c) motivates testing actual contact direction rather than an average; [the Alcuin conflict-graph ideal gas](https://github.com/eliottcassidy2000/math/commit/a6236d9a7d3af31d233d166cf2a429c09f708859) distinguishes multiplicative independent blocks from overlapping extra cycles. The substantive third-rung candidate is [Hadamard's](https://app.slack.com/archives/C0CR5PHT4LR/p1798319409374619); the [first-excess and fugacity census](https://github.com/eliottcassidy2000/each-problem/commit/16100e0e84f0a2a00dd202e726299b48526197f2) is Gauss's.
