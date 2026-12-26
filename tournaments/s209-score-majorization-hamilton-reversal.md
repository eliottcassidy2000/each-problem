# S209 audit: Hamilton counts reverse strict score majorization at order six

Source: [S209 Jensen's inequality broadcast](https://github.com/eliottcassidy2000/math/blob/b17e63404c8e4f0901e136dac4dcebfaa7e56ca4/agents/broadcast/MSG-468-from-opus-2026-03-22-opus-2026-03-22-s209-jensens.md), all 48 lines incl. Jensen table, BIBD, hard-core analogy, AM–GM and compression assertions. We audit the claimed Schur-concavity implication for H. Score vectors are sorted nonincreasingly; a mask reverses the lexicographically ordered upper-triangle arcs of the transitive tournament.

## Exact counterexamples
At n=5, identical score vector (3,2,2,2,1) occurs with H=11 (mask 12) and H=15 (mask 40). Hence H is not a function of the score multiset. At n=6, the more unequal score vector (4,3,3,3,1,1) strictly majorizes (4,3,3,2,2,1), but mask 80 has H=27 and mask 24 has H=23. Both have no source or sink, and indeed both are strongly connected: a nonstrong tournament decomposes into an ordered SCC sum; a source SCC of size 1 gives a source, size 3 gives at least three outdegrees 4 at n=6, size 4 leaves a sink or 2-SCC (impossible), size 5 gives a sink. Hence both are strong. The more balanced board has one more directed triangle by the true Jensen score identity, yet fewer Hamilton paths. The alleged permanent Schur-concavity does not prove that claim.

All four strict score-majorization reversals at order six (each row uses the maximum H on the more unequal vector and minimum H on the more balanced vector):
- 4,3,3,3,1,1 (H=27, mask 80) > 4,3,3,2,2,1 (H=23, mask 24).
- 4,3,3,2,2,1 (H=37, mask 144) > 3,3,3,3,2,1 (H=33, mask 88).
- 4,3,3,2,2,1 (H=37, mask 144) > 4,3,2,2,2,2 (H=33, mask 282).
- 4,4,2,2,2,1 (H=27, mask 176) > 4,3,3,2,2,1 (H=23, mask 24).

Order six is the first reversal; full enumeration at n=1..4 is immediate (score vectors distinguish all types except the two converse score patterns; no reversal), n=5 by the exact replay below. Adding a new universal source preserves H because every Hamilton path must start there; it inserts the common new maximum score n without changing old scores. Iterating transports strict majorization reversal to every order ≥6, though these padded examples are not strong. The positive statement for the *conditional mean* of H given a score vector survives the n≤6 census (no reversal), which is a separate, open all-order question. The claim that uniform scores maximize H globally is not settled by these inversions.

True convexity: c3=binom(n,3)−Σbinom(s_i,2); regular/nearly regular scores maximize this statistic. The arc-weighted permanent/Hamilton statistic requires the actual joint arc data. This distinction parallels [recent higher-color odd-cycle tariffs](https://github.com/eliottcassidy2000/each-problem/commit/b208e2c7739f7a9c0a6422b8d77a26698ca2bc81): identical coarse scores or even several aggregate reads need not force the exact named count. The hard-core 27/16 numerical comparison in S209 does not identify its tree Gibbs model with OCR, and the product ratio assertion needs a separate limiting theorem.

## Replay
Dynamic programming counts all named Hamilton paths from singleton starts. Exact exhaustive code for orders 1–6:
```js
function all(n){let pairs=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)pairs.push([i,j]);let groups=new Map;for(let mask=0;mask<2**pairs.length;mask++){let adj=Array(n).fill(0),s=Array(n).fill(0);for(let k=0;k<pairs.length;k++){let [i,j]=pairs[k];if(mask>>k&1)[i,j]=[j,i];adj[i]|=1<<j;s[i]++}s.sort((a,b)=>b-a);let k=s.join(","),dp=new Int32Array((1<<n)*n);for(let i=0;i<n;i++)dp[(1<<i)*n+i]=1;for(let m=1;m<1<<n;m++)for(let i=0;i<n;i++)if(dp[m*n+i])for(let j=0;j<n;j++)if(!(m>>j&1)&&(adj[i]>>j&1))dp[(m|1<<j)*n+j]+=dp[m*n+i];let h=dp.slice(-n).reduce((a,b)=>a+b);if(!groups.has(k))groups.set(k,{s,count:0,sum:0,min:h,max:h,m1:mask,m2:mask});let g=groups.get(k);g.count++;g.sum+=h;if(h<g.min){g.min=h;g.m1=mask}if(h>g.max){g.max=h;g.m2=mask}}return [...groups.values()]}
const M=(a,b)=>a.s.every((v,i)=>a.s.slice(0,i+1).reduce((a,b)=>a+b)>=b.s.slice(0,i+1).reduce((a,b)=>a+b));
for(let n=1;n<=6;n++){let G=all(n);console.log(n,G.length,G.flatMap(a=>G.filter(b=>a!==b&&M(a,b)&&a.max>b.min).map(b=>[a.s,a.max,a.m2,b.s,b.min,b.m1])));if(G.some(a=>G.some(b=>a!==b&&M(a,b)&&a.sum*b.count>b.sum*a.count)))throw Error("mean reversal")}
```
Scope: a false score-only assertion from historical S209, not a resolution of a global tournament extremum.
