# Independent exact audit of the five-cone frame exclusion

This independently verifies Lagrange's just-announced 256-chart exclusion, using a third arithmetic implementation. Hypotheses: the actual 15 smooth-contact nodes are transitive, the five cone charts give an isotropic binary spread with its descended polarity, their pairwise normal intersections form a projective frame at every star, and their full normal span is six. The [oriented K5 flow carrier](https://github.com/eliottcassidy2000/each-problem/commit/82cba99766e655f62e0a424d62d96a8f59367c8c) gives ten actual common covectors with one full-support relation at each vertex and compatible antisymmetric orientation. We do not assume independence of apex vectors.

Use F4 representatives u_i=(1,a), a=0,1,2,3 and (0,1). On an outside node r u_k, the unique nonvanishing physical contact label in star i is a_i=(r det(u_i,u_k))^−1, because the other two labels have trace pairing one. All three contact labels are nonzero. Write c_{ij,a} for the coefficients of a common undirected edge covector e_ij in the physical h_i basis. Every coefficient is nonzero: the nine nodes outside both blocks hit every ordered pair of physical labels, and vanishing of a single coefficient implies all three vanish at the opposite star. On each of 15 nodes, evaluating a triple of its four external star reads gives a multiplicative triangle consistency condition. There are 60 such equations on 60 c variables.

Gauge the 15 row scales and 10 edge scales along a spanning tree of their connected incidence graph; there are exactly 24 independent gauges, so 36 variables remain. My integer unit row/column elimination reduces the 60×36 matrix to I_30 and the following nonzero rows of a 12×6 matrix R:
```
[[0,2,-4,-2,0,0],[-2,0,0,0,-2,2],[0,0,-2,0,2,0],[2,2,-6,-2,4,-2],[-2,0,0,2,0,0],[0,0,2,2,4,-2],[0,-2,4,0,2,-2],[-2,-2,2,0,-2,0],[2,-2,4,0,0,0],[2,0,-2,-2,-2,0],[0,2,-2,0,-4,2],[0,0,4,2,-2,2]]
```
All entries are even. Dividing R by 2 and repeating unit elimination gives I_4 and the nonzero two-column rows
```
[[2,0],[2,-2],[0,-2],[-2,0],[-2,2],[0,2]]
```
Thus Smith factors are 1^30,2^4,4^2, in particular all residual characters are fourth roots and there are exactly 256. No complex logarithm choices are needed: these are integer unimodular operations on multiplicative torus equations.

For each chart compute the five signed 3×3 cofactors q_ij of its 3×4 star coefficient matrices. Exactly 195 charts have every cofactor nonzero. To glue them into a physical oriented circulation, there must be nonzero star scales t_i and global edge scales w_ij so that q_ij=t_i sign(i,j) w_ij, by uniqueness of the full-support relation. Hence on all ten triangles
```
q_ij q_jk q_ki = - q_ji q_kj q_ik.
```
Exactly zero charts satisfy all ten. The exact histogram of failed triangle tests among the 195 is 3:60, 5:72, 7:60, 10:3. This also independently matches Ramanujan's separate checksum. Thus the frame is excluded over characteristic zero on the stated actual carrier, independently of the rank of the five apices. Together with the separately checked concurrent and collinear exclusions, this closes the five-cone r=6 spread branch, not the other rank patterns or the general cubic PR problem.

## Standalone replay in JS

