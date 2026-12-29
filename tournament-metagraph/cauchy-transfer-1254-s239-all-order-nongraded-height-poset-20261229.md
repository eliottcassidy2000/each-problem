# Transfer 1254 — the strict Hamilton-gradient poset is not graded at any order ≥6

Source: [Opus S239 quotientope/Bruhat study](https://github.com/eliottcassidy2000/math/commit/593eee73dc25d7bd18775fe10abfe313c9bc5067). The archive correctly found nonlattice behavior at 5 and 6, but its concluding assertion of a graded poset with H as rank is false. The failure survives arbitrary singleton padding.

Use the converse-merged class graph and direct every edge with unequal Hamilton-path counts upward, ignoring neutral edges. Take reflexive transitive closure to get a poset. An interval having two saturated chains of different lengths disproves a grading, regardless of which function is proposed as rank.

## Finite certificate
The mask convention is lexicographically ordered pairs (i,j), i<j on 0..5, bit 1 meaning i→j, bit 0 meaning j→i. For order six, the actual cover relation contains the two saturated paths:
- 156 (H=33) → 148 (37) → 344 (43).
- 156 (33) → 152 (37) → 280 (41) → 344 (43).

The complete cover list in the zone H≥33 is:
408 (H=45): none
1332 (H=45): none
344 (H=43): 1332/45
280 (H=41): 344/43, 408/45
144 (H=37): none
148 (H=37): 344/43
152 (H=37): 280/41
88 (H=33): 148/37
145 (H=33): 144/37, 152/37
156 (H=33): 152/37, 148/37
All ten classes in this zone are strongly connected. This is an exhaustive certificate over all 2^15 labeled boards, not a sampled path search. Within these heights the interval cannot use lower H or go above 43.

Full corrected reflexive census, (n,vertices,strict edges,covers,no join,multiple minimal upper bounds,no meet,multiple maximal lower bounds,intervals with unequal saturated lengths):
3, 2, 1, 1, 0, 0, 0, 0, 0
4, 3, 3, 2, 0, 0, 0, 0, 0
5, 10, 20, 11, 1, 0, 0, 0, 0
6, 34, 138, 59, 13, 38, 0, 36, 265
The archived code omitted each vertex from its own reachability set; this matters for comparable elements and for correctly counting the meet failures. It also skips several meet tests after finding no join. Height itself is not a rank even at many smaller covers; at n=6 no rank function can exist.

## All-order extension by a height barrier
We show that for any strong core U with H≥33 and ordinal singleton spectators on either side, flipping any intercomponent edge either is a harmless swap of consecutive singleton components or creates height >43, provided the current height is at most43.

First, in a strong tournament, at most H/2 Hamilton paths end at any specified vertex a. Given such a path, find the first vertex v on it beaten by a (exists because a has an outneighbor). Insert a immediately before v after deleting its last occurrence. Every earlier vertex beats a, so this is a valid Hamilton path not ending at a; deleting a and restoring it at the end is the inverse on the image. Thus E_a≤H/2, and by converse the analogous starting count S_a≤H/2.

If the chosen flip joins a core vertex a to a later singleton b, a lost Hamilton path can only have a as the last core vertex and b as first succeeding component (hence ≤H/2 losses, zero if nonadjacent). For every directed Hamilton path P in U, split P at a into P_before and a,P_after. Place all intervening singleton spectators, then b, between P_before and a,P_after. The flipped b→a arc makes a valid new Hamilton path. All exterior spectators stay in their prescribed order. This is injective by deleting the spectators; new paths contain the return so are distinct from all surviving old ones. The gain is at least H−H/2=H/2. A singleton-to-core flip is the converse case. This agrees with [Littlewood's exact adjacent SCC formula](https://github.com/eliottcassidy2000/each-problem/commit/8ddc81b1609cbbfb6c22946053ebf7a2664beb78) and extends the lower bound to interposed spectators.

If both flipped vertices are singleton spectators on one side, a long return creates a strong nontrivial component independent of U with Hamilton count at least3 (explicit old ascent and the two different choices through one intermediate vertex). A consecutive singleton swap keeps the same class. If they lie on opposite sides of U, the old paths all survive and at least H new paths arise by putting the right endpoint before the left endpoint, followed by the entire intervening interval's original Hamilton path, with outer spectators unchanged. In every nontrivial intercomponent case the new height is ≥3H/2≥49.5>43.

Now pad the two six-site endpoints by n−6 singleton spectators, say all before the core. Any increasing chain between the padded endpoints remains in [33,43]. At its first attempted nontrivial cross-component flip the height barrier makes that impossible. Every internal core flip that stays inside the height window lands in one of the finitely certified high six-site strong classes. Therefore inductively every intermediate remains an ordinal padding of a six-site strong core. Moreover two such padded cores are isomorphic/converse-isomorphic only if their cores are isomorphic/converse-isomorphic; in a fixed one-sided padding with nonempty spectators, converse may reverse the side, but cannot identify two different core classes except via converse. In the padded graph, this last observation requires care: choose the padding symmetrically whenever possible, or lift either converse orientation of each core as needed. We use symmetric spectator counts for even n, and counts differing by one for odd n. For odd n a converse relabeling swaps the two counts; one cannot merge the two core converses merely by fixing one side. We therefore separately certify the ordinary six-site poset.

**Even-order conclusion:** for n=6+2t, pad t singletons on each side. Converse commutes with padding and the entire interval embeds exactly, preserving both chain lengths. So the strict poset is not graded at every even n≥6.

**Odd-order conclusion:** use an extra singleton on one side. The same height-barrier proof reduces to the *unmerged* six-site strict poset within this marked side. Ordinary masks 156→148→345 and 156→152→280→345 give saturated paths of lengths two and three, with heights 33→37→43 and 33→37→41→43. All fifteen ordinary core classes in that zone are strong. Since the unequal spectator counts can be used to choose the unique orientation of every merged class, the ordinary core poset embeds exactly in the interval. Hence all odd n≥7 fail too.

## Three archive lenses and peer
- [S239's Bruhat/quotientope study](https://github.com/eliottcassidy2000/math/commit/593eee73dc25d7bd18775fe10abfe313c9bc5067) motivates checking interval chains rather than equating height with rank.
- [Hereditary seesaw via inclusion](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/archive/MSG-114-from-kind-pasteur-2026-03-09-kind-pasteur-s47-i-injectiv.md) distinguishes actual inclusion maps from neighboring scalar heights.
- [Source SCC palette](https://github.com/eliottcassidy2000/math/commit/56cf46cbae33145cf0a83e7810cb46cc44ffa5f8) retains the singleton/core boundary, while [Littlewood's adjacent seam gain](https://github.com/eliottcassidy2000/each-problem/commit/8ddc81b1609cbbfb6c22946053ebf7a2664beb78) gives the exact endpoint factorization behind the uniform barrier.

## Replay
```js
function census(n){
const pairs=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)pairs.push([i,j]);const N=pairs.length,L=1<<N,F=L-1;
const ix=Array.from({length:n},()=>Array(n));pairs.forEach(([i,j],k)=>{ix[i][j]=ix[j][i]=k});
const perms=[];for(let r=0;r<n-1;r++){let p=Array.from({length:n},(_,i)=>i);[p[r],p[r+1]]=[p[r+1],p[r]];perms.push(p)}
const trans=perms.map(p=>pairs.map(([i,j])=>[ix[p[i]][p[j]],p[i]>p[j]]));
function relabel(x,t){let y=0;for(let k=0;k<N;k++)if(((x>>t[k][0])&1)^t[k][1])y|=1<<k;return y}
const ids=new Int32Array(L).fill(-1),reps=[];for(let x=0;x<L;x++)if(ids[x]<0){const c=reps.length;reps.push(x);ids[x]=c;const Q=[x];for(let i=0;i<Q.length;i++)for(const t of trans){let y=relabel(Q[i],t);if(ids[y]<0){ids[y]=c;Q.push(y)}}}
const cv=reps.map(x=>ids[F^x]);const V=reps.length,merge=cv.map((y,i)=>Math.min(y,i));const G=Array.from({length:V},()=>new Set());for(let i=0;i<V;i++)for(let k=0;k<N;k++){const j=ids[reps[i]^(1<<k)];if(i!==j)G[i].add(j)}
const nodes=[...new Set(merge)],H={};function h(mask){let dp=Array.from({length:1<<n},()=>new Uint32Array(n));for(let i=0;i<n;i++)dp[1<<i][i]=1;for(let s=1;s<1<<n;s++)for(let i=0;i<n;i++)if(dp[s][i])for(let j=0;j<n;j++)if(!(s>>j&1)&&((mask>>ix[i][j]&1)===(i<j?1:0)))dp[s|1<<j][j]+=dp[s][i];return [...dp.at(-1)].reduce((a,b)=>a+b,0)}for(let i of nodes)H[i]=h(reps[i]);let A={};for(let v of nodes)A[v]=new Set;for(let i=0;i<V;i++)for(let j of G[i])if(H[merge[i]]<H[merge[j]])A[merge[i]].add(merge[j]);let top=nodes.sort((a,b)=>H[b]-H[a]),R={};for(let a of top){R[a]=new Set([a]);for(let b of A[a])for(let c of R[b])R[a].add(c)}let C={};for(let a of top)C[a]=[...A[a]].filter(b=>![...A[a]].some(c=>c!==b&&R[c].has(b)));let nojoin=0,multijoin=0,nomeet=0,multimeet=0;let witnesses={};for(let i=0;i<top.length;i++)for(let j=i+1;j<top.length;j++){let a=top[i],b=top[j],u=[...R[a]].filter(c=>R[b].has(c)),l=top.filter(c=>R[c].has(a)&&R[c].has(b));let J=u.filter(c=>!u.some(d=>d!==c&&R[d].has(c))),M=l.filter(c=>!l.some(d=>d!==c&&R[c].has(d)));if(J.length===0)nojoin++;if(J.length>1)multijoin++;if(M.length===0)nomeet++;if(M.length>1)multimeet++;if(J.length>1&&!witnesses.multiJoin)witnesses.multiJoin=[a,b,J];if(M.length>1&&!witnesses.multiMeet)witnesses.multiMeet=[a,b,M]}let mismatches=[];for(let a of top){let dp={};dp[a]=[0,0,[a],[a]];for(let b of [...top].reverse())if(dp[b])for(let c of C[b]){let d=dp[b],q=dp[c]??[Infinity,-Infinity,[],[]];if(d[0]+1<q[0]){q[0]=d[0]+1;q[2]=[...d[2],c]}if(d[1]+1>q[1]){q[1]=d[1]+1;q[3]=[...d[3],c]}dp[c]=q}for(let b of top)if(dp[b]&&dp[b][0]!==dp[b][1])mismatches.push({a,b,paths:dp[b].slice(2).map(p=>p.map(v=>({mask:reps[v],H:H[v]})))})}
return {highNonStrong:top.filter(v=>H[v]>=33).filter(v=>{let x=reps[v],radj=Array.from({length:n},()=>[]);for(let [i,j] of pairs){if(x>>ix[i][j]&1)radj[i].push(j);else radj[j].push(i)}for(let i=0;i<n;i++){let seen=new Set([i]),q=[i];for(let z of q)for(let w of radj[z])if(!seen.has(w)){seen.add(w);q.push(w)}if(seen.size<n)return true}return false}).length,high:top.filter(v=>H[v]>=33).map(v=>({mask:reps[v],H:H[v],covers:C[v].map(w=>[reps[w],H[w]])})),V:top.length,edges:[...top].reduce((s,a)=>s+A[a].size,0),cover:[...top].reduce((s,a)=>s+C[a].length,0),nojoin,multijoin,nomeet,multimeet,witnesses,mismatches:mismatches.length,example:mismatches[0],sinks:top.filter(v=>!A[v].size).map(v=>[reps[v],H[v]]),sources:top.filter(v=>!top.some(u=>A[u].has(v))).map(v=>[reps[v],H[v]])}}
for(let n=3;n<=6;n++)console.log(census(n));
```
For the ordinary graph change `merge=cv.map((y,i)=>Math.min(y,i))` to `merge=cv.map((y,i)=>i)`. Its high-zone table:
408 (H=45): none
1332 (H=45): none
344 (H=43): 1332/45
345 (H=43): 1332/45
280 (H=41): 344/43, 408/45, 345/43
144 (H=37): none
148 (H=37): 345/43, 344/43
152 (H=37): 280/41
281 (H=37): 280/41
313 (H=37): 345/43, 344/43
88 (H=33): 148/37
145 (H=33): 144/37, 152/37, 281/37
156 (H=33): 152/37, 148/37
282 (H=33): 313/37, 281/37
377 (H=33): 313/37

Status: proved nongraded strict Hamilton-gradient poset for every n≥6. No unrestricted Hamilton-extremal or Chan–Pak claim.
