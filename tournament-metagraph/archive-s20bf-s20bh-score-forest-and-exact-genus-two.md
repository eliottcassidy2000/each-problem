# Transfers 824–826: score forests and the exact genus of the ordinary order-five metagraph

Pinned archive sources: [S20bf score permutohedron](https://github.com/eliottcassidy2000/math/commit/6a4a9ea47127649f61d51db62a153e73e72f27ee), [S20bg ordinary G5](https://github.com/eliottcassidy2000/math/commit/0c3199d54e007a1673e7847a378416eb71f95400), [S20bh Platonic comparisons](https://github.com/eliottcassidy2000/math/commit/ee4522f9460790ec6aaff5e390ac8972fb7833bd). The original observation V=12,E=30 is correct for G5. Inferring the sphere from those two counts was not. The exact ordinary orientable genus is **two**, different from the [reported nonplanar converse-merged graph](https://github.com/eliottcassidy2000/each-problem/commit/ca6a956b59d07cc071ad863d065e2b048be0da24), which has ten vertices and is not the input here.

## 1. Exact topological audit

Use simple nonloop adjacency on ordinary isomorphism classes, with an arc flip allowed anywhere on the named tournament. Relabel each board to the lexicographically least bitmask over S_5. The representatives in numeric order are 0,2,4,5,8,9,10,11,12,40,41,76. The table below gives their adjacency lists in that order. It follows by canonicalizing the ten individual flips of each representative. Degree two already rules out the sphere: a connected simple planar 12-vertex graph with 30 edges would be a maximal planar triangulation and would have minimum degree at least three.

The torus would require F=18. Among its 60 facial dart incidences at least 12 faces would have length 3 (otherwise 3t+4(18−t)>60). Lengths one and two cannot occur here: no loops, no multiple edges, and no degree-one endpoints. An oriented triangular face specifies three consecutive local rotation arcs. Enumerate any 12 such faces, rejecting repeated darts and any forced vertex successor cycle of length less than the full valency. Complete each leftover rotation by permuting its directed path blocks cyclically, with one block fixed to remove rotation symmetry. This ranges over every possible rotation system with ≥12 triangular faces, irrespective of any additional faces. There are 296 admissible triangle sets and 3,416 completed systems with these marks (duplicates harmless). None has 18 faces. The explicit rotation below has 16 faces, hence genus two. The cellular dual of that embedding has f-vector (16,30,12), not that of the dodecahedron. The proof concerns orientable genus of this ordinary quotient graph, not the homology of a tournament simplicial complex.

```js
const A=[[1,2,3,4,5,7],[0,2,6],[0,1,3,4,6,8,10],[0,2,5,9],[0,2,5,6,8,9],[0,3,4,6,7,8,10],[1,2,4,5,7,8,10],[0,5,6],[2,4,5,6,10,11],[3,4,10],[2,5,6,8,9,11],[8,10]];

const n=5,m=n*(n-1)/2,edges=[];
const P=a=>a.length?a.flatMap((v,i)=>P(a.filter((_,j)=>i!==j)).map(s=>[v,...s])):[[]];
const ps=P([0,1,2,3,4]),ix=Array.from({length:n},()=>Array(n));
for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){ix[i][j]=ix[j][i]=edges.length;edges.push([i,j]);}
function adj(x,i,j){return ((x>>ix[i][j]&1)===0)===(i<j)}
const cls=[];
function cap(x){let b=1<<m;for(let p of ps){let y=0;for(let k=0;k<m;k++){let [i,j]=edges[k];if(!adj(x,p[i],p[j]))y|=1<<k;}b=Math.min(y,b);}return b;}
for(let x=0;x<(1<<m);x++)cls.push(cap(x));
let reps=[...new Set(cls)].sort((a,b)=>a-b);
let adj0=reps.map((r,i)=>[...new Set(edges.map((_,k)=>reps.indexOf(cls[r^(1<<k)])))].filter(j=>j!==i).sort((a,b)=>a-b));

if(JSON.stringify(adj0)!==JSON.stringify(A))throw Error("canonical metagraph");
const R=[[4,2,5,3,1,7],[6,0,2],[3,10,8,0,4,6,1],[0,5,9,2],[5,8,9,6,2,0],[6,10,3,0,8,4,7],[7,1,2,4,10,8,5],[5,0,6],[10,6,11,4,5,2],[4,10,3],[9,11,6,5,8,2],[8,10]];
function count(R){
 const D=R.length,V=new Set();let F=0;
 for(let i=0;i<D;i++)for(let j of R[i])if(!V.has(D*i+j)){
   F++;let x=i,y=j;
   while(!V.has(D*x+y)){V.add(D*x+y);let B=R[y],z=B[(B.indexOf(x)+1)%B.length];x=y;y=z;}
 }
 if(V.size!==60)throw Error("darts");return F;
}
for(let j=0;j<A.length;j++)if(A[j].join()!=R[j].slice().sort((a,b)=>a-b).join())throw Error("rotation");
if(count(R)!==16)throw Error("upper");

function decide(A){
 const n=A.length, idx=Array.from({length:n},()=>Array(n).fill(-1)),T=[];
 for(let i=0;i<n;i++)for(let z=0;z<A[i].length;z++)idx[i][A[i][z]]=z;
 for(let i=0;i<n;i++)for(let j of A[i])if(j>i)for(let k of A[j])if(k>j&&idx[i][k]>=0)for(let y of [[i,j,k],[i,k,j]]){
  const d=y.map((v,s)=>[v,idx[v][y[(s+2)%3]],idx[v][y[(s+1)%3]]]);
  T.push(d);
 }
 const W=A.map(x=>Array(x.length).fill(-1)),I=A.map(x=>Array(x.length).fill(-1));
 let sets=0,finish=0,nodes=0,best=null;let picked=[];
 const conflicts=T.map((a,i)=>T.reduce((s,b,j)=>s|(i===j||a.some(([u,v,w])=>b.some(([x,y,z])=>x===u&&(y===v||z===w)))?1n<<BigInt(j):0n),0n));
 function len(x){let n=0;while(x){x&=x-1n;n++}return n;}
 function face(){
  let roots=0,H=new Set();
  for(let i=0;i<n;i++)for(let j of A[i]){
   if(H.has(i*n+j))continue;
   roots++;let u=i,v=j;
   while(!H.has(u*n+v)){H.add(u*n+v);const w=A[v][W[v][idx[v][u]]];u=v;v=w;}
  }
  return roots;
 }
 function localFull(v){
  let row=W[v],inn=I[v],z=row.length,free=[];
  for(let i=0;i<z;i++)if(inn[i]<0)free.push(i);
  if(!free.length)return localNext(v);
  let blocks=free.map(h=>{let l=h;while(row[l]>=0)l=row[l];return [h,l]});
  function rec(order,remain){
    if(!remain.length){
      for(let i=0;i<order.length;i++)row[blocks[order[i]][1]]=blocks[order[(i+1)%order.length]][0];
      let win=localNext(v);
      for(let i of order)row[blocks[i][1]]=-1;
      return win;
    }
    return remain.some((u,s)=>rec([...order,u],remain.filter((_,j)=>j!==s)));
  }
  return rec([0],Array.from({length:blocks.length-1},(_,i)=>i+1));
 }
 function localNext(v){
   if(v+1<n)return localFull(v+1);
   finish++;
   let F=face();
   if(F>=18){best={F,R:W.map((row,v)=>{let a=[],i=0;do{a.push(A[v][i]);i=row[i];}while(i!==0);return a;})};return true;}
   return false;
 }
 function insert(d){
  for(let [v,a,b] of d){
   if(W[v][a]>=0||I[v][b]>=0)return false;
   let k=b,i=1;
   while(k!==a&&W[v][k]>=0){k=W[v][k];i++;}
   if(k===a&&i<W[v].length)return false;
  }
  for(let [v,a,b] of d)W[v][a]=b,I[v][b]=a;
  return true;
 }
 function take(mask,c){
   nodes++;
   if(c===12){sets++;return localFull(0);}
   for(;mask;){
     if(len(mask)<12-c)return false;
     let x=mask&-mask, j=x.toString(2).length-1;mask^=x;
     if(insert(T[j])){
      if(take(mask&~conflicts[j],c+1))return true;
      for(let [v,a,b] of T[j])W[v][a]=I[v][b]=-1;
     }
   }return false;
 }
 take((1n<<BigInt(T.length))-1n,0);
 return {sets,finish,nodes,best};
}
const res=decide(A);
if(res.best||res.sets!==296||res.finish!==3416)throw Error("torus test");
```

## 2. The exact labelled score lattice, not its sorted quotient

The fixed-frame atlas was already corrected in [S20be](https://github.com/eliottcassidy2000/each-problem/commit/d1e61b36b366fb98554e044e2615e63d38e16fe3) and the [multi-alphabet transfer](https://github.com/eliottcassidy2000/each-problem/commit/042ea55cc0fd1ccfa946cbf79998e9514d8922dc). For the full graph use the graphical score zonotope Pi_n=sum_{i<j}[e_i,e_j] and distinct physical score coordinates. Its integer lattice points are precisely the attainable labelled scores, by integral flow. The archive's 2,4,9,22 sorted records are quotient counts, not counts of the whole lattice. For example the order-five polynomial is
```
#(t Pi_5 ∩ Z^5)=1+10t+45t²+110t³+125t⁴,
```
so at t=1 there are 291 labelled scores and 9 sorted scores. The Ehrhart numerator is (1,286,1636,1026,51), *not* the Eulerian vector. The combinatorial h-vector of the simple permutohedron is a different read, to which the Eulerian interpretation belongs.

For a self-contained forest coefficient argument, write the general graphical zonotope with one segment per edge and project along an edge direction e_i−e_j. This primitive lattice line gives the lattice of the contracted graph; loops vanish. The projection of the deleted zonotope is exactly the contracted zonotope. In each projected lattice fiber the interval in the primitive direction increases by integer length t when the t-scaled edge segment is restored, adding exactly t lattice points (endpoints need not be integral). Thus L_G(t)=L_(G−e)(t)+t L_(G/e)(t) for each nonloop edge, with the trivial graph constant 1. This is precisely the recurrence counting forests weighted by t^number_of_edges, including with multiple labelled parallel edges. Enumerating the 1024 subsets of K5 gives the coefficients above; equivalently they follow by the same deletion–contraction. The top coefficient 125 counts spanning trees and is volume in the lattice fundamental-unit convention, not a count of all integer scores.

## 3. What the Platonic picture keeps

The six unsigned arc names of K4 form an octahedral adjacency graph **when adjacency means share an endpoint**: the three opposite pairs are the disjoint matchings. The twelve *signed* roots ±(e_i−e_j) in the three-dimensional sum-zero space form the cuboctahedral root configuration, not the vertices of a six-dimensional octahedron. The actual dual of the m-dimensional orientation cube is the m-dimensional cross polytope with 2m signed vertices. These assertions concern different carriers. The archive's reduced word column is shifted: the staircase hook product at order n=2,3,4,5,6 gives 1,2,16,768,292864, using the staircase of size binom(n,2). It counts full-reversal adjacent-transposition routes, not arbitrary orders of orienting individual arcs. The genus computation invalidates the proposed spherical-dual step without affecting these exact small configurations.

Three fresh archive lenses: [Egyptian reciprocal-capacity and Pfaffian boundary](https://github.com/eliottcassidy2000/math/commit/b1ce84dff9f9359a33fbe7c8edbbebb3c18156a6) also separates a local incidence obstruction from the whole global assertion; [adaptive dyadic audit cells](https://github.com/eliottcassidy2000/math/commit/5b377475b02c9e343b18a5f9e05afb0348b600b2) retain the actual named comparators rather than quotienting by their number; [Paley flip matching orbits](https://github.com/eliottcassidy2000/math/commit/bc72ea63aad2cb32611b01d570e73e38b8a4dd4f) give a paired-permutation count that retains enough information to distinguish quotient classes. The present exact rotation search marks oriented darts, not Hamilton counts or face lengths in isolation.
