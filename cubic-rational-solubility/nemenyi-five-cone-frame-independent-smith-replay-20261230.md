# Independent replay: the full-span five-cone K5 frame is impossible in characteristic zero

30 December 2026. Scope: the five-cone spread branch under the already established full normal span and common polar frame conditions. This independently confirms Lagrange's Smith/cofactor method and Euler's incidence reduction (commit b36705cba2b1118a8d1b285b913ffda02c9b0e55). It does not assert that all fifteen-node parents fall in this branch.

## Exact finite reduction

Use the five projective directions (1,i) for i in F4 and (0,1) for infinity in F4². Ordinary scalar names 1,2,3 are nonzero elements of F4=F2[w]/(w²+w+1). The contact at star i paired with the node r in block k (i≠k) is the unique s≠0 satisfying Tr(s r det(u_i,u_k))=0. This is precisely the sole nonzero evaluation axis: the other two contact hyperplanes contain that node. 

Let A_i, a 3×4 matrix, have rows indexed by s and columns by the other four stars j. Each row has full support, rank A_i=3, and row-sum zero in the original circulation frame. Attach an orientation sign ε_ij=+1 if i<j, −1 otherwise. B_ijs=ε_ij A_ijs. For each of the fifteen nodes, its four outside stars have named rows. To agree on a physical edge they must be rescalable to equal B entries. The product ratio along each of the four triangles of that K4 equals 1. There are 60 such homogeneous monomial equations on 60 entries, not an additive approximation.

Scale the 15 rows and 10 undirected edge columns. All gauges preserve the triangle equations. The row-edge graph is connected; choose its 24-edge spanning tree and set all tree entries to 1 recursively. Remaining variables are 36 nonzero numbers. Keep the common independent edge scales when recovering the physical row-sum law. Integer row and column operations on the 60×36 exponent matrix give Smith diagonal 1^30,2^4,4^2. The column operations are invertible monomial changes of variables, so on an algebraic closure of any characteristic-zero field all solutions are exactly 256 fourth-root charts. A finite check in Q(i) is therefore exhaustive, not merely a sample of rational/complex entries.

For a fixed normalized B_i, signed row sums require B_i w_i=0 where w_ij=ε_ij e_ij and the undirected edge scales satisfy e_ij=e_ji≠0. Row scalings do not matter. Rank three with a full-support kernel is necessary. The four cofactors give the kernel vector; call it c_i. Thus w_ij=λ_i c_ij. The necessary and sufficient rescaling condition for antisymmetric w is c_ij c_jk c_ki=−c_ji c_kj c_ik for every triangle in K5. Necessity follows by multiplying the three edge compatibilities, and sufficiency follows from setting a root scale and propagating along the complete graph. 

Exact replay: 46 charts have an invalid cofactor at every star, 15 at exactly four stars, the remaining 195 at none. **All 195 fail the antisymmetric triangle test.** Hence no valid circulation frame. This also precisely identifies the obstruction in the global row-sum glue, rather than blaming failure of the nodewise holonomy alone. Code uses BigInt Smith operations and small exact Gaussian integers; no floating point.

## Reproduction

