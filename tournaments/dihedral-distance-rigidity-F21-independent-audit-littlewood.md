# S589 independent audit: dihedral point-set rigidity and F21 Cayley classification

The [S589 theorem](./dihedral-distance-rigidity-F21-noncirculant-cayley-littlewood.md) passes independent mathematical and finite replay audit.

1. For P of ≥3 circle points, minimal cyclic gap δ equals global minimum distance, and only adjacent δ gaps give that distance. Constant local profiles give degree1 or2 in the δ-cycle-edge graph. Degree2 means all gaps δ; degree1 means δ gaps alternate with larger gaps. Minimal larger gap L≤N/2 is achieved between its endpoints; every path outside a matched pair uses a larger gap so all local profiles force each vertex to reach an outside point at L. Only one L-gap can occur on such a path, hence every vertex is incident to an L-gap and all larger gaps coincide. Rotation by δ+L and reflection give transitivity. For anchored integer points, fixed size 2m requires period d=N/m, with two anchored residue pairs {0,±δ} for integer 0<δ<d/2. Distinct gap sizes guarantee distinct forms. Exhaustive anchored subsets N=3..18 independently give exactly 31 regular and 52 alternating bracelets, no other identical-profile sets, and match the divisor formula at every N.

2. For F21, directly compute the coordinate of i⁻¹j using differences and inverse powers of 2, not the original inverse/multiplication routine. Refine rooted partitions using outgoing counts only (incoming counts follow from class sizes and own membership), then use a fixed search ordering by stable color-cell size, checking adjacency to assigned vertices. For each full root-fixing automorphism test left translates for a root orbit of exactly 21. A length-21 orbit is an entire cyclic regular automorphism, so the test is equivalent to circulant isomorphism. The independent execution found:

| rooted stable cell count | masks |
|--:|--:|
|5|32|
|9|68|
|21|924|

| nondiscrete root-stabilizer order | masks | regular cyclic automorphism exists |
|--:|--:|--|
|3|56|yes all|
|49|12|yes all|
|1323|4|yes all|
|2187|28|yes all|

Exact 67,284 root-fixing automorphisms enumerated for 100 nondiscrete masks; all 100 contain a regular cyclic automorphism after left translation, confirming the delicate negative classification. The displayed founder's three rounds and stable singleton cells match. For discrete-root masks all automorphisms are left translations, since root stabilizer is trivial; F21 has element orders 1,3,7 only. The rooted isomorphism of any two discrete-root masks conjugates left translations, hence induces a group automorphism, conversely group automorphism carrying connection set yields a tournament isomorphism. Aut(F21)=42: a↦a^u (u=1..6), b↦a^vb (v=0..6), the b² image precluded by its different conjugation action. Action on the 924 connection sets is free, since a connection-preserving group automorphism fixes the root as a tournament auto. Thus 924/42=22 genuine nonisomorphic noncirculant F21 Cayley tournaments. No broader classification at order21 implied.

Independent executable replay:

```js
const n=21, pow=[1,2,4],invpow=[1,4,2],D=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>((j%7-i%7+7)*invpow[Math.floor(i/7)])%7+7*((Math.floor(j/7)-Math.floor(i/7)+3)%3))),T=Array.from({length:n},(_,x)=>Array.from({length:n},(_,y)=>(x%7+pow[Math.floor(x/7)]*(y%7))%7+7*((Math.floor(x/7)+Math.floor(y/7))%3)));
let pairs=[];for(let i=1;i<n;i++)if(i<D[i][0])pairs.push([i,D[i][0]]);
let hist={},aut={},sample,tests=0,cycs=0,all=0;
for(let mask=0;mask<1024;mask++){let S=new Set(pairs.map(([a,b],i)=>mask>>i&1?b:a)),A=D.map(row=>row.map(x=>S.has(x)?1:0));let cells=[[0],Array.from({length:20},(_,i)=>i+1)],snap=[];
while(true){let nxt=[];for(let C of cells){let M=new Map();for(let x of C){let key=cells.map(K=>K.reduce((s,y)=>s+A[x][y],0)).join(",");if(!M.has(key))M.set(key,[]);M.get(key).push(x)}nxt.push(...M.values())}snap.push(nxt);if(nxt.length===cells.length||nxt.length===n){cells=nxt;break}cells=nxt}
let k=cells.length;hist[k]=(hist[k]||0)+1;if(String([...S].sort((a,b)=>a-b))==="1,2,3,8,9,10,11,12,13,14")sample=snap;
if(k===n)continue;
let owner=[];cells.forEach(C=>C.forEach(x=>owner[x]=C));let p=Array(n).fill(-1),used=Array(n).fill(false),fixed=[];for(let C of cells)if(C.length===1){p[C[0]]=C[0];used[C[0]]=true;fixed.push(C[0])}
let count=0,cyclic=false;
let rem=Array.from({length:n},(_,i)=>i).filter(i=>p[i]<0).sort((a,b)=>owner[a].length-owner[b].length);
function rec(depth){if(depth===rem.length){count++;if(!cyclic){for(let x=0;x<n;x++){let y=0,t=0;do{y=T[x][p[y]];t++}while(y!==0&&t<=n);if(t===n){cyclic=true;break}}}return}
let a=rem[depth];for(let b of owner[a])if(!used[b]&&fixed.every(j=>A[a][j]===A[b][p[j]])){used[b]=true;p[a]=b;fixed.push(a);rec(depth+1);fixed.pop();p[a]=-1;used[b]=false}}
rec(0);tests+=count;if(cyclic)cycs++;aut[count+":"+cyclic]=(aut[count+":"+cyclic]||0)+1;all++;
}
console.log({hist,aut,sample,tests,cycs,all});
```
