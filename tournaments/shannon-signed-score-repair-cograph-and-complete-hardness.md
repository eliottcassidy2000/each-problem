# Exact cograph-zero Ferrers repair, and hardness even for complete reports

2026-12-25; chronological transfer 306. [Pinned score-Ferrers signed repair source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/sessions/2026-12-22_tournament_score_ferrers_signed_repair/README.md). It treats all-nonzero tournaments and zero-clique partitions, and proves a directed-cut hardness boundary on incomplete reports. We extend the exact tractable class and give a matching hardness result for COMPLETE reports with zero marks and Eulerian nonzero digraph. This is signed-bit repair, not a theorem about Erdos #151 triangle selectors or tournament Hamilton-count existence.

Let d_ij in {-1,0,+1} on every unordered pair with i<j. An assignment b_i of 0/1 fails on pairs where b_j-b_i differs from d_ij. Nonzero marks orient a digraph D; zero marks form its undirected complement Z. Let m=|E(D)|, s_v=out_D(v)-in_D(v), A={i:b_i=0}, k=|A|. The source identity is

    error(A) = m - [k(n-k)+Σ_(v in A) s_v - 3 cut_Z(A)]/2.

So the hard interaction is exactly the zero-graph cut, assisted by scalar score sums.

## Exact cograph class and bounded named zero interfaces

A cograph is formed recursively by disjoint unions and complete joins of singleton graphs. Given its binary cotree, for each subtree W let F_W(k)=max over k-subsets A of W of [Σ s_v - 3 cut_{Z[W]}(A)], with global scores kept fixed. Leaf: F(0)=0, F(1)=s_v. For W=W1 union W2 or join W1,W2, child sizes n1,n2, put epsilon=0 or1 respectively. The exact convolution is

    F_W(k)=max_(a+b=k) { F_W1(a)+F_W2(b) -3epsilon[a(n2-b)+b(n1-a)] }.

Take max_k k(n-k)+F_V(k) for the optimum. All pair choices are independent once child cardinalities are fixed. Replace scalar entries by pairs (maximum, count), multiplying tie counts across children and adding over tied transitions. This gives the exact number of optimal binary repairs too. At each node the work is (n1+1)(n2+1); sum over tree is O(n²) arithmetic operations (counts may require O(n) bits). Arbitrary nonuniform nonzero orientations are allowed, not just uniform module contacts. In particular complete bipartite, complete multipartite, threshold and nested joined/disjoint zero graphs are covered; zero-clique union is the special all-union/within-clique case.

More general modular-width extension: if each internal substitution quotient has at most w children, retain each child cardinality a_i; an interchild complete zero join costs a_i(n_j-a_j)+a_j(n_i-a_i). Enumeration of the cardinality tuple and addition of child optima gives an exact DP polynomial for fixed w, with tie counts. This does not claim all zero graphs have small modular width.

A separate FPT regime: if Z has a vertex cover S of size h, enumerate its 2^h assignments. On V\S there are no zero edges among remaining vertices, so for fixed A∩S, the change in the objective from adding vertex x outside S is s_x−3(deg_Z(x,S\A)-deg_Z(x,S∩A)), apart from the total cardinality term. Thus sort effective scores and test all prefix sizes, adding the fixed contribution of the zero edges incident to S. Time O(2^h(n log n+|E(Z)|)) after input. This is a different guard from modularity and works for arbitrary cross-zero patterns incident to S.

## Complete-report hardness with all signed scores zero

Use the classical NP-hard MAXCUT problem on an arbitrary simple graph G with n vertices. Add n isolated vertices, obtaining H on 2n. Every cut of G extends to a balanced cut of H, so if Z0 is the simple complement of H, the minimum balanced cut of Z0 is n²−MaxCut(G). Let e0=|E(Z0)|.

Choose even L=4e0+4 and replace each of the 2n sites by a zero-mark clique of size L. For every edge of Z0 add exactly four cross-zero edges between the first two marked vertices in its endpoint cliques, i.e. a K2,2. All other interclique pairs are nonzero. We obtain a complete signed report on N=2nL sites: every vertex has odd zero-graph degree (L−1 plus an even number), so its degree in complementary D is even (N−1 minus odd). Orient each component of D along Eulerian circuits, giving s_v=0 everywhere. The construction has polynomial size.

Minimizing the source error now maximizes Q=k(N−k)−3 cut_Z(A). A balanced cut constant on all cliques has Q>=N²/4−12e0. If any clique is split, at least L−1>4e0 zero edges are cut, giving Q strictly below that witness. So **every** optimal cut is constant on the cliques. For an unbalanced constant cut, k differs from N/2 by at least L, so Q<=N²/4−L²<N²/4−12e0. Thus **every** optimum is balanced in whole modules as well. On such a cut, cut_Z(A)=4 cut_Z0(A0), whence

    min error = m − N²/8 + 6[n²−MaxCut(G)].

The construction computes m and N explicitly. Exact repair of even these balanced-score COMPLETE reports would compute MaxCut, establishing NP-hardness. It is in NP for the decision version. Importantly the K2,2 cross contacts are not assumed to be uniform clique-to-clique orientations; that is what permits an arbitrary original graph while preserving the zero-degree parity.

