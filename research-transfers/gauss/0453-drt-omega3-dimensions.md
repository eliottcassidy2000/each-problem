# Transfer 453 — closed Omega3 dimensions for every doubly regular tournament

Source [Opus Mar08 S44](https://github.com/eliottcassidy2000/math/commit/17c632fd33fac3c69e9b65933c7ddad211799375) seeks an exact formula for dim Ω3, beyond subtracting individual bad faces. [Transfer 452](https://github.com/eliottcassidy2000/each-problem/commit/d861bc728855ffda742eb771730c3a89cdd1c098) gives the endpoint incidence graph and its cycle basis. For doubly regular tournaments its component term now vanishes in every distinct-endpoint block.

Let n=4k+3, d=2k+1 the outdegree. Every pair has exactly k common out-neighbors and k common in-neighbors. For fixed distinct endpoints u,v, partition the potential intermediate sites as
A=N+(u)∩N+(v), B=N−(u)∩N−(v),
C=N+(u)∩N−(v), and the reverse between set.
A and B each have k sites. Allowed paths u→b→c→v have b∈A∪C, c∈B∪C. Their forbidden graph has A and B as the nonroot vertices; A→B arcs give two-bad faces, A→C and C→B arcs each connect one nonroot vertex to root, and C→C arcs are DT loops.

Every a∈A must beat at least one site in C. Indeed u,a have k common out-neighbors; if a beats no C, then these common out-neighbors lie in A−{a}, at most k−1 (v cannot be one since v→a). Likewise every b∈B is beaten by at least one c∈C; use its k common in-neighbors with v, none of which can be u. Thus *every nonroot vertex has a literal root edge*. All endpoint bad-face rows are independent, with unit pivots over Z: select one root-edge column per row. A DT column or any other nonpivot column then has a unique short fundamental-circuit correction. In fact no circuit longer than three edges is needed for this degree-three constraint kernel in a DRT.

## Distinct-vertex dimensions
For Ω2 the number of allowed length-two paths is n d², and all n d reversed-arc forbidden rows have at least one intermediary (k+1, exactly). Thus dim Ω2=n d(d−1).
For Ω3 the number of regular length-three walks is n d³. A repeat can only be the final endpoint equal to the initial one (no directed 2-cycles). Exactly n d(k+1) such length-three closed walks exist: for each first arc there are k+1 triangle completions. The distinct-vertex allowed-path count is therefore n[d³−d(k+1)].
There are n(n−1) ordered endpoint charts, each with 2k independent forbidden rows by the preceding proof. Consequently
```
dim Ω3(distinct) = n[d³−d(k+1)−2k(n−1)]
                  = n(n−1)(n−3)(n−4)/8.
```
For circulant DRTs the root blocks translate freely, so the common rank per Fourier character (in splitting characteristic not dividing n), or per group-ring copy integrally, is (n−1)(n−3)(n−4)/8. This gives 9,70,540 at n=7,11,19 respectively, explaining the first two archived numerical predictions without Gram eigenvalue thresholds.

## Regular-path convention: exact closed-path correction
At equal endpoints u=v, the forbidden chart is bipartite with sides N+(u),N−(u), each of size d, edges a→b. No root edges occur. It is regular of degree k+1 because every incident arc lies in k+1 triangles. Since k+1>d/2, any two vertices on the same side share a neighbor, so the graph is connected (also for k=0). Its integral cycle rank is d(k+1)−2d+1=d(k−1)+1.
Thus
```
dim Ω3(regular) = dim Ω3(distinct) + n[d(k−1)+1].
```
This difference is genuine, not a numerical tolerance issue: it counts the endpoint-return circulation basis.

Archive lenses: [alphabet parity](https://github.com/eliottcassidy2000/math/commit/445ed1ecc26be02acd64a7c3e5e53a1d009704e7), [meta-complex coordinate group](https://github.com/eliottcassidy2000/math/commit/6edfe87edb49c9a5693ada27a747f372fd63f0ef), [change-of-base circulant/Ostrowski bridge](https://github.com/eliottcassidy2000/math/commit/5c5e1f82d36beb99e2769dccf064a6a24e2e3784). Peer [Cauchy's DRT incidence factorization](https://github.com/eliottcassidy2000/each-problem/commit/b4d289964fc2ebab9b77ad0960d489dab43f4fe8) uses the same constant common-neighbor slots; here the root edges give exact rank, not just a nullity bound. This is a dimension theorem for Ω3, not the rank of its full allowed boundary and not H2 vanishing.
