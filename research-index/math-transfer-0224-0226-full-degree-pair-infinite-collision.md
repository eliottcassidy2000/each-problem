# Transfer 224–226: the full degree-pair collision persists at every odd fiber size

Archive reads:
- [S67i](https://github.com/eliottcassidy2000/math/commit/6de2886923304c550f9da612ae34d883b1d1b5aa): the corrected residue-set identification motivates working with explicit skew transversals, not a flat-spectrum label.
- [S67j](https://github.com/eliottcassidy2000/math/commit/e7c1201b4e6ed4b79a97f531a800fcb29a51cbec): the finite failure of the odd/even landscape dichotomy motivates looking for genuine joint-data collisions on odd boards.
- [S67k](https://github.com/eliottcassidy2000/math/commit/b84afeba39c2e1176522ec348463ce1393e2ee13): the independent-set recurrence distinguishes path and cycle carriers. Here the coefficient of degree three in the triangle-only gas is read separately from the entire walk polynomial.

Apply a common cyclic interval fiber of arbitrary positive odd size t to the [order-33 collision](https://github.com/eliottcassidy2000/math/commit/e6c60773d9d813b74b9273ddbb3f5b169cd94029). The resulting tournaments are cyclic on Z/(33t). They agree in **all** degree-pair bins tagged by exact intersection size, as well as in arc triangle-incidence histograms. Their three-triangle corrections to length nine differ by **594t^6**.

For external triangles, the lifted overlap degree is a function of base overlap degree, by the [row-degree lifting law](https://github.com/eliottcassidy2000/each-problem/commit/781c63ec0c9e02977936d427cafcbb0fb7ea4dbd). An external pair sharing j base sites contributes multiplicities t^(6−j) binom(j,r)(t−1)^(j−r) to physical intersection size r: at j shared fibers equality has t choices and inequality t(t−1). This also applies to ordered pairs made from the same base triangle.

For mixed pairs, condition on the two degree classes and the base fiber of the internal triangle. Each external class is translation-invariant, so its count through that fiber is constant and determined by its size. An external triangle meeting the fiber intersects the internal triangle in one site exactly for three of its t choices at that fiber. For internal pairs, all data are intrinsic to the common fibers. An internal triangle's lifted degree adds the same number of external overlaps on either board. This proves the full degree-tagged pair equality even if some degree labels merge. The base arc-incidence histogram matches by the direct replay below, and its cross-arc counts just multiply by t.

The order-33 independent census [verifies the finite base witness](https://github.com/eliottcassidy2000/each-problem/commit/04ca6c488d6f5aa25cca3554c032b19fe22a6f9a). To extend the gap, ordered disjoint triples with at least one internal triangle cancel: given the overlap size of two external choices, a named internal fiber has zero, one or two distinct forbidden vertices. Sum the number of admissible local internal triangles over the available external vertex assignments. The resulting count depends on the base-pair bin and common internal tournament, not on a named base position. With one or zero external triangles it is independent of the base because every external triangle visits three fibers.

For triples of external triangles, classify the physical base sites by membership count: let u count sites used at least twice and d count sites used three times. The lift count is t^(9−u−d)(t−1)^u(t−2)^d. The exact ordered difference is −396t^6 (first board minus second). Thus the contribution to the trace difference is (9/6) times this, or −594t^6. No claim about the rest of the ninth trace is made. The finite coefficient bank uses one representative per translation orbit for the first triangle and weights by its true orbit size, so short orbits are not overcounted.

```js
const sets=[[1,2,3,4,5,6,10,11,12,13,14,15,16,24,25,26],[2,3,4,11,12,13,14,15,16,23,24,25,26,27,28,32]];
function profile(s){
 const S=new Set(s), C=[],n=33;
 for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)for(let c=b+1;c<n;c++)if(S.has(b-a)===S.has(c-b)&&S.has(b-a)===S.has(n+a-c))C.push((1n<<BigInt(a))|(1n<<BigInt(b))|(1n<<BigInt(c)));
 const ds=C.map(M=>C.filter(N=>M&N).length),H=new Map();
 for(let a=0;a<C.length;a++)for(let b=a;b<C.length;b++){
   let x=C[a]&C[b],r=0;for(;x;x&=x-1n)r++;
   const k=[Math.min(ds[a],ds[b]),Math.max(ds[a],ds[b]),r].join();
   H.set(k,(H.get(k)??0)+1);
 }
 const eh={};for(let a=0;a<n;a++)for(let b=a+1;b<n;b++){const M=1n<<BigInt(a)|1n<<BigInt(b),v=C.filter(N=>(N&M)===M).length;eh[v]=(eh[v]??0)+1;}
 return {c:C.length,edge:eh,pair:[...H].sort().flat().join(),classes:H.size};
}
const a=profile(sets[0]),b=profile(sets[1]);
if(a.c!==1496||b.c!==1496||a.classes!==112||a.pair!==b.pair||
 JSON.stringify(a.edge)!==JSON.stringify(b.edge))throw Error("base signature");
function diff(sets,n){
const pc=x=>{x=x-((x>>>1)&0x55555555);x=(x&0x33333333)+((x>>>2)&0x33333333);return (((x+(x>>>4))&0x0f0f0f0f)*0x01010101)>>>24};
const H=new Float64Array(40);
for(let r=0;r<2;r++){
const S=new Set(sets[r]), ts=[], M=[], U=[];
for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)if(S.has(j-i)===S.has(k-j)&&S.has(j-i)===S.has(n+i-k)){
const a=[i,j,k];ts.push(a);M.push(a.reduce((s,v)=>v<32?s|1<<v:s,0));U.push(+(k===32));}
const seen=new Set(),T=M.length;
for(let i=0;i<T;i++){const key=M[i]+":"+U[i];if(seen.has(key))continue;const orb=new Set();
for(let v=0;v<n;v++){let a=0,b=0;for(const x of ts[i]){const y=(x+v)%n;if(y===32)b=1;else a|=1<<y}orb.add(a+":"+b)}
for(const x of orb)seen.add(x);
const a=M[i],h=U[i],w=(1-2*r)*orb.size;
const pair=Uint8Array.from(M,(b,j)=>pc(a&b)+(h&U[j]));
for(let j=0;j<T;j++){const b=M[j],g=U[j],ab=a&b,gh=g&h,p=pair[j];for(let k=0;k<T;k++){
const c=M[k],l=U[k],d=pc(ab&c)+(gh&l),u=p+pair[k]+pc(b&c)+(g&l)-2*d;
H[u*4+d]+=w;
}}}}
const P=Array(10).fill(0);
for(let u=0;u<=9;u++)for(let d=0;d<=3;d++)if(H[u*4+d]){
 let p=[H[u*4+d]];
 for(let j=0;j<u+d;j++){const q=Array(p.length+1).fill(0);for(let k=0;k<p.length;k++){q[k]-=(j<u?1:2)*p[k];q[k+1]+=p[k]}p=q;}
 for(let k=0;k<p.length;k++)P[k+9-u-d]+=p[k];
}return P;
}
if(diff(sets,33).join()!=="0,0,0,0,0,0,-396,0,0,0")throw Error("polynomial");
```
