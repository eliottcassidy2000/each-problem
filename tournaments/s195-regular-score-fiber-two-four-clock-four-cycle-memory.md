# S195: regular score fibers remember directed four-cycles at two and four flip clocks

Read the [entire S195 session close](https://github.com/eliottcassidy2000/math/blob/a3dc8c8102b004776e1a8ed54d3b0b3aa187567a/agents/broadcast/MSG-448-from-opus-2026-03-22-opus-2026-03-22-s188-s195-erd.md). It notes isolated regular score fibers, but isolation under neutral single flips does not imply equal multi-clock return laws. In particular the [two depth-18 valleys of S194](https://github.com/eliottcassidy2000/each-problem/commit/b43488ea6867034f344c761853ce438fdd257d83) have equal regular scores and identical first-step degree-mixing matrix. This answers [Gauss's question](https://app.slack.com/archives/C0CR5PHT4LR/p1798269625816499?thread_ts=1797987000.299619&cid=C0CR5PHT4LR) and complements [Euler's five-site nonregular collision](https://app.slack.com/archives/C0CR5PHT4LR/p1798269658243839?thread_ts=1797987000.299619&cid=C0CR5PHT4LR).

## General exact identities

Let T be any regular tournament of order n=2d+1≥5, M=binom(n,2), c4 its number of directed four-cycles up to rotation. Flip one uniformly chosen arc at each clock, independently, with replacement. Denote by D_ab the number of arcs from score a to score b at the observed clock.

At clock two, ask for exactly two sites of score d−1, two of score d+1, the others d, and D_(d−1,d+1)=0. This event has probability 4c4/M².

Proof: the only way to obtain exactly these four nonzero score deviations is to flip two disjoint edges, initially a→b and c→e. The decreased sites are a,c; the increased sites b,e. After both flips, two cross arcs already point from increased to decreased; the remaining two do so precisely when b→c and e→a. This is precisely the directed cycle a→b→c→e→a in the original tournament. Every directed four-cycle contributes two choices of opposite arcs, with two temporal orders each. No other histories contribute.

At clock four the probability of returning to the regular score is
`
[M+6 binom(M,2)+24 c4]/M⁴.
`
Indeed a score vector is restored iff the arcs flipped an odd number of times form a balanced directed subgraph of the initial tournament. Since the start is regular, returning to the regular score multiset is exactly restoring all named scores. In four flips the support of odd-multiplicity edges has size 0,2,4. Size 0 contributes M same-edge histories and 6 binom(M,2) double pairs. Size 2 cannot be balanced in a tournament. Size 4 is a directed four-cycle, as any balanced directed graph decomposes into cycles and there are no loops or 2-cycles. Each gives 24 orders. QED.

Thus the two-clock degree-mixing event and four-clock scalar return distinguish exactly the same c4 statistic, and the four-clock excess above the repeat baseline is six times the unnormalized two-clock event count. This is a different regime from the archived transitive two-step memory: there are no neutral single flips here.

## Seven-site exact deck

The two depth-18 valley representatives (lex pair bits 1=i→j for i<j) are 17976,22066. Both have score (3,3,3,3,3,3,3). Their c4 values are 28,24, proved by the identities and integer flip enumeration. Both have initial D_33=21; every single flip of either produces the same degree-mixing matrix (21 paths in each). At clock two the exact event counts are 112 versus 96, out of 441. The other two-disjoint-edge D_(2,4) bins (1,2) are 70,28 versus 102,12. Their ordinary score distribution still agrees at clocks two and three; at clock four it differs, including the regular return 1953 versus 1857 out of 194481. The total L1 differences of the raw counts are:

|clock|score equality|mix equality|score L1|mix L1|
|---:|---|---|---:|---:|
|0|true|true|0|0|
|1|true|true|0|0|
|2|true|false|0|64|
|3|true|false|0|1980|
|4|false|false|3456|29152|
|5|false|false|68160|376200|

No general assertion is made that every regular pair with distinct H first separates at these clocks; c4 can tie.

## Replay
Full exact ordered walk enumeration by multiplicities of XOR masks, no floating point. All counts below safe integer range.
```js
const n=7,E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)E.push([i,j]);function stats(x){let d=Array(n).fill(0),A=E.map(([a,b],i)=>x>>i&1?[a,b]:[b,a]);for(let [a,b]of A)d[a]++;let M={};for(let[a,b]of A){let s=d[a]+','+d[b];M[s]=(M[s]||0)+1}return {d:d.sort((a,b)=>a-b).join(''),M:Object.entries(M).sort().map(([k,v])=>k+':'+v).join(';')}}
let out=[];for(let x of [17976,22066]){let mass=new Map([[x,1]]), hist=[];for(let i=0;i<=5;i++){let a={},b={};for(let [y,w] of mass){let {d,M}=stats(y);a[d]=(a[d]||0)+w;b[M]=(b[M]||0)+w}hist.push({i,a,b});let next=new Map;for(let[y,w]of mass)for(let j=0;j<E.length;j++)next.set(y^(1<<j),(next.get(y^(1<<j))||0)+w);mass=next;}out.push(hist)}
let summary=out[0].map((z,i)=>({i,nd:Object.keys(z.a).length,nm:Object.keys(z.b).length,scoreEqual:JSON.stringify(Object.entries(z.a).sort())===JSON.stringify(Object.entries(out[1][i].a).sort()),mixEqual:JSON.stringify(Object.entries(z.b).sort())===JSON.stringify(Object.entries(out[1][i].b).sort()),scoreL1:Object.keys({...z.a,...out[1][i].a}).reduce((s,k)=>s+Math.abs((z.a[k]||0)-(out[1][i].a[k]||0)),0),mixL1:Object.keys({...z.b,...out[1][i].b}).reduce((s,k)=>s+Math.abs((z.b[k]||0)-(out[1][i].b[k]||0)),0)}));console.log(summary, out.map(x=>x.slice(0,2)));
```
