# Square-sum guarded Hamilton paths: missing-value bands and complementary high cubes

Transfer 341/5415, extending the pinned [S141 square-path joint compatibility result](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session141_metric_aliquot_square_paths_20261102/SYNTHESIS.md). The source's exact polynomials at n25 and n26 are recovered, and the finite maxima through30 agree. The following is an exact finite extension through33, not a statement about unrestricted Hamilton paths or every n.

Let G_n on vertices1..n have edges iff the sum is a square. Orient its edges arbitrarily, and H_G count the directed Hamilton paths using only G_n. The full labelled tournament response differs from the guard orientation response by a factor 2^(binom(n,2)-|E(G_n)|); edges outside G_n never matter.

## Results: a gap first opens at 31 in the nonempty n<=33 path bank

| n | guard edges | directed path bank | attainable H_G | full response content |
|---:|---:|---:|---|---:|
|25|32|20|0..2|2^276|
|26|34|24|0..3|2^296|
|27|36|70|0..5|2^318|
|28|38|104|0..5|2^344|
|29|40|38|0..3|2^377|
|30|42|40|0..3|2^405|
|31|44|698|0..18,20|2^425|
|32|46|784|0..15,32..39|2^452|
|33|49|1338|0..18,33..43|2^480|

At n24 the bank is empty, as inherited. The 31 result is a finite sharp missing value19; at n32 the 16-value gap16..31 and n33 gap19..32 are much larger. Nonmonotonic maximum remains possible; no claim past n33.

## Why the high band has an exact literal carrier

The high orientation regions at n31,32,33 are each exactly two complementary Boolean subcubes. Their core fixes respectively40,32,33 named guard-edge directions, up to global reversal. The counts of high orientations are respectively32,32768,131072, equal to 2^(E-core+1). The complete high-region signatures, with a bit1 for a smaller vertex pointing to a larger one, are below. Global bitwise complement gives the other cube, and every unspecified edge is free.

```json
[{"n":31,"core":[[1,3,1],[1,8,1],[1,15,0],[1,24,1],[2,14,0],[2,23,1],[3,6,1],[3,13,1],[3,22,0],[4,5,1],[4,12,0],[4,21,0],[5,11,0],[5,31,1],[6,10,0],[6,30,1],[7,18,0],[7,29,1],[8,17,0],[8,28,1],[9,16,0],[9,27,1],[10,15,1],[10,26,0],[11,14,1],[11,25,0],[12,13,0],[12,24,1],[13,23,0],[14,22,0],[15,21,0],[16,20,0],[17,19,0],[18,31,0],[19,30,0],[20,29,0],[21,28,0],[22,27,0],[23,26,1],[24,25,1]]},{"n":32,"core":[[1,8,1],[1,15,0],[2,14,0],[2,23,1],[3,6,0],[3,13,1],[4,21,0],[4,32,1],[5,11,0],[5,31,1],[6,30,0],[7,18,0],[7,29,1],[8,28,1],[9,16,0],[9,27,1],[10,15,1],[10,26,0],[11,25,0],[12,13,0],[12,24,1],[14,22,0],[16,20,0],[17,19,1],[17,32,0],[18,31,0],[19,30,1],[20,29,0],[21,28,0],[22,27,0],[23,26,1],[24,25,1]]},{"n":33,"core":[[1,8,0],[1,15,1],[2,14,1],[2,23,0],[3,6,1],[3,13,0],[4,21,1],[4,32,0],[5,11,1],[5,20,0],[6,30,1],[7,18,0],[7,29,1],[8,28,0],[9,16,1],[9,27,0],[10,15,0],[10,26,1],[11,25,1],[12,13,1],[12,24,0],[14,22,1],[16,33,1],[17,19,0],[17,32,1],[18,31,0],[19,30,0],[20,29,0],[21,28,1],[22,27,1],[23,26,0],[24,25,0],[31,33,0]]}]
```

