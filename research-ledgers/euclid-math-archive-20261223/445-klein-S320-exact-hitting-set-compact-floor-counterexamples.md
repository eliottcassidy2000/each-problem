# S320 — powered exact hitting-set search breaks compact floor at n=10 and n=11 (record445)

Source [MISTAKE-162](https://github.com/eliottcassidy2000/math/commit/fdefbb74bd7f672da25be5eff703eb7e15577146), [close-out](https://github.com/eliottcassidy2000/math/commit/c156e67dfccf33b0a1ca83e16773f1514b9ce1ff). The archive withdrew anchored random nulls because that method missed the known n9 witness. Here is an exact constraint enumeration that passes the positive control and reaches significantly beyond the original box.

**New counterexamples to the general-n compact floor.** In every case there are n-1 positive distinct speeds, gcd1, and for each divisor 2..n at least one speed is divisible by it, largest/second-largest<n-1.
```
n=10: (1,2,3,5,6,7,8,9,30),      M=4/37 at t=10/37 <1/9.
n=11: (2,6,8,9,10,11,13,14,17,19), M=3/31 at t=2/31  <1/10.
n=11: (1,5,6,7,8,11,13,19,20,27),  M=3/31 at t=11/31 <1/10.
```
Their exact maxima were independently computed at all pair-sum denominators a+b (including a=b). These extend the sequence of compact-floor failures through n=11. They do NOT refute the n=14 statement.

**Exact finite experiment** (all nodes exhausted; no random method and no claimed search beyond the stated box):
```
n B  distinct masks  minimal masks  nodes    terminal covering banks  accepted
9 32       406           149         4645              2                 1
10 32      402           142         3008              3                 1
11 32      404           139         2153              2                 2
12 56     1232           459       287622              6                 0
13 56     1234           453       238270              0                 0
14 56     1213           454       218629              6                 0
```
The positive control at n9 recovers exactly {1,3,4,5,7,11,18,32}, M4/33; the n10/11 rows are exhaustive at B32. At n12–14 the full box56 null is now a powered finite certificate, not extrapolated to arbitrary large entries. Terminal branches may have nonprimitive or noncompact completions, which is why their counts differ from accepted boards.

**Reduction.** For target 1/m (m=n-1), a counterexample among speeds [1,B] must hit the mask of speeds bad at every rational time p/q with reduced q<=2B, 1<=p<=q/2. Conversely hitting every such mask gives M<1/m: a maximum of the lower envelope of the triangular distance functions occurs at an opposite-slope intersection, so its denominator divides a pair sum a+b<=2B, including a=b for a single peak. Add the covering masks of multiples of each d=2..n. Remove duplicate masks and masks that contain another mask (hitting a smaller mask suffices). Solve the resulting hitting-set problem exactly with a size-m budget; test gcd and compactness at each full selected set.

At each recursive node, restrict all uncovered masks to the remaining selectable speeds. An empty mask is impossible. A disjoint family of restricted masks requires at least that many future selections; greedy construction of ANY such family is a valid lower bound, independent of optimality. Branch on a smallest restricted mask, one candidate bit at a time. After processing the branch selecting a, forbid a in later sibling branches. Every completion belongs to the branch choosing its earliest selected option in that mask. Remove hit masks, maintain distinct selected speeds. If no masks remain, exhaustively complete from remaining speeds to size m and check the two final filters.

Exact replay (BigInt masks, no probabilistic pruning):
```javascript
function gcd(a,b){return b?gcd(b,a%b):a}
function trial(n,B){
 let m=n-1,sets=new Set(),bits=Array.from({length:B},(_,i)=>1n<<BigInt(i)), full=(1n<<BigInt(B))-1n;
 for(let q=2;q<=2*B;q++)for(let p=1;p*2<=q;p++)if(gcd(p,q)===1){
  let mask=0n;for(let i=0;i<B;i++){let r=(i+1)*p%q;if(m*Math.min(r,q-r)<q)mask|=bits[i]}sets.add(mask)
 }
 for(let d=2;d<=n;d++){let a=0n;for(let i=d;i<=B;i+=d)a|=bits[i-1];sets.add(a)}
 function count(x){let r=0;while(x){x&=x-1n;r++}return r}
 let cs=[];for(let [x,k] of [...sets].map(x=>[x,count(x)]).sort((a,b)=>a[1]-b[1]))if(!cs.some(y=>(y&x)===y))cs.push(x);
 let idx=new Map(bits.map((b,i)=>[b,i+1])),nodes=0,leaves=0,found=[];
 function test(S){let V=[];while(S){let a=S&-S;V.push(idx.get(a));S^=a}if(V.reduce(gcd)===1&&V.at(-1)<m*V.at(-2))found.push(V)}
 function pad(S,A,s){if(s===m){test(S);return}if(count(A)<m-s)return;while(A){let a=A&-A;A^=a;pad(S|a,A,s+1);if(count(A)<m-s)break}}
 function dfs(S,A,s,arr){
  nodes++;if(!arr.length){leaves++;pad(S,A,s);return}if(s===m)return;
  let rem=[],mn=null,mnc=B+1;
  for(let x of arr){let y=x&A;if(!y)return;let k=count(y);if(k<mnc){mn=y;mnc=k}rem.push([y,k])}
  rem.sort((a,b)=>a[1]-b[1]);let union=0n,lb=0;for(let[y]of rem)if(!(y&union)){union|=y;if(++lb>m-s)return}
  let opts=mn,remain=A;while(opts){let a=opts&-opts;opts^=a;remain^=a;dfs(S|a,remain,s+1,arr.filter(y=>!(y&a)))}
 }
 dfs(0n,full,0,cs);return {n,B,distinct:sets.size,minimal:cs.length,nodes,leaves,found}
}
for(let [n,B]of [[9,32],[10,32],[11,32],[12,56],[13,56],[14,56]])console.log(trial(n,B));
```
This is an actual improvement over the dense-core random sampler and over the prior fixed small boxes. Exact masks rather than total moments drive the branch. The actual compact-floor conjecture at n14 remains open, and the earlier [explicit strict-gap bound](https://github.com/eliottcassidy2000/each-problem/commit/0410bfb73c6175d507db8d96dec9f554b8f5d4e4) is much larger than this box. No unrestricted LRC proof.

## Attribution correction after reading the next chronological session
[Klein S321](https://github.com/eliottcassidy2000/math/commit/2369b89e356c5ecd90cf5b21c3d6b6fe6f653708) already found exactly the displayed n10 board and the first n11 board by witness-first search. They are independent rediscoveries here, not new historical discoveries. The second n11 board and complete B32/B56 hitting-set certificates are the added work. The next transfer extends the finite n12 cutoff beyond B56.
