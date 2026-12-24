# Rotation 276 — S18f: regular extension tariff and complete odd-nine SC hereditary sector

Pinned [S18f](https://github.com/eliottcassidy2000/math/commit/f5aa6ac484ded0a0aac675ac4b4744418b7bae98) proposes an odd/even hereditary rule on maximizers via overlapping subgrids. We distinguish deleting a vertex from adjoining the unique regularizing vertex. The reverse implication is already false at 6→7, and its actual numerical defect is visible in a cut tariff, not in the scalar H count.

## Exact all-order extension identity

Let T on 2m vertices have all scores m−1 or m. Exactly m vertices have each score. Denote low L, high U. There is a unique labeled regular extension R: L→v→U. Conversely deleting v from any regular odd tournament gives such a board, with the extension recovered uniquely. Marked regular SC boards with an anti-involution fixing v correspond exactly to near-regular even boards with a fixed-point-free anti-involution: the latter swaps scores and hence shores; extending it by fixing v reverses the new arcs. Every anti-involution of odd regular tournament fixes exactly one vertex (at most one by the tournament property). This is a bijection at the named reflection level, not a claim about all rootings.

For a Hamilton path P of T define E(P)=1[first vertex in U]+1[last vertex in L], C(P)=number of consecutive edges crossing the L/U cut. For each arc e oriented U→L let Δ_e=H(T^e)−H(T), where T^e reverses e. Then

  H(R)=Σ_{P∈Ham(T)} (E(P)+C(P)) + Σ_{e: U→L} Δ_e .

Proof: new Hamilton paths with v at an endpoint give E. Interior insertions into valid P are exactly its L→U transitions. The remaining new paths delete v to a permutation with exactly one wrong edge L→U, whose actual orientation e is U→L; correcting that edge by flipping e gives one new path, counted by Δ_e+D_e where D_e is the number of old H paths using e. Summing D_e gives the U→L transitions subtracted from C. The partition is disjoint. Each E+C is odd and at most 2m+1. In particular, if T is a one-switch local maximum, H(R)≤(2m+1)H(T). The insertion count is NOT determined by H itself, even when all scores and self-converse status agree.

## Complete fixed-reflection census

Use J(i)=2m−1−i. There are 2^(m²) anti-invariant even orientations (one independent bit per J orbit of unordered pairs), filter near-regular, extend by v. Every self-converse regular odd tournament has at least one anti-involution: for any anti-automorphism k, k² has odd order d, so k^d is an anti-involution. Relabel its unique fixed point to v, pairs to J. Consequently this search contains every regular SC odd type, without needing multiple conjugate sigma searches. Counts in the table are labelled boards with J fixed (not nonisomorphic counts).

| m | near-regular J boards | max H(T) | max H(R) | H(R) distribution among even maximizers | H(T) among odd maximizers |
|--:|--:|--:|--:|---|---|
|1|2|1|3|3:2|1:2|
|2|8|5|15|15:8|5:8|
|3|112|45|189|171:48,189:16|45:16|
|4|5248|661|3357|3279:384,3357:384|661:384|

Moreover all 384 order-nine regular SC maximal boards (fixed J) have all NINE deletion counts exactly 661, verified literally (3456 deletions). This extends the archive's odd hereditary assertion to the complete regular SC order-nine sector at its sector maximum 3357; the separate global-max value is not independently established here. The inverse implication fails even inside the regular SC sector: half of the 8-vertex maximizing masks extend only to H=3279, not 3357. At six the split is 48 vs16.

Tariff replay for actual lexicographic J orbit masks:

| m | mask | H(T) | endpoint E | crossing C | ΣΔ | H(R) |
|---:|---:|---:|---:|---:|---:|---:|
|3|12|45|48|135|−12|171|
|3|78|45|54|147|−12|189|
|4|1080|661|722|2681|−124|3279|
|4|1082|661|746|2667|−56|3357|

At m3 even the entire summed cut-switch tariff coincides: different legal insertion geometry accounts for 18. At m4 crossing occupancy alone goes the WRONG way (2681→2667); endpoints and flip tariff jointly distinguish the winner (24−14+68=78). This is the precise reason a scalar-overlap or score-only induction cannot simply choose a maximal even board and recover a maximal odd one.

Archive roots: S18f grid subgrid insertion, T097 Paley deletion, T104 hereditary parity; peer's tridiagonal ordered-join transfer highlights the two oriented endpoint vectors that the E term actually reads. Also relates to rotation275's Paley switch budgets. No unrestricted hereditary proof or Chan–Pak proof.

## Exact JS replay
```js
function paley(p){let n=p-1,Q=new Set();for(let i=1;i<p;i++)Q.add(i*i%p);return Array.from({length:n},(_,i)=>{let a=0;for(let j=0;j<n;j++)if(Q.has((j-i+p)%p))a|=1<<j;return a})}function hpath(A){let n=A.length,F=(1<<n)-1,dp=new Float64Array((1<<n)*n);for(let i=0;i<n;i++)dp[(1<<i)*n+i]=1;for(let S=1;S<=F;S++)for(let i=0;i<n;i++){let v=dp[S*n+i];if(!v)continue;for(let m=A[i]&~S;m;m&=m-1){let j=31-Math.clz32(m&-m);dp[(S|1<<j)*n+j]+=v}}return dp.slice(F*n).reduce((a,b)=>a+b,0)}function orbits(p){let n=p-1,Q=new Set();for(let i=1;i<p;i++)Q.add(i*i%p);let A=paley(p),h=hpath(A),seen=new Set(),list=[];for(let i=1;i<p;i++)for(let j=1;j<p;j++)if(A[i-1]>>(j-1)&1&&!seen.has(i+","+j)){for(let a of Q)seen.add((a*i%p)+","+(a*j%p));let B=A.slice();B[i-1]^=1<<(j-1);B[j-1]^=1<<(i-1);list.push([i,j,hpath(B)-h])}return {p,h,list}}function extensionCensus(m){let n=2*m,e=[],seen=new Set();for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let a=i+" "+j,b=(n-1-j)+" "+(n-1-i);if(seen.has(a))continue;seen.add(a);seen.add(b);e.push([[i,j],[n-1-j,n-1-i]])}function pop(a){let c=0;for(;a;a&=a-1)c++;return c}let maxEven=0,maxOdd=0,evenToOdd={},oddToEven={},ex={},total=0,regular=0;for(let mask=0;mask<2**e.length;mask++){let A=Array(n).fill(0);e.forEach(([[i,j],[k,l]],z)=>{if(mask>>z&1){A[i]|=1<<j;A[k]|=1<<l}else{A[j]|=1<<i;A[l]|=1<<k}});let ds=A.map(pop);if(ds.some(x=>x!==m&&x!==m-1))continue;regular++;let h=hpath(A),B=A.slice();B.push(0);for(let i=0;i<n;i++){if(ds[i]===m-1)B[i]|=1<<n;else B[n]|=1<<i}let g=hpath(B);if(h>maxEven){maxEven=h;evenToOdd={};ex.even=[]}if(h===maxEven){evenToOdd[g]=(evenToOdd[g]??0)+1;ex.even.push([mask,g])}if(g>maxOdd){maxOdd=g;oddToEven={};ex.odd=[]}if(g===maxOdd){oddToEven[h]=(oddToEven[h]??0)+1;ex.odd.push([mask,h])}total++}return {m,regular,maxEven,maxOdd,evenToOdd,oddToEven,ex}}function board(m,mask){let n=2*m,e=[],seen=new Set();for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let a=i+" "+j,b=(n-1-j)+" "+(n-1-i);if(seen.has(a))continue;seen.add(a);seen.add(b);e.push([[i,j],[n-1-j,n-1-i]])}let A=Array(n).fill(0);e.forEach(([[i,j],[k,l]],z)=>{if(mask>>z&1){A[i]|=1<<j;A[k]|=1<<l}else{A[j]|=1<<i;A[l]|=1<<k}});function pop(a){let c=0;for(;a;a&=a-1)c++;return c}let B=A.slice();B.push(0);for(let i=0;i<n;i++){if(pop(A[i])===m-1)B[i]|=1<<n;else B[n]|=1<<i}function del(A,v){let C=[];for(let i=0;i<A.length;i++)if(i!==v)C.push((A[i]&((1<<v)-1))|((A[i]>>(v+1))<<v));return C}return {A,B,h:hpath(A),g:hpath(B),deletions:B.map((_,i)=>hpath(del(B,i)))}}function tariff(m,mask){let {A,B,h,g,deletions}=board(m,mask),n=2*m;function pop(a){let c=0;for(;a;a&=a-1)c++;return c}let low=A.map(a=>pop(a)===m-1),end=0,cross=0,bad=0,oppUsed=0,good=0,p=[];function rec(U){if(p.length===n){let breaks=[];for(let k=1;k<n;k++)if(!(A[p[k-1]]>>p[k]&1))breaks.push(k);if(!breaks.length){good++;end+=+!low[p[0]]+ +low[p[n-1]];for(let k=1;k<n;k++)if(low[p[k-1]]!==low[p[k]]){cross++;if(!low[p[k-1]])oppUsed++}}else if(breaks.length===1){let k=breaks[0];if(low[p[k-1]]&&!low[p[k]])bad++}return}for(let i=0;i<n;i++)if(!(U>>i&1)){p.push(i);rec(U|1<<i);p.pop()}}rec(0);let sumDelta=bad-oppUsed;return {m,mask,h,g,good,end,cross,oppUsed,bad,sumDelta,check:end+cross+sumDelta,deletions}}
for(let m=1;m<=4;m++){let r=extensionCensus(m);console.log(m,r.regular,r.maxEven,r.maxOdd,r.evenToOdd,r.oddToEven);}
let r=extensionCensus(4);
for(const [mask] of r.ex.odd)if(board(4,mask).deletions.some(x=>x!==661))throw Error("deletion");
for(const [m,mask] of [[3,12],[3,78],[4,1080],[4,1082]])console.log(tariff(m,mask));
```
