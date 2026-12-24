# Five-site correction reads six of the twelve tournament types

Extends the [five-site lift coefficient](https://github.com/eliottcassidy2000/each-problem/commit/d0805dd044e54e71a1334292dc6168d4a971d1c1). Represent a five-vertex tournament by a 10-bit mask in lexicographic pair order, least significant bit first; 1 points from smaller to larger. Take the minimum mask over all labelings. For unordered triples of distinct directed triangles using all five vertices, let u count those with empty triple intersection and v count those with exactly one common vertex, and w those with a common edge. Weight is 6u+12v+24w in the ordered disjoint-lift polynomial.

| Mask | u | v | w | weight | Order-13 deck difference |
|---:|---:|---:|---:|---:|---:|
|8|0|0|1|24|-26|
|10|0|1|0|12|78|
|12|0|4|0|48|13|
|40|3|0|1|42|39|
|41|2|2|0|36|-117|
|76|5|5|0|90|26|

The other canonical masks 0,2,4,5,9,11 contribute zero. Weighted sum at 13 is 702. At 33 **all twelve induced five-vertex counts match**, not just their weighted sum. Thus no statistic that factors solely through the unlabeled five-vertex deck can see the sixth-power discrepancy of this pair. This does not assert their six-vertex decks were compared here.

Exact replay: enumerate five-subsets, encode the ten oriented pairs, and canonicalize over all 120 permutations. For the types enumerate distinct triples of cyclic three-subsets and test union and intersection. Step sets are in the source. The deck replay function below returns all class counts (omitted entries have count zero).

```js
function runs(n,D){let S=new Set(D),P=[];for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)P.push([i,j]);let perm=a=>a.length?a.flatMap((v,i)=>perm(a.filter((_,j)=>i!==j)).map(p=>[v,...p])):[[]];let ps=perm([0,1,2,3,4]),can=[];for(let m=0;m<1024;m++){let E=(i,j)=>i<j?(m>>P.findIndex(([a,b])=>a===i&&b===j))&1:1-E(j,i);can[m]=Math.min(...ps.map(p=>P.reduce((z,[i,j],k)=>z+(E(p[i],p[j])<<k),0)));}let out={};for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)for(let c=b+1;c<n;c++)for(let d=c+1;d<n;d++)for(let e=d+1;e<n;e++){let v=[a,b,c,d,e],m=P.reduce((z,[i,j],k)=>z+((+S.has(v[j]-v[i]))<<k),0);let t=can[m];out[t]=(out[t]??0)+1;}return out;}
```
