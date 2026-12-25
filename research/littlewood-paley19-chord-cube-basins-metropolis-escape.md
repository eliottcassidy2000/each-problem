# Exact chord-cube basins and Paley19 Metropolis escape constant

Littlewood archive pass 468/5413, index204. [Opus S62c](https://github.com/eliottcassidy2000/math/commit/011e523545c481360f9a882b6993086b2528d21c) proposes testing greedy convergence to the interval and distinguishes spectral from geometric measures. Here the full finite local landscape is made into exact dynamical results. The [previous 512-mask cube](https://github.com/eliottcassidy2000/each-problem/commit/2c150445807a6915c83e21adbdcd979667c2acde) gives exact integer H values and a single optimal escape barrier; the present result computes all depths and the *prefactor* of stochastic escape, not just the barrier height.

## 1. Strict ascent is not a universal optimization algorithm

A state is a chord sign mask. Adjacency means reversing an entire cyclic chord slot, not one tournament arc. Two policies: uniformly choose an improving neighbor, or uniformly choose from the neighbors achieving the largest strictly higher H; if none, stop. No plateau moves.

For a maximum value h, define p_h(x)=1 at a terminal maximum of value h, 0 at other terminals, and on any nonterminal average p_h over the eligible next states. Reverse height order gives exact rational absorption probabilities, since every move strictly increases H. Average over the uniform 2^m masks. Complete results:

| modulus | weak local maxima (height: number) | probability of reaching the global maximum under uniform improving moves | under steepest |
|---:|---|---:|---:|
| 7 | 189:2 | 1 | 1 |
| 11 | 95095:2; 93467:10 | 17/72 | 3/8 |
| 13 | 3711175:12 | 1 | 1 |
| 19 | 1184212824763:18; 1172695746915:2; 1169262412601:18; 1167653827609:18 | 1185371/1548288 | 219/256 |

At 19, the full absorption law is:

| terminal orbit height | uniform improving | steepest |
|---:|---:|---:|
|1184212824763|1185371/1548288|219/256|
|1172695746915|1/128|5/128|
|1169262412601|18907/138240|9/128|
|1167653827609|77257/860160|9/256|

The spectrum of attraction basins distinguishes the two algorithms even in the same invariant cube. Thus the observed greedy success at p13 does not extend to p19.

## 2. All escape depths

Let G be the global maximum set, and define
```
phi(x) = max over paths from x to G of min H along path,
depth(x)=H(x)-phi(x).
```
Basic max-min Dijkstra (initialize all G vertices at Hmax, visit the greatest provisional bottleneck and propagate min(current,H(neighbor))) is exact by the usual first-unvisited-vertex argument. It reads every superlevel component without assuming a convex energy landscape.

For order19, in QR gauge, the exact maximum strata and depth are:

| height | number | phi | depth |
|---:|---:|---:|---:|
|1184212824763|18|1184212824763|0|
|1172695746915|2|1163848601583|8847145332|
|1169262412601|18|1167404174753|1858237848|
|1167653827609|18|1167612276395|41551214|

Across all 510 non-Paley masks the maximum depth is 1858237848. At threshold h*=1163848601583, the strict superlevel set H>h* has exactly three components, sizes 1,438,1. The singleton components are Paley mask 0 and converse 511; all 18 global maxima lie in the 438-site component. There are exactly 18 masks at equality H=h*: the nine one-slot neighbors of each singleton. Every such critical mask has one Paley neighbor and eight higher neighbors in the 438 component. All counts follow from the complete cube and are checked below.

## 3. Exact low-temperature escape theorem

Specify discrete-time Metropolis: choose one of the nine slots uniformly and accept the flip x→y with probability min(1,exp(beta(H(y)-H(x)))). Rejected flips hold the state. Let tau be the first hitting time of the global maximum set G starting from Paley mask 0, and B=8847145332. Then
```
E_0 tau ~ (9/8) exp(beta B),
tau / exp(beta B) => exponential(rate 8/9),    as beta→infinity.
```
The constant is NOT an assumption of independent paths through the cube.

Proof: use unnormalized reversible measure pi(x)=exp(beta H(x)) and conductance c_xy=exp(beta min(Hx,Hy))/9. Let h(x)=Pr_x(hit Paley 0 before G), with h(0)=1,h(G)=0. Let cap=Σ_y c_0y(1-h(y)); cap<=exp(beta h*). Each current along any edge has absolute value <=cap by taking a potential level cut between its endpoints (the net flux equals cap, every crossing flux points down). Along a path from a vertex y to G of bottleneck phi(y) this bounds h(y)<=9*512 exp(beta(h*−phi(y))). On the 438-site component strict above h*, all these potentials tend to zero. The other Paley potential tends to zero too: each of its nine critical neighbors has equal conductances to that singleton and its eight higher neighbors, hence potential (h(511)+o(1))/9; h(511) equals their mean. At each critical neighbor of the starting Paley, potential tends to 1/9. Thus cap~(8/9)exp(beta h*).

Write t(x)=E_x tau. The grounded conductance Laplacian obeys L t=pi on the complement of G; h is harmonic off 0 and G. Symmetry yields Σ_x h(x)pi(x)=t(0) cap. For all ordinary vertices the path bound above gives h(x)pi(x)<=9*512 exp(beta[h*+depth(x)]), exponentially smaller than exp(beta H(0)), because their maximum depth is strictly below B. The converse contribution is o(exp(beta H(0))) by its potential limit. The starting vertex contributes exp(beta H(0)), which proves the mean.

The hold time at 0 until an accepted flip is geometric with parameter exp(−beta B); conditional exit vertex is uniform among the nine. Its excursion succeeds in hitting G before returning with probability p_beta→8/9, by the critical-neighbor potential. Renewal gives E_0 tau = (E hold + E excursion)/p_beta, so the already-proved sharp mean makes E excursion=o(exp(beta B)). Repeated visits to 0 restart the independent attempt law; the holds are independent of the success/failure mark. Ignoring excursion lengths, the sum of geometrically many geometric holds is geometric of parameter p_beta exp(−beta B). The omitted excursion times have expected total o(exp(beta B)), hence vanish after scaling. This proves the asserted exponential limit.

This is a low-temperature law on one specified finite chord cube, not a theorem about random arc flips on all tournaments, intrinsic Collatz time or a universal mixing estimate.

## Replay

The small modulus full checks:
```js
function H(p,mask){let m=(p-1)/2,k=p-1,N=1<<k,S=new Set();for(let i=1;i<=m;i++)S.add(mask>>(i-1)&1?p-i:i);let adj=new Int32Array(p);for(let i=0;i<p;i++)for(let j=1;j<p;j++)if(S.has((j-i+p)%p))adj[i]|=1<<(j-1);let dp=new Float64Array(N*k);for(let b=adj[0];b;b&=b-1){let i=31-Math.clz32(b&-b);dp[(1<<i)*k+i]=1;}for(let M=1;M<N;M++){let R=(N-1)^M;for(let a=M;a;a&=a-1){let i=31-Math.clz32(a&-a),v=dp[M*k+i];if(!v)continue;for(let b=R&adj[i+1];b;b&=b-1){let j=31-Math.clz32(b&-b);dp[(M|1<<j)*k+j]+=v}}}let h=0;for(let i=0;i<k;i++)h+=dp[(N-1)*k+i];return BigInt(h)*BigInt(p)}
function calc(v){let N=v.length,m=Math.log2(N),order=[...v.keys()].sort((a,b)=>v[a]>v[b]?-1:v[a]<v[b]?1:a-b),maxima=order.filter(x=>Array.from({length:m},(_,j)=>v[x^(1<<j)]).every(a=>a<=v[x]));let types=[...new Set(maxima.map(a=>String(v[a])))];
function gcd(a,b){return b?gcd(b,a%b):a}function add(a,b){let n=a[0]*b[1]+b[0]*a[1],d=a[1]*b[1],g=gcd(n,d);return[n/g,d/g]}
function basin(steep){let P=Array(N);for(let x of order){let nb=Array.from({length:m},(_,j)=>x^(1<<j)).filter(a=>v[a]>v[x]);if(!nb.length){P[x]=types.map(a=>[a===String(v[x])?1n:0n,1n]);continue}if(steep){let best=nb.reduce((a,b)=>v[a]>v[b]?a:b);nb=nb.filter(a=>v[a]===v[best]);}P[x]=types.map((a,i)=>{let s=nb.reduce((s,y)=>add(s,P[y][i]),[0n,1n]);let d=s[1]*BigInt(nb.length),g=gcd(s[0],d);return[s[0]/g,d/g]})}return types.map((t,i)=>{let s=P.reduce((a,b)=>add(a,b[i]),[0n,1n]),d=s[1]*BigInt(N),g=gcd(s[0],d);return[t,String(s[0]/g),String(d/g)]})}
return {m,maxima:types.map(t=>[t,maxima.filter(a=>String(v[a])===t).length]),uniform:basin(false),steep:basin(true)}}
return [7,11,13].map(p=>calc(Array.from({length:1<<((p-1)/2)},(_,i)=>H(p,i))));
```
For 19 regenerate the exact H table from [pass 466](https://github.com/eliottcassidy2000/each-problem/commit/2c150445807a6915c83e21adbdcd979667c2acde), where the QR-order orbit code uses 30 exact DP representatives. Set v to that array of BigInts. The following verifies depths, absorption probabilities, three threshold components, and all 18 critical-neighbor charts:
```js
function census(v){const N=v.length,m=Math.log2(N),order=[...v.keys()].sort((a,b)=>v[a]>v[b]?-1:v[a]<v[b]?1:a-b),maxima=order.filter(x=>Array.from({length:m},(_,j)=>v[x^(1<<j)]).every(a=>a<=v[x]));const Hmax=v[order[0]],goal=maxima.filter(a=>v[a]===Hmax),types=[...new Set(maxima.map(a=>String(v[a])))];
function gcd(a,b){return b?gcd(b,a%b):a}function add(a,b){let n=a[0]*b[1]+b[0]*a[1],d=a[1]*b[1],g=gcd(n,d);return[n/g,d/g]}
function basin(steep){let P=Array(N);for(let x of order){let nb=Array.from({length:m},(_,j)=>x^(1<<j)).filter(a=>v[a]>v[x]);if(!nb.length){P[x]=types.map(a=>[a===String(v[x])?1n:0n,1n]);continue}if(steep){let best=nb.reduce((a,b)=>v[a]>v[b]?a:b);nb=nb.filter(a=>v[a]===v[best]);}P[x]=types.map((a,i)=>{let s=nb.reduce((s,y)=>add(s,P[y][i]),[0n,1n]);let d=s[1]*BigInt(nb.length),g=gcd(s[0],d);return[s[0]/g,d/g]})}return types.map((t,i)=>{let s=P.reduce((a,b)=>add(a,b[i]),[0n,1n]),d=s[1]*BigInt(N),g=gcd(s[0],d);return[t,String(s[0]/g),String(d/g)]})}
let phi=Array(N).fill(-1n),used=Array(N).fill(false);for(let a of goal)phi[a]=Hmax;for(let i=0;i<N;i++){let x=-1;for(let a=0;a<N;a++)if(!used[a]&&(x<0||phi[a]>phi[x]))x=a;used[x]=true;for(let j=0;j<m;j++){let u=x^(1<<j),c=v[u]<phi[x]?v[u]:phi[x];if(c>phi[u])phi[u]=c}}
let depth=v.map((a,i)=>a-phi[i]),groups={};for(let x of maxima){let key=String(v[x]);if(!groups[key])groups[key]={count:0,barrier:String(depth[x]),bottleneck:String(phi[x])};if(groups[key].barrier!==String(depth[x]))throw Error("orbit barrier");groups[key].count++;}
let threshold=v[1],comp=Array(N).fill(-1),comps=[];for(let x=0;x<N;x++)if(comp[x]<0&&v[x]>threshold){let q=[x],i=comps.length,A=[];comp[x]=i;while(q.length){let a=q.pop();A.push(a);for(let j=0;j<m;j++){let b=a^(1<<j);if(v[b]>threshold&&comp[b]<0){comp[b]=i;q.push(b)}}}comps.push(A)}
let critical=[...v.keys()].filter(x=>v[x]===threshold);if(m===9){if(critical.length!==18||comps.length!==3||comps.map(a=>a.length).sort((a,b)=>a-b).join(",")!=="1,1,438")throw Error("threshold");for(let x of critical){let nb=Array.from({length:m},(_,j)=>x^(1<<j));if(nb.filter(a=>a===0||a===511).length!==1||nb.filter(a=>comp[a]===comp[goal[0]]).length!==8)throw Error("critical");}}
return {groups,uniform:basin(false),steep:basin(true),maxOther:String(depth.reduce((a,b,i)=>i!==0&&i!==N-1&&b>a?b:a,0n)),components:comps.map(a=>a.length),critical:critical.length};}
return census(v);
```

## Cross-index

* [Blue-line Morse theory](https://github.com/eliottcassidy2000/math/blob/291ddc5e10465e4e94e305387b2217dbf085f901/07-reflections/the-blue-line-morse-theory.md): the single-arc small landscape has a different basin structure, so a specified move graph matters.
* [Two-role rook mixing](https://github.com/eliottcassidy2000/math/blob/291ddc5e10465e4e94e305387b2217dbf085f901/research/erdos-star-rook-nonreversible-lift-optimal-leading-mixing-rate.md): a local role register changes the escape prefactor; here a critical vertex has eight forward options and one return.
* [Farey retained electrical mass](https://github.com/eliottcassidy2000/math/blob/291ddc5e10465e4e94e305387b2217dbf085f901/05-knowledge/results/native_guard_moves_farey_20261023/AUDIT.md): the effective capacity must be paired with the retained reversible mass to recover a time, not just a resistance.
* [Peer electrical score inversions](https://github.com/eliottcassidy2000/each-problem/commit/7536e7c2c8baa05400aee1d9e9d1173882f541c4): exact aggregate monotonicity or local edge order are distinct; the present barrier is obtained from actual superlevel components.
