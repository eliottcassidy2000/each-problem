# Transfer 461 — S44 dimensional simplex pattern: exact fixed-degree random filling limit

Archive [S44](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/archive/MSG-102-from-kind-pasteur-2026-03-09-kind-pasteur-s44-dimensional.md) asks for an all-size filling ratio; it recorded 4.9 at n8,p7 and finite sampled Betti frequencies, which are not asymptotic results.

## Fixed degree p, k=p+1
Let A_p be the number of **distinct-vertex** allowed paths on k sites; A_p=sum_{|S|=k} H(T[S]). For a uniform random labeled tournament on n sites,
E A_p=C(n,k) μ_k, μ_k=k!/2^(k-1).
Given a coupling of the random tournaments for each n, almost surely
dim Ω_p / C(n,p+1) -> (p+1)!/2^p
in both the distinct-vertex and regular GLMY conventions (fixed p, n→∞). Indeed every forbidden face row has p sites, so the literal forbidden-boundary constraint has rank ≤n^p. Thus A_p−n^p ≤ dim Ω_p ≤ A_p in the distinct convention. Regular allowed paths add at most O_p(n^p) words with a repeated site, and forbidden rank is still ≤n^p. The same fixed-degree asymptotic follows in either convention without identifying their higher homology.

## Exact leading random fluctuation of the allowed-path count
For k>=3,
Var(A_p)/(E A_p)^2=2(k−2)^2/n^3+O_k(n^−4).
To see this, conditional expectation for a k-card on any three marked vertices T3 with c=1 if cyclic, 0 otherwise, is
E[H_k|T3]/μ_k=1+[6/(k(k−1))](4c−1)/3.
Of the k! permutations, 6(k−2)! have all three marked labels consecutive; their directed success probability after fixing T3 is proportional to H(T3)=(1+2c), producing the displayed correction. All permutations with exactly one marked adjacency cancel orientation bias in reversal pairs; those with none are unaffected. Given c, Var((4c−1)/3)=1/3. Two k-cards sharing at most two vertices have covariance zero (one edge is a symmetric orientation with no change in conditional mean). Sharing exactly three yields normalized covariance 12/[k²(k−1)²]. Larger overlaps are O_k(n^−4) of ordered pairs and have bounded covariance. Multiplying by C(k,3) C(n−k,k−3)/C(n,k) gives 2(k−2)^2/n³. Chebyshev and Borel–Cantelli prove almost-sure convergence of the normalized count. In fact the orthogonal projection onto the sum of the centered cyclic-triple indicators captures the entire n^−3 variance; subtract the conditional term contributed by each triple, and the covariance for all overlaps of size ≤3 vanishes. This is a fixed-p local-card fluctuation, not the full n-vertex Hamilton fluctuation or the fluctuation of Ω_p; O(n^p) rank corrections can overwhelm that scale.

For p=0,1 the ratio is identically 1; p=2,3,4 give 3/2,3,15/2, respectively. For p=7 it tends to 315, not a constant near the finite n8 observation. The order-four relation is exact: H4=1+2c3 (odd-cycle packing only admits one directed triangle), and sum_{|S|=4}(H(T[S])−1)=2(n−3)c3(T). This does not fix Ω2 from scores.

Archive lenses: [finite score corrections](https://github.com/eliottcassidy2000/math/commit/dbaa4af3c8b823cda9ec7ab194d9b4a28e6374f8), [simplicial face counts](https://github.com/eliottcassidy2000/math/commit/011ddbff5f470213469a5727a759eb7c7680b391), [degree-dependent moment detection](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033). Peer [rooted forbidden blocks](https://github.com/eliottcassidy2000/each-problem/commit/0994a7e2139587e28e7ca69fb02c6e2ab324a6bb) indicates why the actual rank deficit is a separate lower-order object, needing named first-root constraints.
