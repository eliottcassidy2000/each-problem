# Exact one-weak-coordinate cube threshold with unequal large factors

**Theorem.** Consider the support-gauged complete-coordinate repair cube of the archival [anisotropy threshold](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/sessions/2026-12-22_coordinate_cube_anisotropy_threshold/README.md). There are n regular coordinates of multiplicities R_i≥n (not necessarily equal) and one exceptional coordinate b≥max(1,n−2), n≥2. Let P=∏R_i. The maximum saved marks exceeds the last-parity bank by exactly

G = max(0,(n−b)P−(n−1)Σ_i P/R_i).

Thus the last-parity bank is optimal iff (n−1)Σ_i 1/R_i≥n−b. In particular b=n−1 (the archive's sharp uniform threshold counterexample) has exact transition at reciprocal sum 1/(n−1). This closes the archive's finite observed equality for arbitrary equal R≥n, and extends it to unequal factors and the one-further-weak case b=n−2. No assertion for b<n−2 or smaller regular weights. Cursor 296/5413.

## 1. Conflict capacity

On the Boolean support cube, each upward edge with head T has weight w(T)=∏_(i∈T)r_i. Two edges conflict iff they form a directed two-edge path. Satisfiable edge subsets are independent sets of this bipartite conflict graph. Denote last-head-parity edges by Good and the other bank by Bad. A capacitated matching from Bad demands to neighboring Good capacities yields an upper bound on the gain over Good equal to total unmatched demand. This follows either from maximum flow / minimum weighted vertex cover or directly: every selected bad demand can be charged to its distinct unselected good partners, up to any unmatched amount.

Let T be the set of all n regular coordinates, U_i=T−{i}, V_ij=T−{i,j}. T is a bad head. Its n incoming bad edges each have weight P. Their one outgoing good neighbor at T has capacity bP. The n−1 good edges entering each U_i are additional neighbors, each of capacity P/R_i.

Every other bad head S omits at least one regular coordinate unless it is T (the full top is a good head). Thus its local outgoing good capacity is w(S) Σ_(i notin S)r_i≥n w(S)≥|S|w(S), enough for all incoming bad demands at S. Each outgoing good edge is assigned only by its own tail; these local assignments are disjoint. Make one deliberate exception in the choice of capacity, not the amount: for S=V_ij assign its entire incoming bad demand solely to the good edge adding the exceptional coordinate. This edge has capacity b w(V_ij)≥(n−2)w(V_ij). It leaves all regular edges V_ij→U_i or V_ij→U_j untouched.

Consequently the n demands at T can use independently the free capacity (n−1)P/R_i entering each U_i, and jointly the capacity bP of the edge from T to the full top. Since R_i≥n, each independent capacity is at most its own demand P. Filling independent capacities first, then the shared one, leaves exactly G unmet. All other bad demand has been covered. Therefore the maximum saved weight is at most Good+G.

## 2. Matching switch witness

Start with the alternating bit assignment that saves every Good edge. Flip the bits at T and every U_i. The n bad edges U_i→T now all match and gain nP. The formerly saved edge T→top loses bP. The good incoming edges into U_i lose (n−1)P/R_i. No other formerly saved edge can change: U_i were good heads, T was a bad head, and a good outgoing edge from T can only reach the top. Thus the gain is at least the expression inside max. If negative, keep Good instead. The two bounds coincide, proving the theorem.

For equal R and b=n−1 this is max(0,R^(n−1)[R−n(n−1)]), exactly the gain exhibited in the source but there checked only on special finite controls. For unequal R it is the harmonic/reciprocal budget, not the smallest R alone, that decides the seam. For b=n−2 the threshold is (n−1)Σ1/R_i≥2.

## 3. Checks and archive translations

An independent literal weighted conflict maxflow was run on 168 profiles (n=2..6, exceptional factors from max(1,n−2) through n, unequal deterministic pseudorandom R_i≥n). All matched, including 63 with positive gain. No numerical optimization is used in the proof.

Three roots:
- [March 21 Kind-Pasteur path independence recurrence](https://github.com/eliottcassidy2000/math/commit/17694aa9d25a8a46bd1b876ee71f10785677c3e8): independent sets give a precise conflict dual, not a scalar proxy (the chemistry analogy itself is not needed).
- [July 5 Mac-mini tower validity/CRT audit](https://github.com/eliottcassidy2000/math/commit/0ffdb61a8cc0406629d6c43617a20508a8788fbd): complementary regimes must be kept separate; here capacities are routed through the exceptional edge before allocating the shared top seam.
- [July 17 Kind-Pasteur two-pole tail decomposition](https://github.com/eliottcassidy2000/math/commit/f2d141c2c1214e558167e82682431c137a46b573): retain named local debts and their sum; the reciprocal sum appears literally via each predecessor's capacity.
- Peer [corner flow for Morse score shelves](https://github.com/eliottcassidy2000/each-problem/commit/52761e3eabd0a582611976dbd99a199366c5baf2) likewise resolves a structural cutoff with a prescribed capacity. Peer [shared denominator catchment](https://github.com/eliottcassidy2000/each-problem/commit/58adf1fecbcf88dcb5aa6666d43a5c7eb35e3835) similarly pools a shared budget instead of double-charging it. Neither is the cube proof.

Next: when b<n−2, the reserve V_ij can no longer route all local demand into its exceptional edge, so earlier two-level exchanges enter. Determine exact condition with that extra depth. This is the complete-coordinate repair model, not a proof about arbitrary CRT cycle observers, Collatz, or π.

```js
function gain(R,b){let n=R.length,m=n+1,r=[...R,b],Q=1<<m,good=[],bad=[],w=Array(Q).fill(1);for(let s=1;s<Q;s++)for(let i=0;i<m;i++)if(s>>i&1)w[s]*=r[i];function pc(s){let c=0;while(s){s&=s-1;c++}return c}for(let s=0;s<Q;s++)for(let i=0;i<m;i++)if(!(s>>i&1)){let t=s|(1<<i);(pc(t)%2===m%2?good:bad).push([s,t,w[t]])}let source=bad.length+good.length,sink=source+1,N=sink+1,G=Array.from({length:N},()=>[]),B=bad.reduce((a,b)=>a+b[2],0),W=B+good.reduce((a,b)=>a+b[2],0);function add(u,v,c){let e=[v,c,G[v].length],f=[u,0,G[u].length];G[u].push(e);G[v].push(f)}
for(let i=0;i<bad.length;i++){add(source,i,bad[i][2]);for(let j=0;j<good.length;j++)if(bad[i][1]===good[j][0]||bad[i][0]===good[j][1])add(i,bad.length+j,W)}for(let j=0;j<good.length;j++)add(bad.length+j,sink,good[j][2]);let flow=0;
while(true){let lev=Array(N).fill(-1),q=[source];lev[source]=0;for(let u of q)for(let [v,c]of G[u])if(c>0&&lev[v]<0){lev[v]=lev[u]+1;q.push(v)}if(lev[sink]<0)break;let it=Array(N).fill(0);function dfs(u,f){if(u===sink)return f;for(;it[u]<G[u].length;it[u]++){let e=G[u][it[u]],[v,c,j]=e;if(c>0&&lev[v]===lev[u]+1){let d=dfs(v,Math.min(f,c));if(d){e[1]-=d;G[v][j][1]+=d;return d}}}return 0}let f;while(f=dfs(source,W))flow+=f}return B-flow}
let seed=123456,checks=0,pos=0;function rnd(k){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor(seed/4294967296*k)}for(let n=2;n<=6;n++)for(let b=Math.max(1,n-2);b<=n;b++)for(let j=0;j<12;j++){let R=Array.from({length:n},()=>n+rnd(18)),P=R.reduce((a,b)=>a*b,1),expect=Math.max(0,(n-b)*P-(n-1)*R.reduce((a,b)=>a+P/b,0)),z=gain(R,b);if(z!==expect)throw Error(JSON.stringify({R,b,z,expect}));checks++;pos+=z>0}console.log({checks,pos})
```