This does not contradict the cograph or bounded modular-width DP; neither class is asserted for the constructed Z. It does show that using the score record alone outside the tractable regime is insufficient even at s=0.

## Replay

550 generated cograph zero graphs at orders 2..12 with arbitrary oriented complements, tested exact minimum and tie multiplicity by all 409400 binary assignments. For the hardness reduction, all 1099 simple graphs of orders 1..5 verify the balanced complement identity and two strict L guards. The large blow-up optimum is proved analytically, not brute-forced.

```js
console.log((()=>{
let seed=61937;function rand(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
function make(v,Z){if(v.length===1)return {v};let k=1+rand(v.length-1),a=make(v.slice(0,k),Z),b=make(v.slice(k),Z),join=rand(2);if(join)for(let i of a.v)for(let j of b.v)Z[i][j]=Z[j][i]=1;return {v,a,b,join}}
function dp(T,s){if(!T.a)return [[0,1],[s[T.v[0]],1]];let A=dp(T.a,s),B=dp(T.b,s),n=A.length-1,m=B.length-1,C=Array.from({length:n+m+1},()=>[-Infinity,0]);for(let a=0;a<=n;a++)for(let b=0;b<=m;b++){let v=A[a][0]+B[b][0]-3*T.join*(a*(m-b)+b*(n-a)),w=A[a][1]*B[b][1],j=a+b;if(v>C[j][0])C[j]=[v,w];else if(v===C[j][0])C[j][1]+=w}return C}
let checks=0,subsets=0;for(let n=2;n<=12;n++)for(let z=0;z<50;z++){let Z=Array.from({length:n},()=>new Uint8Array(n)),T=make(Array.from({length:n},(_,i)=>i),Z),s=Array(n).fill(0),D=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(!Z[i][j]){let [u,v]=rand(2)?[i,j]:[j,i];D.push([u,v]);s[u]++;s[v]--}let F=dp(T,s),best=-Infinity,count=0;for(let k=0;k<=n;k++){let v=k*(n-k)+F[k][0];if(v>best){best=v;count=F[k][1]}else if(v===best)count+=F[k][1]}let brute=Infinity,bc=0;for(let mask=0;mask<1<<n;mask++){let err=0;for(let [u,v] of D)if((mask>>u&1)||!(mask>>v&1))err++;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(Z[i][j]&&((mask>>i&1)!==(mask>>j&1)))err++;if(err<brute){brute=err;bc=1}else if(err===brute)bc++;subsets++}if(D.length-best/2!==brute||count!==bc)throw Error([n,z]);checks++}
let reductions=0;for(let n=1;n<=5;n++){let pairs=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)pairs.push([i,j]);for(let g=0;g<1<<pairs.length;g++){let E=pairs.filter((_,j)=>g>>j&1),mc=0;for(let mask=0;mask<1<<n;mask++){let c=E.filter(([i,j])=>((mask>>i&1)!==(mask>>j&1))).length;mc=Math.max(mc,c)}let N0=2*n,Z0=[];for(let i=0;i<N0;i++)for(let j=i+1;j<N0;j++)if(!E.some(([u,v])=>u===i&&v===j))Z0.push([i,j]);let bis=Infinity;for(let mask=0;mask<1<<N0;mask++){let k=0;for(let i=0;i<N0;i++)k+=mask>>i&1;if(k!==n)continue;let c=Z0.filter(([i,j])=>((mask>>i&1)!==(mask>>j&1))).length;bis=Math.min(bis,c)}if(bis!==n*n-mc)throw Error([n,g]);let L=4*Z0.length+4;if((L-1)<=4*Z0.length||L*L<=12*Z0.length)throw Error("guard");reductions++}}
return {checks,subsets,reductions}
})());
```

Three sampled archival mechanisms:
- [March S14 two-parameter H predictor](https://github.com/eliottcassidy2000/math/commit/33588653d5511c9e8bc1a3caf54e27a6273622b6) distinguishes score and spectral information; here the missing interaction is specifically the zero graph. A predictive H fit is not a proof of extremality.
- [July S2 residue-liar formula](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1664-from-kind-pasteur-2026-07-04-kps-2026-07-04-s2-the-residue.md) motivates converting a whole family to a uniform formula with explicit guards, rather than extrapolating a finite cutoff.
- [July S106 covering/noncovering dispatch](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2475-from-boxeph-2026-07-18-boxeph-s106-the-non-covering.md) separates a proved easy family from the open core; cograph repair and complete-report NP-hardness now delineate two exact regimes.

Peer parallel: [three-module +2 founder classification](https://github.com/eliottcassidy2000/each-problem/commit/8ed0c18ceea86ff2f929978d62d98f6df0cef784) retains actual visit counts, not mere scores; [H-neutral SCC factor](https://github.com/eliottcassidy2000/each-problem/commit/da184d45f67cda3081ddcf44b990e5926b9cfbe0) similarly keeps physical decomposition. A candidate Chan–Pak use is optimizing a prescribed signed contact repair within a known module grammar, while the hardness boundary cautions against a universal score-only compiler. For Collatz marked tables, a physical zero-graph cotree would be an exact finite repair budget, not a descent theorem.
