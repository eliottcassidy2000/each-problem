# Full named weighted degree margins: an exact minimum feedback tariff

Transfer 898/5413, index 634, [Opus March 19 S92c](https://github.com/eliottcassidy2000/math/commit/5da38a56943d80d1c857ea32cfd8a884c6ab2b36). Read the source and recorded demo. This closes the weighted full-incidence question asked after [the divergence-only sharp certificate](https://github.com/eliottcassidy2000/each-problem/commit/cf674f5130e9b02c5bddd214e43d64233458d982).

Fix n labeled vertices with prescribed out-masses a_i≥0, in-masses b_i≥0, Σa_i=Σb_i=M. Edges are loopless weighted directed arcs, antiparallel arcs allowed; parallel arcs may be aggregated. For integer margins, everything below holds with integer weights. This is NOT the simple-unweighted or oriented-only feedback optimization.

For an order π define the deficit

R(π)=max(0,max_k [b_(π_k)−Σ_(j<k)(a_(π_j)−b_(π_j))]).

Define the canonical order π*: first all sites a_i≥b_i sorted by b_i increasing, then all a_i<b_i sorted by a_i decreasing, arbitrary ties.

## Theorem

1. Loopless weighted degree realization exists iff a_i+b_i≤M for all i.
2. For any feasible degree summary, the minimum mass of backward arcs over realizations with a **fixed** order π equals R(π).
3. The minimum of R(π) over all orders is R(π*). In particular a DAG realizes the summary iff R(π*)=0. The sharp minimum weight of a feedback arc set, over every realization with these margins, equals R(π*).

Importantly, for an existing graph any feedback arc set has weight at least this tariff. The theorem says some realization attains it, not that the input graph does. It is stronger than checking divergence plus total mass only.

## Proof, including the weighted lifting

Temporarily allow self-loops and charge every non-forward arc (including a loop). In the two-shore transportation graph, forward supplies at positions i<j can serve demands at j. The first k demands can be served only by the first k−1 supplies. Thus at least b_(π_k)−Σ_(j<k)(a_(π_j)−b_(π_j)) of that prefix demand must be served non-forward. The maximum forward served mass is exactly M−R(π): process demands in order, consuming as much earlier supply as available, then opening the current supply. If L_k is the accumulated unserved demand through step k, the earlier available supply is Σ_(j<k)(a−b)+L_(k−1). Hence L_k=max(L_(k−1), b_k−Σ_(j<k)(a−b)), starting L_0=0. At the end L_n=R(π). Match the remaining supply to remaining demand arbitrarily. No extra forward pair is available, by maximality of the earlier matching.

Now eliminate loops. Necessity of a_i+b_i≤M is immediate in a loopless graph. If an optimal transportation realization has a loop of weight l>0 at i, its weight outside i is M−a_i−b_i+l≥l. Select any positive arc x→y outside i (x,y can coincide), replace an equal mass of i→i and x→y by x→i and i→y. This preserves margins and reduces total loop mass. It cannot increase weak-backward cost because
1[x≥i]+1[i≥y] ≤ 1+1[x≥y]
in the prescribed linear order, with equality or improvement in every case. Parallel weights may be aggregated. To remove all of i's loop weight, use outside arcs until the loop is gone; the replacement arcs touch i and no new loops are created. Repeat at each looped vertex. A finite procedure exists (at a fixed i each step exhausts a loop or an as-yet unused outside arc); in the integer case use integral amounts. The resulting loopless graph is feasible and its backward cost is still the lower bound R(π). This also proves part 1 by starting from any transportation matrix.

To minimize R(π), view vertex i as a job requiring b_i units of available capital before it executes and afterwards replacing them by a_i units. It changes capital by g_i=a_i−b_i. The least capital to execute i,j in order is max(b_i,b_j−g_i). For two nonnegative gains, b_i≤b_j gives this quantity ≤b_j≤the reverse-order requirement. For a gain i and a loss j, each of b_i and b_j−g_i is ≤max(b_j,b_i−g_j), so gain first is no worse. For two losses, reverse the two-job sequence and exchange requirements and rewards: the final required capital is the initial requirement plus g_i+g_j, independent of order. The reversed jobs are gains, so ascending reversed requirement a means decreasing original reward a. Thus each adjacent inversion of π* can be swapped out without increasing the necessary capital, independently of the rest of the sequence. This proves optimality. All integer data use integral flow.

Finally, any deleted edge set rendering a graph acyclic has a residual topological order. Every original backward arc in that order must be deleted, so its deletion cost is ≥R(π*). Conversely construct the fixed-order optimum at π*, delete exactly its backward arcs, and the remainder is acyclic. Thus the minimum over all weighted realizations is the stated sharp quantity.

## Logarithmic dynamic observer

Each leaf carries the pair (g_i,b_i). A sequence X carries (g_X,R_X): its total gain and its required initial capital. Concatenation is the associative max-plus product
(g_X,R_X)*(g_Y,R_Y)=(g_X+g_Y,max(R_X,R_Y−g_X)).
Identity (0,0) is valid for physical job sequences because their R≥max(0,−g). The input's total gains are always zero. An augmented balanced search tree ordered by the canonical keys (gain class, b ascending / a descending, label) maintains the aggregate at its root. On any positive-weight arc insertion/deletion update exactly two degree pairs by removing their old keys and reinserting their new keys. O(log n) tree operations, O(n) words, exact one-sided certificate and feedback tariff. Only genuine nonnegative edge deletions are allowed (their validity must be supplied separately); degree summaries do not certify deletion validity.

This weighted summary test does NOT yield exact cycle existence in an arbitrary input, because R=0 means at least one DAG realization exists. It strictly improves the earlier mass certificate. Example on four vertices: arcs 0→1, 1→2, 2→1, vertex 3 isolated. a=(1,1,1,0), b=(0,2,1,0). Divergence=(1,−1,0,0), M=G=3 so the previous test is silent. The optimal ordered deficit is 1, forcing a cycle in every realization. With an antiparallel prohibition the same lower bound is still necessary; attainability for R>0 may fail. For R=0 the constructed DAG is automatically oriented.

## Exhaustive replay

For n=2..4 and total mass M=0..6, enumerate every nonnegative integer loopless adjacency-weight matrix of that total mass. Group by exact named out/in margins. For every one of the 19,516 matrices and every vertex order, retain the smallest backward mass in its fiber. There are 9,634 distinct margin fibers and 215,480 fixed-order optimality checks. All match R(π); all the global minima match the canonical order formula. No sample of external systems.

```js

function order(a,b){return [...a.keys()].sort((i,j)=>{let gi=a[i]>=b[i],gj=a[j]>=b[j];if(gi!==gj)return gi?-1:1;return gi?b[i]-b[j]:a[j]-a[i]})}
function R(a,b,o){let x=0,y=0;for(let i of o){y=Math.max(y,b[i]-x);x+=a[i]-b[i]}return y}
function perms(v){if(!v.length)return [[]];return v.flatMap((x,i)=>perms(v.filter((_,j)=>i!==j)).map(t=>[x,...t]))}
function comps(n,m,cb,a=[]){if(n===1){cb([...a,m]);return}for(let j=0;j<=m;j++)comps(n-1,m-j,cb,[...a,j])}
let checks=0,matrices=0,degreeBanks=0,fixedChecks=0;
for(let n=2;n<=4;n++){let E=[];for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(i!==j)E.push([i,j]);let P=perms([...Array(n).keys()]),ranks=P.map(o=>o.reduce((r,x,i)=>(r[x]=i,r),[]));let bank=new Map;for(let M=0;M<=6;M++)comps(E.length,M,w=>{let a=Array(n).fill(0),b=Array(n).fill(0);E.forEach(([i,j],k)=>{a[i]+=w[k];b[j]+=w[k]});let key=a.join(",")+"|"+b.join(","),v=bank.get(key);if(!v){v={a,b,cost:P.map(()=>Infinity)};bank.set(key,v)};ranks.forEach((r,k)=>{let c=0;E.forEach(([i,j],l)=>{if(r[i]>r[j])c+=w[l]});v.cost[k]=Math.min(v.cost[k],c)});matrices++});for(let {a,b,cost} of bank.values()){let g=R(a,b,order(a,b));if(g!==Math.min(...cost))throw Error("greedy");checks++;P.forEach((o,k)=>{if(R(a,b,o)!==cost[k])throw Error("fixed order");fixedChecks++})}degreeBanks+=bank.size}
({matrices,checks,degreeBanks,fixedChecks})
```

## Archaeology, audit, and links

The source log itself reports 48/50 "filter bubbles" during diverse browsing, a normal-DAG max signal 20 labeled "below threshold" although threshold=3, and all four yield edges of the supposed vehicle deadlock printed "ok." The 528,768 edges/sec measurement is a heuristic score-update benchmark, and 387,967 "cycles found" counts alerts, not distinct or verified cycles. The theorem above is restricted to finite directed weighted graphs and does not validate operational fraud or safety detection. Real-world labels and dynamic semantics require separate modeling.

Three archive lenses:
- [W13 sheet prefix floor](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/04-computation/lrc13_w13_sheet_edge_cover_h24_codex_S10.py): the needed initial chips are the prefix deficit; here optimal ordering turns the same max-plus monoid into a dynamic tree.
- [Two-shore score-component classification](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/research/littlewood-crypto214-tournament-two-shore-score-component-classification.md): the joint out/in carrier is the correct transportation geometry, not independent score lists. Here the triangular forward graph makes Hall's nested cuts explicit.
- [Universal fixed-volume boundary squares](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/research/hadamard-universal-fixed-volume-boundary-squares-20261223.md): unit capacities introduce separate cut obstructions. Our unlimited edge mass is exactly the assumption that allows a single prefix deficit and the loop-switch repair.

The [peer's restricted exact streaming interface](https://github.com/eliottcassidy2000/each-problem/commit/338da8a68d8018636ad6367c3c769d8cc30347a9) is still required for complete detection under small-interface assumptions. This result closes the summary-only weighted incidence question. For tournaments or simple unit-capacity digraphs the next test is whether a finite bank of marked cut constraints can replace the universal greedy order argument.