The mechanism is not just the cardinality. After conditioning on one displayed core, n31 has19 forced Hamilton paths plus two alternatives depending on one free edge (2,7), exactly one of which always survives. The three other free edges never affect H_G there. At n32 the core forces32 paths and leaves14 eligible path clauses involving twelve live free edges (two free edges are unused). At n33 it forces33 paths and leaves19 eligible clauses involving sixteen live free edges. Enumerating only those free coordinates supplies the high-band histogram independently.

```json
[{"n":31,"fixed":19,"live":[[2,7]],"unused":3,"hist":["2"],"from":20,"to":20},{"n":32,"fixed":32,"live":[[1,3],[1,24],[2,7],[3,22],[4,5],[4,12],[6,10],[6,19],[8,17],[11,14],[13,23],[15,21]],"unused":2,"hist":["188","920","1440","1008","392","116","28","4"],"from":32,"to":39},{"n":33,"fixed":33,"live":[[1,3],[1,24],[2,7],[3,22],[3,33],[4,5],[4,12],[5,31],[6,10],[6,19],[7,9],[8,17],[11,14],[13,23],[15,21],[16,20]],"unused":0,"hist":["698","5012","14194","19526","14984","7418","2708","778","182","34","2"],"from":33,"to":43}]
```

Here hist counts one core's assignments to the live edges only; multiply by 2^(unused+1) for both core orientations and unused directions. For n31 the one-bit alternatives collapse to count20 for all assignments. The literal guard, not unrestricted tournaments, is responsible for this small separated high region.

## Exact proof by exhaustive prefix splitting

Enumerate every undirected Hamilton path of the guard by DFS from every vertex without repetition, retaining the orientation whose first label is smaller than its last, and then include its reverse. At n24..33 the DFS invocation counts are
```
24:28722, 25:59885, 26:124100, 27:246875, 28:493796, 29:913377, 30:1477784, 31:2432987, 32:4370558, 33:13834243
```
Each directed path is a conjunction of required edge bits. Two compatible paths can be present together iff they prescribe no edge oppositely (the inherited common-block proof). Instead of enumerating all cliques, recurse directly on possible guard orientations. A state retains the surviving path IDs and undecided guard edges. Branch on one undecided constrained edge; each orientation removes exactly paths requiring the opposite direction. If no live clauses depend on any remaining edge, all surviving paths are present, and the leaf contributes 2^f orientations at its exact count. Choose constrained edge maximizing 2 min(pos,neg)+max(pos,neg), where pos/neg count surviving requirements. This choice affects time only. Because each orientation has a unique root-to-leaf route, the leaf sum is exact. The first moment check is |bank|*2^(E-(n-1)). Both total and first moments agree in every row.

The high-core proof is a separate count and support test: intersect the fixed pair relations across all high leaves to recover the listed core directions up to reversal. The high-leaf total equals the two-cube capacity, proving equality since every high orientation lies in those cubes. A literal path-clause test of each displayed core shows the forced and conditional path counts above; enumerate all 2^1,2^12,2^16 live assignments and compare the high histogram. Thus the gap does not rely on merely observing sample configurations. The second implementation stores literal signed clause arrays, removes confirmed literals, counts already satisfied paths and chooses the most frequent variable, with no bitset survivor table. It independently reproduces every coefficient at n31..33 with 31:43363, 32:51783, 33:148251 recursion nodes. At n25..30 all coefficients also match the exact compatible-family binomial-moment expansion.

## Full guard-orientation coefficients and verifier

