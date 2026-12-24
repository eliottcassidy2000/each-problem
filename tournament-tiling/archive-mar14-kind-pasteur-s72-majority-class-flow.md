# Majority dynamics: exact first-entry times and the smallest mixed recurrence

The [S72 pinned pointer](https://github.com/eliottcassidy2000/math/commit/aa9a560240c40588eb689326baea12a522bc3368) is a publication flag, not a separate mathematical source. This continuation uses the neighboring [S71 dynamics card](https://github.com/eliottcassidy2000/math/commit/c5307d7b8b54869caf34a73bc7d4f207d97169e4) and its local score rule. Enumerate the directed edge choices, compute the update on the full orientation cube, then measure the first time x_t=x_(t+2). Recurrent mixed means an inverted cross-class arc of score gap one survives.

| order | maximum entry time | eventually fixed | eventually oscillating | eventually mixed |
|--:|--:|--:|--:|--:|
|3|0|6|2|0|
|4|1|48|16|0|
|5|1|600|424|120|
|6|3|23760|9008|3360|
|7|4|1355760|741392|158480|

A recurrent mixed example at order five is mask 12, partner 138 (i<j lexicographic edge order, 1 means i→j). It has three tied vertices forming a directed triangle, and a cross-class unit inversion persists. It is therefore not simply an ordered join of regular tournaments, although the update itself only reverses the tied triangle.

A finite classifier for class templates retains much less than the orientation board. Let the prescribed score blocks in ascending order have odd sizes m_i and scores d_i. Put b_i=Σ_(j<i)m_j+(m_i−1)/2. If k_i is the count of inversions between consecutive blocks i and i+1, the sum of external score corrections in class i is k_i−k_(i−1); hence k_i=Σ_(j≤i)m_j(d_j−b_j). Necessarily k_i=0 at nonunit gaps and at the final boundary, and 0≤k_i≤m_i m_(i+1). These are also sufficient: within each class use a regular board; across each consecutive pair place the requisite inversions so that each vertex realizes the same net correction. This last condition follows by integral flow on the layered complete bipartite graph: send k_i units from block i to i+1 and prescribe outflow minus inflow d_i−b_i at each vertex. Uniform fractional value k_i/(m_i m_(i+1)) on each layer realizes the balances and lies in [0,1]. The incidence matrix is totally unimodular, so a 0–1 flow exists. Thus the scalar prefix budgets fully decide feasibility, although realizing a named board requires the marked flow. This supplies an exact gluing criterion rather than guessing from the degree sequence.

Roots S71 score dynamics, S67j peak census, S60 score energy. Gauss S194 likewise distinguishes the count from an actual marked realization.

```js
function maj(n){
const pairs=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)pairs.push([i,j]); const N=1<<pairs.length,adj=new Uint8Array(n),f=new Int32Array(N),inv=new Uint8Array(N),out={};let example=null;
for(let x=0;x<N;x++){adj.fill(0);pairs.forEach(([i,j],b)=>adj[x>>b&1?i:j]++);let y=x;
 pairs.forEach(([i,j],b)=>{const s=(x>>b&1)*2-1,d=adj[i]-adj[j];if(d===0||s*d<=-2)y^=1<<b;if(s*d===-1)inv[x]=1;});f[x]=y;
}
for(let x=0;x<N;x++) {let t=0,y=x;while(f[f[y]]!==y){y=f[y];t++;}
const key=[t,f[y]!==y?2:1,inv[y]].join();out[key]=(out[key]??0)+1;if(inv[y]&&!example)example=[y,f[y]];}
return {n,out,example}
}
for(const n of [3,4,5,6,7])console.log(maj(n));
```
