# Pass 450 — Opus S59: an exact integral relative Omega3 graph contraction

The [S59 archive](https://github.com/eliottcassidy2000/math/commit/2e77320fbedbac853a55f32dc4d12901bd1e6a61) emphasizes keeping the complete old-to-old and through-to-old boundary bookkeeping. The [peer's unique-intermediary relative Omega2 formula](https://github.com/eliottcassidy2000/each-problem/commit/0da3d2b6220f760948a6939460ff3134b814684b) tracks old forbidden rows that lose all support when the intermediary is deleted. In degree three there is an exact graph model that automatically retains that missing information.

## Construction

For a tournament T take the degree-three raw forbidden matrix F3. An allowed 3-path has just two potentially forbidden faces, the two interior deletions, with signs - and +. Endpoint deletions are allowed. In standard regular paths discard irregular faces as usual; the same statement also holds in the distinct-vertex complex.

Make a multigraph Γ whose vertices are all forbidden 2-faces together with a ground vertex *. Every allowed 3-path is a directed edge from its negative forbidden face to its positive forbidden face, using * when one of these is absent. A column with no forbidden face is a loop at *. The matrix F3 is the ordinary incidence matrix of Γ with its ground row removed. Since the column sums of the full incidence matrix are zero, omitting the ground row does not change the kernel. Therefore Omega3(T) is literally the integral cycle lattice of Γ, not only a dimension match. It has a fundamental-cycle basis from any spanning forest and all nonzero Smith factors of F3 are units.

Delete v. Mark as old every forbidden row avoiding v and the ground vertex, even if that row has *no* support in the child. Let Γ_old have exactly these vertices and all old edges (paths avoiding v). Its non-ground isolated rows add no cycles; its cycle lattice is Omega3(T-v).

## Exact relative contraction

Contract each connected component of Γ_old independently, retaining every new edge and every new vertex. Call the resulting graph Q. Projection to new edge coefficients gives the natural integral isomorphism

Omega3(T)/Omega3(T-v) ≅ Z_1(Q;Z).

Proof: a full graph cycle induces a cycle after contraction, and its kernel is precisely the old cycle lattice. Conversely a cycle of Q lifts to new-edge coefficients in Γ. At each old component their total divergence is zero. Choose a spanning tree of that component and route the integer endpoint divergences along its unique tree paths to cancel them; this supplies the old-edge correction. The same argument gives a linear section and works over every field. In particular rank is E(Q)-V(Q)+c(Q); no rank elimination is required. The *actual full path boundary* is still needed to compute relative H3 or H4.

## The naive quotient and its exact error lattice

Dropping all old forbidden rows before constructing the relative chain space instead identifies all the contracted old vertices of Q with each other, creating a graph Qhat. Let B be the set of old-component vertices in Q. Then

0 → Z_1(Q) → Z_1(Qhat) → direct sum over components C of Q meeting B of {z∈Z^(B∩C):sum z=0} → 0.

The last map reads the net divergences at the vertices of B before identifying them. A Qhat-cycle has zero divergence elsewhere; conservation makes the sum zero in each original component. Conversely every integral demand of that form can be routed along a spanning tree of C, producing a Qhat-cycle. The kernel is exactly Z_1(Q). This is a split exact sequence of free abelian groups. Hence the hidden relative degree-three rank inflation is

|B| - number of connected components of Q meeting B.

This geometrically identifies the obstruction space in [pass 440](https://github.com/eliottcassidy2000/each-problem/commit/bfc7525da9924ede97b63737eb2b79e2c15935c3): it is literally net currents between distinct old components. It also explains why a forbidden row with no remaining old support must not be discarded; it represents a distinct singleton old component.

For the standard regular seven-site mask22066 with deleted site2, there are 31 old components meeting ten final components, so the extra spurious dimension is 21; genuine relative Omega3 rank34 versus naive55. In the distinct convention, the same board has 19 old components meeting four final components, so the inflation is 15; ranks33 versus48.

## Replay

All 5,400 labeled rooted pairs on orders3–5 checked in both conventions, for 10,800 comparisons against exact rational raw rank subtraction. Histogram of rank inflation in the regular convention: 0:2584, 1:408, 2:528, 3:600, 4:480, 5:320, 6:240, 8:120, 12:120. Distinct convention: 0:2584, 1:576, 2:960, 3:800, 4:240, 6:120, 8:120.

```js
function board(n,b){let A=Array.from({length:n},()=>Array(n).fill(0)),k=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){A[i][j]=(b>>k++)&1;A[j][i]=1-A[i][j];}return A;}
function paths(A,p){let layers=[Array.from({length:A.length},(_,i)=>[i])];for(let l=1;l<=p;l++)layers.push(layers[l-1].flatMap(t=>A[t[t.length-1]].flatMap((x,i)=>x?[[...t,i]]:[])));return layers;}
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){let t=a%b;a=b;b=t;}return a;}
function min(A){let n=Infinity;for(let k of A.keys())if(k<n)n=k;return n;}
function rank(C){let piv=new Map();for(let col of C){let x=new Map(col.map(([i,a])=>[i,BigInt(a)]));while(x.size){let j=min(x),y=piv.get(j);if(!y){piv.set(j,x);break;}let a=x.get(j),b=y.get(j),g=gcd(a,b);a/=g;b/=g;for(let [i,c] of x)x.set(i,c*b);for(let [i,c] of y){let z=(x.get(i)||0n)-a*c;if(z)x.set(i,z);else x.delete(i);}let h=0n;for(let v of x.values()){h=gcd(h,v);if(h===1n)break;}if(h>1n)for(let [i,c] of x)x.set(i,c/h);}}return piv.size;}
function raw(A,p,L){let row=new Map(),allow=new Set(L[p-1].map(x=>x.join(','))),forbid=new Set(),C=[];for(let t of L[p]){let c=[];for(let k=0;k<t.length;k++){let z=t.filter((_,i)=>i!==k);if(z.some((a,i)=>i&&z[i-1]===a))continue;let key=z.join(',');if(!row.has(key)){row.set(key,row.size);if(!allow.has(key))forbid.add(row.size-1);}let j=row.get(key),a=k%2?-1:1,old=c.findIndex(x=>x[0]===j);if(old>=0){c[old][1]+=a;if(!c[old][1])c.splice(old,1);}else c.push([j,a]);}C.push(c);}return {row,C,forbid};}
function info(A,m=4){let L=paths(A,m),R=[],H=[];for(let p=1;p<=m;p++){let o=raw(A,p,L),F=rank(o.C.map(c=>c.filter(([i])=>o.forbid.has(i)))),M=rank(o.C);R[p]={N:L[p].length,F,M,O:L[p].length-F,d:M-F};}for(let p=1;p<m;p++)H[p]=R[p].O-R[p].d-R[p+1].d;return {R,H,L};}
function child(A,v){return A.filter((_,i)=>i!==v).map(r=>r.filter((_,j)=>j!==v));}
function strong(A){for(let rev of [0,1]){let S=new Set([0]),q=[0];for(let j=0;j<q.length;j++)for(let i=0;i<A.length;i++)if(!S.has(i)&&(rev?A[i][q[j]]:A[q[j]][i])){q.push(i);S.add(i);}if(S.size!==A.length)return false;}return true;}
function image(A,v,PI,CI,p=3){let old=child(A,v),oldLayer=CI.L,Q=raw(old,p,oldLayer),P=raw(A,p+1,PI.L),n=A.length,map=Array.from({length:n},(_,i)=>i).filter(i=>i!==v),C=P.C.map(c=>c.slice()),off=P.row.size;let pr=P.row;for(let j=0;j<oldLayer[p].length;j++){let key=oldLayer[p][j].map(i=>map[i]).join(',');if(!pr.has(key))pr.set(key,pr.size+Q.row.size);C.push([[pr.get(key),1],...Q.C[j].map(([i,z])=>[i+off,z])]);}return rank(C)-PI.R[p+1].M-CI.R[p].M;}
function profile(mask){let A=board(8,mask),PI=info(A,5),out=[];for(let v=0;v<A.length;v++){let B=child(A,v),CI=info(B,5),i=CI.H[3]?image(A,v,PI,CI):0;out.push({v,strong:strong(B),h:CI.H.slice(1),i,rel3:PI.H[3]-i+CI.H[2],rel4:PI.H[4]+CI.H[3]-i});}return {mask,h:PI.H.slice(1),R:PI.R.slice(1),out};}
function dsu(n){let p=Array.from({length:n},(_,i)=>i);function f(i){while(p[i]!==i){p[i]=p[p[i]];i=p[i]}return i}return {f,u(a,b){a=f(a);b=f(b);if(a!==b)p[a]=b}}}
function model(A,v){let L=paths(A,3),Q=raw(A,3,L),ids=new Map([[ -1,0]]);for(let i of Q.forbid)ids.set(i,ids.size);let oldV=new Set([0]);for(let [k,i]of Q.row)if(Q.forbid.has(i)&&!k.split(',').map(Number).includes(v))oldV.add(ids.get(i));let edges=Q.C.map(c=>{let a=c.find(([i,s])=>Q.forbid.has(i)&&s===-1),b=c.find(([i,s])=>Q.forbid.has(i)&&s===1);return [ids.get(a?a[0]:-1),ids.get(b?b[0]:-1)]}),old=dsu(ids.size),full=dsu(ids.size);let Eold=0;for(let i=0;i<edges.length;i++){let [a,b]=edges[i];full.u(a,b);if(!L[3][i].includes(v)){old.u(a,b);Eold++}}let oc=new Set([...oldV].map(old.f)),cc=new Set([...ids.values()].map(full.f)),fc=new Set([...oldV].map(full.f)),genuine=edges.length-Eold-ids.size+oldV.size+cc.size-oc.size,excess=oc.size-fc.size;let P=raw(child(A,v),3,paths(child(A,v),3)),oldN=P.C.length-rank(P.C.map(c=>c.filter(([i])=>P.forbid.has(i)))),fullN=Q.C.length-rank(Q.C.map(c=>c.filter(([i])=>Q.forbid.has(i))));let hatCols=Q.C.filter((c,i)=>L[3][i].includes(v)).map(c=>c.filter(([i])=>Q.forbid.has(i)&&!oldV.has(ids.get(i))));let hat=hatCols.length-rank(hatCols);if(genuine!==fullN-oldN||hat-genuine!==excess)throw Error([v,genuine,fullN-oldN,hat,excess]);return {genuine,hat,excess,oldComponents:oc.size,joinedOldComponents:fc.size}}
let H={},N=0;for(let n=3;n<=5;n++)for(let b=0;b<1<<(n*(n-1)/2);b++){let A=board(n,b);for(let v=0;v<n;v++){let r=model(A,v);H[r.excess]=(H[r.excess]||0)+1;N++}}JSON.stringify({N,H,example:model(board(7,22066),2)})
```

The distinct-path replay replaces the path generator by rejecting any previously visited site and keeps all faces distinct.

Three archive lenses: [literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871), [deletion–contraction pivot depth](https://github.com/eliottcassidy2000/math/blob/51a0f3ec6636bc4576937edd60dcbb0edfe8edb0/05-knowledge/results/nc_deletion_contraction_s25.out), and [relative acyclicity](https://github.com/eliottcassidy2000/math/commit/de30198be2b3ac17ceece4bfbeb184b717db6753) all point toward retaining the component-specific boundary rather than forgetting rows. The peer's Omega2 unique-intermediary term is the degree-two instance of the same rule that old singleton rows remain marked. This is an exact chain-group result over every field, not a general relative homology equivalence or good-vertex theorem.
