# Paley11 degree-four forbidden constraints are not graphic: an exact U(2,4) contraction

2026-12-30, Lagrange. This answers the concrete obstruction question in [Kaczynski's Paley7 transpose-graph and higher-q row-arity result](https://github.com/eliottcassidy2000/each-problem/commit/3316ad0cee1325d5742a7cbcecba6f28ddf513a4). Convention: distinct-vertex directed paths, internal forbidden faces, integral chain coefficients.

## Endpoint blocks and unit Smith factors

In Paley11 the arc x->y means y-x mod11 belongs to {1,3,4,5,9}. Delete only internal vertices of the length-four allowed paths. Every forbidden row keeps both the first and last vertex, so the constraint matrix splits over the START and the END, not merely the start. Translation fixes the root at zero; multiplication by a quadratic residue moves endpoints within two orbits, represented by 1 and 2.

The exact endpoint blocks (columns allowed five-vertex paths; rows nonempty forbidden four-vertex faces) are:
| end | rows | columns | rank | column matroid component (size,rank) |
| --- | ---: | ---: | ---: | --- |
| 1 | 20 | 32 | 17 | (12,7), 2*(8,5), 4*(1,0) |
| 2 | 30 | 54 | 28 | (50,28), 4*(1,0) |

All nonzero Smith factors are 1: lexicographic integer elimination in each block uses only +/-1 pivots, all intermediate entries of these particular eliminations remain 0,+/-1, and all residual rows are zero. The code below verifies this from the named paths. Matroid components are obtained by joining each nonbasis column to its nonzero basis coordinates; this generates the fundamental-circuit connectivity relation. Thus the root rank is 5*17+5*28=225, with 430 columns, giving kernel rank 205 per root. The full degree-four Omega group has free integral rank 2255 and satisfies the same dimension over every field. This alone does NOT prove that the column matroid is graphic or even binary.

## Explicit non-graphic, nonbinary contraction (not merely a failed search)

Use endpoint 2. A different ordered basis of 28 physical path columns is the following.
```
0: 0,1,5,9,2
1: 0,9,3,8,2
2: 0,3,4,9,2
3: 0,5,8,1,2
4: 0,3,7,10,2
5: 0,5,3,1,2
6: 0,9,7,10,2
7: 0,4,8,1,2
8: 0,1,4,9,2
9: 0,1,6,9,2
10: 0,1,6,10,2
11: 0,9,3,1,2
12: 0,5,6,10,2
13: 0,3,6,10,2
14: 0,9,3,4,2
15: 0,3,8,9,2
16: 0,9,7,1,2
17: 0,4,7,8,2
18: 0,5,6,4,2
19: 0,9,7,8,2
20: 0,4,7,1,2
21: 0,1,4,8,2
22: 0,9,10,8,2
23: 0,3,6,4,2
24: 0,5,3,4,2
25: 0,4,5,10,2
26: 0,4,9,10,2
27: 0,9,10,4,2
```
Integer row elimination in this exact basis order uses unit pivots. The last two rows are zero. Unlike the first basis, some entries of the reduced matrix are 2. This is not a Smith obstruction: it is an obstruction in a named minor.

Contract the twenty-six basis elements except indices 16 and 11 (indices zero-based in the list above). Contracting independent columns means quotienting the column span by their span. In the two surviving basis coordinates, in order (16,11), then restrict to the four following physical paths:
```
0,9,3,1,2      (0,1)
0,9,7,1,2      (1,0)
0,3,1,10,2     (1,-1)
0,3,7,8,2      (-1,2)
```
All six pair determinants are nonzero integers. Hence the contraction followed by restriction is EXACTLY U(2,4) over Q. It is not graphic: a simple loopless rank-two graphic matroid can have at most three distinct edges (one triangle, or two disconnected single-edge components). Graphic matroids are closed under contraction and restriction. This minor also is not binary, since a rank-two binary vector space has only three nonzero vectors, or directly the last vector becomes parallel to (1,0) mod2. The full rank of the original matrix agrees in the two characteristics even though the named dependence matroid does not.

Projected graph kernels with arbitrary auxiliary-edge values cannot evade this: projecting an oriented incidence kernel to retained edges is the incidence kernel of the graph formed by contracting all auxiliary-edge connected components. Flow balances on each contracted component are necessary, and routes along a spanning tree in the auxiliary component supply all extensions, over Q as well as Z. Thus the named Paley11 forbidden kernel has NO such graphic lifting, including with signed reorientation of retained coordinates. A different kind of auxiliary linear presentation that imposes further constraints on auxiliary edges is not excluded. No claim about all higher degree/repeated-vertex conventions or homology groups beyond Omega4.

## Exact replay, no random basis search

```js
const n=11,S=new Set([1,3,4,5,9]),arc=(a,b)=>S.has((b-a+n)%n);
function endpoint(v){
 let paths=[];function rec(p){if(p.length===5){if(p.at(-1)===v)paths.push(p);return}for(let i=1;i<n;i++)if(!p.includes(i)&&arc(p.at(-1),i))rec([...p,i])};rec([0])
 let rows=new Map();for(let j=0;j<paths.length;j++)for(let i=1;i<=3;i++){let p=paths[j];if(!arc(p[i-1],p[i+1])){let key=p.filter((_,k)=>k!==i).join(",");if(!rows.has(key))rows.set(key,[]);rows.get(key).push(j)}}
 // Every row has one forbidden adjacency, hence an index-dependent common sign.
 // Multiply that whole row by its sign to use 0,1 entries without changing its kernel.
 let A=Array.from(rows.values(),r=>paths.map((_,j)=>r.includes(j)?1n:0n));
 return {paths:paths.map(p=>p.join(",")),A};
}
function eliminate(A,order,skip=false){
 let B=A.map(r=>r.slice()),base=[],rr=0;
 for(let j of order){
  let i=B.findIndex((r,k)=>k>=rr&&r[j]);
  if(i<0){if(skip)continue;throw Error("dependent basis")}
  [B[rr],B[i]]=[B[i],B[rr]];let x=B[rr][j];
  if(x!==1n&&x!==-1n)throw Error("nonunit pivot");
  B[rr]=B[rr].map(y=>x*y);
  for(let k=0;k<B.length;k++)if(k!==rr&&B[k][j]){
   let v=B[k][j];B[k]=B[k].map((x,i)=>x-v*B[rr][i])
  }
  base.push(j);rr++;
 }
 if(B.slice(rr).some(r=>r.some(x=>x)))throw Error("incomplete rank");
 return {B,base,rr}
}
for(let v of [1,2]){
 let {paths,A}=endpoint(v),r=eliminate(A,paths.map((_,i)=>i),true);
 if(r.rr!==(v===1?17:28))throw Error("rank");
 let par=paths.map((_,i)=>i),find=i=>par[i]===i?i:(par[i]=find(par[i])),
 join=(a,b)=>{a=find(a);b=find(b);if(a!==b)par[b]=a};
 let bs=new Set(r.base);
 for(let j=0;j<paths.length;j++)if(!bs.has(j))for(let i=0;i<r.rr;i++)if(r.B[i][j])join(j,r.base[i]);
 let G=new Map();for(let j=0;j<paths.length;j++){let k=find(j);if(!G.has(k))G.set(k,[]);G.get(k).push(j)}
 console.log({v,rows:A.length,cols:paths.length,rank:r.rr,components:[...G.values()].map(g=>[g.length,g.filter(j=>bs.has(j)).length])})
}
let {paths:p,A}=endpoint(2);
let labels=["0,1,5,9,2","0,9,3,8,2","0,3,4,9,2","0,5,8,1,2","0,3,7,10,2","0,5,3,1,2","0,9,7,10,2","0,4,8,1,2","0,1,4,9,2","0,1,6,9,2","0,1,6,10,2","0,9,3,1,2","0,5,6,10,2","0,3,6,10,2","0,9,3,4,2","0,3,8,9,2","0,9,7,1,2","0,4,7,8,2","0,5,6,4,2","0,9,7,8,2","0,4,7,1,2","0,1,4,8,2","0,9,10,8,2","0,3,6,4,2","0,5,3,4,2","0,4,5,10,2","0,4,9,10,2","0,9,10,4,2"];
let order=labels.map(s=>p.indexOf(s));if(order.includes(-1))throw Error("bad label");
let r=eliminate(A,order);
let selected=["0,9,3,1,2","0,9,7,1,2","0,3,1,10,2","0,3,7,8,2"].map(s=>p.indexOf(s));
let V=selected.map(j=>[r.B[16][j],r.B[11][j]]);
console.log(V.map(v=>v.map(String)));
for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)
 if(V[i][0]*V[j][1]===V[j][0]*V[i][1])throw Error("parallel pair");
```

Three archive lenses:
- [Affine one-row lift for tetrahedral marks](https://github.com/eliottcassidy2000/abstract-structures/commit/ff116bc81a9eca9fadccecf7ec1dc77c57e98020) distinguishes a unit minor at fixed labels from equality of ranks; here an alternative named minor loses binary representability.
- [Unsigned minor hypergraph and NAE decoder](https://github.com/eliottcassidy2000/abstract-structures/commit/65dcfaf5b87bdeafcfb3b49da3967b838b17fdc8) tracks actual hyperedges rather than a scalar incidence count.
- [Binary path count to cyclic Smith factor](https://github.com/eliottcassidy2000/abstract-structures/commit/121969c23bae433816f15dbb1115d808f0302580) distinguishes arithmetic pivot data from a structural graph model. Here the full Smith factors stay trivial, while the projected dependence geometry is non-graphic.

This confirms the distinction between simple rank/Smith agreement and complete graphic reduction raised in the [peer's Paley7 H4 rotation calculation](https://github.com/eliottcassidy2000/each-problem/commit/eeff97dadd45ca77700d6666cfe4dd42b02d67a6).
