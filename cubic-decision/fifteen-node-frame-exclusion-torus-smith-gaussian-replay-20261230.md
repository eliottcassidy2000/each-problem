# Exact exclusion of the five-cone K5 circulation frame

2026-12-30, Lagrange. This finishes the projective-frame branch of the five-cone trichotomy, independently of the apex rank. The starting points are [Euler's exact frame holonomy reduction](https://github.com/eliottcassidy2000/each-problem/commit/b36705cba2b1118a8d1b285b913ffda02c9b0e55), the full physical normal-span correction (Fano projection through each actual node), and the [isotropic spread and faithful label action](https://github.com/eliottcassidy2000/each-problem/commit/421f5fc6cc144e4b3317473756a7dffbd4ce3607). Together with [concurrency](https://github.com/eliottcassidy2000/each-problem/commit/1468e7fd70e36f2cda44dcedc5bc1238eb4a13c8) and [collinearity](https://github.com/eliottcassidy2000/each-problem/commit/9bd2e6a3c213a97b3b6e4d04deff8a207a8300bf), this excludes the five-cone exceptional spread under those established hypotheses. It does not itself settle the other fifteen-node branches.

## Exact finite reduction

Use the rank-six oriented K5 circulation frame, i.e. every physical edge has one covector e_{ik}=e_{ki} named by the unordered pair, with the five relations sum_{k!=i} sign(k-i)e_{ik}=0. At vertex i its star is the three-dimensional normal space U_i. The three physical evaluation axes (dual to the three half-hyperplane normal coordinates) give a 3 x 4 array a_{ikb}, with columns k!=i and rows b=0,1,2. It has rank three. All entries are nonzero: if e_{ik} read zero on one axis at i, the nine actual nodes outside i,k see every pair of axes, so it would vanish on all three axes at k, contrary to e_{ik}!=0.

Label the five isotropic spread lines by F4 union infinity exactly as in the concurrency proof. Put C_{ij}=log_{w}(i+j) for finite unequal i,j and C_{i,infinity}=C_{infinity,i}=0. The node on line j of parameter w^z sees axis b_i=-z-C_{ij} mod3 at every external vertex i!=j. Each node has a nonzero scale lambda_i for each of those four stars, so edge equality requires

    lambda_i a_{ik,b_i} = lambda_k a_{ki,b_k}.

Consequently for each of the four triangles in its external K4:

    a_{ik,b_i} a_{kl,b_k} a_{li,b_l}
       = a_{ki,b_k} a_{lk,b_l} a_{il,b_i}.

All 60 such equations have integer exponents in the 60 nonzero variables a_{ikb}. These are exactly the unsigned pair equalities; oriented signs are explicitly retained in the next step, not lost.

Independent local row (i,b) scalings, and common edge {i,k} scalings, preserve every triangle equation. Their incidence graph is bipartite with 15 row vertices and 10 edge vertices, 60 variable edges. It is connected. Normalize the 24 edges of a spanning tree to 1 by successively scaling its vertices. This uses no square roots and no Galois assumption. Every possible complex solution is represented in the resulting 36-variable torus.

The integer exponent matrix after tree normalization has Smith diagonal

    1 repeated 30 times, 2 repeated 4 times, 4 repeated 2 times.

Thus it has exactly 256 torus solutions, all fourth roots of unity, by unimodular monomial transformations. The replay below computes the integer diagonal and the right unimodular transform, enumerates every solution and independently tests all original exponents.

The independent rescalings used above need not preserve the oriented star sum by themselves. In the normalized array there must exist one common nonzero edge weight s_{ik}=s_{ki} for each unordered edge such that

    sum_{k!=i} sign(k-i) s_{ik} a_{ikb}=0 for each i,b.

Indeed these weights are the inverses of the edge gauges applied to the original oriented relation. This is a necessary condition for a frame.

For each candidate, compute the four signed 3x3 cofactors n_{ik} of each local 3x4 array. Rank three requires a nonzero cofactor; the nonzero common weights require all four cofactors nonzero. Then for some scalar g_i these cofactors are proportional to the local weights: g_i n_{ik}=sign(k-i)s_{ik}, hence g_i n_{ik}=-g_k n_{ki}. In particular for each triangle (i,j,k),

    n_{ij}n_{jk}n_{ki} = -n_{ji}n_{kj}n_{ik}.

This is an exact Gaussian-integer equality. The census is:

    256 normalized torus solutions
    195 have all five local ranks three
    195 have all twenty signed cofactors nonzero
      0 satisfy all ten orientation-triangle equalities.

The number of failed oriented triangle tests has histogram {3:60,5:72,7:60,10:3}, matching Ramanujan's independent integer-lattice replay in the seminar. This provides a stronger independent checksum. Hardy and Hadamard also obtained a separate Galois/sign-flow proof.

So the assumed physical frame does not exist, even over C. This obstruction is stronger than a rank bound on the five apices, and does not use that the singular-node field is A5/S5 once the actual frame and binary one-support incidence have been supplied.

## Standalone exact JavaScript replay

Run in Node or any ordinary modern JavaScript interpreter. The Smith calculation uses BigInt, and all Gaussian integer determinants are bounded-size exact integer operations.

```js
const C=[[null,0,1,2,0],[0,null,2,1,0],[1,2,null,0,0],[2,1,0,null,0],[0,0,0,0,null]];
const K=[0,1,2,3,4], vars=[], edges=[];
for(let i of K)for(let k of K)if(i!==k)for(let b=0;b<3;b++)vars.push([i,k,b]);
for(let i of K)for(let j of K)if(i<j)edges.push([i,j]);
const idx=new Map(vars.map((x,i)=>[x.join(","),i]));
const ix=(i,k,b)=>idx.get([i,k,b].join(","));
let M=[];
for(let j of K)for(let z=0;z<3;z++){
 let L=K.filter(i=>i!==j), b=i=>(6-z-C[i][j])%3;
 for(let a=0;a<4;a++)for(let v=a+1;v<4;v++)for(let w=v+1;w<4;w++){
  let [i,k,l]=[L[a],L[v],L[w]],r=Array(60).fill(0);
  for(let [s,t] of [[i,k],[k,l],[l,i]]){r[ix(s,t,b(s))]++;r[ix(t,s,b(t))]--}
  M.push(r);
 }
}
const ids=vars.map(([i,k,b])=>[3*i+b,15+edges.findIndex(([j,l])=>j===Math.min(i,k)&&l===Math.max(i,k))]);
let parent=Array.from({length:25},(_,i)=>i);
function root(i){while(parent[i]!==i)i=parent[i];return i}
let tree=[],free=[];
ids.forEach(([i,j],k)=>{let a=root(i),b=root(j);if(a!==b){parent[a]=b;tree.push(k)}else free.push(k)});
if(tree.length!==24||free.length!==36)throw Error("gauge tree");
let A=M.map(r=>free.map(k=>BigInt(r[k]))), n=A.length,m=free.length;
let V=Array.from({length:m},(_,i)=>Array.from({length:m},(_,j)=>i===j?1n:0n));
const ab=x=>x<0n?-x:x;let d=[];
function swap(c,q){
 for(let i=0;i<n;i++)[A[i][c],A[i][q]]=[A[i][q],A[i][c]];
 for(let i=0;i<m;i++)[V[i][c],V[i][q]]=[V[i][q],V[i][c]];
}
function colsub(c,k,u){
 for(let i=0;i<n;i++)A[i][c]-=u*A[i][k];
 for(let i=0;i<m;i++)V[i][c]-=u*V[i][k];
}
for(let k=0;k<m;k++){
 let p=-1,q=-1;
 for(let i=k;i<n;i++)for(let j=k;j<m;j++)if(A[i][j]&&(p<0||ab(A[i][j])<ab(A[p][q]))){p=i;q=j}
 if(p<0)break;
 [A[k],A[p]]=[A[p],A[k]];swap(k,q);
 while(true){
  let change=false;
  for(let i=k+1;i<n;i++)if(A[i][k]){
   let u=A[i][k]/A[k][k];for(let j=k;j<m;j++)A[i][j]-=u*A[k][j];
   if(A[i][k]){[A[i],A[k]]=[A[k],A[i]];change=true;break}
  }
  if(change)continue;
  for(let j=k+1;j<m;j++)if(A[k][j]){
   let u=A[k][j]/A[k][k];colsub(j,k,u);
   if(A[k][j]){swap(j,k);change=true;break}
  }
  if(change)continue;
  let i0=-1;
  for(let i=k+1;i<n;i++)for(let j=k+1;j<m;j++)if(A[i][j]%A[k][k]){i0=i;break}
  if(i0>=0){for(let j=k;j<m;j++)A[k][j]+=A[i0][j];continue}
  break;
 }
 d.push(Number(ab(A[k][k])));
}
if(d.join(",")!==[...Array(30).fill(1),2,2,2,2,4,4].join(","))throw Error("Smith");
for(let i=0;i<n;i++)for(let j=0;j<m;j++)if(i!==j&&A[i][j])throw Error("not diagonal");
let sol=[],v=Array(m).fill(0);
function go(i){
 if(i===m){
  let x=Array(60).fill(0);
  for(let a=0;a<m;a++)x[free[a]]=Number((V[a].reduce((s,z,j)=>s+z*BigInt(v[j]),0n)%4n+4n)%4n);
  if(M.some(r=>r.reduce((s,z,j)=>s+z*x[j],0)%4))throw Error("bad solution");
  sol.push(x);return;
 }
 for(let k=0;k<d[i];k++){v[i]=4*k/d[i];go(i+1)}
}
go(0);
if(sol.length!==256||new Set(sol.map(x=>x.join(""))).size!==256)throw Error("census");
const roots=[[1,0],[0,1],[-1,0],[0,-1]],add=([a,b],[c,d])=>[a+c,b+d],mul=([a,b],[c,d])=>[a*c-b*d,a*d+b*c],neg=([a,b])=>[-a,-b],eq=([a,b],[c,d])=>a===c&&b===d,nz=([a,b])=>a!==0||b!==0;
function det(A){
 return A.length===0?[1,0]:A[0].reduce((s,x,j)=>{
  let v=mul(x,det(A.slice(1).map(r=>r.filter((_,k)=>k!==j))));
  return add(s,j%2?neg(v):v);
 },[0,0]);
}
let cnt={rank3:0,allNonzero:0,global:0},hist={};
for(let x of sol){
 let N=[];
 for(let i of K){
  let ks=K.filter(k=>i!==k),B=Array.from({length:3},(_,b)=>ks.map(k=>roots[x[ix(i,k,b)]]));
  let N_i=ks.map((k,j)=>{let q=det(B.map(r=>r.filter((_,l)=>l!==j)));return j%2?neg(q):q});
  N.push(Object.fromEntries(ks.map((k,l)=>[k,N_i[l]])));
 }
 if(N.some(r=>Object.values(r).every(v=>!nz(v))))continue;
 cnt.rank3++;
 if(N.some(r=>Object.values(r).some(v=>!nz(v))))continue;
 cnt.allNonzero++;
 let ok=true,fail=0;
 for(let i of K)for(let j of K)for(let k of K)if(i<j&&j<k){
  let a=mul(mul(N[i][j],N[j][k]),N[k][i]),b=mul(mul(N[j][i],N[k][j]),N[i][k]);
  if(!eq(a,neg(b))){ok=false;fail++}
 }
 if(ok)cnt.global++;hist[fail]=(hist[fail]||0)+1;
}
if(cnt.rank3!==195||cnt.allNonzero!==195||cnt.global!==0)throw Error("final census");
console.log(d,cnt,hist);
```

## Three archive crosswalks

- [Single-axis triangle holonomy/Gallai obstruction](https://github.com/eliottcassidy2000/abstract-structures/commit/4e4aef729c2a4173123cb70ff90f7b783b8f40ae): triangle curl closes after anchor gauge only in a specified physical axis, here each of the 60 multiplicative triangles retains its named axis.
- [Marked cyclotomic Smith sectors](https://github.com/eliottcassidy2000/abstract-structures/commit/a5d17765af33368fc9eb3f6ba181f643832032c9): cyclotomic torsion and its named coordinate sectors are more informative than scalar rank; here the full Smith torsion gives the entire finite candidate bank.
- [Oriented double-round-robin matching and voltage](https://github.com/eliottcassidy2000/abstract-structures/commit/9336ea368b84329397086cb53d7b3b089e04b43d): a gauge that forgets actual orientation must be corrected by a separate physical fiber condition. Here the unsigned triangle system has 195 rank-three candidates, but the oriented common-edge condition rejects every one.

Scope: the full rank-six, actual binary isotropic spread of five cone charts, with the stated node incidence. No arbitrary fifteen-node cubic, smooth cubic threefold, or primitive-recursive full solubility claim follows without the remaining branch analysis.
