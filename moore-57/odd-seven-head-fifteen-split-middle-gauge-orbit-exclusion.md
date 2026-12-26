# Odd seven-head triple cycle: all fifteen-split shapes excluded

Conditional size-14 cell chart of a hypothetical degree-57 Moore graph. Continues [all fourteen-split charts](https://github.com/eliottcassidy2000/each-problem/commit/b1c418581d84fd84896275f333e9175aa87bc344). The same necessary branch Gram U^TU+mean(D^TD)=7I−J and odd affine parity condition; the new computational step is to quotient ONLY the middle gauge by its actual coherent-U automorphism group, and compare its two complete incident banks. An odd chart of this restricted kind requires at least **16 unordered split pairs**. No unrestricted graph conclusion.

|split mask|labeled shapes|sign banks|balanced U|capacity|extreme|odd parity|
|---:|---:|---:|---:|---:|---:|---:|
|335871|315|8100|4|4|4|0|
|1976831|420|7290|2|2|2|2|
|1008127|70|7290|4|4|4|4|

The first shape fails the parity affine span test; no assumption about fixed gauges is made. The other two have too many gauges to use a naive global seam graph. We use the following independent middle-row compression.

## Exact symmetry and complement test

For U fixed, admissible gauges are row-balanced signs with row orientation normalized by membership of the first split neighbor in the positive half. The necessary extreme Gram filter is equivariant under every branch permutation preserving the signed U matrix. After permuting a gauge, if its smallest split neighbor is not positive, complement that row. This simply exchanges the two physical vertices of that branch. Hence the action preserves physical seam feasibility and the complement relation of Gram masks at the middle cell. Enumerate all 7! permutations to find actual U automorphisms; replay one representative per middle gauge orbit, without quotienting either of the two arbitrary endpoint gauges. An existential pair of adjacent seams can be carried into this representative chart by the same branch permutation and swaps; coherent matching bits are still free, ensuring no omission.

For a fixed middle gauge g, enumerate outgoing local seams U from g to every allowable endpoint gauge h; collect their left Gram masks. Independently enumerate outgoing seams -U from g to every h; these are exactly the transposes of incoming U seams, with the left mask equal to the old right mask at the middle. Local validity on both sides: no row/column pair from the same branch may share a site; distinct branches may share at most one. Each 84-bit left mask must be the full complement of the opposing left mask. This is a necessary condition for consecutive seams, independent of other physical two-step requirements. In particular if the complementary banks are disjoint no legal two-step pair exists. Reversing U exchanges these banks; the extreme gauge sets for ±U are identical (same U^TU). It suffices to check one coherent table from each ±U pair.

Split-only singleton matrices are checked first. Any repeated common neighbor in a split-only row/column pair remains after adding the six coherent matching bits, so such base pairs may be rejected without enumerating orientations. On the surviving bases, every one of the 64 coherent choices is tested and both local Gram masks certified. Each pair mask uses two full 32-bit words and one 20-bit word, exact bit operations only. The complement of a 84-bit mask is therefore (~word0,~word1,word2 XOR (2^20-1)). 

|shape|U mask (reverse)|gauges|Aut(U)|middle reps|split base pairs (both directions)|rejected bases|physical tapes tested|valid local seams|complement hits|
|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
|1976831|25 (38)|2916|6|508|2962656|1576368|88722432|1065188|0|
|1008127|10 (53)|729|18|48|69984|54864|967680|89138|0|
|1008127|22 (41)|729|18|48|69984|54864|967680|89138|0|

Thus 604 middle gauge orbit representatives and all endpoint gauges were tested, 90,657,792 actual physical bit tapes after sound base pruning, 1,243,464 valid seams, zero complementary bank hits. This closes every fifteen-split case, including arbitrary moving gauges. It does not assert an unrestricted degree-57 Moore graph contradiction.

## Standalone exact replay

```js
const shapes=()=>{const n=7,E=[],id=Array.from({length:7},()=>[]);for(let i=0;i<7;i++)for(let j=i+1;j<7;j++){id[i][j]=id[j][i]=E.length;E.push([i,j]);}
const SW=Array.from({length:6},(_,a)=>Array.from({length:7},(_,i)=>i).filter(i=>i!==a&&i!==a+1).map(i=>[id[a][i],id[a+1][i]]));
const seen=new Set(),sh=[];function add(m){if(seen.has(m))return;let d=Array(7).fill(0);for(let i=0;i<21;i++)if(m>>i&1){let [a,b]=E[i];d[a]++;d[b]++;}if(d.some(x=>x%2))return;const Q=[m];seen.add(m);for(let u of Q)for(let sw of SW){let v=u;for(let [a,b] of sw)if(((v>>a)^(v>>b))&1)v^=(1<<a)|(1<<b);if(!seen.has(v)){seen.add(v);Q.push(v);}}sh.push({m,d,edges:E.filter((_,i)=>m>>i&1),orbit:Q.length});}
function go(i,r,m){if(!r){add(m);return}for(let j=i;j<=21-r;j++)go(j+1,r-1,m|(1<<j));}go(0,15,0);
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
function perms(a){let out=[];function f(k){if(k===a.length){out.push(a.slice());return}for(let i=k;i<a.length;i++){[a[k],a[i]]=[a[i],a[k]];f(k+1);[a[k],a[i]]=[a[i],a[k]]}}f(0);return out}
function orbits(a){let aut=perms([0,1,2,3,4,5,6]).filter(p=>p.every((x,i)=>p.every((y,j)=>a.U[i][j]===a.U[x][y]))),B=a.U.map((r,i)=>r.flatMap((v,j)=>!v&&i!==j?[j]:[])),key=g=>g.map(r=>r.join(",")).join(";"),indices=new Map(a.gs.map((g,i)=>[key(g),i])),seen=new Set,reps=[];for(let i=0;i<a.gs.length;i++){if(seen.has(i))continue;reps.push(i);for(let p of aut){let g=Array(7);for(let j=0;j<7;j++){let r=a.gs[i][j].map(v=>p[v]).sort((x,y)=>x-y),b=B[p[j]];if(!r.includes(b[0]))r=b.filter(v=>!r.includes(v));g[p[j]]=r}let n=indices.get(key(g));if(n===undefined)throw Error("orbit");seen.add(n)}}if(seen.size!==a.gs.length)throw Error("coverage");return {aut:aut.length,reps}}
function search(U,banks,reps,limit){let n=14,P=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(i>>1!==j>>1)P.push([i,j]);const idx=Array.from({length:n},()=>Array(n).fill(-1));P.forEach(([i,j],k)=>idx[i][j]=idx[j][i]=k);const bitIndex=Array.from({length:1<<n},(_,i)=>31-Math.clz32(i));const seen=new Int32Array(84);let tick=0;
function gram(A,need){tick++;let g0=0,g1=0,g2=0;for(let v of A){for(let a=v;a;a&=a-1){let i=bitIndex[a&-a];for(let b=a&(a-1);b;b&=b-1){let j=bitIndex[b&-b],k=idx[i][j];if(k<0||seen[k]===tick)return null;seen[k]=tick;if(need){if(k<32)g0|=1<<k;else if(k<64)g1|=1<<(k-32);else g2|=1<<(k-64)}}}}return need?[g0,g1,g2]:true}
function orient(U){let V=[];for(let i=0;i<7;i++)for(let j=0;j<7;j++)if(U[i][j]===1)V.push([i,j]);let arr=[];for(let mask=0;mask<1<<V.length;mask++){let A=Array(n).fill(0),B=Array(n).fill(0);for(let k=0;k<V.length;k++){let[a,b]=V[k],v=mask>>k&1;A[2*a]|=1<<(2*b+v);A[2*a+1]|=1<<(2*b+1-v);B[2*b+v]|=1<<(2*a);B[2*b+1-v]|=1<<(2*a+1)}arr.push([A,B])}return arr}
let UP=U,UM=U.map(r=>r.map(x=>-x)),OP=orient(UP),OM=orient(UM),key=x=>x.join(','),comp=x=>[~x[0],~x[1],x[2]^((1<<20)-1)].join(',');let count={middle:0,base:0,reject:0,tapes:0,valid:0,compatible:0,max:0,witness:null};
function bank(g,U,O,find){let set=new Set;for(let h=0;h<banks.length;h++){count.base++;let A=Array(n).fill(0),B=Array(n).fill(0);for(let a=0;a<7;a++)for(let b=0;b<7;b++)if(a!==b&&!U[a][b]){let i=2*a+(banks[g][a].includes(b)?0:1),j=2*b+(banks[h][b].includes(a)?0:1);A[i]|=1<<j;B[j]|=1<<i}if(gram(A,false)===null||gram(B,false)===null){count.reject++;continue}for(let k=0;k<O.length;k++){count.tapes++;let [a,b]=O[k],R=A.map((v,i)=>v|a[i]);if(gram(R,false)===null)continue;let C=B.map((v,i)=>v|b[i]),L=gram(C,true);if(L===null)continue;count.valid++;if(find&&find.has(comp(L))){count.compatible++;if(!count.witness)count.witness={g,h,k,L};}set.add(key(L))}}return set}
for(let g of reps.slice(0,limit)){count.middle++;let P=bank(g,UP,OP,null),M=bank(g,UM,OM,P);count.max=Math.max(count.max,P.size,M.size);if(count.middle%50===0)console.log({mid:count.middle,tapes:count.tapes,valid:count.valid,compatible:count.compatible})}return count}
let S=shapes(),G=gate(S);
for(let z of G)for(let a of z.survivors){if(![25,10,22].includes(a.m))continue;let reverse=z.survivors.find(b=>b.m===(63^a.m));if(!reverse||JSON.stringify(a.gs)!==JSON.stringify(reverse.gs))throw Error("reversal bank");let r=orbits(a);console.log({shape:z.m,U:a.m,aut:r.aut,reps:r.reps.length,results:search(a.U,a.gs,r.reps,r.reps.length)})}
```
