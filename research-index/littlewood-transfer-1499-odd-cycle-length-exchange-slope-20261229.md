# Transfer 1499: exact odd-cycle length decomposition of the exchange slope

Source [Opus Apr 4 S23](https://github.com/eliottcassidy2000/math/commit/13df2d37c7a2b3444f40b270511363f1485eb05d). It explicitly asks for the algebraic explanation of coeff_3(n)=a(n−1) and the contribution of higher odd lengths. Both have a uniform all-order solution in the uniform labeled tournament model.

Let n≥4, v the added vertex, D the number of new directed triangles, and μ_j=j!/2^(j−1) for j≥1, μ_0=1. Use the odd-cycle packing formula. The old packs not containing v contribute H_(n−1). Partition the rest by the length ℓ≥3 odd of their unique cycle C through v:
ΔH_ℓ=2 Σ_{directed ℓ-cycle words C through v} 1_C H(T[V−V(C)]),
ΔH=Σ_ℓ ΔH_ℓ.
Every specific word begins at v to avoid rotational multiplicity; choose its ℓ−1 other labels in order. The complement HP count is independent of the edges along C. There are (n−1)_(ℓ−1) words, each probability2^(-ℓ). Hence for ℓ<n,
E ΔH_ℓ=2 (n−1)_(ℓ−1)2^(−ℓ) μ_(n−ℓ)=2 μ_n/n.
For ℓ=n odd this is half because the empty complement has count1, not the formal expression 0!/2^(-1)=2. Equal *mean* increments already hold across all odd lengths except the last odd full-support boundary.

For the covariance, write the centered triangle increment D' as −1/4 times the sum of all outward wedge products on triples containing v. There are W=3 binom(n−1,2) such distinct degree2 characters, so Var D=W/16. Conditioning on a specified directed cycle C, exactly three such wedges have **both** their edges fixed by C: the one centered at v, and those centered at its predecessor and successor in C. Each has outward product −1, hence contributes +1/4. Every other wedge contains an unfixed edge incident to at least one vertex of C (in fact its new-vertex edge if outside C; otherwise the old edge at a cycle vertex), and this edge is independent of the complement tournament and all fixed cycle arcs. Its weighted expectation against 1_C H(complement) is zero. This also covers ℓ=3, where the three wedges come from the same triple.
Thus
Cov(ΔH_ℓ,D)= (3/2)(n−1)_(ℓ−1)2^(−ℓ) μ_(n−ℓ)
= (3/2) μ_n/n for ℓ<n, and half that at ℓ=n odd.
Dividing by Var D gives the exact population regression coefficients:
a_ℓ(n)=2^(5−n)(n−3)! for every odd 3≤ℓ<n;
a_n(n)=half that if n is odd.
All intercepts are zero, because E D=binom(n−1,2)/4 and E ΔH_ℓ agrees with coefficient times E D.

Write a(n)=2^(4−n)(n−2)!, previously proved by [the global Walsh regression](https://github.com/eliottcassidy2000/proven-conjectures/commit/1d6a002441b640c73756df238eee654334d64dae). Then **every** proper odd cycle length contributes a(n−1), not just triangles. For odd n the single full-support length contributes half. There are effectively (n−2)/2 full contributions (n even: (n−2)/2 proper odd lengths; n odd: (n−3)/2 proper lengths and one half), giving a(n)=a(n−1)(n−2)/2. Thus the higher-length combined contribution is exactly a(n−1)(n−4)/2, as archived, with the precise source of the half correction. For n4, a(3)=? 2^(1)·1!=2 and only ℓ3 contributes. At n5, a3→5=2 and ℓ5=1, total3. At n6, ℓ3 and5 each3. This is an actual cycle-by-cycle decomposition of uniform OCF expectation and covariance, not a heuristic product of correlations.

## A different correlation: old archive's r_infinity
Under uniform labeled tournaments, H_n/μ_n−1 has degree2 projection 8(c3−E c3)/[n(n−1)] by the score identity, and all higher Walsh degrees are orthogonal to c3. Thus
Corr(H_n,c3)^2 = E_2/Var(H_n/μ_n),
where E_2=2(n−2)/[n(n−1)] is its exact degree2 weight. By the [audited uniform variance expansion](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38),
Corr(H_n,c3)^2=1−1/n+4/(3n²)+19/(3n³)+O(n^−4),
and Corr=1−1/(2n)+13/(24n²)+55/(16n³)+O(n^−4).
The leading correlation tends to **1**, not .956, in this ensemble. In contrast, the new-vertex increment correlation Corr(ΔH,D)∼sqrt(3/n) tends to zero (previous theorem). This distinction explains why combining two empirical pair correlations is not a universal law. In a different spine- or class-conditioned ensemble the limits may differ. The claimed finite n phase peaks are addressed by [the exact dense free-energy bound](https://github.com/eliottcassidy2000/proven-conjectures/commit/8bcb98f79ae9de4b6b2f443390f40e7b78b76cf7), not by asserting an absence of lower-order transitions.

Three archive lenses: [source padding](https://github.com/eliottcassidy2000/math/commit/f222bb745fc93a3a421032c3a88b43aeed984e76), [named odd-cycle Euler read](https://github.com/eliottcassidy2000/math/commit/0e1a7f0a2174ec484af7347569ae56611be677b8), [score finite correction](https://github.com/eliottcassidy2000/math/commit/dbaa4af3c8b823cda9ec7ab194d9b4a28e6374f8). Peer [marked exchange leading term](https://github.com/eliottcassidy2000/each-problem/commit/f2d078ec72cbb56ea484ba07a4b535df89646d50) uses the same exceptional new-vertex participation but at the degree-four residual. Here whole OCF cycle lengths give an exact additional decomposition. No claim on fixed-spine regression or general open number-theoretic conjectures.
