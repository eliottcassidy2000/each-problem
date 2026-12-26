# Exact noisy Petersen pentagon erasure tariff

Extension of [Littlewood's sharp noisy Cayley comparison tariff](https://github.com/eliottcassidy2000/each-problem/commit/f43491e2466722582687a419661889be0f02a89e). Quantitative finite compatibility result, not a proof about Collatz convergence or Moore-57.

Let E(a) be the smallest maximum error of a real antisymmetric edge log-ratio after fitting a vertex potential. For Petersen, Littlewood's formula gives E(a)=max_C |z_C a|/|C| over the 57 simple unoriented cycles. Retain any subset S of the twelve pentagon checks, requiring |z_P a|<=delta only for P in S. For positive delta the least constant K(S) with E(a)<=K(S) delta is

    K(S) = max_C (1/|C|) min { sum_P |lambda_P| : z_C = sum_(P in S) lambda_P z_P }.

The minimum over an empty feasible set is infinity. All cycle vectors can be expressed in the six integral chord coordinates of a spanning tree; no cycle is lost. This expression follows by finite linear programming duality on the chord potentials, or by the supporting hyperplane description of the absolute convex hull of the check vectors. If the checks fail to span, an unconstrained nonzero chord functional yields infinite K. Otherwise split every coefficient into positive and negative parts; an optimal basic feasible solution has independent signed columns, at most six. Extend its support to a basis using retained checks, adding zero coefficients. Therefore the minimum is exactly the minimum over the six-element independent bases contained in S. The finite calculation below uses integer determinants and adjugates, with every reconstructed vector verified. The only absolute nonzero basis determinants are 1 and 2. All possible cycle lengths are 5,6,8,9, so multiplying K by 720 makes every candidate integer. No floating-point optimization or numerical tolerance is used. Integer division is exact and all intermediates are small.

## Complete census

| erased pentagons | K=1/3 | K=3/5 | K=2/3 | K=1 | K=7/5 | unbounded |
|---|---:|---:|---:|---:|---:|---:|
|0|1|0|0|0|0|0|
|1|0|12|0|0|0|0|
|2|0|66|0|0|0|0|
|3|0|160|60|0|0|0|
|4|0|120|300|60|0|15|
|5|0|12|300|360|0|120|
|6|0|2|30|390|72|430|

Seven or more erasures give fewer than six checks and are all unbounded. The twelve pentagons yield 494 independent six-check bases. Every subset of checks has been included (4096). In particular:

* Any single or double erasure costs exactly 3delta/5, not delta/3.
* For three erasures, the tariff is 2delta/3 **if and only if** the three erased pentagons contain a common edge. Otherwise it is 3delta/5. This accounts for the 60 bad triples: four pentagons contain each of the fifteen edges and each such three-subset is unique.
* The only four-erasure sets causing infinite tariff are the fifteen banks of all four pentagons through one edge. A log-ratio supported just on that edge is a direct unbounded witness.

These last incidence identifications are verified by all 715 named erasure subsets of size three or four, not an inference from orbit counts. At e=6 some full-rank banks reach 7/5: rank preservation does not control conditioning.

Three separate archived perspectives: [one-erasure Hadwiger phase cycle splice](https://github.com/eliottcassidy2000/math/blob/0a3170ab63ce5de27a8acdd1ab2b6ef81de4e953/05-knowledge/results/lagrange_hadwiger_one_erasure_all_rank_cycle_splice_20261211.md) tests resilience to a missing read; [rank-four precommitted erasure obstruction](https://github.com/eliottcassidy2000/math/blob/0a3170ab63ce5de27a8acdd1ab2b6ef81de4e953/research/littlewood-witt-rank-four-three-erasure-impossible-any-bank.md) distinguishes rank from bank size; [52 equivariant Gaussian cycle flows](https://github.com/eliottcassidy2000/math/blob/0a3170ab63ce5de27a8acdd1ab2b6ef81de4e953/research/tournament-five-gaussian-cycle-basis.md) retains change-of-basis rather than just dimensions. Here we keep exact absolute coefficients to determine noise amplification.

## Independent replay (JavaScript, integer operations)

```js
function det(A){let n=A.length;if(n===0)return 1;A=A.map(r=>r.slice());let s=1,p=1;for(let k=0;k<n-1;k++){let i=k;while(i<n&&!A[i][k])i++;if(i===n)return 0;if(i!==k){[A[i],A[k]]=[A[k],A[i]];s=-s;}let q=A[k][k];for(let i=k+1;i<n;i++)for(let j=k+1;j<n;j++){let t=A[i][j]*q-A[i][k]*A[k][j];if(t%p)throw Error("division");A[i][j]=t/p;}p=q;for(let i=k+1;i<n;i++)A[i][k]=0;}return s*A[n-1][n-1]}
function census(){let e=[];for(let i=0;i<5;i++)e.push([i,(i+1)%5],[i,i+5],[i+5,(i+2)%5+5]);e=e.map(([u,v])=>u<v?[u,v]:[v,u]).sort((a,b)=>a[0]-b[0]||a[1]-b[1]);let adj=Array.from({length:10},()=>[]),idx=new Map;for(let i=0;i<e.length;i++){let [u,v]=e[i];adj[u].push(v);adj[v].push(u);idx.set(u+":"+v,i)}let d=Array.from({length:10},(_,i)=>i);function root(i){while(i!==d[i])i=d[i];return i}let chords=[];for(let i=0;i<e.length;i++){let [u,v]=e[i],r=root(u),s=root(v);if(r===s)chords.push(i);else d[r]=s}let cyc=[];function dfs(row){let a=row[0],v=row.at(-1);for(let w of adj[v]){if(w===a&&row.length>=3&&row[1]<v){let z=Array(15).fill(0);for(let i=0;i<row.length;i++){let u=row[i],v=row[(i+1)%row.length];z[idx.get(Math.min(u,v)+":"+Math.max(u,v))]=u<v?1:-1}cyc.push({row:row.slice(),z:chords.map(i=>z[i])})}else if(w>a&&!row.includes(w))dfs([...row,w])}}for(let i=0;i<10;i++)dfs([i]);let pen=cyc.filter(x=>x.row.length===5),P=pen.length,all=(1<<P)-1,dp=Array.from({length:all+1},()=>new Float64Array(cyc.length).fill(Infinity));let dens=new Set(),nb=0;function pop(m){let n=0;while(m){m&=m-1;n++}return n}for(let mask=0;mask<=all;mask++){if(pop(mask)!==6)continue;let cs=pen.filter((_,i)=>mask>>i&1).map(x=>x.z),A=Array.from({length:6},(_,i)=>cs.map(r=>r[i])),dd=det(A);if(!dd)continue;nb++;dens.add(Math.abs(dd));let adj=Array.from({length:6},(_,i)=>Array.from({length:6},(_,j)=>((i+j)%2?-1:1)*det(A.filter((_,k)=>k!==j).map(r=>r.filter((_,k)=>k!==i)))));for(let t=0;t<cyc.length;t++){let z=cyc[t].z,v=adj.map(r=>r.reduce((s,x,j)=>s+x*z[j],0));for(let i=0;i<6;i++)if(A[i].reduce((s,x,j)=>s+x*v[j],0)!==dd*z[i])throw Error("adj");let num=v.reduce((s,x)=>s+Math.abs(x),0)*720,den=Math.abs(dd)*cyc[t].row.length;if(num%den)throw Error('scaled fraction');dp[mask][t]=num/den}}for(let mask=0;mask<=all;mask++)for(let i=0;i<P;i++)if(mask>>i&1){let b=dp[mask^(1<<i)],a=dp[mask];for(let j=0;j<a.length;j++)if(b[j]<a[j])a[j]=b[j]}let edgeBanks=e.map(([u,v])=>pen.reduce((m,x,i)=>m|(x.row.some((a,j)=>{let b=x.row[(j+1)%5];return Math.min(a,b)===u&&Math.max(a,b)===v})?1<<i:0),0));let edgeChecks=0;for(let m=0;m<=all;m++){let gone=all^m,k=pop(gone),tar=Math.max(...dp[m]);if(k===3){if((tar===480)!==edgeBanks.some(b=>(b&gone)===gone))throw Error('three');edgeChecks++;}if(k===4){if((tar===Infinity)!==edgeBanks.includes(gone))throw Error('four');edgeChecks++;}}let stats=[];for(let erased=0;erased<=P;erased++){let h={},examples={};for(let m=0;m<=all;m++)if(pop(m)===P-erased){let a=dp[m],v=Math.max(...a),key=String(v);h[key]=(h[key]||0)+1;if(!(key in examples))examples[key]={removed:pen.filter((_,i)=>!(m>>i&1)).map(x=>x.row),cycle:cyc[a.indexOf(v)].row};}stats.push({erased,h,examples})}return {edges:e,chords,P,edgeChecks,edgeBanks,cycles:cyc.length,bases:nb,dens:[...dens],stats}}
console.log(JSON.stringify(census()));
```

Further step: compare Petersen's rank-six absolute-convex hull to the degree-seven Hoffman–Singleton pentagon bank through its local induced modules; a global Moore-57 conclusion would require a separate structural theorem.
