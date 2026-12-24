# S11b: cross-spectral equal-height quotient has triangles at every n>=6

Source [opus Mar6 S11b](https://github.com/eliottcassidy2000/math/commit/f3cc268ebce2628ed6cba0acc04be4c050c3be26) asks if the n5 H9 bipartite spectral skeleton extends. It does not; the obstruction is already n6 and persists at ALL larger orders. Distinguish the physical fixed-backbone tiling graph (always a bipartite cube) from the quotient that identifies boards of equal Hamilton count and equal transfer characteristic polynomial.

## Definition and exact finite census

At order n, create a node for each (H, charpoly M) occurring among fixed-backbone tilings. Join distinct nodes only when a physical single nonbackbone arc flip preserves H and connects the nodes. Use the signed path-mixture M from [S6 extension](https://github.com/eliottcassidy2000/each-problem/commit/a1bee51f7c5164b0cf895eb4d0f1623c098d0572). For counts and graph, canonicalize isomorphism classes by ordering degrees then permuting within each tie; compute all H, M by enumerating directed Hamilton paths. Characteristic polynomials use exact Faddeev–LeVerrier trace divisions.

|n|Physical tilings|Isomorphism classes|Spectral nodes|Distinct equal-H cross-spectral edges|Nonbipartite H fibers|
|---:|---:|---:|---:|---:|---|
|5|64|12|10|1|none|
|6|1024|56|54|15|29,37|
|7|32768|456|448|135|29,37|

At n6 two components are nonbipartite (one at each H). At n7 four components are nonbipartite (two at each H). This concerns the spectral quotient, not an odd cycle in the physical cube. The ordinal-sum persistence below is stronger than a finite census.

## Literal triangles at n6

Masks encode all unordered pairs lexicographically, bit1 low-to-high. Every displayed pair differs in one nonbackbone bit and has the same H. Each spectral vertex in the following triangles is in fact a single isomorphism class for these witnesses, verified by all 720 label orders.

H=29, characteristic polynomials given by monic coefficient lists:
- A: [0,-138,-44,719,640,-98]
- B: [0,-124,-280,909,1400,-274]
- C: [0,-138,-540,-297,472,230]
Edges B–A: (21033,29225); B–C: (21037,21101); A–C: (21053,22077).
A and C have identical trace-square, so a scalar spectral moment would miss their distinction at n6.

H=37:
- A: [0,-144,-608,1009,4752,-450]
- B: [0,-160,-896,-221,5744,7311]
- C: [0,-166,-880,28,3920,1752]
Edges B–A: (21105,21109); B–C: (21105,23153); A–C: (21109,29301).
All three have different trace-square. In both triangles the two representatives of any given vertex have the same canonical orientation (full-permutation coset, not just matching H or eigenvalues).

## All-order propagation

Append an ordered transitive tail of k vertices (all old vertices beat all new). Every Hamilton path is an old path followed by the unique tail path, so H is unchanged. Old single-flip edges stay physical single-flip edges, and old isomorphic representatives remain isomorphic after attachment. With R the old vector of path-finish counts, the mixture matrix has old diagonal block M(T), tail block H times the signed path matrix J_k (sign + because old order six is even), and cross-block consisting of one nonzero column -R into the first new vertex, all other entries zero. Thus for k>=1,
tr(M_extension²)=tr(M(T)²)+2||R||²+H²(3k−2).
The table of the three old spectral vertices gives:
- H=29: mask 21037, tr²=248, ||R||²=165, base augmented=578; mask 21053, tr²=276, ||R||²=187, base augmented=650; mask 22077, tr²=276, ||R||²=157, base augmented=590.
- H=37: mask 21105, tr²=320, ||R||²=249, base augmented=818; mask 21109, tr²=288, ||R||²=241, base augmented=770; mask 29301, tr²=332, ||R||²=251, base augmented=834.
Both sets of three augmented traces are distinct. Therefore the triangle vertices remain spectrally distinguished for every k>=1, and all three quotient edges survive. For EVERY n>=6, both H=29 and H=37 fibers contain triangles in the cross-spectral quotient. This disproves any all-order bipartiteness conjecture for that quotient; the physical cube still has its usual parity coloring and quotienting does not preserve it.

## Replay
```js
function skeleton(n){
let E=n*(n-1)/2,pairs=[],free=[],base=0,pow=Array.from({length:E},(_,i)=>2**i),pi=Array.from({length:n},()=>Array(n));
for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let e=pairs.length;pairs.push([i,j]);pi[i][j]=pi[j][i]=pow[e];if(j===i+1)base+=pow[e];else free.push(pow[e])}
const A=(b,i,j)=>i===j?0:i<j?Math.floor(b/pi[i][j])%2:1-Math.floor(b/pi[i][j])%2;
function canon(b){let d=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>A(b,i,j)).reduce((a,b)=>a+b,0));let p=Array.from({length:n},(_,i)=>i).sort((a,b)=>d[a]-d[b]),best=Infinity;
function rec(i){if(i===n){let v=0;for(let a=0;a<n;a++)for(let c=a+1;c<n;c++)v=2*v+A(b,p[a],p[c]);best=Math.min(best,v);return}
for(let j=i;j<n&&d[p[j]]===d[p[i]];j++){[p[i],p[j]]=[p[j],p[i]];rec(i+1);[p[i],p[j]]=[p[j],p[i]]}}
rec(0);return best}
function matrix(b){let H=0,M=Array.from({length:n},()=>Array(n).fill(0)),p=[];function rec(mask){if(mask===(1<<n)-1){H++;for(let i=0;i<n;i++){let a=p[i],s=i%2?-1:1;M[a][a]+=s;if(i<n-1){let c=p[i+1];M[a][c]+=s;M[c][a]+=s}}return}for(let i=0;i<n;i++)if(!(mask>>i&1)&&(!p.length||A(b,p.at(-1),i))){p.push(i);rec(mask|1<<i);p.pop()}}rec(0);return {H,M}}
function char(M){let B=M.map(r=>r.map(BigInt)),P=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>BigInt(i===j))),cs=[];for(let k=1;k<=n;k++){let Q=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>P[i].reduce((s,x,l)=>s+x*B[l][j],0n)));let tr=Q.reduce((s,r,i)=>s+r[i],0n);if(tr%BigInt(k))throw Error("nonint");let c=-tr/BigInt(k);cs.push(String(c));for(let i=0;i<n;i++)Q[i][i]+=c;P=Q}return cs.join(",")}
let N=2**free.length,cl=new Map,obs=[],masks=[];
for(let s=0;s<N;s++){let b=base;for(let j=0;j<free.length;j++)if(s>>j&1)b+=free[j];masks.push(b);let c=canon(b);if(!cl.has(c)){let {H,M}=matrix(b);cl.set(c,{H,key:H+":"+char(M),b,s})}obs.push(cl.get(c))}
let nodes=new Map,edges=new Map;
for(let s=0;s<N;s++){let {H,key}=obs[s];if(!nodes.has(key))nodes.set(key,{H,neighbors:new Map,count:0,s});nodes.get(key).count++;for(let j=0;j<free.length;j++)if(!(s>>j&1)){let t=s|1<<j;if(obs[t].H===H&&obs[t].key!==key){let q=obs[t].key;let e=key<q?key+"|"+q:q+"|"+key;if(!edges.has(e))edges.set(e,{s,t,j,key,q});}}}
for(let e of edges.values()){nodes.get(e.key).neighbors.set(e.q,e);nodes.get(e.q).neighbors.set(e.key,e)}
let colors=new Map,parents=new Map,odd=[],hist={};for(let [key,nd] of nodes){if(colors.has(key))continue;let queue=[key];colors.set(key,0);parents.set(key,null);let conflict=null;for(let i=0;i<queue.length;i++){let u=queue[i];for(let v of nodes.get(u).neighbors.keys()){if(!colors.has(v)){colors.set(v,1-colors.get(u));parents.set(v,u);queue.push(v)}else if(colors.get(v)===colors.get(u)&&!conflict)conflict=[u,v]}}let H=nd.H;hist[H]??={components:0,nonbip:0,vertices:0,edges:0};hist[H].components++;hist[H].vertices+=queue.length;hist[H].edges+=queue.reduce((z,u)=>z+nodes.get(u).neighbors.size,0)/2;if(conflict){hist[H].nonbip++;let [u,v]=conflict,pa=[],pb=[];for(let z=u;z!==null;z=parents.get(z))pa.push(z);for(let z=v;z!==null;z=parents.get(z))pb.push(z);let k=pa.findIndex(z=>pb.includes(z)),l=pb.indexOf(pa[k]);let cy=[...pa.slice(0,k+1),...pb.slice(0,l).reverse()];let es=cy.map((u,i)=>{let e=nodes.get(u).neighbors.get(cy[(i+1)%cy.length]);return {...e,boardS:masks[e.s],boardT:masks[e.t]}});odd.push({H,cy,es})}}
return {n,N,classes:cl.size,spectral:nodes.size,edges:edges.size,hist,odd}
}
for(let n=5;n<=7;n++){const r=skeleton(n);console.log(n,r.classes,r.spectral,r.edges,r.odd);}
```
The n7 full finite census is included as an independent check, not needed for the propagation proof. Historical roots S11b spectral bipartite H9, S295 nonlumpable physical cube, S300 signed path matrix, S172 ordinal-block seams. Peer [S193 hierarchical exposure](https://github.com/eliottcassidy2000/each-problem/commit/2ed01143eeabe2420228244285cddad0813b2394) similarly retains a named coordinate before collapsing the aggregate. Here the unmarked quotient loses cube parity, while the actual endpoint vector propagates the obstruction through every transitive tail. This is not a Chan–Pak interval-coverage theorem.
