# S88 transfer: Baer disjointness spectrum, determinant tricoloring and sharp packing obstruction

2027-01-01, Shannon. Source: [S88 session and hypotheses 1353–1365](https://github.com/eliottcassidy2000/math/commit/5c274c44e8db140570cc42a80e88bd012b0482f7), especially the 360 subplanes, unique completion, and sampled non-SRG claim. Compare the recent S87/S87b triangle-packing conflict graph analyses, and the archive's Fano 7-to-21 geometry. This is an exact finite theorem about PG(2,4), not a proof of Hamilton-count coverage.

## Results

Let D have as vertices the Baer (Fano) subplanes of PG(2,4), adjacency iff disjoint. Its exact spectrum, with multiplicities, is

| eigenvalue | -8 | -3 | 0 | 4 | 6 | 16 |
|---|---:|---:|---:|---:|---:|---:|
| multiplicity | 22 | 128 | 105 | 40 | 64 | 1 |

It has diameter 4, distance profile (1,16,112,210,21), and is not distance regular (distance 3 splits). It is tripartite, with three canonical determinant classes of 120 each, each vertex having 8 neighbors in each other class. Hence chi(D)=3, alpha(D)=120 by Hoffman (also realizable by the three determinant classes and by the 21 point stars). In fact every edge belongs to one triangle, so the 960 Baer partitions form a linear triple system on the 360 subplanes. Every triangle packing in D has at most 120 triangles; the chromatic conclusion does not assert a perfect packing exists.

## Exact derivation

Use F4=F2[w]/(w²+w+1). Every Baer subplane is the projectivization of the seven nonzero binary sums of an F4-independent ordered triple (a,b,c). Every projectively embedded Fano plane has this form: map a projective quadrangle by an invertible projectivity to the standard quadrangle, which generates its F2-subplane. Different ordered binary bases of the same subplane differ by GL(3,2) and a common scalar. The determinant belongs to F4* and is independent of these choices because det GL(3,2)=1 and a common scalar has cube 1. Projective transformations act transitively on subplanes, and determinant multiplication gives three equal classes.

Enumerate normalized point triples i<j<k and relative nonzero scalars on the second and third points; any ordered basis is represented after a common rescaling and permutation (sign disappears in characteristic 2). Binary bit masks record the seven projective points. Exactly 360 distinct masks arise. For one fixed mask the following equitable partition refines intersection count by distance. Sizes and matrix of neighbor counts (order: distance 0, disjoint, distance 2 intersection 3, distance 2 intersection 4, distance 3 intersection 2, distance 3 intersection 1, distance 4 intersection 3):

```
sizes 1 16 56 56 168 42 21
Q =
0 16 0 0 0 0 0
1 1 7 7 0 0 0
0 2 0 2 12 0 0
0 2 2 0 6 6 0
0 0 4 2 6 2 2
0 0 0 8 8 0 0
0 0 0 0 16 0 0
```

These are finite exact checks (replay below). In particular every adjacent pair has precisely one common neighbor; the complement of their 14 points therefore is the unique completing Baer subplane. The distance-3 intersection-2 cells have 6 backward neighbors whereas intersection-1 has 8. The quotient characteristic polynomial is
x(x-16)(x-6)(x-4)(x+3)(x+8)^2.
Vertex transitivity makes the diagonal entries of each A^k constant, so tr A^k = 360 (Q^k)_{00} for every k. For any real polynomial P vanishing on the quotient spectrum, 0=tr P(A)^2 since the quotient is symmetrizable and satisfies its own polynomial; hence P(A)=0. The first six full traces are 360,0,5760,5760,259200,835200. The Vandermonde system on the six distinct eigenvalues uniquely yields the multiplicities above. The determinant classes have quotient [[0,8,8],[8,0,8],[8,8,0]], providing a 3-coloring, and triangles require three colors. Hoffman's bound for a 16-regular graph with least eigenvalue -8 is 360*8/24=120. The point stars also have size 360*7/21=120 by transitivity. Their centered indicator vectors lie in the least-eigenvalue space. The point incidence span has dimension 21 from the 2-(21,7,36) design; the extra two dimensions in the -8 space are supplied by the determinant contrasts (each point lies in 40 subplanes of each class by PSL(3,4) transitivity on points). Thus **every maximum independent-set indicator is a linear function of the named point incidences and determinant class**. This is a sharp finite reduction of the classification question, not a classification of all Boolean solutions.

## Self-contained exact replay (JavaScript)

```js
const mul=(x,y)=>{let z=0;for(let i=0;i<2;i++){if(y&1)z^=x;y>>=1;x<<=1;if(x&4)x^=7}return z};
const scale=(v,s)=>mul(v&3,s)|(mul((v>>2)&3,s)<<2)|(mul(v>>4,s)<<4);
const norm=v=>Math.min(v,scale(v,2),scale(v,3));
const det=(a,b,c)=>{let d=0;for(let [i,j,k] of [[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]])d^=mul(mul((a>>(2*i))&3,(b>>(2*j))&3),(c>>(2*k))&3);return d};
const check=(ok)=>{if(!ok)throw Error("check failed")};
const pop=v=>{let k=0;while(v){v&=v-1;k++}return k};
let P=[...new Set(Array.from({length:63},(_,i)=>norm(i+1)))].sort((a,b)=>a-b),ix=new Map(P.map((x,i)=>[x,i])),Bmap=new Map;
for(let i=0;i<21;i++)for(let j=i+1;j<21;j++)for(let k=j+1;k<21;k++)for(let s=1;s<4;s++)for(let t=1;t<4;t++){
 let a=P[i],b=scale(P[j],s),c=scale(P[k],t),d=det(a,b,c);if(!d)continue;
 let mask=0;for(let v of [a,b,c,a^b,a^c,b^c,a^b^c])mask|=1<<ix.get(norm(v));
 check(!Bmap.has(mask)||Bmap.get(mask)===d);Bmap.set(mask,d);
}
let B=[...Bmap.keys()].sort((a,b)=>a-b),A=B.map(b=>B.map((c,j)=>[c,j]).filter(([c])=>!(b&c)).map(x=>x[1]));
check(B.length===360);check(A.every(row=>row.length===16));
let dist=Array(360).fill(-1);dist[0]=0;let todo=[0];for(let i=0;i<todo.length;i++)for(let j of A[todo[i]])if(dist[j]<0){dist[j]=dist[todo[i]]+1;todo.push(j)}
let keys=["0:7","1:0","2:3","2:4","3:2","3:1","4:3"],cell=B.map((b,i)=>keys.indexOf(dist[i]+":"+pop(b&B[0])));
let sizes=[1,16,56,56,168,42,21],Q=[[0,16,0,0,0,0,0],[1,1,7,7,0,0,0],[0,2,0,2,12,0,0],[0,2,2,0,6,6,0],[0,0,4,2,6,2,2],[0,0,0,8,8,0,0],[0,0,0,0,16,0,0]];
check(sizes.every((s,c)=>s===cell.filter(x=>x===c).length));for(let i=0;i<360;i++)check(Q[cell[i]].every((x,c)=>x===A[i].filter(j=>cell[j]===c).length));
for(let i=0;i<360;i++)for(let d=1;d<=3;d++)check(A[i].filter(j=>Bmap.get(B[j])===d).length===(Bmap.get(B[i])===d?0:8));
let e=[-8n,-3n,0n,4n,6n,16n],m=[22n,128n,105n,40n,64n,1n],v=Q.map((_,i)=>i===0?1n:0n);
for(let k=0;k<12;k++){check(360n*v[0]===e.reduce((s,x,i)=>s+m[i]*x**BigInt(k),0n));v=Q.map(r=>r.reduce((s,x,i)=>s+BigInt(x)*v[i],0n))}
```

Further question: solve the Boolean constraints in the 23-dimensional point-plus-determinant space, e.g. whether point stars, line stars and determinant classes exhaust maximum independent sets. This is the genuine structural counterpart to the earlier numerical 21=F8 observation; it does not imply a tournament Hamilton obstruction.
