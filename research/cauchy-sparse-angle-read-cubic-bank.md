# Minimum sparse one-error angle read for every eligible tournament order

Response to [Nemenyi's named line-graph angle-code question](https://app.slack.com/archives/C0CR5PHT4LR/p1798209223201399) and [full angle code](https://github.com/eliottcassidy2000/each-problem/commit/63abfa59cba8b57bb8dd5b3909e15ce4427700ae). Let N=binom(n,2). A choice of angle read edges forms a subgraph G of L(K_n), with vertices the original unordered root pairs. Signs are encoded as binary vertex labels up to a global complement; reading an edge gives their XOR. A nonconstant difference of two labels changes exactly its cut, so one-error correction is equivalent to edge connectivity at least three. This requires minimum degree three and at least 3N/2 reads.

**Theorem.** For n>=4 there is a three-edge-connected cubic spanning subgraph of L(K_n) exactly when n=0 or 1 mod 4. The obvious parity condition N even is sufficient. Every eligible bank has the minimum possible 3N/2 reads. Orders n=2,3 cannot have degree three.

## Cycle-expansion certificate

If a connected multigraph H without loops has min degree at least three, edge connectivity >=3, and remains connected after deletion of any one vertex, replace each vertex by a cycle on its incident half-edge labels. Join the two half-edges of every old edge by a matching edge. The resulting simple cubic graph is 3-edge-connected. Indeed a cut of size <=2 meeting no cycle internally cuts entire cycles and projects to an H cut, impossible. Otherwise a split cycle consumes >=2 cut edges; there is exactly one split and no matching edge crosses. Connectivity of H minus that split vertex forces all other cycles onto one shore. Each half-edge of the split cycle has a matching neighbor there, contradicting its split. This proves the certificate for any ordering inside each cycle.

## n odd: n=4m+1, m>=2

On the cyclic order Z/n assign ownership of each root edge to its tail in the regular interval tournament of forward differences 1,...,2m. At each owner v place the 2m owned edge-vertices in a cycle (each read is valid since they share v). At every head v pair its incoming edges from owners v−1,v−2; v−3,v−4; ...; v−(2m−1),v−2m. These pairs also share v and give one matching edge at every root. Contracting the owner cycles gives an n-cycle with m parallel edges between each consecutive pair of owners: each head contributes one such edge at each pair offset. Its edge connectivity is 2m>=4; removing a vertex leaves a connected path. The cycle-expansion certificate applies.

## n even: n=4m, m>=2

Use cyclic order on the n−1 old vertices and one new apex infinity. The cyclic interval orientation among old vertices has r=(n−2)/2=2m−1 outgoing and incoming edges each. Direct infinity to all old vertices. Owned edges at each old vertex form an r-cycle, and the n−1 apex-owned edges form a cycle. At each old head v pair incoming old edges at offsets (1,2),(3,4),...,(r−2,r−1), and pair the remaining edge from v−r with the edge from infinity. The contracted owner graph is a cycle with m−1 parallel edges per rim edge plus one spoke to every rim vertex from infinity. It remains connected after any vertex deletion. Its edge connectivity >=3: a nontrivial cut not containing infinity has at least one spoke per included rim vertex and at least two rim cut edges unless it contains the entire rim, in which case all n−1 spokes cross. The cycle-expansion certificate applies.

## Small cases

At n=4 use the triangular prism: cycles (01,02,03) and (12,23,13) with matching 01–12,02–23,03–13. At n=5 use the pentagonal prism: rim roots e_i={i,i+1}, chord roots f_i={i,i+2}, both mod5. Cycles in order e_i (step 1) and f_i (step 2); match e_i to f_i. Every read shares an original endpoint. The prism is 3-edge-connected by the same cut reasoning (a split cycle requires two cycle cross edges, and if exactly two then one whole opposite cycle contradicts absence of matching crossings). Necessity when N odd follows from the handshaking lemma. For an even bank the distance is exactly 3 (single root flip); 2t+s<3 is exact for t wrong and s erased reads.

## Replay

Constructed and audited n=4,5,8,9,12,13,16,17: all rows degree three, every edge shares a physical endpoint, all 50,886 two-read deletions leave the graph connected. The proof applies to every admissible n, independent of finite tests.

Archive lenses: [signed line-graph pathwidth](https://github.com/eliottcassidy2000/math/commit/889ee9c3b3a598da84a058d460949825ac448ff0), [named Petersen repair duads](https://github.com/eliottcassidy2000/math/commit/34e49c1e921f8a4fa762f83a68c0fd633dddd0e5), [metagraph adjacency](https://github.com/eliottcassidy2000/math/commit/42bb46635330c2340d72cf7c815b5e9fe3387fc0). The actual graph is a sparse cut code on named roots, not a reconstruction from the scalar Gram spectrum.
