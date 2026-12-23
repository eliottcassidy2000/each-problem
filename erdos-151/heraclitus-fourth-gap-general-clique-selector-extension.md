# Erdős #151: remove K4-free hypothesis from fourth-gap exclusion via literal selector reinsertion

2026-12-23. This completes the next conditional step after our [two-vertex tariff and K4-free peeling](https://github.com/eliottcassidy2000/each-problem/commit/a6a55679dd7723d7303b40044c8a6a540239c78b). **For a minimum counterexample of arbitrary clique number, if consecutive Ramsey gaps do not increase, some degree is at least Δ+5.** The earlier result required K4-free. We replace two-color-all-triangles reinsertion by a strictly weaker literal maximal-clique selector extension, and verify its tiny complete local bank.

## 1. Pair upper price does not require triangle-free G

Use previous notation n=N(b)+1, Δ=N(b)−N(b−1), Δ_-=N(b−1)−N(b−2), δ=Δ−Δ_-, s_v=d(v)−Δ, and C_v nonisolated neighborhood (actual triangle-support sites). For adjacent safe pair u,v with q common neighbors W nonempty, P_u=C_u\(W∪{v}), P_v similarly. In arbitrary G force all W out of the eventual safe extension (even if some are not compulsory singleton fragments), and force all private bare-edge neighbors. Keep a maximum clique-safe set of G[P_u] and independently of G[P_v].

Why these are legal free sites for the pair fragment hitter: an ambient maximal clique meeting u and v has a fragment in W and is hit. A maximal clique meeting only u has either a forced site in W or a private fragment; if this consists of a bare singleton it was forced, and otherwise if entirely in P_u it is still maximal in G[P_u] because any extension there would extend the original clique. Hence the private safe set avoids it. The two private shores are disjoint, so no double charge. This proves
    t({u,v}) ≤ d(u)+d(v)−q−2−beta(G[P_u])−beta(G[P_v]).
Not necessarily equality now because some W could be spared, which only helps this bound. Combining with exact global lower bound t(A)≥Δ+Δ_-−1 yields
    q+beta(G[P_u])+beta(G[P_v]) ≤ s_u+s_v+δ−1.
Since P_u,P_v are proper induced graphs, beta≥H on them by minimum-order hypothesis, including empty sets. If all s≤4 and δ≤0, a four-page edge has s_u=s_v=4,q=4. Both α-free triangle-support degrees ≥8 would give |P_u|,|P_v|≥3 and hence beta at least2 on each, contradicting total private budget≤3. Thus **every four-page edge has an endpoint with original nonisolated link order at most7** in ANY minimum counterexample of this parameter range.

## 2. Universal literal selector extension on the marked 5–7 site link bank

Let L be a finite graph with no isolates, 5≤|L|≤7, maximum degree≤4 and at least one degree4 vertex. Let R be any triangle-free subset of its edges (the restriction of an outside red selector). Then there exists a subset S of vertices which is independent in R and intersects EVERY maximal clique of L having no red edge. This quantifies over all red triangle-free patterns, not only those arising from global selectors. We certify this exact finite lemma below.

Use it to reinsert a vertex v into G−v whose red spanning subgraph is triangle-free and hits every nontrivial maximal clique of G−v. Let L be the nonisolated part of the current open neighborhood. Choose S by the lemma, color exactly the corresponding spokes red. Other isolated neighbors of v are bare neighbors (their spoke lies in no triangle), so color all those spokes red too. A red triangle through v would require a red link edge internal to S, excluded; old red triangles stay absent. Every ambient maximal clique not containing v remains maximal in G−v and hence hit. Every ambient maximal clique containing v corresponds to a maximal clique of its neighborhood; if singleton isolated it is a red bare spoke, if it already has a red link edge it is hit, otherwise S meets its fragment and the new red spoke hits it. **No assumption that the blue graph is triangle-free is needed.** This is precisely why the extension can handle K4/K5/K6 links where a full NAE coloring might not extend.

## 3. Complete local finite proof, no graph library

Relabel a distinguished degree4 vertex as 0 with neighbors exactly 1,2,3,4. Any graph in the lemma has such a labeling, so enumeration of the edges within the remaining n−1 sites covers every case. Reject isolates and degrees>4. For each remaining graph list all maximal cliques, all literal triangles, and, for every candidate spoke subset S, its forbidden internal red edges plus the maximal cliques disjoint from S. For every red edge mask containing no triangle, test that at least one S has no internal red edge and that every disjoint maximal clique contains a red edge. These are precisely the two requirements; no quadratic approximation or sampled graph distribution.

Exact audited counts:
    n=5: 64 marked links,       6,820 triangle-free red patterns;
    n=6: 745 marked links,    263,106 triangle-free red patterns;
    n=7: 13,846 marked links, 16,700,115 triangle-free red patterns.
All passed. Total 14,655 marked links and 16,970,041 color-pattern checks. Finite replay (JavaScript; all masks fit in 32-bit integers):
```js
const pc=x=>x.toString(2).replace(/0/g,"").length;
for(let n=5;n<=7;n++){
 let fixed=[[0,1],[0,2],[0,3],[0,4]],varE=[];
 for(let i=1;i<n;i++)for(let j=i+1;j<n;j++)varE.push([i,j]);
 let count=0,patterns=0;
 for(let g=0;g<1<<varE.length;g++){
  let E=fixed.concat(varE.filter((_,k)=>g>>k&1)),M=E.length,adj=Array(n).fill(0);
  for(let [a,b] of E){adj[a]|=1<<b;adj[b]|=1<<a}
  if(adj.some(v=>!v||pc(v)>4))continue;
  count++;
  let cl=[],tri=[];
  for(let s=1;s<1<<n;s++){
   let ok=true;
   for(let i=0;i<n;i++)if((s>>i&1)&&((s&~(1<<i))&~adj[i])){ok=false;break}
   if(!ok)continue;
   let m=0;E.forEach(([a,b],e)=>{if((s>>a&1)&&(s>>b&1))m|=1<<e});
   if(pc(s)===3)tri.push(m);
   let ext=false;
   for(let i=0;i<n;i++)if(!(s>>i&1)&&(s&~adj[i])===0){ext=true;break}
   if(!ext)cl.push([s,m]);
  }
  let reads=[];
  for(let s=0;s<1<<n;s++){
   let ban=0;
   E.forEach(([a,b],e)=>{if((s>>a&1)&&(s>>b&1))ban|=1<<e});
   reads.push([ban,cl.filter(([C])=>!(C&s)).map(([C,m])=>m)]);
  }
  for(let r=0;r<1<<M;r++){
   if(tri.some(t=>(r&t)===t))continue;
   patterns++;
   if(!reads.some(([ban,must])=>!(ban&r)&&must.every(m=>m&r)))
    throw Error("selector extension failed");
  }
 }
 if(count!==[64,745,13846][n-5]||patterns!==[6820,263106,16700115][n-5])
   throw Error("census mismatch");
}
```
The graph's number of edges is at most14 by degree cap. The singleton maximal cliques are excluded by the no-isolates hypothesis, then handled separately in section2.

## 4. The unrestricted clique-number consequence

Assume minimum counterexample G with all s_v≤4, δ≤0. Every edge has at most4 pages. While an edge with four pages exists in the current induced graph, select one of its endpoints v with original triangle-support at most7 from section1. It still has exactly its four original pages (the cap is four), so its current nonisolated link contains a degree4 vertex. All link degrees are at most4 by original page cap. Current support is therefore a marked 5–7 site link of the just-verified lemma. Remove v. Continue until no four-page edges remain. At that point the [full Shannon all-three-page theorem](https://github.com/eliottcassidy2000/math/blob/96c90237a604ebd875d9570f9c980a1c19e62928/research/shannon-erdos151-all-three-page-graphs-heawood-fragment-exclusion.md) gives a selector with no clique-number restriction, via physical Heawood forbidden fragments. Reverse the vertex removals using section2. This gives a literal selector of all ambient maximal cliques and a triangle-free red graph. A red independent set of size H(n) is safe in G, a contradiction.

Hence at a nonincreasing Ramsey-gap jump, max d must be at least Δ+5 even if G contains K4s. No claim about the sign of δ at general Ramsey jumps; for δ>0 the prior Δ+4 lower bound and the ≥4-page edge tariff remain. The unrestricted #151 question is not solved.

## 5. Cross-archive connections

[High-girth local Folkman obstruction](https://github.com/eliottcassidy2000/each-problem/commit/3de1ac22726b5b0911f9c084247a744968e19714) warns that arbitrary local selector extension cannot hold; the finite marked link bank plus actual pair budget is what makes this proof work. [Triangle-boundary rank debt vs spoke split](https://github.com/eliottcassidy2000/each-problem/commit/471aace01376a75282c3fb322e68c74a5fc06923) distinguishes incidence-preserving moves from deleting physical edges; reinsertion here checks literal maximal fragments rather than assuming homotopy. [S20at score realization](https://github.com/eliottcassidy2000/each-problem/commit/04e10e63019f58ac048dfca58198c5f4b02739be) distinguishes a valid decoder from stronger optimum: this proof uses a selector extension rather than imposing unnecessary red/blue triangle-bichromatic extension. Shannon's stronger all-three-page result and the earlier degree-eight peeling method are the exact live inputs. Next target is δ=1,2 where some four-page endpoint orders can reach9 or10, and genuine five-page cores.
