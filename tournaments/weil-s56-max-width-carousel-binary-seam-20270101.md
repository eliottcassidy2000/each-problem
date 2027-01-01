# S56 continuation — maximum-width carousel rigidity and binary seam classification

Source [KPS S56](https://github.com/eliottcassidy2000/math/commit/b4e760461c372bb41fb3ee5bf84c9b46ac78dfdc) compares the Hamilton spectrum and high-degree path complexes of order-13 circulants. The [prior exhaustive order-13 Hamilton census](https://github.com/eliottcassidy2000/each-problem/commit/fc2d0fc00c11966bd970aade067fbc9c484a578d) already shows the 12 scalar interval sets, not a unique labeled connection set. Here the full regular *maximum-width Hamilton-word* boundary is classified in all orders, and the top distinct path chain width is computed independently across all six order-13 circulant orbits. The width-ordered split injection is [prior transfer 495](https://github.com/eliottcassidy2000/each-problem/commit/cac7db8645c8adb50b1febf42d274c69c4b3f8ac); we study the upper width levels rather than reproving that injection.

## Exact all-order chart theorem

Let n=2m+1 and fix the named order 0,1,...,2m. A word has width at least r if all arcs between positions of distance≤r point forward. Consider regular tournaments, with outdegree m everywhere. Write C for the carousel orientation (arc i→j iff j−i mod n lies in 1,...,m).

Width m is possible only on C, since every i≤m has m prescribed later outneighbors and no additional outneighbors; for each i>m the m prescribed previous inneighbors similarly exhaust its indegree. Width cannot exceed m by the first vertex's score.

For width≥m−1, only pairs at distance≥m may differ from C. The corresponding eligible edges of C form a directed graph R:
- forward diagonal i→m+i, 0≤i≤m;
- backward chords m+j→i for 0≤i<j≤m.
The vertex m occurs both as the top index j=0 and low index i=m. All other vertices belong to disjoint lower and upper sets.

Reversing a subset of R preserves regularity iff it is balanced at every vertex, so its edges decompose into edge-disjoint directed simple cycles (follow any outgoing edge until a repeated vertex, subtract a cycle, iterate). In R, any cycle must contain the unique middle vertex m: away from it each backward chord decreases the shore index and each forward diagonal maintains that index. Moreover every cycle through m necessarily uses 0→m→2m. Hence two directed cycles cannot have edge-disjoint supports. The balanced subset is either empty or exactly one simple cycle.

The cycle must then go
0→m→2m→i_1→m+i_1→i_2→m+i_2→...→i_t→m+i_t→0
for a uniquely selected decreasing subset m>i_1>...>i_t>0. Conversely every such cycle gives a valid reversal, has length 2t+3, and touches an eligible distance-m forward edge, so the resulting marked order has width exactly m−1. This is a bijection with the Boolean (m−1)-cube plus one unflipped carousel. It proves:
- exactly 1+2^(m−1) regular tournaments admit this **fixed order** with width≥m−1;
- the distribution of flipped arcs from this chart is 1 at zero, and C(m−1,t) at 2t+3, 0≤t≤m−1;
- exactly the same formula counts marked regular tournaments up to simultaneous relabeling of the board and its ordered word, since the word fixes a unique label chart. It does not count unmarked nonisomorphic boards or give their minimal distances to some other carousel.

A carousel itself has exactly n width-m words: the arc of step 1 is identified by the maximal common outneighbor count m−1 among oriented pairs, so automorphisms preserve that directed cycle and are exactly the rotations. Any width-m order is an isomorphism from the fixed carousel by the rigidity just proved. For m=1 the chart interpretation applies to width zero as well, although not every width-zero order is an allowed Hamilton path; all width≥m−1 path applications below use m≥2.

## Order-13 exact top-width census

The top invariant chain basis is the set of 2-monotone Hamilton words. Over each multiplicative unit orbit of connection sets S⊂Z13, count rooted 2-monotone words by appending an unused common outneighbor of the final two labels, then multiply by 13. For each completed word test its maximum width literally. Independent Held–Karp obtains H. The six orbit representatives yield:

| S | orbit size | H | dim Ω12 | root width histogram |
|---|---:|---:|---:|---|
| {1,2,3,4,5,6} | 12 | 3711175 | 25857 | 2:1945, 3:38, 4:4, 5:1, 6:1 |
| {2,3,4,5,6,12} | 12 | 3669497 | 4173 | 2:319, 3:2 |
| {1,3,4,5,6,11} | 12 | 3683797 | 3094 | 2:238 |
| {3,4,5,6,11,12} | 12 | 3707483 | 12701 | 2:959, 3:16, 4:1, 5:1 |
| {2,4,5,6,10,12} | 4 | 3703011 | 3081 | 2:234, 3:3 |
| {3,5,6,9,11,12} | 12 | 3704857 | 5187 | 2:394, 3:3, 4:2 |

The Satake class has the SMALLEST top dimension 3081 although its H exceeds two of the six counts. The interval class has 25,857 top chains, including exactly 13 width-six words as predicted, and 13 width-five words (one rooted each). Thus H and chain size are not monotonically equivalent across the six classes. These exact computations do not extend the full Hamilton-maximizer question at order29, or compute all Betti groups at order13.

## Replays

Enumerate all balanced subsets of R using recursive degree feasibility (counts agree with the binomial theorem for m1...8); and compute the full multiplicative-orbit top/width census at n=13:
```js
function seam(m){let n=2*m+1,E=[],deg=Array(n).fill(0);for(let i=0;i<n;i++)for(let j=i+m;j<n;j++)E.push(j-i===m?[i,j]:[j,i]);let remIn=Array(n).fill(0),remOut=Array(n).fill(0);for(let [a,b]of E){remOut[a]++;remIn[b]++}let count=0,hist={},calls=0;function rec(k,c){calls++;if(k===E.length){if(deg.every(x=>x===0)){count++;hist[c]=(hist[c]||0)+1}return}let [a,b]=E[k];remOut[a]--;remIn[b]--;if([a,b].every(i=>deg[i]<=remIn[i]&&deg[i]>=-remOut[i]))rec(k+1,c);deg[a]++;deg[b]--;if([a,b].every(i=>deg[i]<=remIn[i]&&deg[i]>=-remOut[i]))rec(k+1,c+1);deg[a]--;deg[b]++;remOut[a]++;remIn[b]++}rec(0,0);return {m,count,hist,calls}}
console.log(Array.from({length:8},(_,i)=>seam(i+1)));
function H(n,S){let row=Array.from({length:n},(_,i)=>S.reduce((s,d)=>s|1<<((i+d)%n),0)),N=1<<n,full=N-1,dp=new Float64Array(N*n);dp[n]=1;for(let m=1;m<N;m+=2){let vs=m;while(vs){let x=vs&-vs;vs^=x;let i=31-Math.clz32(x),h=dp[m*n+i];if(!h)continue;let nxt=row[i]&~m;while(nxt){let b=nxt&-nxt;nxt^=b;let j=31-Math.clz32(b);dp[(m|b)*n+j]+=h}}}let h=0;for(let i=0;i<n;i++)h+=dp[full*n+i];return n*h}
function widthHist(n,S){let A=Array.from({length:n},(_,i)=>S.reduce((s,d)=>s|1<<((i+d)%n),0)),w=[0],width={},flen=Array(n+1).fill(0),calls=0;function go(mask){calls++;flen[w.length]++;if(w.length===n){let k=1;outer:for(;k<n-1;k++)for(let i=0;i+k+1<n;i++)if(!(A[w[i]]>>w[i+k+1]&1))break outer;width[k]=(width[k]||0)+1;return}let x=A[w.at(-1)]&~mask;if(w.length>=2)x&=A[w.at(-2)];while(x){let t=x&-x;x^=t;w.push(31-Math.clz32(t));go(mask|t);w.pop()}}go(1);return {top:n*flen[n],width,flen,calls}}
function all(n){let m=(n-1)/2,cache=new Set,records=[];for(let b=0;b<1<<m;b++){let S=Array.from({length:m},(_,i)=>(b>>i&1)?n-i-1:i+1),key=S.sort((a,b)=>a-b).join(",");if(cache.has(key))continue;let orbit=new Set;for(let a=1;a<n;a++)orbit.add(S.map(d=>a*d%n).sort((a,b)=>a-b).join(","));for(let x of orbit)cache.add(x);records.push({S,orbit:orbit.size,H:H(n,S),...widthHist(n,S)})}return records}
console.log(all(13));
```

Three archive lenses: [balanced carousel repair](https://github.com/eliottcassidy2000/math/commit/c37052526a58d2df21e844f42b1d780dbbb5ccb8) suggests retaining the actual chart; [path-reversal degree drop](https://github.com/eliottcassidy2000/math/commit/5687d76c1c1fe69e7ba217917d737937df668203) motivates balanced edge reversal; [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943) identifies where every residual cycle must pass. The peer's fixed-radius endpoint matching result tracks the same marked chart but optimizes H rather than this width constraint. Next sharp question: for width m−2, the residual cycle packing has two forward diagonal lanes and a two-site middle seam; can its whole balanced subset language still be compiled into a small transfer?