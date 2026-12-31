# Transfer 842 — universal first Newton equality and exact radius-two real-root failures

Source [opus S18](https://github.com/eliottcassidy2000/math/commit/a02268bf7df0254ad3c54342fe1f11656c09b33d), actual THM-025, OPEN-Q-015 corrections and real-root failure notes read. The explicit order-nine counterexample is genuine, but the claimed first Newton bound is unnecessarily limited and the numerical rarity, log-concavity and marked triangle claims need correction. We give an all-order equality theorem and an exact two-flip census around the actual archived board.

## 1. First normalized Newton inequality in EVERY degree

For a tournament T let I=1+a_1 x+...+a_d x^d be the full named odd-cycle packing polynomial, d≥2 its actual packing number. The graph G on directed odd cycles with edges for disjointness has clique number d and a_1 vertices, with a_2 edges. Turán's theorem for K_(d+1)-free graphs gives
```
a_2 ≤ (d−1)/(2d) a_1².
```
Equivalently a_1²≥(2d/(d−1))a_2, EXACTLY the degree-normalized first Newton inequality (divide coefficients by binomial(d,j)). Unlike the source's triangle-free argument at 9..11, this works in arbitrary degree; the graph can contain triangles. It also holds for arbitrary independence polynomials, by passing to the complement.

**Equality theorem for tournament full odd-cycle packs:** equality in that inequality holds iff T has exactly d nonsingleton strong components, each has packing number one, and all have the same total odd-cycle count c≥1. Then I=(1+cx)^d.

Indeed equality in Turán gives a complete balanced d-partite disjointness graph. Every nonsingleton strong tournament has an odd directed cycle of size n or n−1 by the elementary cycle-insertion argument in transfer839, hence that cycle intersects every other odd cycle in its own SCC. In the complete multipartite graph, every cycle of that SCC must lie in the same part as this near-spanning cycle, as those are nonneighbors. Cycles in different SCCs are all adjacent, so no two such SCCs can lie in the same part. Each part is therefore exactly the cycle bank of one cyclic SCC. Balance forces equal c, and the converse follows by independent ordered-component product. This extends the quadratic double-root classification to equality of the first Newton inequality at ALL degrees.

Moreover for a strong tournament of packing number d≥2, let L be the number of its spanning odd cycles if order is odd, or (n−1)-cycles if order even. All L are isolated disjointness vertices; removing them and applying Turán gives the quantitative strict gap
```
a_1² − (2d/(d−1)) a_2 ≥ 2 a_1 L − L² > 0.
```
No assertion of higher Newton inequalities or real-rootedness follows.

## 2. Exact archived counterexample audit

Rebuilt the given nine adjacency rows, verified tournament condition and counted literal cycles by minimum-root subset DP and disjoint packs by marked vertex recurrence, not one cycle per support. Exactly c3,c5,c7,c9=(12,40,36,6); I=(1,94,10,1), triangle-only I3=(1,12,6,1), H=237. Correct ordinary log-concavity actually HOLDS: 10²≥94. The normalized degree-three Newton test is 10²≥3*94, which fails. I3 satisfies both normalized tests (36=3*12*1 at the second), yet its discriminant is −1323. Thus Newton inequalities alone cannot prove real roots even for a tournament triangle bank. The archived assertion that 11/12 triangles share vertex3 is impossible with one disjoint triple, and the actual count is 10/12: per-vertex triangle incidence is (3,3,5,10,3,6,3,1,2). This is an independent audit, not merely repeating the polynomial.

## 3. Exact radius-two failure census and global lower bound

Flip each subset of at most two of the 36 physical edges of that founder. Evaluate cubic discriminants exactly using 18abc−4a³c+a²b²−4b³−27c² for 1+ax+bx²+cx³ (and true degree-two discriminant if c=0). Independent directed-cycle and Hamilton counts verify OCF. Results:

| physical flip distance | boards | full I fails | triangle-only I3 fails | both fail | full ordinary log-concavity failures |
|---:|---:|---:|---:|---:|---:|
|0|1|1|1|1|0|
|1|36|9|3|3|0|
|2|630|27|6|6|0|

The archived 3/36 neighbor count is correct only for triangle-only I3; the full count is 9. Canonical score-sorted adjacency words (36 bits exactly representable as integers) deduplicate the failing boards, minimizing across every permutation within equal-score blocks. Count minimal-word multiplicities to obtain each exact automorphism order. There are **11 distinct full-failure ordinary classes, including four triangle-only failure classes**. Their complete labeled orbit sizes give an unconditional LOWER bound on failure probability under the uniform order-nine tournament:
```
full: 2,701,440 / 2^36 > 0.000039
tri-only: 403,200 / 2^36 > 0.0000058.
```
Thus the archived tentative <1/100000 for full-I failure is ruled out. These are lower bounds, NOT exhaustive global order-nine counts. Every row in this radius-two bank that fails I3 also fails I, but no unrestricted implication is asserted. Exact distinct polynomial pairs and representative edge flips emitted in replay.

## Replay
```js
function inventory(A){let n=A.length,N=1<<n,C=new Float64Array(N),pop=new Uint8Array(N),H=new Float64Array(N*n);for(let s=1;s<N;s++)pop[s]=pop[s>>1]+(s&1);for(let i=0;i<n;i++)H[(1<<i)*n+i]=1;for(let s=1;s<N;s++)for(let i=0;i<n;i++)if(s>>i&1)for(let j=0;j<n;j++)if(!(s>>j&1)&&A[i][j])H[(s|1<<j)*n+j]+=H[s*n+i];for(let r=0;r<n;r++){let P=new Float64Array(N*n);P[(1<<r)*n+r]=1;for(let s=1<<r;s<N;s+=1<<r)if(s>>r&1)for(let i=r;i<n;i++)if(s>>i&1){let w=P[s*n+i];if(pop[s]>=3&&pop[s]%2&&A[i][r])C[s]+=w;for(let j=r+1;j<n;j++)if(!(s>>j&1)&&A[i][j])P[(s|1<<j)*n+j]+=w}}function packs(K){let F=Array.from({length:1+Math.floor(n/3)},()=>new Float64Array(N));F[0][0]=1;for(let s=1;s<N;s++){let l=s&-s;for(let j=0;j<F.length;j++)F[j][s]=F[j][s^l];for(let t=s;t;t=(t-1)&s)if((t&l)&&K[t])for(let j=1;j<F.length;j++)F[j][s]+=K[t]*F[j-1][s^t]}return F.map(v=>v[N-1])}let lens={},ti=Array(n).fill(0),tri=[];for(let s=1;s<N;s++)if(C[s]){lens[pop[s]]=(lens[pop[s]]||0)+C[s];if(pop[s]===3){tri.push(s);for(let i=0;i<n;i++)if(s>>i&1)ti[i]++}}let P=packs(C),Q=packs(C.map((x,s)=>pop[s]===3?x:0)),dis=tri.map(s=>tri.filter(t=>!(s&t)).length);return {lens,P,Q,ti,tri,dis,H:H.slice((N-1)*n).reduce((a,b)=>a+b,0)}}let O=[[1,3,6,7],[3],[0,1,4,5,6,7],[2,5,7],[0,1,3,7],[0,1,4,6,7,8],[1,3,4,7],[1],[0,1,2,3,4,6,7]],A=O.map(r=>Array.from({length:9},(_,i)=>+r.includes(i)));for(let i=0;i<9;i++)for(let j=i+1;j<9;j++)if(A[i][j]+A[j][i]!==1)throw Error('tournament');function disc(p){let [_,a,b,c]=p;if(!c)return b?a*a-4*b:0;return 18*a*b*c-4*a*a*a*c+a*a*b*b-4*b*b*b-27*c*c}
let E=[];for(let i=0;i<9;i++)for(let j=i+1;j<9;j++)E.push([i,j]);let flip=(i)=>{let [u,v]=E[i];A[u][v]^=1;A[v][u]^=1};
let out=[];for(let d=0;d<=2;d++){let cnt=0,full=0,tri=0,both=0,lc=0,newton1=0,pats=new Map();function rec(i,S){if(S.length===d){let R=inventory(A),f=disc(R.P)<0,t=disc(R.Q)<0;cnt++;full+=+f;tri+=+t;both+=+(f&&t);if(R.P[3]&&R.P[2]**2<R.P[1]*R.P[3])lc++;if(f||t){let k=R.P.join(',')+' / '+R.Q.join(',');pats.set(k,(pats.get(k)||0)+1)}return}for(let j=i;j<E.length;j++){flip(j);rec(j+1,[...S,j]);flip(j)}}rec(0,[]);out.push({d,cnt,full,tri,both,lc,pats:[...pats]})}console.log(out);
```
```js
function inventory(A){let n=A.length,N=1<<n,C=new Float64Array(N),pop=new Uint8Array(N),H=new Float64Array(N*n);for(let s=1;s<N;s++)pop[s]=pop[s>>1]+(s&1);for(let i=0;i<n;i++)H[(1<<i)*n+i]=1;for(let s=1;s<N;s++)for(let i=0;i<n;i++)if(s>>i&1)for(let j=0;j<n;j++)if(!(s>>j&1)&&A[i][j])H[(s|1<<j)*n+j]+=H[s*n+i];for(let r=0;r<n;r++){let P=new Float64Array(N*n);P[(1<<r)*n+r]=1;for(let s=1<<r;s<N;s+=1<<r)if(s>>r&1)for(let i=r;i<n;i++)if(s>>i&1){let w=P[s*n+i];if(pop[s]>=3&&pop[s]%2&&A[i][r])C[s]+=w;for(let j=r+1;j<n;j++)if(!(s>>j&1)&&A[i][j])P[(s|1<<j)*n+j]+=w}}function packs(K){let F=Array.from({length:1+Math.floor(n/3)},()=>new Float64Array(N));F[0][0]=1;for(let s=1;s<N;s++){let l=s&-s;for(let j=0;j<F.length;j++)F[j][s]=F[j][s^l];for(let t=s;t;t=(t-1)&s)if((t&l)&&K[t])for(let j=1;j<F.length;j++)F[j][s]+=K[t]*F[j-1][s^t]}return F.map(v=>v[N-1])}let lens={},ti=Array(n).fill(0),tri=[];for(let s=1;s<N;s++)if(C[s]){lens[pop[s]]=(lens[pop[s]]||0)+C[s];if(pop[s]===3){tri.push(s);for(let i=0;i<n;i++)if(s>>i&1)ti[i]++}}let P=packs(C),Q=packs(C.map((x,s)=>pop[s]===3?x:0)),dis=tri.map(s=>tri.filter(t=>!(s&t)).length);return {lens,P,Q,ti,tri,dis,H:H.slice((N-1)*n).reduce((a,b)=>a+b,0)}}let O=[[1,3,6,7],[3],[0,1,4,5,6,7],[2,5,7],[0,1,3,7],[0,1,4,6,7,8],[1,3,4,7],[1],[0,1,2,3,4,6,7]],A=O.map(r=>Array.from({length:9},(_,i)=>+r.includes(i)));for(let i=0;i<9;i++)for(let j=i+1;j<9;j++)if(A[i][j]+A[j][i]!==1)throw Error('tournament');function disc(p){let [_,a,b,c]=p;if(!c)return b?a*a-4*b:0;return 18*a*b*c-4*a*a*a*c+a*a*b*b-4*b*b*b-27*c*c}
let E=[];for(let i=0;i<9;i++)for(let j=i+1;j<9;j++)E.push([i,j]);let flip=(i)=>{let [u,v]=E[i];A[u][v]^=1;A[v][u]^=1};
function canon(){let n=9,d=A.map(r=>r.reduce((a,b)=>a+b,0)),ds=d.slice().sort((a,b)=>a-b),p=[],best=Infinity,base=null,aut=0;function rec(s){let i=p.length;if(i===n){let z=0;for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)z=2*z+A[p[a]][p[b]];if(z<best){best=z;base=p.slice();aut=1}else if(z===best)aut++;return}for(let j=0;j<n;j++)if(!(s>>j&1)&&d[j]===ds[i]){p.push(j);rec(s|1<<j);p.pop()}}rec(0);return {best,aut}}
let classes=new Map();for(let d=0;d<=2;d++){function rec(i,S){if(S.length===d){let R=inventory(A),f=disc(R.P)<0,t=disc(R.Q)<0;if(f||t){let k=canon();if(!classes.has(k.best))classes.set(k.best,{...k,f,t,P:R.P,Q:R.Q,flips:S.map(j=>E[j])})}return}for(let j=i;j<E.length;j++){flip(j);rec(j+1,[...S,j]);flip(j)}}rec(0,[])}let rows=[...classes.values()];console.log({classes:rows.length,full:rows.filter(r=>r.f).length,tri:rows.filter(r=>r.t).length,fullLabeled:rows.filter(r=>r.f).reduce((a,r)=>a+362880/r.aut,0),triLabeled:rows.filter(r=>r.t).reduce((a,r)=>a+362880/r.aut,0),rows});
```

Three archive lenses: [component sum versus product](https://github.com/eliottcassidy2000/math/blob/91f1d3b30c79c6130dc722769592a8ee3c64ef7c/01-canon/theorems/THM-1860-c3-le-H-reduced-to-strongly-connected.md), [support overlap](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0), [degree-sensitive detection](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033). Cauchy's [higher Kneser run cost](https://github.com/eliottcassidy2000/each-problem/commit/a3e261ebcf06c74b30d47e791a5f06eb1b1ffb5a) likewise distinguishes a pair statistic from actual independent configurations; the first Newton test knows only the complement edge count and cannot register the third-order obstruction. No global log-concavity, real-rootedness or Chan–Pak proof.