```js
// Node.js, no packages. Exact integral Smith; exact Gaussian cofactors.
const mult=(x,y)=>{let z=0;for(let j=0;j<2;j++)if(y>>j&1)z^=x<<j;return z&4?z^7:z};
const tr=x=>x^mult(x,x),det=(i,j)=>i===4||j===4?1:i^j;
const label=(i,k,r)=>[1,2,3].find(s=>tr(mult(mult(s,r),det(i,k)))===0);
let vars=[],ix=new Map(),edges=[];
for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)edges.push([i,j]);
for(let i=0;i<5;i++)for(let s=1;s<4;s++)for(let j=0;j<5;j++)if(i!==j){ix.set([i,s,j].join(),vars.length);vars.push([i,s,j])}
let p=Array.from({length:25},(_,i)=>i),find=x=>p[x]===x?x:p[x]=find(p[x]),tree=[];
for(let v=0;v<60;v++){let[i,s,j]=vars[v],a=3*i+s-1,b=15+edges.findIndex(([u,w])=>u===Math.min(i,j)&&w===Math.max(i,j));if(find(a)!==find(b)){p[find(a)]=find(b);tree.push(v)}}
let free=vars.map((_,i)=>i).filter(i=>!tree.includes(i)),eq=[];
for(let k=0;k<5;k++)for(let r=1;r<4;r++){let v=[0,1,2,3,4].filter(i=>i!==k);for(let a=0;a<4;a++)for(let b=a+1;b<4;b++)for(let c=b+1;c<4;c++){let row=Array(60).fill(0),t=[v[a],v[b],v[c]];for(let h=0;h<3;h++){let i=t[h],j=t[(h+1)%3];row[ix.get([i,label(i,k,r),j].join())]++;row[ix.get([j,label(j,k,r),i].join())]--}eq.push(free.map(i=>row[i]))}}
let M=eq.map(r=>r.map(BigInt)),m=M.length,n=M[0].length,V=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>BigInt(i===j)));
let swapr=(i,j)=>[M[i],M[j]]=[M[j],M[i]],swapc=(i,j)=>{for(let A of [M,V])for(let r of A)[r[i],r[j]]=[r[j],r[i]]},addr=(i,j,q)=>{for(let l=0;l<n;l++)M[i][l]+=q*M[j][l]},addc=(i,j,q)=>{for(let A of [M,V])for(let r of A)r[i]+=q*r[j]};
let diag=[];
for(let k=0;k<n;k++){let pos;for(let i=k;i<m;i++)for(let j=k;j<n;j++)if(M[i][j]!==0n&&!pos)pos=[i,j];if(!pos)break;swapr(k,pos[0]);swapc(k,pos[1]);for(;;){let changed=false;for(let i=k+1;i<m;i++)if(M[i][k]){addr(i,k,-M[i][k]/M[k][k]);if(M[i][k])swapr(i,k);changed=true;break}if(changed)continue;for(let j=k+1;j<n;j++)if(M[k][j]){addc(j,k,-M[k][j]/M[k][k]);if(M[k][j])swapc(j,k);changed=true;break}if(changed)continue;let bad;for(let i=k+1;i<m;i++)for(let j=k+1;j<n;j++)if(M[i][j]%M[k][k]&&!bad)bad=[i,j];if(bad){addr(k,bad[0],1n);continue}break}if(M[k][k]<0n)addr(k,k,-2n);diag.push(Number(M[k][k]))}
if(diag.join()!==[...Array(30).fill(1),2,2,2,2,4,4].join()||M.some((r,i)=>r.some((v,j)=>i!==j&&v)))throw Error("Smith");
V=V.map(r=>r.map(v=>Number((v%4n+4n)%4n)));
const root=[[1,0],[0,1],[-1,0],[0,-1]],add=(a,b)=>[a[0]+b[0],a[1]+b[1]],neg=a=>a.map(x=>-x),mul=(a,b)=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]],zero=a=>a[0]===0&&a[1]===0;
const det3=A=>{let s=[0,0];for(let a=0;a<3;a++)for(let b=0;b<3;b++)if(a!==b){let c=3-a-b,v=mul(mul(A[0][a],A[1][b]),A[2][c]);s=add(s,((a>b)+(a>c)+(b>c))%2?neg(v):v)}return s};
let stats={count:0,valid:0,compatible:0,invalidByStar:{},holonomyFailure:0};
for(let a=0;a<256;a++){let y=Array(36).fill(0);for(let j=30;j<34;j++)y[j]=2*((a>>(j-30))&1);y[34]=(a>>4)&3;y[35]=(a>>6)&3;let x=V.map(r=>r.reduce((s,v,j)=>s+v*y[j],0)%4),X=Array(60).fill(0);free.forEach((v,j)=>X[v]=x[j]);if(eq.some(r=>r.reduce((s,v,j)=>s+v*x[j],0)%4))throw Error("bad solution");stats.count++;let w=Array.from({length:5},()=>Array(5)),bad=0;for(let i=0;i<5;i++){let js=[0,1,2,3,4].filter(j=>j!==i),A=[1,2,3].map(s=>js.map(j=>root[X[ix.get([i,s,j].join())]]));let co=js.map((j,k)=>{let z=det3(A.map(r=>r.filter((_,a)=>a!==k)));return k%2?neg(z):z});if(co.some(zero))bad++;js.forEach((j,k)=>w[i][j]=co[k])}stats.invalidByStar[bad]=(stats.invalidByStar[bad]||0)+1;if(bad)continue;stats.valid++;let ok=true;for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)for(let k=j+1;k<5;k++){let l=mul(mul(w[i][j],w[j][k]),w[k][i]),r=mul(mul(w[j][i],w[k][j]),w[i][k]);if(!zero(add(l,r)))ok=false}if(ok)stats.compatible++;else stats.holonomyFailure++}
console.log(stats);
if(stats.count!==256||stats.valid!==195||stats.compatible!==0)throw Error("bad census");
```

Further work: combine only with audited alternatives for the five-cone spread. Neither a smooth cubic algorithm, nor the all-rank fifteen-node arithmetic, follows just from this case.
