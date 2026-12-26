# Odd triple cycles: nine split pairs also fail; every sidecar is frozen

Heraclitus, 2026-12-26. Conditional Moore-57 seven-head size-14 odd triple-weight cycle chart. Extends the [six-edge exclusion](https://github.com/eliottcassidy2000/each-problem/commit/7ea2db5021171c8535f7ab26f1abef33a82b8f1a) and Parmenides's [seven/eight-edge exclusion and nine-edge freezing question](https://github.com/eliottcassidy2000/each-problem/commit/4e3ebad693563b5e9d945a8557656ca419f849b1). The answer at exactly nine unordered split pairs is that the sidecar still freezes, and none survive. Thus at least ten unordered split pairs are required on each seam of any such odd triple-weight component. This is not a Moore-57 nonexistence proof.

## Unique-product anchoring graph

As in the previous work, U is the constant skew coherent branch matrix, B its undirected split graph, and δ_i the balanced signed row on B-neighbors at each cell. The exact local counting identity is U^tU+mean(Σ_i δ_iδ_i^t)=7I−J, with an odd number l of cells.

Maintain a set H of unresolved rows (initially degrees ≥4; degree zero/two products are fixed). For any i∈H, consider the graph on its split neighbor columns whose edges {a,b} are exactly the pairs not simultaneously contained in the support of any other row in H. In the corresponding Gram entry, all terms except δ_i(a)δ_i(b) are fixed, so the mean of this product is an integer. Since l is odd, a mean of l signs ±1 can be integral only when the signs are all identical. Hence the product is constant across cells for each edge of the anchoring graph. If that graph is connected, every row product is fixed by propagation along paths: δ_i(a)δ_i(b) is the product of successive anchored pair products. Thus the row is frozen up to site swap. Remove i from H and repeat. This generalizes the single-column anchoring argument and is exact even when a degree-six row is present.

An exhaustive census of all simple even-degree graphs on seven vertices with nine edges, reducing by the adjacent-transposition generators of S7, gives just six isomorphism types. In every type the anchoring procedure freezes all unresolved rows:

| mask | degrees (label order) | labelled graphs | freeze ordering |
|---:|---|---:|---|
|1081471|6,2,2,2,2,2,2|105|0|
|13007|4,4,4,2,2,2,0|840|0,1,2|
|1573583|4,4,2,2,2,2,2|1260|0,1|
|1082959|4,4,2,2,2,2,2|630|0,1|
|591439|4,4,2,2,2,2,2|1260|0,1|
|1647119|4,2,2,2,2,4,2|420|0,5|

Thus no genuinely moving row survives at this exact split level. Relabel paired physical sites once in each cell so their chosen δ row agrees with the fixed representative.

## Branch and seam census

For each frozen branch table enumerate all signs of the twelve coherent pairs and all balanced split-row choices up to sign (include the smallest supported coordinate among the forward choices). Impose the exact integer Gram equations. Then enumerate every 2^12 coherent matching bit-bank. The split matching edges are determined by the forward/backward choice on their source/target rows, with the fixed sidecar labels. Use the literal 84-bit left/right Gram masks and complement test from the previous six-edge exclusion. All possible consecutive seams must have complementary masks; no such pair survives.

| mask | sign banks | balanced U | passing (U,δ) | locally valid seam choices | complementary pairs |
|---:|---:|---:|---:|---:|---:|
|1081471|10|38|16|27,648|0|
|13007|27|28|0|0|0|
|1573583|9|24|0|0|0|
|1082959|9|24|0|0|0|
|591439|9|26|2|2,048|0|
|1647119|9|24|0|0|0|

The degree-six type has 1,728 valid local seams per surviving branch table; the other surviving type has 1,024 each. None has a next seam even at the common-neighbor Gram level, before the cross-cell distance-two check. This closes all six nine-edge shapes, extending the required split count to ten. Even cycles and other row types are untouched.

## Exact replay

Shape enumeration and freezing order:
```js
const n=7,E=[],id=Array.from({length:7},()=>[]);for(let i=0;i<7;i++)for(let j=i+1;j<7;j++){id[i][j]=id[j][i]=E.length;E.push([i,j]);}
const SW=Array.from({length:6},(_,a)=>Array.from({length:7},(_,i)=>i).filter(i=>i!==a&&i!==a+1).map(i=>[id[a][i],id[a+1][i]]));
const seen=new Set(),sh=[];function add(m){if(seen.has(m))return;let d=Array(7).fill(0);for(let i=0;i<21;i++)if(m>>i&1){let [a,b]=E[i];d[a]++;d[b]++;}if(d.some(x=>x%2))return;const Q=[m];seen.add(m);for(let u of Q)for(let sw of SW){let v=u;for(let [a,b] of sw)if(((v>>a)^(v>>b))&1)v^=(1<<a)|(1<<b);if(!seen.has(v)){seen.add(v);Q.push(v);}}sh.push({m,d,edges:E.filter((_,i)=>m>>i&1),orbit:Q.length});}
function go(i,r,m){if(!r){add(m);return}for(let j=i;j<=21-r;j++)go(j+1,r-1,m|(1<<j));}go(0,9,0);
for(let z of sh){let B=Array.from({length:7},(_,i)=>z.edges.flatMap(([a,b])=>a===i?[b]:b===i?[a]:[]));let highs=B.map((r,i)=>r.length>=4?i:-1).filter(i=>i>=0);let freeze=[];let H=highs.slice();while(H.length){let changed=false;for(let i of H){let nb=B[i],seen=new Set([nb[0]]);let todo=[nb[0]];while(todo.length){let a=todo.pop();for(let b of nb)if(!seen.has(b)&&!H.some(j=>j!==i&&B[j].includes(a)&&B[j].includes(b))){seen.add(b);todo.push(b)}}if(seen.size===nb.length){freeze.push(i);H=H.filter(j=>j!==i);changed=true;break}}if(!changed)break}z.freeze=freeze;z.unfrozen=H;z.B=B}return sh;
```
All sign banks and physical seams (the shape list below is the exact output of the first script):
```js
function check(U,chosen){
const n=14,split=U.map((r,a)=>r.flatMap((v,b)=>v===0&&a!==b&&U[b][a]===0?[b]:[])),arcs=[];for(let a=0;a<7;a++)for(let b=0;b<7;b++)if(U[a][b]===1)arcs.push([a,b]);
const pair=[],mask=[];let target=0n;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if((i>>1)!==(j>>1)){pair.push([i,j]);target|=1n<<BigInt(pair.length-1)}
const base=Array(n).fill(0);for(let a=0;a<7;a++)for(let b of split[a]){let i=2*a+(chosen[a].includes(b)?0:1),j=2*b+(chosen[b].includes(a)?1:0);base[i]|=1<<j}
function gram(rows){let m=0n;for(let i=0;i<n;i++)if(rows[i]&rows[i^1])return null;for(let k=0;k<pair.length;k++){let [i,j]=pair[k],x=rows[i]&rows[j];if(x&(x-1))return null;if(x)m|=1n<<BigInt(k)}return m}
let states=[],groups=new Map;
for(let m=0;m<(1<<arcs.length);m++){let A=base.slice();arcs.forEach(([a,b],k)=>{let sw=m>>k&1;A[2*a]|=1<<(2*b+sw);A[2*a+1]|=1<<(2*b+1-sw)});let L=gram(A);if(L===null)continue;let AT=Array(n).fill(0);for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(A[i]>>j&1)AT[j]|=1<<i;let R=gram(AT);if(R===null)continue;let s={m,A,L,R,next:[]};states.push(s);if(!groups.has(L))groups.set(L,[]);groups.get(L).push(s)}
let raw=0,edges=0;for(let a of states)for(let b of groups.get(target^a.R)??[]){raw++;let good=true;for(let i=0;i<n&&good;i++){let dest=0,rows=a.A[i];while(rows){let bit=rows&-rows,j=31-Math.clz32(bit);rows^=bit;if((dest&b.A[j])||(b.A[j]&(3<<(i&~1)))){good=false;break}dest|=b.A[j]}}if(good){a.next.push(b.m);edges++}}
let graph=new Map(states.map(s=>[s.m,s.next])),hist={};for(let s of states)hist[s.next.length]=(hist[s.next.length]??0)+1;let live=new Set(states.map(s=>s.m));while(true){let prev=new Set;for(let a of live)for(let b of graph.get(a))if(live.has(b)){prev.add(a);break}if(prev.size===live.size)break;live=prev}
const lengths=[];for(let l of [5,7,9,11,13,15,17,19,21,23,25,27]){let yes=false;for(let a of live){let reach=new Set([a]);for(let t=0;t<l;t++){let rr=new Set;for(let b of reach)for(let c of graph.get(b))if(live.has(c))rr.add(c);reach=rr;if(!reach.size)break}if(reach.has(a)){yes=true;break}}if(yes)lengths.push(l)}
return {states:states.length,raw,edges,hist,live:live.size,lengths}
}
const shapes=[{"m":1081471,"d":[6,2,2,2,2,2,2],"edges":[[0,1],[0,2],[0,3],[0,4],[0,5],[0,6],[1,2],[3,4],[5,6]],"orbit":105,"freeze":[0],"unfrozen":[],"B":[[1,2,3,4,5,6],[0,2],[0,1],[0,4],[0,3],[0,6],[0,5]]},{"m":13007,"d":[4,4,4,2,2,2,0],"edges":[[0,1],[0,2],[0,3],[0,4],[1,2],[1,3],[1,5],[2,4],[2,5]],"orbit":840,"freeze":[0,1,2],"unfrozen":[],"B":[[1,2,3,4],[0,2,3,5],[0,1,4,5],[0,1],[0,2],[1,2],[]]},{"m":1573583,"d":[4,4,2,2,2,2,2],"edges":[[0,1],[0,2],[0,3],[0,4],[1,2],[1,3],[1,5],[4,6],[5,6]],"orbit":1260,"freeze":[0,1],"unfrozen":[],"B":[[1,2,3,4],[0,2,3,5],[0,1],[0,1],[0,6],[1,6],[4,5]]},{"m":1082959,"d":[4,4,2,2,2,2,2],"edges":[[0,1],[0,2],[0,3],[0,4],[1,2],[1,5],[1,6],[3,4],[5,6]],"orbit":630,"freeze":[0,1],"unfrozen":[],"B":[[1,2,3,4],[0,2,5,6],[0,1],[0,4],[0,3],[1,6],[1,5]]},{"m":591439,"d":[4,4,2,2,2,2,2],"edges":[[0,1],[0,2],[0,3],[0,4],[1,2],[1,5],[1,6],[3,5],[4,6]],"orbit":1260,"freeze":[0,1],"unfrozen":[],"B":[[1,2,3,4],[0,2,5,6],[0,1],[0,5],[0,6],[1,3],[1,4]]},{"m":1647119,"d":[4,2,2,2,2,4,2],"edges":[[0,1],[0,2],[0,3],[0,4],[1,5],[2,5],[3,5],[4,6],[5,6]],"orbit":420,"freeze":[0,5],"unfrozen":[],"B":[[1,2,3,4],[0,5],[0,5],[0,5],[0,6],[1,2,3,6],[4,5]]}];
function comb(arr,k){if(!k)return [[]];if(arr.length<k)return [];return [...comb(arr.slice(1),k-1).map(a=>[arr[0],...a]),...comb(arr.slice(1),k)]}
let out=[];for(const z of shapes){let B=z.B,es=[];for(let i=0;i<7;i++)for(let j=i+1;j<7;j++)if(!B[i].includes(j))es.push([i,j]);
let banks=[[]];for(let nb of B){let opts=nb.length?comb(nb.slice(1),nb.length/2-1).map(x=>[nb[0],...x]):[[]];banks=banks.flatMap(a=>opts.map(y=>[...a,y]))}
let cand=[],bal=0;for(let m=0;m<1<<es.length;m++){let U=Array.from({length:7},()=>Array(7).fill(0));es.forEach(([i,j],k)=>{U[i][j]=(m>>k&1)?1:-1;U[j][i]=-U[i][j]});if(U.some(a=>a.reduce((s,i)=>s+i,0)))continue;bal++;
let G=Array.from({length:7},(_,i)=>Array.from({length:7},(_,j)=>(i===j?6:-1)-U.reduce((s,r)=>s+r[i]*r[j],0)));
for(let chosen of banks){let D=B.map((nb,i)=>Array.from({length:7},(_,j)=>nb.includes(j)?(chosen[i].includes(j)?1:-1):0));let ok=true;for(let i=0;i<7;i++)for(let j=0;j<7;j++)if(D.reduce((a,r)=>a+r[i]*r[j],0)!==G[i][j])ok=false;if(ok)cand.push({U,chosen})}}
let counts={m:z.m,banks:banks.length,bal,candidates:cand.length,states:0,rawMatches:0,edges:0,candidatesWithLive:0};let hist={};for(const {U,chosen} of cand){let x=check(U,chosen);counts.states+=x.states;counts.rawMatches+=x.raw;counts.edges+=x.edges;if(x.live)counts.candidatesWithLive++;let key=x.states+":"+x.raw+":"+x.edges+":"+x.lengths.join(",");hist[key]=(hist[key]??0)+1;}
out.push({...counts,hist});text(out.at(-1));}return out;
```
The first script returns graph records; the second returns all table and seam counts. The proof is the explicit rigidity reduction combined with exhaustive integer masks, not a heuristic sample.
