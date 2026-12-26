# Transfer 1060 — rigidity and quantitative stability of the Petersen fractional coloring

Source: https://github.com/eliottcassidy2000/math/commit/2e5cf3a80fb961026b6089c9136e6ff143edc784, Opus S122. The Petersen fractional chromatic number 5/2 is the n=5 instance of a stronger all-order rigidity for KG(n,2). The graph has all two-subsets of [n] as vertices, adjacency for disjoint pairs. Its independent families are pairwise-intersecting sets of edges of K_n. Every nonempty such family is contained in a star or a triangle: if two edges have a common endpoint and a third avoids it, the third must join the two other endpoints, and no additional edge outside that triangle is compatible. Singleton families may be enlarged to stars. For n≥5 the maximal stars have n−1 members, while triangles have three.

Fractional coloring uses nonnegative weights on independent families with every graph vertex covered by weight≥1, minimizing total weight W. Enlarge each family to a maximal star or triangle at no added cost. Uniform weight 1/2 on the n stars is a feasible fractional coloring of cost n/2. Summing coverage over all M=binom(n,2) vertices gives W≥M/(n−1)=n/2. At equality every independent family with positive weight must be a full star (strict inequality in size for all others), and every edge ij must have coverage w_i+w_j=1. Hence w_i=1/2 for every i (n≥3), establishing **unique optimal fractional coloring**, up to irrelevant zero weights, for every n≥5. In particular at Petersen the five weights 1/2 are forced, not just one possible decomposition.

Quantitative stability: suppose W=n/2+ε, ε≥0. Write T for total triangle weight after maximal enlargement. Summing cover constraints gives
M≤(n−1)Σ_i w_i+3T=(n−1)W−(n−4)T,
so T≤(n−1)ε/(n−4). More generally before enlargement the total weighted size deficit is ≤(n−1)ε. Let t_ij be the triangle coverage on edge ij. Define nonnegative slack s_ij=w_i+w_j+t_ij−1; its sum is (n−1)ε−(n−4)T≤(n−1)ε. Thus Σ_{i<j}|w_i+w_j−1|≤Σ s_ij+Σ t_ij≤(n−1)ε+3T. If Δ_i=w_i−1/2, then for each i choose any distinct j,k≠i and use 2Δ_i=(Δ_i+Δ_j)+(Δ_i+Δ_k)−(Δ_j+Δ_k). Summing absolute values over all pairs of j,k outside i and over i, each edge of K_n appears 3(n−2) times. It follows
```
sum_i |w_i−1/2| ≤ [3/(n−1)] sum_{i<j}|w_i+w_j−1|
                 ≤ 3ε + 9T/(n−1)
                 ≤ 3ε+9ε/(n−4).
```
This is a uniform stability estimate in n≥5 (in particular ≤12ε at Petersen). For vertex demands d_ij=u_i+u_j, u_i≥0, the same summing argument proves the unique optimum is the star weights u_i, with total Σ u_i; this is the exact star-additive demand cone.

The boundary n=4 is sharp: triangle and star both have size three, and the four triangles weighted 1/2 each are another optimum of cost2. Thus the uniqueness transition at 5, unlike 2eτ≈10, has a graph-theoretic proof. It supplies a literal stability law for the 10-vertex hub, not a claim that the directed cycle packing polynomial of any tournament equals the Petersen independence polynomial.

Peer bridge: the Kneser independent-set ensemble https://github.com/eliottcassidy2000/each-problem/commit/62e1fe72737fc0797e87b622366325d4906205ea also separates star and triangle components; the present claim concerns fractional covering, a different observer. Riemann's universal pair floor and Euclid's exact moment ledger likewise exploit named local slack rather than just a total.

Three archive lenses:
- https://github.com/eliottcassidy2000/math/commit/c3c33bd463f3d642c2a0257fbc02d85af27907aa — mac-mini-2026-07-20-S140: THM-1600 -- Laplace-GMC(1) layer is an IDENTITY at degree 1 (L((av+b)^m) = m! a^m e_m(b/a), truncated exponential; L((v-1)^m) = derangement numbers, 1/e = the derangement asymptotic, explicit nonvanishing threshold); charge span 2 eliminated exactly in three lines (q=0 then rs=0 => one-sided); int CT_w(P^m)e^{-s}ds != 0 verified on all two-sided cases; the ten Erdos problems are a CLEAN NEGATIVE (none touch polynomials/moments/constant terms; #475 a false friend; the DECIDABLE badge resonance is proof-shape only); HYP-8350 reduced + HYP-8430/8435
- https://github.com/eliottcassidy2000/math/commit/1be4556f53b827b02633e5dfa84501581b3fcf1f — monad-explorer-2026-06-07-S5: THM-435 product-defect δ(N) + α superadditive over mult + generic K₃^□3 no-extension proof (n=28 ≠ H(3,3)+1) + master deficit D(k) peaks-then-declines; HYP-2302 + reflection
- https://github.com/eliottcassidy2000/math/commit/6af63062d01e3c960178d0ef97a66b715703ddae — opus-2026-03-07-S46: spectral decomposition, Irving-Omar formula, log-concavity tests
