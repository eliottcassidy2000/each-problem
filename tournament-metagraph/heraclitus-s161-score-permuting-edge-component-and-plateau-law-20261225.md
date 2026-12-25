# S161: sorted-score preserving flips, exact component census and the first strict-ascent trap

Read the actual [S161 commit](https://github.com/eliottcassidy2000/math/commit/70d4b05b00844a636f527cafd22a38d151cd4988): named script gray_codes_space_filling_s136.py, output and MSG-407. Its code counts Hamilton paths (not cycles). The output itself identifies two maximum classes at H=15, contrary to its prose "single peak"; the separate statement that a flip between equal scores preserves the sorted score sequence is wrong. Here are exact corrections and a new finite component census.

For an arc u→v, outdegrees a,b become a−1,b+1. The unordered multiset is unchanged iff a=b+1: subtract unchanged other vertex scores, and compare the two-element multisets. Thus score-preserving flips swap **consecutive** degree labels and never preserve the labeled degree vector on a nontrivial edge. In a uniform random labeled tournament, condition on the named arc orientation. The two residual scores are independent Bin(n−2,1/2). The preserving probability is
    P_n = 4^(-(n−2)) binom(2n−4,n−2),
by Vandermonde. Hence exactly 2^m m P_n directed cube edges preserve the sorted score, and half as many unordered edges. This is order n^(-1/2) among all edges, not the rate of equal endpoint degrees. Any coordinate-symmetric randomized reflected Gray path has this expected fraction of score-preserving steps (random starting XOR alone suffices by uniformity at each fixed step). No claim that a fixed reflected path realizes its expectation.

The invariant of score-preserving connected components extends past the histogram: partition the set of distinct attained score values into maximal blocks of consecutive integers. Every move swaps two labels within the same such block. Thus the **named vertex set** in each score block is conserved. If no two attained levels differ by one, every tournament in that score stratum is isolated. In contrast, if the labeled score is held fixed one needs at least a directed cycle move, not a single flip.

## Exact small-order census

All labeled n=3..6 boards, using subset-DP Hamilton counts and a BFS of the literal score-preserving edges:
|n|boards|directed preserving edges|of which H changes|components|isolated|components with H variation|max component size|
|---:|---:|---:|---:|---:|---:|---:|---:|
|3|8|12|0|3|2|0|6|
|4|64|144|0|18|16|0|24|
|5|1024|3200|960|117|64|1|280|
|6|32768|134400|69120|1018|368|257|8640|

At n=5 only score multiset (1,2,2,2,3) has H-changing score-preserving edges; its 280 labeled boards form one component spanning H=11..15. At n=6, 720 labeled boards have H=37 and no strictly uphill adjacent board. All belong to one isomorphism class: mask 144 has 720 distinct relabelings. Its neighbor histogram is H5:1,17:1,27:2,31:2,33:2,37:7. Therefore strict ascent fails already at six sites. But a single flat move escapes to H45: mask path 144→148→2196, values 37→37→45, with lexicographically indexed upper-triangle bits (1 means smaller→larger). All lower local extrema are global at n≤6. Max-H labels at n=3,4,5,6 count 2,24,64,480; minima count 6,24,120,720. These are finite summaries, not a general weak-ascent theorem.

## Replay
```js
let expect=[[3,12,0,3,2,0,6],[4,144,0,18,16,0,24],[5,3200,960,117,64,1,280],[6,134400,69120,1018,368,257,8640]];
for(let n=3;n<=6;n++){
 let ps=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)ps.push([i,j]);
 let m=ps.length,N=1<<m,H=new Int32Array(N),keys=[],scores=[];
 for(let x=0;x<N;x++){
  let a=new Int32Array(n),s=new Uint8Array(n);
  for(let k=0;k<m;k++){let [i,j]=ps[k];if(x>>k&1){a[i]|=1<<j;s[i]++}else{a[j]|=1<<i;s[j]++}}
  scores[x]=s;keys[x]=Array.from(s).sort((a,b)=>a-b).join("");
  let d=new Int32Array((1<<n)*n);for(let i=0;i<n;i++)d[(1<<i)*n+i]=1;
  for(let z=1;z<1<<n;z++)for(let i=0;i<n;i++)if(d[z*n+i]){
   let t=a[i]&~z;for(;t;t&=t-1){let j=31-Math.clz32(t&-t);d[(z|1<<j)*n+j]+=d[z*n+i]}
  }
  for(let i=0;i<n;i++)H[x]+=d[((1<<n)-1)*n+i];
 }
 let vis=new Uint8Array(N),directed=0,scored=0,components=0,isolated=0,biggest=0,varied=0,localMax={},localMin={};
 for(let x=0;x<N;x++){
  let hi=false,lo=false;
  for(let k=0;k<m;k++){let y=x^(1<<k);hi||=H[y]>H[x];lo||=H[y]<H[x];
   let [i,j]=ps[k],u=x>>k&1?i:j,v=x>>k&1?j:i,p=scores[x][u]===scores[x][v]+1;
   if(p!==(keys[x]===keys[y]))throw Error("preservation");
   if(p){directed++;if(H[x]!==H[y])scored++}
  }
  if(!hi)localMax[H[x]]=(localMax[H[x]]??0)+1;if(!lo)localMin[H[x]]=(localMin[H[x]]??0)+1;
  if(vis[x])continue;let q=[x];vis[x]=1;
  for(let p=0;p<q.length;p++)for(let k=0;k<m;k++){let y=q[p]^(1<<k);if(!vis[y]&&keys[y]===keys[x]){vis[y]=1;q.push(y)}}
  let hs=q.map(z=>H[z]);components++;if(q.length===1)isolated++;if(Math.min(...hs)<Math.max(...hs))varied++;biggest=Math.max(biggest,q.length);
 }
 if(JSON.stringify([n,directed,scored,components,isolated,varied,biggest])!==JSON.stringify(expect[n-3]))throw Error("census");
 if(n===6){
  if(localMax[37]!==720||localMax[45]!==480||H[144]!==37||H[148]!==37||H[2196]!==45)throw Error("plateau");
  let orbit=new Set();function perm(v,mask){if(v.length===n){let x=0;for(let [k,[i,j]] of ps.entries()){let a=v[i],b=v[j],z=ps.findIndex(([r,s])=>r===Math.min(a,b)&&s===Math.max(a,b));if(((144>>z)&1)===(a<b?1:0))x|=1<<k}orbit.add(x);return}for(let i=0;i<n;i++)if(!(mask>>i&1))perm([...v,i],mask|1<<i)}perm([],0);if(orbit.size!==720)throw Error("orbit");
 }
}
```
Connections: [score permutohedron and gate-erasing triangle](https://github.com/eliottcassidy2000/math/blob/46e4d8540202294491ee096be6c4497412b480c6/session211/score-permutohedron/PROOF.md) fixes labeled, not sorted, scores; Parmenides' [two Pythagorean edit legs](https://github.com/eliottcassidy2000/math/blob/46e4d8540202294491ee096be6c4497412b480c6/05-knowledge/results/tournament_cancellation_pythagorean_edit_345_20261208.md) measures actual signed score loss rather than swapping degree labels; [right-angle ghost-cycle plane](https://github.com/eliottcassidy2000/math/blob/46e4d8540202294491ee096be6c4497412b480c6/05-knowledge/results/micro_macro_descent_atlas_20261205/THE-RIGHT-ANGLE-CORNER-AND-THE-GHOST-CYCLE-PLANE.md) keeps the named circulation lost under score projection. This census reveals a different quotient than the previous S160 Gray Fourier bands.
