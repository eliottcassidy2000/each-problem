# Odd seven-head triple cycle: all twelve-split shapes are excluded

Conditional size-14 cell chart in the hypothetical degree-57 Moore graph. Continues [eleven-split exclusion](https://github.com/eliottcassidy2000/each-problem/commit/f1517b459655b7bd0f54debeaf0e9b835b303f), [ten-split moving gauges](https://github.com/eliottcassidy2000/each-problem/commit/dd0ed674519af531a94b742b362bbd93726b884f), and earlier nine-split unique-product anchoring. Within the specified odd triple-cycle chart, the lower bound rises from 12 to **13 unordered split pairs**. This is not a disproof of an unrestricted Moore-57 graph.

## Shape census and moving-gauge extreme gate

The branch-level necessary identity is UᵀU+mean(DᵀD)=7I−J, where U is one balanced skew coherent sign table on the complement of the split graph B, and D ranges over balanced split-support rows at the cells. Row site swaps may make the first supported sign positive without changing DᵀD. There are six isomorphism types of even-degree twelve-edge split graph on seven branches; generate all masks and orbit by adjacent transpositions.

Over all normalized row choices, for each of 21 off-diagonal entries of DᵀD compute min and max. The required mean G=7I−J−UᵀU must be in that interval, with parity equal to the entry's support parity for an odd number of cells. If it is an extreme, every cell must attain that same extreme. Filter the possible individual gauges by all such forced coordinate extremes. We optionally also test the affine mod-2 span of half-differences (necessary for an odd total number of cells); it eliminates no additional survivors in this census.

|split mask|labeled masks|gauges|balanced U|capacity survivors|extreme survivors|affine parity survivors|
|---:|---:|---:|---:|---:|---:|---:|
|141823|840|270|10|8|0|0|
|1645007|420|243|6|0|0|0|
|928207|1260|243|6|4|0|0|
|373455|105|729|8|8|8|8|
|701135|1260|243|6|6|2|2|
|447183|630|243|8|0|0|0|

Four types therefore fail before checking a physical seam. Two survive; for 701135 each of the two coherent sign tables has exactly one possible normalized gauge. The two U are negatives of one another, so transposing all seams and reversing time reduces to one. For 373455 (K_(2,2,2) plus an isolate) the coherent complement is three triangles sharing branch 6, each of the six other vertices has coherent degree two. Balance orients each triangle cyclically. All eight U are carried to one another by independent swapping of the two noncentral vertices in each triangle, an automorphism of B. The chosen representative U mask 42 admits 64 gauges under the extreme tests. Importantly, no claim that the gauges are fixed, or that every permitted individual gauge participates in a valid mean, is necessary.

## Physical complement check

For each of the two representative coherent tables, allow all remaining normalized gauges independently at both ends of a seam. For each such pair, all nine coherent edges have independent identity/swap matching bits. On a split support, the prescribed signed row chooses its outgoing site; the destination's signed row chooses the other site for incoming. This determines the full 14×14 adjacency. Locally admissible seams must have zero common neighbor for each same-branch pair of sites and at most one for every cross-branch pair, both on left and right. Record 84-bit masks L,R of the latter shared-neighbor pairs. Two consecutive seams must share their middle gauge and have complementary right and left masks on all 84 bits; this is a necessary condition before other two-step constraints.

|split mask|allowed gauges|physical tapes|valid local seams|complementary pairs|
|---:|---:|---:|---:|---:|
|373455|64|2,097,152|159,872|0|
|701135|1|512|192|0|

Thus no required pair of consecutive seams exists, even permitting all extreme-compatible moving gauges at every position and not requiring their actual averaged Gram. The exactly twelve-split case fails, so conditional on the earlier exclusions the chart needs ≥13 split pairs. This proves neither existence nor nonexistence of any other chart.

## Exact replay

Three stages, run sequentially. Entire census uses integer arithmetic; the 84-bit masks use BigInt. The first returns six shape records, the second finds all extreme-compatible gauges, the third checks one symmetry representative of each surviving table class using all moving gauges.

```js
const shapeCensus=()=>{const n=7,E=[],id=Array.from({length:7},()=>[]);for(let i=0;i<7;i++)for(let j=i+1;j<7;j++){id[i][j]=id[j][i]=E.length;E.push([i,j]);}
const SW=Array.from({length:6},(_,a)=>Array.from({length:7},(_,i)=>i).filter(i=>i!==a&&i!==a+1).map(i=>[id[a][i],id[a+1][i]]));
const seen=new Set(),sh=[];function add(m){if(seen.has(m))return;let d=Array(7).fill(0);for(let i=0;i<21;i++)if(m>>i&1){let [a,b]=E[i];d[a]++;d[b]++;}if(d.some(x=>x%2))return;const Q=[m];seen.add(m);for(let u of Q)for(let sw of SW){let v=u;for(let [a,b] of sw)if(((v>>a)^(v>>b))&1)v^=(1<<a)|(1<<b);if(!seen.has(v)){seen.add(v);Q.push(v);}}sh.push({m,d,edges:E.filter((_,i)=>m>>i&1),orbit:Q.length});}
function go(i,r,m){if(!r){add(m);return}for(let j=i;j<=21-r;j++)go(j+1,r-1,m|(1<<j));}go(0,12,0);
for(let z of sh){let B=Array.from({length:7},(_,i)=>z.edges.flatMap(([a,b])=>a===i?[b]:b===i?[a]:[]));let highs=B.map((r,i)=>r.length>=4?i:-1).filter(i=>i>=0);let freeze=[];let H=highs.slice();while(H.length){let changed=false;for(let i of H){let nb=B[i],seen=new Set([nb[0]]);let todo=[nb[0]];while(todo.length){let a=todo.pop();for(let b of nb)if(!seen.has(b)&&!H.some(j=>j!==i&&B[j].includes(a)&&B[j].includes(b))){seen.add(b);todo.push(b)}}if(seen.size===nb.length){freeze.push(i);H=H.filter(j=>j!==i);changed=true;break}}if(!changed)break}z.freeze=freeze;z.unfrozen=H;z.B=B}return sh;
};
const gaugeCensus=(shapes)=>{function comb(arr,k){if(!k)return [[]];if(arr.length<k)return [];return [...comb(arr.slice(1),k-1).map(a=>[arr[0],...a]),...comb(arr.slice(1),k)]}
const pairs=[];for(let i=0;i<7;i++)for(let j=i+1;j<7;j++)pairs.push([i,j]);
let out=[];for(let z of shapes){let B=z.B,es=[];for(let i=0;i<7;i++)for(let j=i+1;j<7;j++)if(!B[i].includes(j))es.push([i,j]);
let banks=[[]];for(let nb of B){let opts=nb.length?comb(nb.slice(1),nb.length/2-1).map(x=>[nb[0],...x]):[[]];banks=banks.flatMap(a=>opts.map(y=>[...a,y]))}
let vals=banks.map(ch=>{let D=B.map((nb,i)=>Array.from({length:7},(_,j)=>nb.includes(j)?(ch[i].includes(j)?1:-1):0));return pairs.map(([i,j])=>D.reduce((a,r)=>a+r[i]*r[j],0))});let cap=pairs.map((_,i)=>[Math.min(...vals.map(v=>v[i])),Math.max(...vals.map(v=>v[i]))]);
let counts={m:z.m,banks:banks.length,bal:0,capacity:0,extreme:0,parity:0}, survivors=[];
for(let m=0;m<1<<es.length;m++){let U=Array.from({length:7},()=>Array(7).fill(0));es.forEach(([i,j],k)=>{U[i][j]=(m>>k&1)?1:-1;U[j][i]=-U[i][j]});if(U.some(a=>a.reduce((s,i)=>s+i,0)))continue;counts.bal++;
let G=pairs.map(([i,j])=>-1-U.reduce((s,r)=>s+r[i]*r[j],0));if(G.some((g,i)=>g<cap[i][0]||g>cap[i][1]||(g-cap[i][0])%2))continue;counts.capacity++;let good=vals.filter(v=>G.every((g,i)=>g!==cap[i][0]&&g!==cap[i][1]||v[i]===g));if(!good.length)continue;counts.extreme++;let M=new Map;for(let v of good){let a=1n;for(let i=0;i<21;i++)if(((v[i]-G[i])/2)%2)a|=1n<<BigInt(i+1);while(a){const b=a&-a;if(!M.has(b)){M.set(b,a);break}a^=M.get(b)}}
let q=1n;while(q){let b=q&-q;if(!M.has(b))break;q^=M.get(b)}if(q===0n){counts.parity++;survivors.push({m,good:good.length,G,gs:banks.filter((_,i)=>good.includes(vals[i])),U})}}
out.push({...counts,survivors})}return out;
};
const physical=(shapes)=>{function check(U,banks){const n=14,V=[],P=[];for(let i=0;i<7;i++)for(let j=0;j<7;j++)if(U[i][j]===1)V.push([i,j]);for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(i>>1!==j>>1)P.push([i,j,1n<<BigInt(P.length)]);let max=(1n<<84n)-1n;
function gram(A){for(let i=0;i<n;i+=2)if(A[i]&A[i+1])return null;for(let [i,j]of P){let v=A[i]&A[j];if(v&(v-1))return null}let g=0n;for(let [i,j,b]of P)if(A[i]&A[j])g|=b;return g}
let W=[],by=Array.from({length:banks.length},()=>new Map),hist={},total=0;for(let i=0;i<banks.length;i++)for(let j=0;j<banks.length;j++){let B=Array(n).fill(0);for(let a=0;a<7;a++)for(let b=0;b<7;b++)if(a!==b&&!U[a][b])B[2*a+(banks[i][a].includes(b)?0:1)]|=1<<(2*b+(banks[j][b].includes(a)?1:0));let c=0;for(let m=0;m<1<<V.length;m++){total++;let A=B.slice();for(let k=0;k<V.length;k++){let[a,b]=V[k],d=m>>k&1;A[2*a]|=1<<(2*b+d);A[2*a+1]|=1<<(2*b+1-d)}let L=gram(A);if(L===null)continue;let AT=Array(n).fill(0);for(let u=0;u<n;u++)for(let t=A[u];t;t&=t-1)AT[31-Math.clz32(t&-t)]|=1<<u;let R=gram(AT);if(R===null)continue;c++;let idx=W.length;W.push({i,j,L,R,A,next:[]});let M=by[i];if(!M.has(L))M.set(L,[]);M.get(L).push(idx)}hist[c]=(hist[c]||0)+1}
let raw=0,edges=0;for(let a of W)for(let h of by[a.j].get(max^a.R)||[]){raw++;let b=W[h],ok=true;for(let u=0;u<n&&ok;u++){let dest=0;for(let t=a.A[u];t;t&=t-1){let v=31-Math.clz32(t&-t);if((b.A[v]&dest)||(b.A[v]&(3<<(u&~1)))){ok=false;break}dest|=b.A[v]}}if(ok){a.next.push(h);edges++}}
let live=new Set(W.map((_,i)=>i));for(;;){let x=new Set([...live].filter(i=>W[i].next.some(j=>live.has(j))));if(x.size===live.size)break;live=x}return{total,states:W.length,hist,raw,edges,live:live.size}}
let out=[];for(let z of shapes){let a=z.survivors[0],r=check(a.U,a.gs);out.push({m:z.m,g:a.gs.length,res:r})}return out
};
const shapes=shapeCensus();const gauge=gaugeCensus(shapes);
console.log(gauge.map(({survivors,...x})=>({...x,survivorGauges:survivors.map(y=>y.gs.length)})));
console.log(physical(gauge.filter(x=>x.survivors.length)));
```

A direct shape-level interpretation: the branchwise average can hide a live gauge population even at the extreme-coordinate gate. The obstruction is not uniform freezing; it is the absence of a physically complementary middle-cell mask.
