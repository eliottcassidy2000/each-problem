# Bayes price of rooted triple probes given all named tournament scores

Let T be a uniform random labeled tournament on n vertices and fix a target edge ij. Put m=n−2. The observer gets the full named score vector and can ask up to t adaptive questions, each the cyclicity of a named triple containing ij. For 0≤t≤m/4 the optimal probability of predicting the direction of ij is
`1/2 + Θ(sqrt((t+1)/n))`
with absolute constants. Thus o(n) rooted questions cannot give a nonvanishing advantage. This extends the [score-only Bayes theorem](https://github.com/eliottcassidy2000/each-problem/commit/de27b7e81fd6f522ae4eed4195440f03c00fbf09); it does not grant queries on arbitrary unrooted triples.

## Upper bound including adaptive selection

Write σ=+1 if i beats j, and let U_k be the number of wins of i,j against another vertex k. A genie supplies all U_k and the exterior tournament, which fixes every outside score. Only the M sites with U_k=1 can be cyclic with ij; M is Bin(m,1/2). Before conditioning on scores, their contributions Z_k to the outdegree difference Δ are independent fair ±1, independent of σ. The two named endpoint scores now give only Δ=σ+sum Z_k; their sum is already known. A rooted query at an ambiguous site reads the flag Z_k=−σ.

Conditional on all genie data, Δ, and previously observed flags, the unqueried ambiguous sites are exchangeable. Consequently adaptive query choices can be simulated by seeing the first K=min(t,M) flags in a preassigned order: irrelevant queries can be answered for free, and previously unqueried relevant choices just consume the next flag. Extra flags can only help. Unconditionally given a sign and the genie data, C, the number of successes among those K flags, is Bin(K,1/2), regardless of sign. Conditional on these flags,
`Δ=σ(1+K−2C)+S_(M−K)`,
where S is an independent simple fair walk. The two sign laws of Δ have equal lattice parity and differ by a shift of |1+K−2C| lattice units. By unimodality one lattice shift has TV at most C₀/sqrt(M−K+1), and use the triangle inequality for multiple shifts. Since E|1+K−2C|≤sqrt(K+1), the Bayes advantage is O(sqrt((t+1)/n)) on M≥m/3. Its complement is exponentially rare by the binomial tail bound.

## Matching order from a nonadaptive bank

Read t predetermined rooted flags and keep just their count C and Δ. Conditional on σ, C~Bin(t,1/4). A queried cyclic contribution equals −σ. A queried noncyclic contribution is σ with probability 1/3 and 0 otherwise. Unqueried contributions are symmetric on −1,0,+1 with probabilities 1/4,1/2,1/4. Thus given σ,C,
`Δ=σ(1−C+Bin(t−C,1/3))+U`
with U independent and symmetric. Its conditional mean is σμ, where μ=1+(t−4C)/3, and the conditional variance v=(m−t)/2+2(t−C)/9 is comparable to m. Predict with sign(μΔ), breaking ties fairly. Berry–Esseen (uniformly in C, using bounded summands and v comparable to m) gives advantage at least E[Φ(|μ|/sqrt(v))−1/2]−O(m^(-1/2)). For t sufficiently large the binomial CLT gives an absolute positive probability that |μ| is between c√t and C₁√t, giving Ω(√(t/m)) after absorbing the Berry–Esseen error. For t bounded, use the score-only lower bound Ω(1/√n). This proves the stated order for the entire range.
