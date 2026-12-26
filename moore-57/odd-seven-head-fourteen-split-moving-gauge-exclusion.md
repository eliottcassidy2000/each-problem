# Odd seven-head triple cycle: all fourteen-split shapes excluded

Conditional size-14 cell chart of hypothetical degree-57 Moore graph, extends [all thirteen-split exclusions](https://github.com/eliottcassidy2000/each-problem/commit/6fac1295cbc1e22c796d61a79e31ffee7c73c7c5). Same necessary branch Gram U^TU+mean(D^TD)=7I-J and exact moving seam test. An odd chart of this restricted kind now needs at least **15 unordered split pairs**. No unrestricted Moore graph conclusion.

Degree-even split graph census, up to physical relabeling (adjacent site transpositions generate S7):
|split mask|labeled shapes|sign banks|balanced U|capacity|extreme|odd parity|
|---:|---:|---:|---:|---:|---:|---:|
|40959|210|2700|6|6|6|6|
|1382911|1260|2430|4|4|0|0|
|2056655|105|2187|4|4|0|0|
|2052815|360|2187|2|2|2|0|

The last type genuinely requires the odd parity affine-span test: if the prescribed Gram vector G is a mean of an odd number of extreme-compatible v, then (1,0,...,0) must belong to the F2 span of the lifted vectors (1,(v-G)/2). First and second gates use only necessary conditions; in particular no assumption that every individual gauge must realize G.

For surviving type 40959 every balanced coherent table has exactly 72 extreme-compatible endpoint gauges. Test all 72^2 independently on the two sides and all 2^7 coherent matching bits. An actual seam has zero common-neighbor intersection within a branch pair, at most one across distinct pairs, on both sides. The resulting left/right 84-bit masks must be complementary at every consecutive seam, with the middle gauge identical. The six coherent table masks are 26,38,41,86,89,101. Each has:
- 663,552 raw physical tapes;
- 54,272 local seams surviving both Gram collision filters;
- zero candidate complementary mask pairs, even before two-step path checking.

In total 3,981,312 tapes, 325,632 valid single seams, zero compatible adjacent seams. This rules out any odd 14-split chart of the stated form, with arbitrary moving gauges. All prior hypotheses remain in force.

## Integer replay

```js
const shapes=()=>{const n=7,E=[],id=Array.from({length:7},()=>[]);for(let i=0;i<7;i++)for(let j=i+1;j<7;j++){id[i][j]=id[j][i]=E.length;E.push([i,j]);}
const SW=Array.from({length:6},(_,a)=>Array.from({length:7},(_,i)=>i).filter(i=>i!==a&&i!==a+1).map(i=>[id[a][i],id[a+1][i]]));
const seen=new Set(),sh=[];function add(m){if(seen.has(m))return;let d=Array(7).fill(0);for(let i=0;i<21;i++)if(m>>i&1){let [a,b]=E[i];d[a]++;d[b]++;}if(d.some(x=>x%2))return;const Q=[m];seen.add(m);for(let u of Q)for(let sw of SW){let v=u;for(let [a,b] of sw)if(((v>>a)^(v>>b))&1)v^=(1<<a)|(1<<b);if(!seen.has(v)){seen.add(v);Q.push(v);}}sh.push({m,d,edges:E.filter((_,i)=>m>>i&1),orbit:Q.length});}
function go(i,r,m){if(!r){add(m);return}for(let j=i;j<=21-r;j++)go(j+1,r-1,m|(1<<j));}go(0,14,0);
for(let z of sh){let B=Array.from({length:7},(_,i)=>z.edges.flatMap(([a,b])=>a===i?[b]:b===i?[a]:[]));let highs=B.map((r,i)=>r.length>=4?i:-1).filter(i=>i>=0);let freeze=[];let H=highs.slice();while(H.length){let changed=false;for(let i of H){let nb=B[i],seen=new Set([nb[0]]);let todo=[nb[0]];while(todo.length){let a=todo.pop();for(let b of nb)if(!seen.has(b)&&!H.some(j=>j!==i&&B[j].includes(a)&&B[j].includes(b))){seen.add(b);todo.push(b)}}if(seen.size===nb.length){freeze.push(i);H=H.filter(j=>j!==i);changed=true;break}}if(!changed)break}z.freeze=freeze;z.unfrozen=H;z.B=B}return sh;};
const gate=(shapes)=>{function comb(arr,k){if(!k)return [[]];if(arr.length<k)return [];return [...comb(arr.slice(1),k-1).map(a=>[arr[0],...a]),...comb(arr.slice(1),k)]}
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
const S=shapes();console.log(S.map(z=>[z.m,z.orbit]));const G=gate(S);
console.log(G.map(z=>[z.m,z.banks,z.bal,z.capacity,z.extreme,z.parity]));
console.log(physical(G));
```
