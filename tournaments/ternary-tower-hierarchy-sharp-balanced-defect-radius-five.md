# The ternary tournament hierarchy has sharp score-balanced edit radius five

The depth-d tower is the iterated lexicographic product of C3 with itself. Fix its labeled vertex set, but not the hierarchy partitions. A score-balanced edit reverses edges while retaining every vertex's outdegree. This note recovers the partitions, not the internal cyclic orientations. See the [one-arc theorem and triangle-count read](https://github.com/eliottcassidy2000/each-problem/commit/7f1c3500ea358f8ebb9bdf4ff3469009f91cd575).

**Theorem.** For every d≥2, a tournament obtained by at most five score-balanced arc reversals from a relabeled depth-d tower determines that tower's original hierarchy partitions uniquely. Six reversals suffice for ambiguity.

## Coarse metric

For an unordered pair u,v in a regular tournament of outdegree a, the number of directed triangles through it is a−|N⁺(u)∩N⁺(v)|: for u→v, take the outneighbors of v that do not belong to N⁺(u). An arc reversal set preserving outdegrees is a union of edge-disjoint directed cycles in the original orientations. With at most five arcs it is empty or a single directed cycle, so each affected vertex's outneighbor set changes by one replacement. Hence the triangle count for any pair changes by at most two, even if its own edge was reversed.

In the unedited depth-d tower, a pair sharing a prefix of length ℓ has 3^(d−ℓ−1) cyclic triangles. At any partition level with blocks of size 3^(k+1) for k≥1, pairs inside a block have count at most 3^k, and pairs in different blocks have count at least 3^(k+1). The edited counts at most 3^k+2 therefore give exactly the pairs in one block. In particular two putative parents have the same nine-site blocks and coarser partitions.

## The nine-site check

An exhaustive labeled check in C3[C3] compares all 9! vertex permutations. With a different bottom partition, the minimum arc distance is nine. Distance ten never occurs. In each of the 729 permutation presentations at distance nine the discrepancy is three vertex-disjoint directed triangles in the first parent.

Suppose two candidate parents differ on a bottom partition, hence on a nine-site block. Their total distance is at most ten by the edit budget. Within the block it must be exactly nine. The discrepancies of two regular tournaments form a balanced directed graph, and the nine differences in the block already form a balanced graph. Consequently all remaining discrepancies would also be balanced. There is room for at most one additional arc, so there are no others. The distances from the observed board to the two parents have odd sum, at least nine and at most ten, hence sum to nine. The observed board reverses a subset of the nine discrepancy edges and no outside edges. A balanced subset consists of whole directed triangles. Neither a 4+5 nor a 5+4 split is possible.

For sharpness, transposing the coordinates of the nine-site address square gives a different bottom partition at distance nine. Reverse one of its three discrepancy triangles in the first parent. The observed board is regular, and its two distances are three and six. The same configuration can be embedded in any depth-d tower, inside one nine-site block.

## Replay (plain JavaScript)

```js
const a=[0,1,2,3,4,5,6,7,8], row=x=>Math.floor(x/3);
const arc=(u,v)=>row(u)===row(v)?(v-u+9)%3===1:(row(v)-row(u)+3)%3===1;
let checks=0, low=0, nine=0, ten=0, threeCycles=0;
function walk(i){
  if(i<9){
    for(let j=i;j<9;j++){
      [a[i],a[j]]=[a[j],a[i]]; walk(i+1); [a[i],a[j]]=[a[j],a[i]];
    }
    return;
  }
  checks++;
  let changed=false, e=[];
  for(let u=0;u<9;u++)for(let v=u+1;v<9;v++){
    changed ||= (row(u)===row(v))!==(row(a[u])===row(a[v]));
    if(arc(u,v)!==arc(a[u],a[v]))e.push(arc(u,v)?[u,v]:[v,u]);
  }
  if(!changed)return;
  if(e.length<9)low++;
  if(e.length===10)ten++;
  if(e.length===9){
    nine++;
    const out=Array.from({length:9},()=>[]), ins=Array(9).fill(0);
    for(const [u,v] of e){out[u].push(v);ins[v]++;}
    if(out.every(xs=>xs.length===1)&&ins.every(n=>n===1)&&
       out.every(([v],u)=>v!==u&&out[out[v][0]][0]===u))threeCycles++;
  }
}
walk(0);
if(JSON.stringify([checks,low,nine,ten,threeCycles])!==JSON.stringify([362880,0,729,0,729]))
  throw Error("certificate mismatch");
```

The use of finite replay is confined to the nine-site lemma. The coarse cut, reduction, and amplification of the ambiguity to higher depth are exact symbolic arguments.