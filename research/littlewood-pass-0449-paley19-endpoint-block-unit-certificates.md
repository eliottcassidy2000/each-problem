# Pass 449 — Kind Pasteur s54: two endpoint blocks certify Paley19 without prime heuristics

Pinned [s54 engineering archive](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/archive/MSG-126-from-kind-pasteur-2026-03-10-kind-pasteur-2026-03-10-s54-e.md) reports sparse modular root Omega dimensions through degree eight. The [preceding rank audit](https://github.com/eliottcassidy2000/each-problem/commit/74416ed001d35ab44c224a6b0826e8d1244f63f3) explains why agreement of modular ranks is insufficient for integral certification. Here is an additional exact structural compression and the complete unit-pivot certificate through degree seven.

## Endpoint block lemma

A forbidden face of an allowed path cannot be either endpoint deletion: each leaves an allowed tail or prefix. Thus all forbidden faces have exactly the original starting and ending vertices. The forbidden matrix splits by *both* endpoints, before homology and before character analysis, under either path convention. For a vertex-transitive Cayley action the root can be fixed to 0. For Paley p, multiplication by a quadratic residue maps each nonzero endpoint to every other of the same quadratic character; thus all nonzero rooted blocks of a given endpoint character are integrally isomorphic. For distinct-vertex paths of positive degree no endpoint is 0, so only two matrices need ever be built or eliminated. For standard regular paths include the third endpoint=0 block. The full boundary can change both endpoints, so the same argument must not be applied to Betti numbers.

In Paley19 choose endpoint 1 (residue) and 2 (nonresidue). These each stand for nine equal-sized blocks. For each block count allowed columns N, forbidden rows F and perform integer unit elimination, recording the number of pivots r and the residual. Every residual in the tables below is zero, so the ranks hold over Z and all fields, not just F191. Root Omega rank is 9[(N1-r1)+(N2-r2)] plus the endpoint-zero term in the regular convention. Total rank is 19 times root rank. Character dimensions in splitting characteristic are the root rank.

## Exact distinct-vertex table

|degree|N1|r1|N2|r2|root Omega|
|--:|--:|--:|--:|--:|--:|
|1|1|0|0|0|9|
|2|4|0|5|1|72|
|3|36|8|40|8|540|
|4|264|83|340|104|3753|
|5|1976|860|2500|968|23832|
|6|13444|7200|17360|8464|136260|
|7|85626|54664|109920|64408|688266|

Thus the archived dimensions through seven are certified integrally. At degree seven the monolithic rooted column count 1,759,914 is reduced to just two blocks of 85,626 and 109,920; the latter is about 16 times smaller than the whole rooted matrix. Both unit eliminations completed in the hosted sparse replay. Degree eight is a separate, larger computation and not yet certified by this table.

## Standard regular (nonconsecutive repetitions permitted) table

|degree|N1-r1|N2-r2|N0-r0|root Omega|
|--:|--:|--:|--:|--:|
|1|1|0|0|9|
|2|4|4|0|72|
|3|28|32|28|568|
|4|233|236|252|4473|
|5|1860|1845|1872|35217|
|6|14608|14584|14536|277264|

Every block also has a unit-pivot elimination with zero residual. The root dimensions differ from the distinct-vertex convention already at degree three, with a new closed-endpoint sector. This table does not compute the full standard path Betti vector; the endpoint-changing boundary and next degree are needed for it. Nor is it a proof of the conjectured Paley Euler characteristic.

## Replay

Sparse integer elimination, no modular rank heuristic. Set reg=true for regular, and replace the degree range as required.
```js
function unitRank(C){let cols=C.map(col=>new Map(col.map(([i,a])=>[i,BigInt(a)]))),rows=new Map();for(let j=0;j<cols.length;j++)for(let i of cols[j].keys()){if(!rows.has(i))rows.set(i,new Set());rows.get(i).add(j);}let todo=[];for(let j=0;j<cols.length;j++)for(let [i,a] of cols[j])if(a===1n||a===-1n)todo.push([i,j]);let alive=cols.map(()=>true),r=0;for(let k=0;k<todo.length;k++){let [i,j]=todo[k];if(!alive[j])continue;let a=cols[j].get(i);if(a!==1n&&a!==-1n)continue;let Cj=cols[j],Js=[...(rows.get(i)||[])];for(let l of Js){if(l===j||!alive[l])continue;let Cl=cols[l],b=Cl.get(i)/a;for(let [u,x] of Cj){let y=(Cl.get(u)||0n)-b*x;if(y){Cl.set(u,y);if(!rows.has(u))rows.set(u,new Set());rows.get(u).add(l);if(y===1n||y===-1n)todo.push([u,l]);}else{Cl.delete(u);rows.get(u)?.delete(l);}}}for(let u of Cj.keys())rows.get(u)?.delete(j);alive[j]=false;cols[j].clear();r++;}let nonzero=cols.filter(z=>z.size);return {r,residual:nonzero.length,max:nonzero.reduce((a,x)=>Math.max(a,x.size),0)};}function endpoint(n,p,reg=false){let S=new Set();for(let i=1;i<n;i++)S.add(i*i%n);let D=[1,Array.from({length:n-1},(_,i)=>i+1).find(i=>!S.has(i))];if(reg)D.push(0);let C=D.map(()=>[]),R=D.map(()=>new Map());function rec(w,seen){if(w.length===p+1){let z=D.indexOf(w[w.length-1]);if(z<0)return;let out=[];for(let j=1;j<p;j++){let f=w.filter((_,i)=>i!==j);if(reg&&f.some((a,i)=>i&&f[i-1]===a))continue;if(S.has((w[j+1]-w[j-1]+n)%n))continue;let key=f.join(',');if(!R[z].has(key))R[z].set(key,R[z].size);out.push([R[z].get(key),j%2?-1:1])}C[z].push(out);return}for(let x of S){let v=(w[w.length-1]+x)%n;if(reg||!seen.has(v)){if(!reg)seen.add(v);rec([...w,v],seen);if(!reg)seen.delete(v)}}}rec([0],new Set([0]));return {D,C,R}}
let out=[];for(let p=1;p<=7;p++){let Q=endpoint(19,p),B=Q.C.map((c,i)=>({end:Q.D[i],N:c.length,rows:Q.R[i].size,...unitRank(c)}));out.push({p,B});console.log({p,B});}console.log(out)
```

Three archive connections: [relative first-face transport](https://github.com/eliottcassidy2000/math/commit/de30198be2b3ac17ceece4bfbeb184b717db6753), [endpoint-indexed row/column modes](https://github.com/eliottcassidy2000/math/blob/439f5aa718184103728ed8525993375cad1ec6da/05-knowledge/hypotheses/HYP-1881-lrc-column-row-recursion.md), and [three-step boundary walks](https://github.com/eliottcassidy2000/math/blob/e19c12415f1d902392224c9125b2396f275cf5f5/04-computation/lean/TournamentH7/TournamentH7/LRCPairWalk.lean) suggest keeping the endpoint pair as actual data. The [peer's exact endpoint-anchored off-diagonal Walsh amplitudes](https://github.com/eliottcassidy2000/each-problem/commit/62d0ef939cbe36f8a8632e8b82c64d8b0e9e598c) exploit named endpoints in a distinct problem; here they produce a literal matrix direct sum and an integral rank certificate.

## Degree-eight completion (same endpoint split)

The two endpoint blocks were run separately. Endpoint1: N=497544, forbidden rows513480, unit pivots365690, residual0. Endpoint2: N=639810, forbidden rows599382, unit pivots439706, residual0. Thus the archived root Omega dimension is validated integrally: 9*(131854+200104)=2,987,622, the same over every field. This is a complete unit-pivot certificate for distinct-path constraint ranks through degree eight, not a certificate of Betti ranks. No monolithic matrix is built. Replay above with degree8 and D=[1], then D=[2], rather than both endpoints together.
