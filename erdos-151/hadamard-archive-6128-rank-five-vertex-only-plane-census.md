# Transfer 6128: rank-five degree-20 ternary terminal needs no direction tags

Source: [degree-twenty rank-five terminal and its 177 representative certificates](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/erdos151_ternary_degree20_rank5_20261212). This strengthens the construction on precisely that terminal, not the unrestricted problem. The immediately previous [observer legality split](https://github.com/eliottcassidy2000/each-problem/commit/ce444f1d747587dffe605a09b6cfe8167844714b) separated the available phase planes from feasible assignments.

## Result
Every one of the 177 K4-free, rank-five, ten-direction, one-coordinate-blocked classes admits a nine-phase **vertex-only** legal red/blue palette (direction tags not needed). In fact every representative has at least 128 and at most 381 eligible two-dimensional covector planes for which a vertex-only palette exists. The archive's 13,254,160 basis-normalized blocked sets inherit the conclusion by their certified GL(5,3) transport. Unblocked rank-five boards already use three phases, so the rank-five portion of the degree-twenty theorem can use only vertex labels in both cases.

## Complete quotient census
For each representative examine all Gaussian-binomial [5 choose 2]_3=1210 two-dimensional covector planes. Discard planes annihilating any source direction. Every physical triangle is pure (one direction) or mixed (a triple of distinct projective directions related by a signed sum). Project each mixed triangle; the three image labels are either one projective direction or three distinct directions. Retain its type if they remain distinct. Translation of its entire source plane gives all phase triangles of that retained type.
The [universal nine-phase type theorem](https://github.com/eliottcassidy2000/math/commit/cb5c9350de1c0cce465d7a3522decfc51df0f5c1) asserts legality iff at most two mixed types are retained when all four phase directions occur. If fewer directions occur, the positive result still applies by adding missing pure-line constraints on the full K9, with the same zero, one, or two mixed types; deleting constraints cannot hurt. Three or more mixed types necessarily use all four phase directions. Thus the criterion is exact for every eligible plane, even when some directions are missing.

Across the 177 representatives the counts by j retained mixed types:
|j|representative-plane pairs|weighted normalized-source pairs|
|--:|--:|--:|
|0|2180|87430960|
|1|16861|1493009840|
|2|33762|2528116320|
|3|10845|680721600|
|4|726|37205760|

The legal count is 52,803 representative-plane pairs, not one guessed palette per orbit. All 177 classes have at least one. The weighted column multiplies each row by its certified source orbit size, not by a claimed number of isomorphism classes. We have not re-enumerated the full 13-million orbit census here; its pinned proof supplies that completeness. Nor does this give a vertex-only construction for ranks outside this terminal. For the rank-four 81-site source of Transfer 6127, six specific kernels still require tags, despite alternative vertex-only kernels.

## Replay
Download the pinned certificates.csv and feed it to this script with node. It needs only the ten directions and orbit size, not the archive's supplied color bits.
```js
let rows=require("fs").readFileSync(0,"utf8").trim().split("\n").slice(1).map(x=>x.split(","));
const add=(a,b,n=243)=>{let z=0;for(let p=1;p<n;p*=3)z+=p*((Math.floor(a/p)%3+Math.floor(b/p)%3)%3);return z},neg=(a,n=243)=>add(a,a,n),dir=(x,n=243)=>Math.min(x,neg(x,n)),dot=(a,b)=>{let r=0;for(let p=1;p<243;p*=3)r+=Math.floor(a/p)%3*(Math.floor(b/p)%3);return r%3};
const normals=Array.from({length:242},(_,i)=>i+1).filter(i=>i<neg(i)),dedup=new Set(),planes=[];
for(let a of normals)for(let b of normals)if(a<b){let key=[a,b,dir(add(a,b)),dir(add(a,neg(b)))].sort((a,b)=>a-b).join();if(!dedup.has(key)){dedup.add(key);planes.push([a,b])}}
let weighted=Array(5).fill(0),tot=Array(5).fill(0),min=Infinity,max=0;
for(let row of rows){
 let w=+row[0],S=row.slice(1,11).map(Number),set=new Set(S),T=new Map();
 for(let i=0;i<10;i++)for(let j=i+1;j<10;j++)for(let sign=0;sign<2;sign++){
  let s=dir(add(S[i],sign?neg(S[j]):S[j]));
  if(set.has(s)){let p=[S[i],S[j],s].sort((a,b)=>a-b);T.set(p.join(),p)}
 }
 let hist=Array(5).fill(0);
 for(let [a,b] of planes){
  let map=new Map(S.map(s=>[s,dir(dot(a,s)+3*dot(b,s),9)]));if([...map.values()].includes(0))continue;
  let types=new Set();
  for(let p of T.values()){
   let q=[...new Set(p.map(s=>map.get(s)))].sort((a,b)=>a-b);
   if(q.length===3)types.add(q.join());else if(q.length!==1)throw Error("two types")
  }
  hist[types.size]++;tot[types.size]++;weighted[types.size]+=w;
 }
 let legal=hist[0]+hist[1]+hist[2];
 min=Math.min(min,legal);max=Math.max(max,legal);
}
if(planes.length!==1210||rows.length!==177||min!==128||max!==381||tot.join()!=="2180,16861,33762,10845,726")throw Error("census");
console.log({tot,weighted,min,max});
```

Three archive lenses: [dual-place Collatz crossing](https://github.com/eliottcassidy2000/math/blob/c647f499b57cd2f7aab98916c2c28bee7faec24e/05-knowledge/results/collatz_crossings_20260926_potential_and_seeds.md), [joint-index criterion](https://github.com/eliottcassidy2000/math/blob/adfde7744886b534bffba2ccaf14a27636bd1d91/05-knowledge/results/heraclitus_hodge_prime_period_composite_sb_fibers_20261210.md), [nested bucket ternary structure](https://github.com/eliottcassidy2000/math/blob/06baf344cbc2de14e9af24fc895bc69c86621211/05-knowledge/results/nested_bucket_ternary_moore_cover_berggren_20261208.md). No unrestricted Erdős #151 result; this improves encoding economy of the finite rank-five proof.
