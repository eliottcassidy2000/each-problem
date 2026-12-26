# Odd seven-head triple cycle: complete split-count closure through 21

Continues [the complete fifteen-split closure](https://github.com/eliottcassidy2000/each-problem/commit/cf7b27402c20a0ff2024eda691f455b8d63438db) and the earlier lower-split exclusions. Conditional size-14, odd-cell, seven-head triple-cycle chart of a hypothetical degree-57 Moore graph; exact same hypotheses and branch support structure. This note closes ALL remaining unordered split counts 16 through21. In particular **no chart of this restricted odd seven-head form exists**. The unrestricted existence of a degree-57 Moore graph is not settled by this conditional chart result.

Two new compressions avoid the raw 10,000,000 all-split gauge bank.

## 1. Exact row-affine parity gate without Cartesian gauge enumeration

Let U be a balanced coherent sign table on the non-split pairs; for split graph neighborhoods N_r choose row signs d_r=+/-1 on N_r, 0 elsewhere, row sum zero, normalized by first neighbor positive. Each row has at most 10 options. The prescribed off-diagonal mean Gram is G_ij=-1-(U^TU)_ij. A row contributes v_r=(d_{r,i}d_{r,j})_{i<j}. For each coordinate the global min/max is the sum of independent row minima/maxima. Hence if a demanded G_ij is an extreme, each contributing row must attain its corresponding local extreme. Filter row options independently. The remaining bank is exactly their Cartesian product, not a relaxation of the earlier extreme gate.

Select one remaining reference row option v_r^0 for each r and define x_0=(Σ_r v_r^0-G)/2 mod2; the ordinary capacity parity check ensures integrality. Every global vector (v-G)/2 equals x_0 plus the sum of row-local differences (v_r-v_r^0)/2 mod2, which are integral because each nonzero entry is +/-1 on the same support. Conversely changing just a single row realizes every such difference relative to the reference bank. Therefore the affine F2 hull of the full global bank is precisely x_0+span of these row differences. An odd sum of normalized lifted vectors can equal (1,0) only if x_0 belongs to that span. This is EXACTLY the old affine parity gate; no gauge combinations need be expanded to test it. A dual mask annihilating every row difference but pairing 1 with x_0 excludes the entire odd case.

The complete even-degree split-graph census (equivalently the complement coherent graph has even degrees) is:
|splits|mask|labeled shapes|raw bank|balanced U masks|row-hull rank|odd parity|
|---:|---:|---:|---:|---|---:|---|
|16|1646591|252|24300|9,22|13|FAIL|
|17|1114111|105|81000|6,9|11|FAIL|
|18|262143|35|270000|2,5|13|PASS|
|19,20|none|0|—|—|—|—|
|21|2097151|1|10000000|0|14|PASS|

At 16 and17 all row sign options pass individual extreme constraints; nevertheless the affine obstruction is exact. In lexicographic unordered pair bit order, explicit dual masks are 43800 (16) and 2247 (17), identical for the reversed U. Their nonzero pair supports respectively:
  {(0,4),(0,5),(1,4),(1,5),(2,3),(2,5),(3,4)}
  {(0,1),(0,2),(0,3),(1,2),(1,3),(2,3)}.
Both pair to 1 with the reference defect and to zero with every row-local difference. Counts 19 and20 have coherent complements of 2 and1 edges, impossible for a nonempty simple even-degree graph.

## 2. Named branch-support availability at every middle cell

For any actual middle gauge, a physical site (a,s) has a set of POSSIBLE neighboring branch indices in the outgoing seam: each split entry chooses exactly one of its two physical sites via that same middle row sign, and every coherent outgoing branch is accessible from both physical sites. Similarly the incoming set uses coherent incoming branches but exactly the same split choices. For distinct middle branch labels a,b and any s,t in {0,1}, their two sites must share a common neighbor in exactly one of the two incident seams (the necessary complementary 84-bit Gram mask already used in prior notes). Therefore at least ONE of their two branch-set intersections (outgoing or incoming) must be nonempty. If both empty, no physical orientation or endpoint gauge can help.

This is a pairwise condition only on the named middle row options. Enumerate row assignments with this necessary condition at every pair. Because every cell of an actual cyclic chart is a middle cell, every gauge, including both neighboring endpoint gauges, must pass it. This does not assume both incident seams are valid merely because the support condition passes.

For the 18-split survivor U mask2 (reverse5), full row assignment counts at depths0..7:
   1,10,60,216,444,900,1284,924.
For the all-split U=0:
   1,10,60,216,444,492,240,120.
Thus only 924/270000 and 120/10000000 admissible middle gauges need be kept. For all-split a helpful equivalent description is that any two row partitions into triples on the six other branches must have all FOUR sign-overlap cells nonempty on their five common branch labels, necessarily sizes 2,1,1,1. This is the literal reason a scalar balanced row miss cannot be repaired at a neighboring seam.

## 3. Complete physical complement census on these reduced banks

Use the [fifteen-split orbit and two-seam replay](https://github.com/eliottcassidy2000/each-problem/commit/cf7b27402c20a0ff2024eda691f455b8d63438db) unchanged except restricting the gauge bank to those necessary middle-support candidates. The actual U automorphisms preserve the filter. Renormalize row signs by swapping the two physical sites of a branch as required; take one representative per middle gauge orbit but retain EVERY endpoint gauge in the filtered bank. Reversing U exchanges the incoming/outgoing mask banks; the row-availability filter and gauge bank are unchanged, so testing one sign of each reverse pair suffices. Base-only row/column collisions are safely rejected before filling coherent matching bits. For every other base, test all physical matching bits and require local collisions absent on both sides; compare exact 84-bit masks at the middle.

|split mask|U (reverse)|admissible gauges|Aut(U)|middle reps|split bases, both sides|rejected bases|physical tapes|valid seams|complement hits|
|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
|262143|2 (5)|924|72|17|31416|17298|112944|7124|0|
|2097151|0|120|5040|1|240|140|100|100|0|

No possible adjacent complementary seams even before other physical two-step constraints. The all-split bank has one middle orbit under S7; the exact physical test still keeps all 120 endpoints separately. Across both cases 113044 tapes and 7224 valid seams; zero complementary hits. Together with the row-affine contradictions at16/17, impossible19/20 and prior 0–15 cases, every split count in this stated odd seven-head triple-cycle chart is excluded. This is a significant restricted obstruction, NOT a claim that every hypothetical Moore-57 graph necessarily contains such an odd chart.

## Standalone exact replay

```js
const n=7,E=[],id=Array.from({length:7},()=>[]);for(let i=0;i<7;i++)for(let j=i+1;j<7;j++){id[i][j]=id[j][i]=E.length;E.push([i,j])}const SW=Array.from({length:6},(_,a)=>Array.from({length:7},(_,i)=>i).filter(i=>i!==a&&i!==a+1).map(i=>[id[a][i],id[a+1][i]]));
function shapes(k){const seen=new Set(),out=[];function add(m){if(seen.has(m))return;let d=Array(7).fill(0);for(let i=0;i<21;i++)if(m>>i&1){let[a,b]=E[i];d[a]++;d[b]++}if(d.some(x=>x%2))return;let Q=[m];seen.add(m);for(let u of Q)for(let sw of SW){let v=u;for(let[a,b]of sw)if(((v>>a)^(v>>b))&1)v^=1<<a|1<<b;if(!seen.has(v)){seen.add(v);Q.push(v)}}out.push({m,d,orbit:Q.length,B:Array.from({length:7},(_,i)=>E.flatMap(([a,b],k)=>m>>k&1?(a===i?[b]:b===i?[a]:[]):[]))})}function go(i,r,m){if(!r){add(m);return}for(let j=i;j<=21-r;j++)go(j+1,r-1,m|1<<j)}go(0,k,0);return out}
function choose(a,k){if(!k)return [[]];if(a.length<k)return [];return [...choose(a.slice(1),k-1).map(x=>[a[0],...x]),...choose(a.slice(1),k)]}
function gate(z){let N=z.B,row=N.map(nb=>nb.length?choose(nb.slice(1),nb.length/2-1).map(s=>[nb[0],...s]):[[]]),v=row.map((r,i)=>r.map(s=>E.map(([a,b])=>N[i].includes(a)&&N[i].includes(b)?(s.includes(a)===s.includes(b)?1:-1):0))),lo=E.map((_,j)=>v.reduce((q,x)=>q+Math.min(...x.map(y=>y[j])),0)),hi=E.map((_,j)=>v.reduce((q,x)=>q+Math.max(...x.map(y=>y[j])),0)),es=E.filter(([a,b])=>!N[a].includes(b)),results=[];
for(let u=0;u<1<<es.length;u++){let U=Array.from({length:7},()=>Array(7).fill(0));es.forEach(([a,b],k)=>{U[a][b]=u>>k&1?1:-1;U[b][a]=-U[a][b]});if(U.some(s=>s.reduce((q,x)=>q+x,0)))continue;let G=E.map(([a,b])=>-1-U.reduce((q,x)=>q+x[a]*x[b],0));if(G.some((g,i)=>g<lo[i]||g>hi[i]||(g-lo[i])%2)){results.push({u,cap:false});continue}
let opts=v.map((x,i)=>x.map((w,j)=>({w,s:row[i][j]})).filter(({w})=>G.every((g,j)=>(g!==lo[j]||w[j]===Math.min(...x.map(y=>y[j])))&&(g!==hi[j]||w[j]===Math.max(...x.map(y=>y[j]))))));if(opts.some(r=>!r.length)){results.push({u,cap:true,extreme:false});continue}
let b=E.map((_,i)=>opts.reduce((q,r)=>q+r[0].w[i],0));let bits=(x,y)=>x.reduce((q,v,j)=>{if((v-y[j])%2)throw Error("parity");return q|((((v-y[j])/2)&1)<<j)},0),base=bits(b,G),M=new Map;
function add(x){while(x){let p=x&-x;if(!M.has(p)){M.set(p,x);return}x^=M.get(p)}}
for(let r of opts)for(let x of r)add(bits(x.w,r[0].w));let q=base;while(q){let p=q&-q;if(!M.has(p))break;q^=M.get(p)}
// Functional dual: solve w dot every row-local difference=0 and w dot base=1. Enumerate first nonzero basis functional on quotient.
let w=0;if(q){let p=q&-q;w=p;let keys=[...M.keys()].sort((a,b)=>b-a);for(let k of keys){let a=M.get(k)&w,par=0;while(a){a&=a-1;par^=1}if(par)w|=k;}let dot=(a,b)=>{let c=a&b,t=0;while(c){c&=c-1;t^=1}return t};if(dot(base,w)!==1||[...M.values()].some(a=>dot(a,w)))throw Error("dual")}
results.push({u,cap:true,extreme:true,parity:q===0,rowCounts:opts.map(x=>x.length),banks:opts.reduce((q,r)=>q*r.length,1),rank:M.size,dual:w,dualPairs:E.filter((_,i)=>w>>i&1),G,base,opts:opts.map(r=>r.map(x=>x.s)),U})}
return {m:z.m,orbit:z.orbit,totalBanks:row.reduce((q,r)=>q*r.length,1),results}}

function physicalMiddle(U,opts){let n=7,choices=opts.map((row,i)=>row.map(s=>{let T=[0,0],R=[0,0];for(let j=0;j<7;j++)if(i!==j){if(U[i][j]===1){T[0]|=1<<j;T[1]|=1<<j}else if(U[i][j]===-1){R[0]|=1<<j;R[1]|=1<<j}else {let p=s.includes(j)?0:1;T[p]|=1<<j;R[p]|=1<<j}}return {s,T,R}}));
let M=Array.from({length:7},()=>Array(7));for(let i=0;i<7;i++)for(let j=i+1;j<7;j++)M[i][j]=choices[i].map(a=>choices[j].map(b=>[0,1].every(s=>[0,1].every(t=>(a.T[s]&b.T[t])||(a.R[s]&b.R[t])))));
let hist=Array(8).fill(0),out=[];function rec(i,a){hist[i]++;if(i===7){out.push(a.map((j,i)=>choices[i][j].s));return}for(let j=0;j<choices[i].length;j++)if(a.every((c,k)=>M[k][i][c][j]))rec(i+1,[...a,j])}rec(0,[]);return {hist,banks:out}}

function perms(a){let out=[];function f(k){if(k===a.length){out.push(a.slice());return}for(let i=k;i<a.length;i++){[a[k],a[i]]=[a[i],a[k]];f(k+1);[a[k],a[i]]=[a[i],a[k]]}}f(0);return out}
function orbits(a){let aut=perms([0,1,2,3,4,5,6]).filter(p=>p.every((x,i)=>p.every((y,j)=>a.U[i][j]===a.U[x][y]))),B=a.U.map((r,i)=>r.flatMap((v,j)=>!v&&i!==j?[j]:[])),key=g=>g.map(r=>r.join(",")).join(";"),indices=new Map(a.gs.map((g,i)=>[key(g),i])),seen=new Set,reps=[];for(let i=0;i<a.gs.length;i++){if(seen.has(i))continue;reps.push(i);for(let p of aut){let g=Array(7);for(let j=0;j<7;j++){let r=a.gs[i][j].map(v=>p[v]).sort((x,y)=>x-y),b=B[p[j]];if(!r.includes(b[0]))r=b.filter(v=>!r.includes(v));g[p[j]]=r}let n=indices.get(key(g));if(n===undefined)throw Error("orbit");seen.add(n)}}if(seen.size!==a.gs.length)throw Error("coverage");return {aut:aut.length,reps}}

function search(U,banks,reps,limit){let n=14,P=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(i>>1!==j>>1)P.push([i,j]);const idx=Array.from({length:n},()=>Array(n).fill(-1));P.forEach(([i,j],k)=>idx[i][j]=idx[j][i]=k);const bitIndex=Array.from({length:1<<n},(_,i)=>31-Math.clz32(i));const seen=new Int32Array(84);let tick=0;
function gram(A,need){tick++;let g0=0,g1=0,g2=0;for(let v of A){for(let a=v;a;a&=a-1){let i=bitIndex[a&-a];for(let b=a&(a-1);b;b&=b-1){let j=bitIndex[b&-b],k=idx[i][j];if(k<0||seen[k]===tick)return null;seen[k]=tick;if(need){if(k<32)g0|=1<<k;else if(k<64)g1|=1<<(k-32);else g2|=1<<(k-64)}}}}return need?[g0,g1,g2]:true}
function orient(U){let V=[];for(let i=0;i<7;i++)for(let j=0;j<7;j++)if(U[i][j]===1)V.push([i,j]);let arr=[];for(let mask=0;mask<1<<V.length;mask++){let A=Array(n).fill(0),B=Array(n).fill(0);for(let k=0;k<V.length;k++){let[a,b]=V[k],v=mask>>k&1;A[2*a]|=1<<(2*b+v);A[2*a+1]|=1<<(2*b+1-v);B[2*b+v]|=1<<(2*a);B[2*b+1-v]|=1<<(2*a+1)}arr.push([A,B])}return arr}
let UP=U,UM=U.map(r=>r.map(x=>-x)),OP=orient(UP),OM=orient(UM),key=x=>x.join(','),comp=x=>[~x[0],~x[1],x[2]^((1<<20)-1)].join(',');let count={middle:0,base:0,reject:0,tapes:0,valid:0,compatible:0,max:0,witness:null};
function bank(g,U,O,find){let set=new Set;for(let h=0;h<banks.length;h++){count.base++;let A=Array(n).fill(0),B=Array(n).fill(0);for(let a=0;a<7;a++)for(let b=0;b<7;b++)if(a!==b&&!U[a][b]){let i=2*a+(banks[g][a].includes(b)?0:1),j=2*b+(banks[h][b].includes(a)?0:1);A[i]|=1<<j;B[j]|=1<<i}if(gram(A,false)===null||gram(B,false)===null){count.reject++;continue}for(let k=0;k<O.length;k++){count.tapes++;let [a,b]=O[k],R=A.map((v,i)=>v|a[i]);if(gram(R,false)===null)continue;let C=B.map((v,i)=>v|b[i]),L=gram(C,true);if(L===null)continue;count.valid++;if(find&&find.has(comp(L))){count.compatible++;if(!count.witness)count.witness={g,h,k,L};}set.add(key(L))}}return set}
for(let g of reps.slice(0,limit)){count.middle++;let P=bank(g,UP,OP,null),M=bank(g,UM,OM,P);count.max=Math.max(count.max,P.size,M.size);if(count.middle%50===0)console.log({mid:count.middle,tapes:count.tapes,valid:count.valid,compatible:count.compatible})}return count}

for(let k=16;k<=21;k++){
 const results=shapes(k).map(gate);
 for(let z of results){
   console.log({k,m:z.m,orbit:z.orbit,total:z.totalBanks,gate:z.results.map(({opts,G,U,...a})=>a)});
   for(let a of z.results.filter(a=>a.parity&&([2,0].includes(a.u)))){
     let q=physicalMiddle(a.U,a.opts),o=orbits({U:a.U,gs:q.banks});
     console.log({k,u:a.u,hist:q.hist,aut:o.aut,reps:o.reps.length,physical:search(a.U,q.banks,o.reps,o.reps.length)})
   }
 }
}
```
Archive parallels: [formal-group ranker](https://github.com/eliottcassidy2000/math/commit/e6f4d4f61b66aa037ad8709a1335dca1877c58e2), [literal contact constraints](https://github.com/eliottcassidy2000/each-problem/commit/f69b29fd6c8748f921d237f79e42e3cbb289e886), [three-adic Sierpinski arc flips](https://github.com/eliottcassidy2000/math/blob/b062eb5d11bf494acc9e6fe36e5362eb964115e1/01-canon/theorems/THM-4754-three-adic-sierpinski-tournament-collatz-arc-flip-steiner-midpoint.md). The row-affine compression and branch-availability condition preserve the exact physical middle state rather than replacing it by a scalar parity tally.
