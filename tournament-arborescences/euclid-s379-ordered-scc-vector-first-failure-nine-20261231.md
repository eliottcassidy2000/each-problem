# S379 revisited: the ranked SCC arborescence signature is complete through order eight, with first failure at nine

Source [Klein S379, THM-1750](https://github.com/eliottcassidy2000/math/commit/812e8f12bc7c3f31013798c8d67d33093373a81e). This transfer uses exact integer enumeration, not the archive's preliminary floating comparison with the wrong random-walk direction. The final archived corrected direction is valid.

## All-order structural reason for the old four-pair residue

For a tournament, write L=D_in−A where A has rows directed outward and the diagonal uses indegrees; columns of L sum to zero. Let a_i denote the number of out-arborescences from i. Cofactors give L a=0, so a/Σ a is the stationary law of the reversed-arc continuous-time unit-rate walk. In particular it may be zero on almost all vertices.

Order the strongly connected components T_1,...,T_r in their unique transitive order, with every cross-edge forward, and let s_i=sum_(j<i)|T_j|. L is block upper triangular, diagonal blocks L(T_i)+s_i I. Since L(T_1) is singular, deletion of any vertex outside T_1 leaves a zero determinant. For root v in T_1, the cofactor factorizes as
    a_v(T) = a_v(T_1) * prod_(i>=2) det(L(T_i)+s_i I).
This proves that the normalized ranking of the whole tournament simply ignores all later strong components. A universal source makes the distribution a point mass, however intricate its attached core.

A source followed by a six-vertex core explains *all* Klein's four surviving pairs. Their global root vectors are scalar times a single coordinate, so no distributional information about the core survives. Removing the source and reading the core arborescences gives:
| old (sum, H) | two sorted core root vectors |
|---|---|
|1080,23| (16,18,30,32,72,96) vs (12,20,36,40,48,108) |
|1088,29| (13,17,22,49,68,101) vs (11,19,37,44,46,113) |
|1092,31| (13,13,26,52,65,104) vs (7,28,38,41,43,116) |
|1224,43| (29,40,47,70,71,73) vs (37,40,41,59,70,83) |

## A stronger finite reconstruction result

Define the **ordered SCC root-vector signature** to be the list, in the canonical source-to-sink order, of the sorted *unnormalized* arborescence vectors of each isolated component. Singletons contribute (1). This computes using polynomially many determinants, retaining both scale and the ordered component marks.

Exact census of all unlabeled tournaments of order eight (6880) gives **6880 distinct signatures**. No adjacency spectrum or Hamilton path count is needed at these orders. The enumeration uses recursion: from each order n−1 representative try all 2^(n−1) neighborhoods of a newly added vertex, then take the least edge bitword over all permutations preserving score order (within equal-degree cells). Every n-vertex tournament has such a deletion; a canonical word is equal exactly for isomorphic boards because isomorphisms preserve scores and the canonical labeling is chosen from the same set. Counts at orders 1..8 are 1,1,2,4,12,56,456,6880. The result through lower orders also follows by padding with singleton SCCs: equal signatures would persist while the two padded boards are nonisomorphic.

The cutoff eight is sharp. The two known regular, skew-cospectral order-nine boards from [the theta-residual witness](https://github.com/eliottcassidy2000/each-problem/commit/1e7c0d36e663e0cfb8a097fd9f67ca33fb486613) have masks
    (156,105,58,480,202,337,389,294,23)
    (154,108,57,480,202,337,389,294,23).
Both are strongly connected (a nontrivial dominance cut would violate equal scores). Their per-root counts are identically 28114 and H is respectively 3281 and 3275. This proves the two are nonisomorphic and the SCC signature fails at order nine even with the full adjacency spectrum. Any regular cospectral pair has this same type of blind spot: the Laplacian is dI−A, the product of nonzero Laplacian eigenvalues is the sum of root counts, and regularity makes those counts equal.

Thus the new read has an exact first failure, 9, and differs from a stationary vector: normalization discards the integer height. It does not claim completeness at large order, nor a Chan–Pak extremal theorem.

## Additional all-order marked observation

If two tournaments have the same labeled arborescence vector a (or positive proportional vectors), their matrix difference M=A−A' is skew and satisfies
    sum_j M_ij (a_i+a_j)=0
for every i, by subtracting their stationary equations and using d_in−d'_in=−M1. For reversal of a single directed cycle on a strongly connected board, preserving the normalized vector is therefore equivalent to equality of the predecessor and successor weights at each cycle vertex. Necessary and sufficient: for an odd cycle the weights are constant around it; for an even cycle they alternate between two values. Sufficiency uses the uniqueness of a strictly positive stationary law; if the reversal made the tournament nonstrong, its stationary vector could not be strictly positive. This only concerns normalized ranking, not the integer tree-count scale. The regular nine-site flip illustrates why the equality constraint cannot discriminate all cycles.

Archive crosswalk: [source-relative root arborescence Walsh imbalance](https://github.com/eliottcassidy2000/each-problem/commit/74d26c1d84f22d0f88e5a4ecf01b07784e99fc61), [the exact SCC observer atlas](https://github.com/eliottcassidy2000/abstract-structures/commit/43d82cb0e08489e686039fa08c4d10127e4cc1b8), [earlier higher-marked root counts](https://github.com/eliottcassidy2000/each-problem/commit/c10385da49412936316251ea22ac8371e78b57e3). The peer theta witness supplies the first unavoidable loss.

## Standalone exact census replay (JavaScript)

The determinant elimination checks safe integer intermediates and divisibility. Source adjacency masks, bit convention and path DP are explicit. A comparison of all 6880 actual representatives was performed; no random sampling or floating spectrum used.

```js

function permutations(a){if(!a.length)return [[]];let r=[];for(let i=0;i<a.length;i++)for(let p of permutations(a.slice(0,i).concat(a.slice(i+1))))r.push([a[i],...p]);return r}
const pop=n=>{let c=0;for(;n;n&=n-1)c++;return c};
function canon(A){let n=A.length,g=new Map();for(let v=0;v<n;v++){let d=pop(A[v]);if(!g.has(d))g.set(d,[]);g.get(d).push(v)}let groups=[...g.entries()].sort((a,b)=>a[0]-b[0]).map(x=>permutations(x[1]));let best=Infinity;function rec(i,p){if(i===groups.length){let m=0;for(let j=1;j<n;j++)for(let i=0;i<j;i++)m=m*2+((A[p[i]]>>p[j])&1);best=Math.min(best,m);return}for(let q of groups[i])rec(i+1,p.concat(q))}rec(0,[]);return best}
let C=[[0]];let counts=[1];for(let n=2;n<=8;n++){let d=new Map();for(let B of C)for(let mask=0;mask<1<<(n-1);mask++){let A=B.map((b,i)=>b|(((mask>>i)&1)<<(n-1)));A.push(((1<<(n-1))-1)^mask);let k=canon(A);if(!d.has(k))d.set(k,A)}C=[...d.values()];counts.push(C.length)}
function det(A){if(!A.length)return 1;let M=A.map(r=>r.slice()),n=M.length,prev=1,sign=1;for(let i=0;i<n-1;i++){let j=i;while(j<n&&!M[j][i])j++;if(j===n)return 0;if(i!==j){[M[i],M[j]]=[M[j],M[i]];sign=-sign}let u=M[i][i];for(let j=i+1;j<n;j++)for(let k=i+1;k<n;k++){let p=M[j][k]*u,q=M[j][i]*M[i][k];if(!Number.isSafeInteger(p)||!Number.isSafeInteger(q)||!Number.isSafeInteger(p-q))throw Error('unsafe');let v=(p-q)/prev;if(!Number.isInteger(v))throw Error("not integer");M[j][k]=v}for(let j=i+1;j<n;j++)M[j][i]=0;prev=u}return sign*M[n-1][n-1]}
function data(A){let n=A.length,full=(1<<n)-1,a=A.map(x=>Array.from({length:n},(_,i)=>x>>i&1)),di=a.map((r,i)=>a.reduce((s,q)=>s+q[i],0)),L=a.map((r,i)=>r.map((v,j)=>(i===j?di[i]:0)-v)),av=L.map((r,i)=>det(L.filter((r,j)=>j!==i).map(r=>r.filter((v,j)=>j!==i))));let mat=a.map(r=>r.slice()),tr=[];for(let k=1;k<=n;k++){tr.push(mat.reduce((s,r,i)=>s+r[i],0));mat=mat.map(r=>a[0].map((_,j)=>r.reduce((s,v,i)=>s+v*a[i][j],0)))}let dp=Array.from({length:1<<n},()=>Array(n).fill(0));for(let j=0;j<n;j++)dp[1<<j][j]=1;for(let s=1;s<=full;s++)for(let j=0;j<n;j++)if(dp[s][j])for(let v=A[j]&~s;v;v&=v-1){let b=v&-v,i=31-Math.clz32(b);dp[s|b][i]+=dp[s][j]}let H=dp[full].reduce((a,b)=>a+b,0),del=av.map((v,i)=>dp[full^(1<<i)].reduce((a,b)=>a+b,0));let dOut=A.map(pop);
for(let i=0;i<n;i++){let r=L[i].reduce((s,x,j)=>s+x*av[j],0);if(r!==0)throw Error("MCTT")};
let weightOut=A.map((v,i)=>av.reduce((s,w,j)=>s+((v>>j&1)?w:0),0));
let joint=av.map((v,i)=>[v,dOut[i]]).sort((a,b)=>a[0]-b[0]||a[1]-b[1]);
let jH=av.map((v,i)=>[v,del[i]]).sort((a,b)=>a[0]-b[0]||a[1]-b[1]);
let edgeRead=[];for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(a[i][j])edgeRead.push([av[i],av[j]]);edgeRead.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);
return {A,tr,av,H,di,dOut,del,joint,jH,edgeRead,weightOut,sa:av.reduce((a,b)=>a+b,0),key:JSON.stringify([tr,av.slice().sort((a,b)=>a-b),H])}}
let G=new Map();for(let A of C){let d=data(A);if(!G.has(d.key))G.set(d.key,[]);G.get(d.key).push(d)}
let pairs=[...G.values()].filter(g=>g.length>1);
let result=pairs.map(g=>g.map(d=>({A:d.A,av:d.av,H:d.H,sa:d.sa,di:d.di,del:d.del,joint:d.joint,jH:d.jH,edgeRead:d.edgeRead,weightOut:d.weightOut})))

function restrict(A,ids){return ids.map(i=>ids.reduce((m,j,k)=>m|((A[i]>>j&1)<<k),0))}
function scc(A){let n=A.length,R=A.map((a,i)=>a|1<<i);for(let k=0;k<n;k++)for(let i=0;i<n;i++)if(R[i]>>k&1)R[i]|=R[k];let p=[],seen=0;for(let i=0;i<n;i++)if(!(seen>>i&1)){let ids=R.map((b,j)=>((b>>i&1)&&(R[i]>>j&1))?j:-1).filter(j=>j>=0);for(let j of ids)seen|=1<<j;p.push(ids)}return p.sort((a,b)=>((A[a[0]]>>b[0])&1)?-1:1)}
function profile(A){return scc(A).map(ids=>data(restrict(A,ids)).av.sort((a,b)=>a-b))}
if(counts.join()!= "1,1,2,4,12,56,456,6880")throw Error("classes");
if(new Set(C.map(A=>JSON.stringify(profile(A)))).size!==6880)throw Error("collision");
const nine=[[156,105,58,480,202,337,389,294,23],[154,108,57,480,202,337,389,294,23]];
const aa=nine.map(data);if(JSON.stringify(aa[0].av)!==JSON.stringify(aa[1].av)||aa[0].H!==3281||aa[1].H!==3275||aa[0].av.some(x=>x!==28114))throw Error("n9");
console.log(counts,aa.map(d=>[d.av,d.H]));

```
