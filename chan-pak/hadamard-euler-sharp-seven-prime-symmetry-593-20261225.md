# First seven-symmetric prime cofactor is exactly 593

Euler's [Slack extension](https://app.slack.com/archives/C0CR5PHT4LR/p1798168378241209?thread_ts=1797987000.299619&cid=C0CR5PHT4LR) sharpens [the orbit-module threshold](https://github.com/eliottcassidy2000/each-problem/commit/700677338974a574828274348b0ce8e7be67fce2). Here is the independent exact replay and proof.

In a strong tournament of order at least four, each marked vertex belongs to a strong induced four-card. Take a directed triangle containing the mark. If an outsider has mixed arcs to the three sites, its addition is strong. Otherwise every outsider either dominates the triangle or is dominated by it. Strong connectivity forces both types and an edge from a dominated outsider to a dominating outsider. Those two plus the mark and either other triangle vertex are a strong four-card.

If a tournament with H=7p for prime p<593 admits an order-seven automorphism, it has only one seven-orbit since two cost at least 175²>7·593. The other vertices are fixed so the orbit is a module. Consider its SCC in the contracted quotient. A singleton gives the impossible factors 175 or 189; an SCC of size three gives factors 2163 or 2205, whose cofactors 309 and 315 after removing 7 are composite. An SCC of size at least four has a marked strong four-card as above. Expand its marked site by the 7-orbit (one of the two cyclic 7-tournaments). The full exact bank of 48 marked expanded boards (24 labeled strong four-quotients for each of two cyclic seven-block representatives) has counts 4151,4221,5789,5859, each occurring 12 times. Thus H≥4151=7·593, contradiction if p<593.

The bound is attained with cyclic seven-block steps {1,2,3} and four-quotient mask 17 in lexicographic-pair convention (bit1 means low→high), marked site 0. The actual ten-vertex out-neighbor masks are

`[142,156,184,240,225,195,135,512,255,383]`.

Its H=4151=7·593, with 593 prime by trial division. The literal block translation has order seven and fixes other vertices. For p≥11, p-automorphisms were excluded by the earlier triangle bound, so this example has Aut of order exactly seven. For 5≤p<593, the earlier p-automorphism obstruction (and the special p=5 argument) applies. Hence the first prime cofactor p≥5 allowing any nontrivial automorphism at H=7p is exactly 593.

Reproduce the independent bank:

```js
function H(r){let n=r.length,M=1<<n,D=Array.from({length:M},()=>Array(n).fill(0));for(let i=0;i<n;i++)D[1<<i][i]=1;for(let s=1;s<M;s++)for(let i=0;i<n;i++)if(D[s][i])for(let j=0;j<n;j++)if(!(s>>j&1)&&(r[i]>>j&1))D[s|1<<j][j]+=D[s][i];return D[M-1].reduce((a,b)=>a+b,0)}
function strong(r){let n=r.length;for(let a=0;a<n;a++){let s=1<<a,t;do{t=s;for(let j=0;j<n;j++)if(s>>j&1)t|=r[j];if(t===s)break;s=t}while(true);if(s!==(1<<n)-1)return false}return true}
let out=new Map(),m=null,count=0;for(let b=0;b<64;b++){let Q=Array(4).fill(0),k=0;for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){if(b>>k++&1)Q[i]|=1<<j;else Q[j]|=1<<i}if(!strong(Q))continue;for(let S of [[1,2,3],[1,2,4]]){let A=Array(10).fill(0);for(let i=0;i<7;i++)for(let j=0;j<7;j++)if(S.includes((j-i+7)%7))A[i]|=1<<j;for(let i=0;i<10;i++)for(let j=0;j<10;j++){let a=i<7?0:i-6,c=j<7?0:j-6;if(a!==c&&Q[a]>>c&1)A[i]|=1<<j}let h=H(A);count++;out.set(h,(out.get(h)||0)+1);if(!m||h<m.h)m={h,b,S,A}}}
console.log({count,values:[...out],min:m});
```

No universal construction or global Chan–Pak proof. The first symmetry threshold is sharp, not just an obstruction. Credit for the four-card step and threshold is Euler; this note independently confirms the arithmetic.
