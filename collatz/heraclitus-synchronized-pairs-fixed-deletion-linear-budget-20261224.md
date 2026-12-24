# Fixed-set inverse deletion: exact linear-time all-budget compiler

2026-12-24. Source supplied by the owner: Le, Nguyen, Nguyen, Duong, *Synchronized pairs in the Collatz map*, printed pp49–53 (actual passage read), §17.2 Proposition 17.2. Source uses forward integer states h_j for fixed deletion sets and O(a(r+1)^2) operations. Here one backward run gives every exact deletion count and optimal witness in O(a(r+1)), including independent high-step prices and additive depth deletion fees. A finite path solver is not the paper's unresolved global coverage inequality.

Given D_0⊇...⊇D_a containing a protected point y, n_j=|D_j|. Removing H⊂D_0\{y} gives h_j=|H∩D_j|. A transition u=h_(j−1),t=h_j is feasible exactly when
    max(0,u−(n_(j−1)−n_j))≤t≤min(u,n_j−1),
with 0≤u≤n_(j−1)−1. Both numbers ≤cap r. Every legal path is physically realized by taking u−t points from the disjoint depth layer D_(j−1)\D_j and h_a nonprotected points in D_a. In particular this applies to the exact nested ternary residue classes of full inverse words described in §17.1, without assuming arithmetic density.

Let q=P/Q be a positive rational threshold less than one. High is Q(n_j−t)>P(n_(j−1)−u). Allow arbitrary nonnegative weight c_j for that event and fee w_d per deleted point failing after d tests (including surviving depth a). The source's own G is c_j=1, all w=0. Define F_j(t) as minimum future cost given h_j=t. Base F_a(t)=w_a t for t≤n_a−1 else infinity. Then
    F_(j−1)(u)=w_(j−1)u+
       min_t [F_j(t)−w_(j−1)t+c_j 1(t≤b(u))],
    b(u)=ceil((Q n_j−P(n_(j−1)−u))/Q)−1.
Clamp the feasible interval to cap r. The high split is strict, so the −1 after the ceiling is essential at exact ties.

The high and low subintervals of feasible t have nondecreasing left and right endpoints as u increases. On each of the two moving intervals maintain a monotone minimum deque on array F_j(t)−w_(j−1)t. As its right endpoint moves, append new indices, removing dominated values at the tail; remove indices below the current left endpoint at the front. Each index enters and leaves at most once per deque. An empty interval has infinite cost. Take the minimum of the high deque plus c_j and the low deque. Thus each level costs O(r+1); all exact initial cardinalities 0..r are computed simultaneously (reverse direction), not just their minimum. Record the chosen successor for each u to recover any witness path and hence one literal deletion set. If only values are needed, O(r) memory; if witness paths for all counts needed, O(ar).

The source's seven-point example: n=(7,3,1), q=.3522, protected y; for every one-deletion choice the minimum high count is 1, whereas separately optimizing each step gives zero. This algorithm returns the fixed-set minimum, not independent local minima.
Source pp49–50 also prove the square coverage estimate and a passing allocation obstruction; pp51–53 give the nested ternary sets, min-delete path and priced failure-depth identity. This note extends the latter directly; it does not identify a common future label at arbitrary height or a large-deadline coverage estimate.

## Independent exact-integer controls
5,000 varied nested count chains, rational thresholds, high prices and depth fees; 75878 budget comparisons against quadratic recurrence, including 72377 feasible witness paths, all agreed. Replay (integer inputs small enough for exact JS arithmetic):
```js
function fast(n,r,P,Q,highCost,depthFee){
 const a=n.length-1, INF=1e15;let old=Array.from({length:r+1},(_,t)=>t<=n[a]-1?depthFee[a]*t:INF),choices=[];
 for(let j=a;j>=1;j--){
  let cap=n[j-1]-n[j], w=depthFee[j-1], hi=highCost[j-1], vals=old.map((v,t)=>v>=INF?INF:v-w*t), now=new Array(r+1).fill(INF),pick=new Array(r+1).fill(-1);
  let queues=[[],[]],head=[0,0],end=[-1,-1];
  for(let u=0;u<=r;u++){
   let low=Math.max(0,u-cap), top=Math.min(r,u,n[j]-1);
   let cut=Math.ceil((Q*n[j]-P*(n[j-1]-u))/Q)-1;
   let bounds=[[low,Math.min(top,cut)],[Math.max(low,cut+1),top]];
   for(let t=0;t<2;t++){
    let [L,R]=bounds[t];L=Math.min(r+1,Math.max(0,L));R=Math.min(r,R);
    let q=queues[t];for(;end[t]<R;){let z=++end[t];if(z<0)continue;while(q.length>head[t]&&vals[q.at(-1)]>=vals[z])q.pop();q.push(z)}
    while(head[t]<q.length&&q[head[t]]<L)head[t]++;
    if(L<=R&&head[t]<q.length&&q[head[t]]<=R&&vals[q[head[t]]]<INF&&u<=n[j-1]-1){let cost=vals[q[head[t]]]+w*u+(t===0?hi:0);if(cost<now[u]){now[u]=cost;pick[u]=q[head[t]]}}
   }
  } choices.unshift(pick);old=now;
 }return {cost:old,choices}
}
function slow(n,r,P,Q,hc,w){let a=n.length-1, INF=1e15,old=Array.from({length:r+1},(_,t)=>t<=n[a]-1?w[a]*t:INF);for(let j=a;j>=1;j--){let next=Array(r+1).fill(INF);for(let u=0;u<=Math.min(r,n[j-1]-1);u++)for(let t=Math.max(0,u-n[j-1]+n[j]);t<=Math.min(u,n[j]-1);t++){if(old[t]<INF)next[u]=Math.min(next[u],old[t]+w[j-1]*(u-t)+(Q*(n[j]-t)>P*(n[j-1]-u)?hc[j-1]:0))}old=next}return old}

let total=0,checks=0,seed=13,rand=k=>{seed=(seed*48271)%2147483647;return seed%k};
for(let i=0;i<5000;i++){let a=1+rand(12),n=[1+rand(48)];for(let j=0;j<a;j++)n.push(1+rand(n.at(-1)));let r=rand(n[0]+5),hc=Array.from({length:a},()=>rand(8)),w=Array.from({length:a+1},()=>rand(8)),P=1+rand(5),Q=6+rand(8),A=fast(n,r,P,Q,hc,w),B=slow(n,r,P,Q,hc,w);if(String(A.cost)!==String(B))throw Error("mismatch");for(let u=0;u<=r;u++){checks++;if(A.cost[u]>=1e15)continue;let sum=0,v=u;for(let j=1;j<=a;j++){let t=A.choices[j-1][v];if(t<Math.max(0,v-n[j-1]+n[j])||t>Math.min(v,n[j]-1))throw Error("witness");sum+=w[j-1]*(v-t)+(Q*(n[j]-t)>P*(n[j-1]-v)?hc[j-1]:0);v=t}sum+=w[a]*v;if(sum!==A.cost[u])throw Error("price");total++}}
console.log(checks,total)
```
The next useful step is to feed actual complete groups and marked allowed deletion unions into this optimizer; arbitrary indivisible group deletions do not necessarily reduce to the same integer intervals.
