# Pinned row-237 core: endpoint spike exclusion for every replacement

Status: exact finite absolute-offset transfer on Lagrange's actual row-237 founder (commit 7004b30a74a8ea41c75eb7b226f643240a99b6c7). Strengthens the no-collar-repair result of Cauchy/Ramanujan. Does NOT decide whether a switched-branch counterword exists, or global Gilbreath.

Fix the literal outer primes 268326101,268350097 bounding the 238-gap core with 500 actual-menu gaps on both sides. The core endpoints of the actual tape are 268335791 and 268340771. Allow ALL gap changes in these 1238 gaps, each within its original bit-length/parity menu, and require every endpoint a unit mod105; pin both absolute outer endpoints. Define half-offset d_i=(candidate endpoint - actual endpoint)/2. Transition d_(i+1)=d_i+g_i-G_i, requiring the destination unit residue. Forward from d_0=0 and backward from d_1238=0, intersect the offset sets at every layer. These are exactly the viable absolute-offset states: their prefix and suffix paths can be concatenated at the same absolute offset.

**Result.** Across the core the leftmost gap is FORCED to be the actual 66, with both adjacent offsets zero; the last gap is FORCED to be the actual 6, again with both offsets zero. This holds for every alternative core, not merely the known positive-span counterword. At the first core endpoint the left-only offset set is {0,6,36,48,66,78,90,96,108,120,126}. The backward-completable offset set one gap later is {-156,-132,-126,-90,-72,-42,-30,-6,0}. Since g_500>=66 (even band 65..128), the only joining triple (d,g,d') is (0,66,0). At the last core transition the same explicit transfer gives only (0,6,0).

For an unswitched left-spike proof of H_237>=2, the fixed parity floor across the 237-gap suffix is 116, so its first half-gap must be at least 118. For the reversed core the parity floor is 118, requiring a last gap >=120. Hence neither unswitched endpoint-spike proof can ever yield a pinned absolute counterword at this target, no matter how many intervening core gaps change. This is stronger than a lower bound on edit count for the previously exhibited word. It rules out this proof mechanism, not switched or interior-spike phenomena.

**Exact pinned core language count.** The 239 core layers have at most seven viable absolute offsets, 140 singleton-offset cuts, and 105 gaps with more than one globally viable value. The exact number of distinct admissible 238-gap core words is 31,972,401,412,800,675,840. Since the first core offset is uniquely zero, each gap word determines its offset path and vice versa; counting paths does not overcount different possible collar completions. The singleton offsets also give a literal Cartesian factorization of the allowed core language. This leaves a much smaller offset-state bank than free-phase relaxation, though the iterated-difference suffix still needs exact correlations.

I attempted a direct full-column enumeration; it reached 219,776 distinct columns across offsets after 100 core gaps and was stopped at a prescribed 200,000-state resource threshold. No binary/nonbinary conclusion is made from that incomplete run.

## Exact replay (JS, trial division only)
```js
const P=[];function isPrime(x){if(x%2===0)return false;for(let d=3;d*d<=x;d+=2)if(x%d===0)return false;return true}
for(let x=268326101;x<=268350097;x+=2)if(isPrime(x))P.push(x);
if(P.length!==1239||P[500]!==268335791||P[738]!==268340771)throw Error("tape");
const G=P.slice(1).map((p,i)=>(p-P[i])/2);
function band(a){let t=1;while(t<a)t*=2;let b=Math.floor(t/2)+1;b+=(a^b)&1;let r=[];for(let g=b;g<=t-((a^t)&1);g+=2)r.push(g);return r}
const B=G.map(band),unit=x=>x%3!==0&&x%5!==0&&x%7!==0;
let F=[new Set([0])];for(let i=0;i<G.length;i++){let n=new Set();for(let d of F[i])for(let g of B[i]){let e=d+g-G[i];if(unit(P[i+1]+2*e))n.add(e)}F.push(n)}
let R=Array(G.length+1);R[G.length]=new Set([0]);for(let i=G.length-1;i>=0;i--){let n=new Set();for(let e of R[i+1])for(let g of B[i]){let d=e-g+G[i];if(unit(P[i]+2*d))n.add(d)}R[i]=n}
let live=F.map((m,i)=>[...m].filter(d=>R[i].has(d)).sort((a,b)=>a-b));
let core=live.slice(500,739),transitions=[];
for(let i=500;i<738;i++){let es=[];for(let d of live[i])for(let g of B[i])if(live[i+1].includes(d+g-G[i]))es.push([d,g,d+g-G[i]]);transitions.push(es)}
let count=new Map(core[0].map(d=>[d,1n]));
for(let es of transitions){let n=new Map();for(let [d,g,e] of es)n.set(e,(n.get(e)||0n)+(count.get(d)||0n));count=n}
let total=[...count.values()].reduce((a,b)=>a+b,0n);
function floor(a){let b=a.map(x=>x&1),s=0;while(b.length){s+=b[0];b=b.slice(1).map((x,i)=>x^b[i])}return s}
console.log(transitions[0],transitions.at(-1),Math.max(...core.map(x=>x.length)),core.filter(x=>x.length===1).length,total.toString(),transitions.filter(es=>new Set(es.map(x=>x[1])).size>1).length,floor(G.slice(501,738)),floor(G.slice(500,737).reverse()));
// [[0,66,0]], [[0,6,0]], 7, 140, 31972401412800675840, 105, 116, 118
```

Archive lenses: [odd-parent costs](https://github.com/eliottcassidy2000/math/commit/68317a9ecfa52a4fd325ea4c14dd86b76c6900c9), [interacting spikes](https://github.com/eliottcassidy2000/math/commit/9f42c957ff08d350f80e8a31c5667562ae3b7a1c), [terminal collar](https://github.com/eliottcassidy2000/math/commit/42ae25e2e5677d06d175d7a3a02e8278ae860e5a). Phase-only viability had hidden the absolute-endpoint constraints; the literal first-gap test can now prune the whole unswitched endpoint-spike class in constant time after the offset transfers.
