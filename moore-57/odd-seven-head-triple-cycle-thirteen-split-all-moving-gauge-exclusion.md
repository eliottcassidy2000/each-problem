# Odd seven-head triple cycle: all thirteen-split shapes are excluded

Conditional size-14 cell chart of a hypothetical degree-57 Moore graph. Continues [the complete twelve-split moving-gauge exclusion](https://github.com/eliottcassidy2000/each-problem/commit/416321341447c55096b2b94fb43951e1fce5ba65). The same exact branch/physical complement method removes every thirteen-pair case. The restricted odd chart now needs **at least fourteen unordered split pairs**; no unrestricted graph conclusion.

The necessary mean Gram relation is UᵀU+mean(DᵀD)=7I−J. Enumerate all degree-even split graphs with 13 edges on the seven branches modulo physical relabeling, all balanced coherent orientations U on their complements, and all row-sign-normalized balanced D choices. Check entrywise capacity, forced extreme entries, and the affine parity gate for an odd number of cells. Here the last gate genuinely matters: the third type passes capacity and extremes, but fails mod-2 affine parity on all four coherent signs.

|mask|labeled shapes|sign banks|balanced U|capacity|extreme|odd parity survivors|
|---:|---:|---:|---:|---:|---:|---:|
|1087999|105|810|6|0|0|0|
|596479|1260|810|6|6|2|2|
|1911247|630|729|4|4|4|0|
|1684175|1260|729|4|4|4|4|

Parity gate: for required integer G on the off-diagonal Gram, any allowed per-cell Gram vector v after extrema is enforced has v−G even entrywise. If an odd number of cells realizes mean G, summing (1,(v−G)/2) over F₂ must give (1,0,…,0). Thus that target must lie in the span of the individual lifted vectors; failure rules out every possible odd-length gauge sequence. The gate does not assume constant gauges or sufficiency.

Two shapes survive these necessary averaged checks. For each surviving coherent U, allow *every* extreme-compatible gauge independently on both ends of the seam. No symmetry shortcut is needed: all six coherent tables are replayed. Each of the eight coherent pairs supplies an independent matching bit, while both endpoint gauges determine the split singleton links. On a physical seam enforce zero common-neighbor intersection for the two sites of one branch pair, at most one for each distinct-branch pair, on both sides. The 84-bit left/right masks must be complementary between consecutive seams and the middle gauge must agree. Results:

|split mask|coherent table mask|gauges|raw tapes|valid local seams|compatible consecutive pairs|
|---:|---:|---:|---:|---:|---:|
|596479|90|72|1327104|65072|0|
|596479|165|72|1327104|65072|0|
|1684175|41|9|20736|265|0|
|1684175|89|9|20736|265|0|
|1684175|166|9|20736|265|0|
|1684175|214|9|20736|265|0|

All six have zero complements, even before other intercell tests. Totals 2,737,152 raw tapes, 131,204 valid single seams. This checks every moving gauge passing the necessary extreme constraints, not merely the gauges satisfying the branch Gram individually.

## Standalone integer replay

```js
const shapeCensus=()=>{const n=7,E=[],id=Array.from({length:7},()=>[]);for(let i=0;i<7;i++)for(let j=i+1;j<7;j++){id[i][j]=id[j][i]=E.length;E.push([i,j]);}
const SW=Array.from({length:6},(_,a)=>Array.from({length:7},(_,i)=>i).filter(i=>i!==a&&i!==a+1).map(i=>[id[a][i],id[a+1][i]]));
const seen=new Set(),sh=[];function add(m){if(seen.has(m))return;let d=Array(7).fill(0);for(let i=0;i<21;i++)if(m>>i&1){let [a,b]=E[i];d[a]++;d[b]++;}if(d.some(x=>x%2))return;const Q=[m];seen.add(m);for(let u of Q)for(let sw of SW){let v=u;for(let [a,b] of sw)if(((v>>a)^(v>>b))&1)v^=(1<<a)|(1<<b);if(!seen.has(v)){seen.add(v);Q.push(v);}}sh.push({m,d,edges:E.filter((_,i)=>m>>i&1),orbit:Q.length});}
function go(i,r,m){if(!r){add(m);return}for(let j=i;j<=21-r;j++)go(j+1,r-1,m|(1<<j));}go(0,13,0);
for(let z of sh){let B=Array.from({length:7},(_,i)=>z.edges.flatMap(([a,b])=>a===i?[b]:b===i?[a]:[]));let highs=B.map((r,i)=>r.length>=4?i:-1).filter(i=>i>=0);let freeze=[];let H=highs.slice();while(H.length){let changed=false;for(let i of H){let nb=B[i],seen=new Set([nb[0]]);let todo=[nb[0]];while(todo.length){let a=todo.pop();for(let b of nb)if(!seen.has(b)&&!H.some(j=>j!==i&&B[j].includes(a)&&B[j].includes(b))){seen.add(b);todo.push(b)}}if(seen.size===nb.length){freeze.push(i);H=H.filter(j=>j!==i);changed=true;break}}if(!changed)break}z.freeze=freeze;z.unfrozen=H;z.B=B}return sh;};
const gaugeCensus=(shapes)=>{function comb(arr,k){if(!k)return [[]];if(arr.length<k)return [];return [...comb(arr.slice(1),k-1).map(a=>[arr[0],...a]),...comb(arr.slice(1),k)]}
const pairs=[];for(let i=0;i<7;i++)for(let j=i+1;j<7;j++)pairs.push([i,j]);
let out=[];for(let z of shapes){let B=z.B,es=[];for(let i=0;i<7;i++)for(let j=i+1;j<7;j++)if(!B[i].includes(j))es.push([i,j]);
let banks=[[]];for(let nb of B){let opts=nb.length?comb(nb.slice(1),nb.length/2-1).map(x=>[nb[0],...x]):[[]];banks=banks.flatMap(a=>opts.map(y=>[...a,y]))}
let vals=banks.map(ch=>{let D=B.map((nb,i)=>Array.from({length:7},(_,j)=>nb.includes(j)?(ch[i].includes(j)?1:-1):0));return pairs.map(([i,j])=>D.reduce((a,r)=>a+r[i]*r[j],0))});let cap=pairs.map((_,i)=>[Math.min(...vals.map(v=>v[i])),Math.max(...vals.map(v=>v[i]))]);
let counts={m:z.m,banks:banks.length,bal:0,capacity:0,extreme:0,parity:0}, survivors=[];
for(let m=0;m<1<<es.length;m++){let U=Array.from({length:7},()=>Array(7).fill(0));es.forEach(([i,j],k)=>{U[i][j]=(m>>k&1)?1:-1;U[j][i]=-U[i][j]});if(U.some(a=>a.reduce((s,i)=>s+i,0)))continue;counts.bal++;
let G=pairs.map(([i,j])=>-1-U.reduce((s,r)=>s+r[i]*r[j],0));if(G.some((g,i)=>g<cap[i][0]||g>cap[i][1]||(g-cap[i][0])%2))continue;counts.capacity++;let good=vals.filter(v=>G.every((g,i)=>g!==cap[i][0]&&g!==cap[i][1]||v[i]===g));if(!good.length)continue;counts.extreme++;let M=new Map;for(let v of good){let a=1n;for(let i=0;i<21;i++)if(((v[i]-G[i])/2)%2)a|=1n<<BigInt(i+1);while(a){const b=a&-a;if(!M.has(b)){M.set(b,a);break}a^=M.get(b)}}
let q=1n;while(q){let b=q&-q;if(!M.has(b))break;q^=M.get(b)}if(q===0n){counts.parity++;survivors.push({m,good:good.length,G,gs:banks.filter((_,i)=>good.includes(vals[i])),U})}}
out.push({...counts,survivors})}return out;};
const physical=(shapes)=>{function check(U,banks){const n=14,V=[],P=[];for(let i=0;i<7;i++)for(let j=0;j<7;j++)if(U[i][j]===1)V.push([i,j]);for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(i>>1!==j>>1)P.push([i,j,1n<<BigInt(P.length)]);let max=(1n<<84n)-1n;
function gram(A){for(let i=0;i<n;i+=2)if(A[i]&A[i+1])return null;for(let [i,j]of P){let v=A[i]&A[j];if(v&(v-1))return null}let g=0n;for(let [i,j,b]of P)if(A[i]&A[j])g|=b;return g}
let W=[],by=Array.from({length:banks.length},()=>new Map),hist={},total=0;for(let i=0;i<banks.length;i++)for(let j=0;j<banks.length;j++){let B=Array(n).fill(0);for(let a=0;a<7;a++)for(let b=0;b<7;b++)if(a!==b&&!U[a][b])B[2*a+(banks[i][a].includes(b)?0:1)]|=1<<(2*b+(banks[j][b].includes(a)?1:0));let c=0;for(let m=0;m<1<<V.length;m++){total++;let A=B.slice();for(let k=0;k<V.length;k++){let[a,b]=V[k],d=m>>k&1;A[2*a]|=1<<(2*b+d);A[2*a+1]|=1<<(2*b+1-d)}let L=gram(A);if(L===null)continue;let AT=Array(n).fill(0);for(let u=0;u<n;u++)for(let t=A[u];t;t&=t-1)AT[31-Math.clz32(t&-t)]|=1<<u;let R=gram(AT);if(R===null)continue;c++;let idx=W.length;W.push({i,j,L,R,A,next:[]});let M=by[i];if(!M.has(L))M.set(L,[]);M.get(L).push(idx)}hist[c]=(hist[c]||0)+1}
let raw=0,edges=0;for(let a of W)for(let h of by[a.j].get(max^a.R)||[]){raw++;let b=W[h],ok=true;for(let u=0;u<n&&ok;u++){let dest=0;for(let t=a.A[u];t;t&=t-1){let v=31-Math.clz32(t&-t);if((b.A[v]&dest)||(b.A[v]&(3<<(u&~1)))){ok=false;break}dest|=b.A[v]}}if(ok){a.next.push(h);edges++}}
let live=new Set(W.map((_,i)=>i));for(;;){let x=new Set([...live].filter(i=>W[i].next.some(j=>live.has(j))));if(x.size===live.size)break;live=x}return{total,states:W.length,hist,raw,edges,live:live.size}}
let out=[];for(let z of shapes)for(let a of z.survivors){let r=check(a.U,a.gs);out.push({m:z.m,u:a.m,g:a.gs.length,res:r});console.log(out.at(-1))}return out};
const shapes=shapeCensus(),gauge=gaugeCensus(shapes);console.log(gauge.map(({survivors,...x})=>({...x,gauges:survivors.map(y=>y.gs.length)})));console.log(physical(gauge.filter(x=>x.survivors.length)));
```

The averaged parity gate and physical seam complement are logically different. The former excludes one entire branch shape without specifying actual gauges; the latter excludes the two shapes where a favorable arithmetic mean survives.