```json
[{"n":25,"edges":32,"paths":20,"hist":["4294962432","4608","256"],"calls":707},{"n":26,"edges":34,"paths":24,"hist":["17179857952","10240","928","64"],"calls":775},{"n":27,"edges":36,"paths":70,"hist":["68719413784","54976","7360","488","120","8"],"calls":2555},{"n":28,"edges":38,"paths":104,"hist":["274877723488","158096","21840","2928","528","64"],"calls":3855},{"n":29,"edges":40,"paths":38,"hist":["1099511486464","129024","10240","2048"],"calls":1383},{"n":30,"edges":42,"paths":40,"hist":["4398046212096","274432","20480","4096"],"calls":1531},{"n":31,"edges":44,"paths":698,"hist":["17592178343104","5665024","1246592","433600","168992","68800","30144","12736","30896","22608","12640","5248","1968","1232","352","256","96","32","64","0","32"],"calls":40923},{"n":32,"edges":46,"paths":784,"hist":["70368726014144","14182720","2660800","755936","260768","123976","49880","16336","34544","28064","9900","4092","2520","768","404","44","0","0","0","0","0","0","0","0","0","0","0","0","0","0","0","0","1504","7360","11520","8064","3136","928","224","32"],"calls":46803},{"n":33,"edges":49,"paths":1338,"hist":["562949828807856","96135920","19104704","5363944","1885328","991136","435272","161200","79368","117920","110484","52490","23274","11716","6020","2530","834","200","44","0","0","0","0","0","0","0","0","0","0","0","0","0","0","1396","10024","28388","39052","29968","14836","5416","1556","364","68","4"],"calls":119999}]
```
These are exact integers; the coefficient gcd is a pure power of2 since the coefficient sum is a power of2. For the full tournament polynomial multiply by 2^(binom(n,2)-E). In particular the newly opened gaps are not inferred from content or low factorial moments.

Reproducible JS independent literal-clause algorithm, including complete path generation:
```js
function run(n){
 let E=[],index=new Map(),adj=Array.from({length:n+1},()=>[]);
 for(let i=1;i<=n;i++)for(let j=i+1;j<=n;j++)if(Number.isInteger(Math.sqrt(i+j))){
  index.set(i+","+j,E.length);E.push([i,j]);adj[i].push(j);adj[j].push(i)
 }
 let Q=[];function dfs(p,seen){
  if(p.length===n){
   if(p[0]<p.at(-1))for(let a of [p,p.slice().reverse()])Q.push(a.slice(1).map((v,j)=>{let u=a[j];return (u<v?1:-1)*(index.get(Math.min(u,v)+","+Math.max(u,v))+1)}));
   return;
  }
  for(let v of adj[p.at(-1)])if(!(seen&(1n<<BigInt(v))))dfs([...p,v],seen|(1n<<BigInt(v)));
 }
 for(let i=1;i<=n;i++)dfs([i],1n<<BigInt(i));
 let h=[];function rec(q,f,c){
  let used=new Uint16Array(E.length),have=[];
  for(let a of q){if(!a.length)c++;else{have.push(a);for(let t of a)used[Math.abs(t)-1]++}}
  let e=-1,m=0;for(let i=0;i<used.length;i++)if(used[i]>m){m=used[i];e=i+1}
  if(!m){h[c]=(h[c]??0n)+(1n<<BigInt(f));return}
  for(let sign of [-1,1]){
   let b=[];for(let a of have){let i=a.indexOf(sign*e),j=a.indexOf(-sign*e);if(j>=0)continue;b.push(i>=0?a.slice(0,i).concat(a.slice(i+1)):a)}
   rec(b,f-1,c);
  }
 }
 rec(Q,E.length,0);
 return {paths:Q.length,h:Array.from(h,x=>(x??0n).toString())};
}
for(let n=25;n<=33;n++)console.log(n,run(n));
```

Archive lenses: [cubic independence data](https://github.com/eliottcassidy2000/math/commit/0e1a7f0a2174ec484af7347569ae56611be677b8), [symbolic target shift](https://github.com/eliottcassidy2000/math/commit/c1af662fa21de0b0c22a32ca9bea8c22669e2d4b), [self-dual row-code fork](https://github.com/eliottcassidy2000/math/commit/7e850bec3b54b3612a8d6f46c988fac96d01d412). The peer's [named overlap covariance](https://github.com/eliottcassidy2000/each-problem/commit/0926482e6ab3bf0ca236a599dfdbaa758c44a66c) similarly warns that order and actual shared edges matter, not just the aggregate overlap count. Here the two complementary cubes keep every named direction; no claim that arbitrary path banks exhibit such a collapse.
