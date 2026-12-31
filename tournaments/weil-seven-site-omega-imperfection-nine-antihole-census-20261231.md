# S7: the seven-site imperfection census, and the missing nine-cycle

Transfer795, manifest index27, opus:2026-03-05:S7: actual [perfectness and claw source f3a02a7](https://github.com/eliottcassidy2000/math/commit/f3a02a719c899c5d52ea60c684c5944133a95fee) and [endpoint formulas f536e0c](https://github.com/eliottcassidy2000/math/commit/f536e0ccbbff234606f248def85bdf35f60dfc85) grouped. The archived assertion that Omega is always perfect on <=7 sites was based on C5 searches, not odd antiholes. Here is the exact failure census at the first possible order, including an obstruction not found by even a C7 search.

## Reduction at seven

Omega is the intersection graph of all directed simple odd cycle occurrences. At n<=6 the disjointness graph is a matching (only complementary triples can be disjoint), hence Omega is co-bipartite and perfect. At n=7 every odd cycle of length>=5 is universal in Omega. The triangle-disjointness graph D is an induced subgraph of KG(7,3), triangle-free, and Omega is perfect iff D is bipartite. If D is bipartite, the entire complement is bipartite and its complement is perfect by matching/cover duality. Conversely the shortest odd cycle in D is induced, so its complement is an odd antihole with clique number floor(l/2) and chromatic number ceil(l/2). This is also an immediate seven-site specialization of the earlier [triangle criterion](https://github.com/eliottcassidy2000/each-problem/commit/74b53385aabe42fc4e2986490388197d25c4dea6), audited by [Euclid](https://github.com/eliottcassidy2000/each-problem/commit/d72b2ae6dd39c9715a8d25b4d3a5e314e408ed45).

## Exact seven-hole certificate

In an odd cycle of disjoint triples A_i (indices modulo l), each consecutive pair omits exactly one ground vertex. For each ground vertex x, its occurrences form an independent set on the cycle; hence it is omitted from exactly l-2*freq(x) consecutive pairs, an odd positive integer. Sum over seven vertices gives l, so l>=7. For l=7 each vertex is omitted exactly once. Name x_j the vertex omitted by A_j,A_(j+1). Its membership along the cycle is forced: it is absent at j,j+1 and present at j+2,j+4,j+6. Thus A_i={x_(i-2),x_(i-4),x_(i-6)}. These are the seven cyclic consecutive triple windows in the circular order obtained by stepping by two among the x_j.

The windows are all directed triangles exactly when the seven distance-one arcs agree with one circular orientation and the seven distance-two arcs oppose it. Indeed consecutive windows share a consecutive arc, forcing consistent orientation around the circle. Distance-three arcs are free. Conversely the seven windows have disjointness graph C7 (step +/-3), giving the obstruction. So the certificate is precisely an oriented cyclic order of seven labels with those fourteen arcs prescribed. There are 6!=720 such orders; each admits 2^7 completions. Multiplicity counts circular-order certificates, not arbitrary traversals of a named cycle.

## Exhaustive literal results

All 2^21=2,097,152 labeled tournaments were tested using actual triangle incidence and BFS 2-coloring of D. Exactly 104,880 are imperfect: fraction 6555/131072 (~5.001068%). Of these:
* 90,720 admit exactly one oriented circular-order certificate;
* 720 admit exactly two;
* 13,440 admit none, even though D is nonbipartite.

The exact total certificate incidence is 92,160=720*128. The last population proves omission of the nine-cycle (or higher odd cycle) by a C7-only test is genuine. Example mask 9528 (lex-pair bit = smaller beats larger) has row masks [112,81,35,7,12,26,60]. Its induced nine-cycle in D is

  024,136,245,036,124,035,126,034,156 (then 024).

Every entry is an actual cyclic triple, consecutive entries disjoint, nonconsecutive intersect. Its other cyclic triples are 015,026,134,235, giving two isolates and one isolated edge in D. Thus D is C9 plus K2 plus two isolated vertices, with no C7. This is a stronger correction than just the first seven-antihole example. An odd antihole on nine cycle occurrences need not require nine physical sites.

## Replay (standalone JS)

```js
let edge=Array.from({length:7},()=>Array(7).fill(0)),idx=0;
for(let i=0;i<7;i++)for(let j=i+1;j<7;j++)edge[i][j]=edge[j][i]=1<<idx++;
let ts=[];for(let i=0;i<7;i++)for(let j=i+1;j<7;j++)for(let k=j+1;k<7;k++)
 ts.push({s:(1<<i)|(1<<j)|(1<<k),m:edge[i][j]|edge[j][k]|edge[i][k],v:edge[i][j]|edge[j][k]});
let adj=ts.map(a=>ts.flatMap((b,j)=>a.s&b.s?[]:[j]));
let flags=new Uint16Array(1<<21),cert=0;
function perm(a,rest){
 if(!rest.length){let m=0,v=0;
  function force(i,j){m|=edge[i][j];if(i<j)v|=edge[i][j]}
  for(let i=0;i<7;i++){force(a[i],a[(i+1)%7]);force(a[(i+2)%7],a[i])}
  let f=((1<<21)-1)^m;
  for(let x=f;;x=(x-1)&f){flags[v|x]++;cert++;if(!x)break}return}
 for(let i=0;i<rest.length;i++)perm([...a,rest[i]],[...rest.slice(0,i),...rest.slice(i+1)])
}
perm([0],[1,2,3,4,5,6]);
let hist={},bad=0,uncert=0,example=null,cyc=new Int8Array(35),col=new Int8Array(35),queue=new Int8Array(35);
for(let b=0;b<(1<<21);b++){
 for(let i=0;i<35;i++){let t=ts[i],v=b&t.m;cyc[i]=+(v===t.v||v===(t.m^t.v));col[i]=0}
 let non=false;
 outer:for(let k=0;k<35;k++)if(cyc[k]&&!col[k]){
  let h=0,l=1;queue[0]=k;col[k]=1;
  while(h<l){let i=queue[h++];for(let j of adj[i])if(cyc[j]){
   if(col[j]===col[i]){non=true;break outer}
   if(!col[j]){col[j]=3-col[i];queue[l++]=j}
  }}
 }
 if(non){bad++;if(!flags[b]){uncert++;if(example===null)example=b}}
 else if(flags[b])throw Error("bad certificate");
 if(flags[b])hist[flags[b]]=(hist[flags[b]]??0)+1;
}
console.log({cert,bad,uncert,example,hist});
```

## Independent endpoint-source bookkeeping correction

The second S7 receipt defines G(u,v) as the weighted product of paths through consecutive u,v with the marked arc weight REMOVED. Then the correct all-order scalar identity is
  sum_{u != v} T(u,v)G(u,v)=(m-1)H(M),
not the unweighted sum suggested in q009_G_in_test.py. The latter is
  sum_{u != v} G(u,v)=sum_{empty!=L proper subset M} H(L)H(M-L).
Proof by cutting a permutation exactly at its named removed arc: two ordered nonempty paths result, and every such pair recovers the unique cut irrespective of arc legality. With the final endpoint v named, sum_u G(u,v)=sum_{empty!=L subset M-v} H(L) h_start(M-L,v). This clarifies the difference between paid adjacency and a bare two-path cover. Even on the transitive 3-board, the unweighted sum is 6 whereas (m-1)H=2. This is a literal marked identity, no claim about an unproved OCF or an empirical G-sum alone.

Three archive lenses: [exterior rank ladder](https://github.com/eliottcassidy2000/math/commit/91a7b804c5b215f83884921d024b1a82e0b2c342), [complement cancellation](https://github.com/eliottcassidy2000/math/commit/9240cf5eb4ccc00c98b1288cd74a1ed12b7287f4), [named support counts](https://github.com/eliottcassidy2000/math/commit/011ddbff5f470213469a5727a759eb7c7680b391). Seven-site imperfectness is fully decidable through the triangle read; the general minimal forbidden deck is not classified here. No claim about real-rootedness in orders beyond the claw-free regime or unrestricted Hamilton-value coverage.