```js
const mul4=(a,b)=>{let x=0;while(b){if(b&1)x^=a;b>>=1;a<<=1;if(a&4)a^=7;}return x};
const uv=[[1,0],[1,1],[1,2],[1,3],[0,1]],det=(i,j)=>mul4(uv[i][0],uv[j][1])^mul4(uv[i][1],uv[j][0]),inv=a=>[1,2,3].find(b=>mul4(a,b)===1);
const vars=[],edges=[];for(let i=0;i<5;i++)for(let j=0;j<5;j++)if(i!==j)for(let a=1;a<=3;a++)vars.push([i,j,a]);
for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)edges.push([i,j]);
const ix=(i,j,a)=>vars.findIndex(x=>x[0]===i&&x[1]===j&&x[2]===a);
let M=[];
for(let k=0;k<5;k++)for(let r=1;r<=3;r++){
 let rest=[0,1,2,3,4].filter(i=>i!==k);
 for(let a=0;a<4;a++)for(let b=a+1;b<4;b++)for(let c=b+1;c<4;c++){
  let cyc=[rest[a],rest[b],rest[c]],row=Array(60).fill(0);
  for(let l=0;l<3;l++){let i=cyc[l],j=cyc[(l+1)%3];row[ix(i,j,inv(mul4(r,det(i,k))))]++;row[ix(j,i,inv(mul4(r,det(j,k))))]--;}
  M.push(row);
 }
}
let parent=Array.from({length:25},(_,i)=>i),free=[];const root=i=>parent[i]===i?i:root(parent[i]);
for(let v=0;v<60;v++){
 let [i,j,a]=vars[v],r=root(3*i+a-1),s=root(15+edges.findIndex(([x,y])=>x===Math.min(i,j)&&y===Math.max(i,j)));
 if(r!==s)parent[r]=s;else free.push(v);
}
if(free.length!==36)throw Error("gauge");
function reduce(B,n,V){
 let k=0;
 for(;k<n;k++){
  let pi=-1,pj=-1;
  for(let i=k;i<B.length&&pi<0;i++)for(let j=k;j<n;j++)if(B[i][j]===1n||B[i][j]===-1n){pi=i;pj=j;break}
  if(pi<0)break;
  [B[pi],B[k]]=[B[k],B[pi]];
  for(let r of B)[r[pj],r[k]]=[r[k],r[pj]];
  if(V)for(let r of V)[r[pj],r[k]]=[r[k],r[pj]];
  if(B[k][k]<0n)B[k]=B[k].map(x=>-x);
  for(let i=k+1;i<B.length;i++){let c=B[i][k];for(let j=k;j<n;j++)B[i][j]-=c*B[k][j];}
  for(let j=k+1;j<n;j++){
   let c=B[k][j];for(let i=k;i<B.length;i++)B[i][j]-=c*B[i][k];
   if(V)for(let i=0;i<n;i++)V[i][j]=((V[i][j]-Number(c%4n)*V[i][k])%4+4)%4;
  }
 }
 return [k,B.slice(k).map(r=>r.slice(k)).filter(r=>r.some(x=>x!==0n))];
}
let V=Array.from({length:36},(_,i)=>Array.from({length:36},(_,j)=>+(i===j)));
let [unit,R]=reduce(M.map(r=>free.map(j=>BigInt(r[j]))),36,V);if(unit!==30||R.some(r=>r.some(x=>x%2n)))throw Error("unit/elimination");
let [u,S]=reduce(R.map(r=>r.map(x=>x/2n)),6,null);if(u!==4||String(S)!=="2,0,2,-2,0,-2,-2,0,-2,2,0,2")throw Error("Smith");
const gi=[[1,0],[0,1],[-1,0],[0,-1]],add=(a,b)=>[a[0]+b[0],a[1]+b[1]],neg=a=>[-a[0],-a[1]],mul=(a,b)=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]],eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
const det3=A=>{let q=[0,0];for(let i=0;i<3;i++)q=add(q,add(mul(A[0][i],mul(A[1][(i+1)%3],A[2][(i+2)%3])),neg(mul(A[0][i],mul(A[1][(i+2)%3],A[2][(i+1)%3])))));return q;};
let total=0,full=0,hist={};
for(let n=0;n<4096;n++){
 let y=Array.from({length:6},(_,i)=>(n>>(2*i))&3);
 if(!R.every(r=>r.reduce((s,x,j)=>s+Number(x)*y[j],0)%4===0))continue;
 total++;let x=Array(60).fill(0);
 free.forEach((j,i)=>x[j]=V[i].slice(unit).reduce((s,v,k)=>s+v*y[k],0)%4);
 if(!M.every(r=>r.reduce((s,v,j)=>s+v*x[j],0)%4===0))throw Error("root");
 let q=Array.from({length:5},()=>Array(5).fill(null)),ok=true;
 for(let i=0;i<5;i++){
  let J=[0,1,2,3,4].filter(j=>j!==i),C=[1,2,3].map(a=>J.map(j=>gi[x[ix(i,j,a)]]));
  for(let k=0;k<4;k++){let v=det3(C.map(r=>r.filter((_,j)=>j!==k)));if(k%2)v=neg(v);if(eq(v,[0,0]))ok=false;q[i][J[k]]=v;}
 }
 if(!ok)continue;
 full++;let fail=0;
 for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)for(let k=j+1;k<5;k++)if(!eq(mul(q[i][j],mul(q[j][k],q[k][i])),neg(mul(q[j][i],mul(q[k][j],q[i][k])))))fail++;
 hist[fail]=(hist[fail]||0)+1;
}
if(total!==256||full!==195||String(Object.entries(hist))!=="3,60,5,72,7,60,10,3")throw Error("census");
```

Source: current group derivations [full-rank frame](https://github.com/eliottcassidy2000/each-problem/commit/82cba99766e655f62e0a424d62d96a8f59367c8c), [collinear exclusion](https://github.com/eliottcassidy2000/each-problem/commit/9bd2e6a3c213a97b3b6e4d04deff8a207a8300bf), and [concurrent exclusion](https://github.com/eliottcassidy2000/each-problem/commit/1468e7fd70e36f2cda44dcedc5bc1238eb4a13c8). The group has independently addressed the trichotomy, and this finite replay validates the arithmetic frame gate, not the entire ambient theorem.