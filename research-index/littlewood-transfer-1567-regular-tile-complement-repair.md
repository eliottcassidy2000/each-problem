# Transfer 1567 — every regular tiling-complement has a two-chord repair

Source [Oracle May29 S2](https://github.com/eliottcassidy2000/math/commit/989c367b34ca84937750a9f43dfe38195cbf6744), actual1303/raw1304. The archived score formula for the physical tile complement is useful, but the claimed axiom equating complement to vertex-reversed converse is false: on any reflection-fixed chord (e.g. the two endpoints for n≥3), grid reflection carries the tile bit over while physical complement reverses it. Keep these operations separate.

## Theorem

Let T be a regular tournament of odd order n=2m+1≥3 with a named directed Hamilton spine s=v₀→...→v_(n−1)=t. Let C reverse precisely the nonspine arcs. Call the chart closed if t→s, else nonclosed.

* Every C(T) can be repaired to a regular tournament by at most two nonspine arc reversals, without changing the named spine.
* If T is closed, minimum repair is one flip of s→t in C(T), unique. The resulting closed chart S(T) is obtained by complementing every nonspine arc except endpoint chord st; S is an involution.
* If T is nonclosed, minimum repair is two flips. The exact nearest repair count is r(T)=# internal w with t→w→s in T. Each qualifies automatically as a two-chord witness (neither contact is a spine edge). The repairs are all distinct and the resulting chart is closed.
* The marked two-chord repair maps form a bipartite graph on regular closed and nonclosed charts, with degrees r(T). Nonclosed degree is between 1 and m; closed degree is at most m−1. Thus the fraction of closed charts among all regular fixed-spine charts is at least 1/m.
* For n≥5, in a closed chart define x(T) as the number of its two internal endpoint neighbors v₁,v_(n−2) for which s→w→t. The closed involution has the exact laws r(S(T))=r(T)+1−x(T), x(S(T))=2−x(T). Hence x=0 and x=2 occur equally often, with mean x=1. This is an endpoint identity under uniform closed chart weighting, not a statement about uniform tournament isomorphism classes.

## Proof

Full converse negates the centered scores; restoring a directed spine increases the start outdegree by one and reduces the end by one, with every internal degree unchanged. Since T is regular, C(T) has scores m+1 at s and m−1 at t. Its regularity repair must remove one outdegree unit at s and add it at t. A single flip can do this iff the arc s→t occurs in C(T), equivalent to T being closed.

Otherwise a two-flip solution must be exactly the reversal of two edges of a directed path s→w→t in C(T): the divergence vector is −e_s+e_t, and the only way two signed transfers have that divergence is cancellation at one intermediate site. Requiring that both edges be chords means exactly t→w→s in T. The two endpoint neighbors cannot satisfy this because the original spine contains s→v₁ and v_(n−2)→t. In a nonclosed chart, t has m outgoing contacts and s has m incoming contacts within the 2m−1 internal sites; their intersection has size at least one and at most m. Thus a two-chord repair always exists, with precisely r(T) choices. Two different w produce different arc sets, hence different labeled regular charts.

For each named w, define R_w to complement all nonspine edges except tw and ws. This is an involution, and retains t→w→s when that contact condition holds. It toggles st because w is not an endpoint. Its output is regular by the same divergence repair; thus R_w gives an undirected edge between the closed and nonclosed sets, applicable in both directions. On a closed chart t has m−1 outgoing internal contacts and s has m−1 incoming internal contacts, so r(T)≤m−1. Sum the marked degrees over either side to deduce #nonclosed≤(m−1)#closed. For m=1 only the unique closed cyclic triangle exists.

For closed T, put A={w: t→w}, B={w:w→s}, internal w. Their sizes are both m−1 and intersection r(T). Their simultaneous complement among internal vertices has size (2m−1)−[2(m−1)−r]=r+1. The latter is precisely s→w→t. Under S, every such contact transforms to t→w→s unless w is one of the two named endpoint neighbors. The endpoint chord remains unchanged and the adjacent path contact is not flipped. Thus r(S(T))=r(T)+1−x(T). For each of those two distinct neighbors when n≥5, one contact is on the spine and the other toggles, giving x(S)=2−x. This proves the symmetry and exact average.

## Exact replay

Enumerate regular fixed-spine charts by incremental degree constraints. At n=3,5,7,9 the nonclosed/closed counts are 0/1, 1/2, 31/60, 11005/18152. Total marked two-chord repairs on each side are 0, 1, 58, 26732. For n=9 the closed x-histogram is (4672,8808,4672); closed degree bounds are actually sharp in this census. All checks reproduce the identities. The 29,252 charts are not labeled tournament totals, and the explicit lower bound 1/m does not assert the asymptotic value.
```javascript
function replay(n){let m=(n-1)/2,A=Array.from({length:n},()=>Array(n).fill(0)),d=Array(n).fill(0),free=Array(n).fill(0),edges=[];for(let i=0;i<n-1;i++){A[i][i+1]=1;d[i]++}for(let i=0;i<n;i++)for(let j=i+2;j<n;j++){edges.push([i,j]);free[i]++;free[j]++}
let count=[0,0],hist=[Array(m+1).fill(0),Array(m+1).fill(0)],xhist=[0,0,0],checks=0;
function ok(i){return d[i]<=m&&d[i]+free[i]>=m}
function dfs(k){if(k===edges.length){let c=A[n-1][0],r=0,x=0;for(let w=1;w<n-1;w++){if(A[n-1][w]&&A[w][0])r++;if((w===1||w===n-2)&&A[0][w]&&A[w][n-1])x++}count[c]++;hist[c][r]++;if(c===1){if(r>m-1)throw "closed";xhist[x]++;if(n>=5){let rs=0;for(let w=2;w<n-2;w++)if(A[0][w]&&A[w][n-1])rs++;if(rs!==r+1-x)throw "S";checks++}}else if(r<1||r>m)throw "open";return}
let [i,j]=edges[k];free[i]--;free[j]--;for(let v=0;v<=1;v++){A[i][j]=v;A[j][i]=1-v;d[i]+=v;d[j]+=1-v;if(ok(i)&&ok(j))dfs(k+1);d[i]-=v;d[j]-=1-v;}free[i]++;free[j]++}
if(n>=3)dfs(0);let sums=hist.map(h=>h.reduce((s,a,i)=>s+i*a,0));if(sums[0]!==sums[1]||n>=5&&xhist[1]+2*xhist[2]!==count[1])throw [count,sums,xhist];return {n,count,hist,xhist,sums,checks}}
for(let n of [3,5,7,9])console.log(replay(n));
```
Independent review PASS (incidence divergence, nearest repair classification, bipartite involutions, and balanced endpoint-neighbor mark).

## Crosswalk

* [Prior exact endpoint triangle law](https://github.com/eliottcassidy2000/each-problem/commit/4cce4bfec0e8d163fa39844814085c3c8f9f5f4d) proves the one-triangle loss on C(T). Repair supplies the next constructive step.
* [Old named endpoint walk](https://github.com/eliottcassidy2000/math/blob/e19c12415f1d902392224c9125b2396f275cf5f5/04-computation/lean/TournamentH7/TournamentH7/LRCPairWalk.lean) suggests keeping the two endpoint neighbors rather than collapsing the score defect.
* [Peer forest score-fiber move theorem](https://github.com/eliottcassidy2000/each-problem/commit/139186e6d7da0df542ff30659d1003c2d44334c7) gives connectivity inside a fixed score fiber by triangles and induced squares; the new repair connects regularity after an almost-global involution.
* [Old path-reversal degree drop](https://github.com/eliottcassidy2000/math/commit/5687d76c1c1fe69e7ba217917d737937df668203) provides the same incidence accounting from the perspective of a path rather than the tile complement.
No claim of a new Lean build, ordinary converse equivalence, or per-isomorphism-class bound on Hamilton cycles.
