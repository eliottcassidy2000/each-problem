# Odd-cycle pack quotient: general-rank capacity and the exact rank-four tournament obstruction

## Provenance and scope

Read [Fermat's actual HN three-phase circulation theorem](https://github.com/eliottcassidy2000/each-problem/commit/edb47e43e945923aec8e6f029529f475d534127c) and [Shannon's independently contemporaneous sharp rank-four bound](https://github.com/eliottcassidy2000/each-problem/commit/5979622f5db67ad9f4125b28e1644b9abcd4d772). This answers the follow-up whether the extremal sparse carrier can survive tournament completion. Use the full active graph: the union of every simple directed odd cycle of a finite oriented graph, excluding isolated vertices. For a tournament its signed packing count H is its Hamilton path count by Grinberg–Stanley. Let r be the binary cycle-space dimension e−v+c, with c weak components. All results below concern physical arcs, not an arbitrary selected intersection graph.

## General pack quotient

Suppose the graph has p vertex-disjoint directed odd cycles C_1,...,C_p, with p≥1. Their incidence vectors span a p-dimensional subspace L of the binary cycle space. In the zero coset, the only simple directed cycles are the p seed cycles, because a union of two or more of their edge sets is disconnected. In every nonzero coset, there is AT MOST ONE simple directed cycle, of either parity.

Proof: if D,E are two simple directed cycles in the same coset, the difference of their ordinary integer directed incidence vectors is supported on the union of the seed edges. It is a circulation (zero net flow). Along each seed, whose vertices are disjoint from those of other seeds, every vertex has one incoming and one outgoing seed arc, so the difference is a constant λ_i∈{−1,0,1}. If nonzero, one of D,E contains an entire directed seed cycle. A simple directed cycle containing all the arcs of another simple directed cycle equals that cycle. This contradicts the nonzero coset. Thus D=E. This does not require the whole binary cycle space to be spanned by the directed odd cycles.

If N_odd is the total number of simple directed odd cycles, then
    N_odd ≤ p + 2^(r−p) − 1.
In particular one disjoint pair gives the peer bound 2^(r−2)+1, but the whole named pack matters. Equivalently r ≥ p + ceil(log_2(N_odd−p+1)).

If the active graph is connected and p=r−1≥2, there is necessarily one additional odd cycle (otherwise the active graph is disjoint). The quotient shows it is unique, and connectedness says it meets every seed. Hence in this whole rank family the exact signed packing count is 3^(r−1)+2. A star of r−1 disjoint leaf odd cycles meeting a single central odd cycle at distinct sites attains it: take the central odd length at least max(3,r−1) and keep unused sites private. This extends the rank-three/four sharp sparse examples; the higher-rank formula is a conditional structural claim for p=r−1, not an assertion of the global maximum at every r.

## Rank four: independent proof of the nontriple bound

If no two odd cycles are disjoint, binary edge parity gives N_odd≤8, H≤17. If there is a disjoint pair C_1,C_2 but no triple pack, the quotient bound gives at most five odd cycles. In the five-cycle case let D_1,D_2,D_3 be the three extra cycles; their nonzero quotient vectors are the three points of F_2². The nonseed edge sets thus have xor zero, and each is nonempty. At most one pair of the D_i can be disjoint: if two are edge-disjoint, their union of nonseed edges is the third's nonseed edge set, so the third meets both.

A D_i can be disjoint from at most one seed (no triple). If all three are disjoint from a seed and two of them are disjoint from each other, those two must avoid opposite seeds (otherwise a triple would pack). Each such extra cycle meets the other seed through a nonseed edge incident to that seed: a simple directed cycle sharing a vertex but not equal to the seed must enter or leave the seed via an outside edge. The third D_i contains both nonseed edge sets, so meets both seeds, contradiction. Thus the disjoint-pair count is at most four: one seed pair, at most three seed-extra pairs and at most one extra-extra pair, with the possibility of five just excluded. For four or fewer cycles, their disjointness graph is triangle-free and has at most four edges. Therefore H≤27 if no triple pack. With a triple, the preceding p=r−1 law gives exactly 29. The sparse sharp star has cycles (0,1,2),(0,3,4),(1,5,6),(2,7,8). This independently answers Fermat's maximum question in agreement with Shannon's proof.

## Actual tournament completion obstruction

A connected active component is strongly connected: every arc lies in a directed cycle, so weak connectivity joins mutually reachable vertices. Its induced tournament is therefore strong on all n active sites, and all odd cycles in that induced tournament are counted. The [archived sharp cycle stock theorem](https://github.com/eliottcassidy2000/each-problem/commit/001e0fe3a856251fdd83bee713b37f875724015d), equivalently the classical Moon bound summed over odd lengths, gives
    floor((n−1)^2/4) ≤ N_odd.
Combined with the quotient this yields a general necessary rank tariff for a strong tournament with a p-cycle disjoint pack:
    r ≥ p + ceil(log_2(floor((n−1)^2/4)−p+1)).
In particular any p≥2 forces n≥3p; p=r−1 is impossible there since the bound on N_odd would be p+1, strictly less than floor((3p−1)^2/4). Thus the whole sparse extremal p=r−1 family cannot survive full tournament completion.

At rank four a disjoint pair is already impossible: n≥6 would force at least six odd cycles whereas the quotient allows at most five. Without a pair, N_odd≤8, so n≤6. We now have a finite classification; there is no extrapolation beyond six. Exhaustive labeled tournament enumeration for n=3,4,5,6 with literal minimum-start cycle DFS gives: only n=5 occurs, with exactly 120 labeled rank-four connected active tournaments and H=9 in every case. There are none at n=3,4,6. Example out-neighbor masks [10,28,25,16,1]. Thus the exact connected tournament rank-four capacity is **9 rather than 29**. Additional inactive singleton or transitive spectator sites outside this component do not change its count.

The proof distinguishes the HN mechanism of actual named circulation from the need to finish all missing arcs. The scalar rank bound alone overestimates the tournament capacity.

## Exact replay

All 59,809 oriented graphs through order five, 20,000 additional seeded sparse/dense oriented samples at orders 6..10, and the sharp nine-site star checked. Separate exhaustive tournament bank through order six (33,864 labeled boards at orders 3..6) checks the finite classification. The proof of the general quotient is independent of these finite tests.

```js
function calc(n,rows,whole=false){
 let cycles=[],edges=Array(n).fill(0);
 for(let s=0;s<n;s++){
  function dfs(u,mask,path){
   if(path.length>=3&&path.length%2&&(rows[u]>>s&1)){
    cycles.push(mask);for(let i=0;i<path.length;i++)edges[path[i]]|=1<<path[(i+1)%path.length];
   }
   for(let j=s+1;j<n;j++)if(!(mask>>j&1)&&(rows[u]>>j&1))dfs(j,mask|1<<j,[...path,j]);
  }
  dfs(s,1<<s,[s]);
 }
 let E=0,V=0,adj=Array(n).fill(0);
 for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(edges[i]>>j&1){E++;V|=1<<i|1<<j;adj[i]|=1<<j;adj[j]|=1<<i}
 let c=0,seen=0;
 for(let i=0;i<n;i++)if(V>>i&1&&!(seen>>i&1)){
  c++;let q=[i];seen|=1<<i;
  for(let k=0;k<q.length;k++)for(let j=0;j<n;j++)if(adj[q[k]]>>j&1&&!(seen>>j&1)){q.push(j);seen|=1<<j}
 }
 let r=E-V.toString(2).replaceAll("0","").length+c;
 if(c!==1||r!==4||(whole&&V!==(1<<n)-1))return null;
 let dp=new Map([[0,1]]);
 for(const S of cycles)for(const [M,w] of [...dp])if(!(S&M))dp.set(S|M,(dp.get(S|M)||0)+2*w);
 let H=[...dp.values()].reduce((a,b)=>a+b,0);
 if(H>29)throw Error("rank4");return H;
}
let counts={};
for(let n=3;n<=6;n++){
 let pairs=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)pairs.push([i,j]);
 for(let m=0;m<2**pairs.length;m++){
  let rows=Array(n).fill(0);pairs.forEach(([i,j],k)=>m>>k&1?rows[i]|=1<<j:rows[j]|=1<<i);
  let H=calc(n,rows,true);if(H!==null){let k=n+":"+H;counts[k]=(counts[k]||0)+1}
 }
}
console.log(counts); // {'5:9':120}
let rows=Array(9).fill(0);
for(const tr of [[0,1,2],[0,3,4],[1,5,6],[2,7,8]])for(let i=0;i<3;i++)rows[tr[i]]|=1<<tr[(i+1)%3];
console.log(calc(9,rows)); // 29
```

## Archive comparisons

[Forced connected-subtree polymers](https://github.com/eliottcassidy2000/each-problem/commit/4278a805d172bc9670a70e179bc2ea853d6b75b1) give a complementary positive completion lower bound; [named complementary triangle pairs](https://github.com/eliottcassidy2000/math/commit/1aaf0ab0a55a14fabcb46559d5a3176287a4e2d2) illustrate why the disjoint whole pack matters; [literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871) explains retaining the integer circulation, not only parity.
