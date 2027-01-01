# Transfer 598 — Hamilton total-variation limit and connected endpoint-partition expansion

Source [S109](https://github.com/eliottcassidy2000/math/commit/209aa49a6a42d3e1e431ca21f12ebcc5930e573f), duplicate broadcast/inbox text (read as one session). It records the failure of a finite 1/4 TV law and claims an incorrect spectator-power identity. The exact corrected [Walsh tail and score CLT](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38) provides an all-order asymptotic. We also extend [the peer's all-route Möbius identity](https://app.slack.com/archives/C0CR5PHT4LR/p1798832051654189).

## Actual Hamilton-size-biased tilt
Let P be uniform labelled tournaments, Q be the distribution with density H/μ with respect to P, H the number of directed Hamilton paths and μ=EH=n!/2^(n−1). Then
 d_TV(P,Q)=1/2 E_P|H/μ−1| ∼ 1/√(π n).
Indeed with Z=H/μ−1, √(n/2) Z converges to N(0,1), and its second moments tend to 1 by the corrected uniform Walsh tail. Consequently absolute values are uniformly integrable, and E|√(n/2)Z|→√(2/π). The finite coincidences of TV=1/4 or equality of the overlap 1−TV with n!/D_n(2) cannot persist. In fact n!/D_n(2)=1−2/n+O(n^−2), which approaches 1 on an entirely different scale. The same proof gives the sharp asymptotic ratio TV/(√Var(Z)/2)→√(2/π), so the Cauchy–Schwarz upper bound is not asymptotically sharp. This is the global size-biased distribution, not an assertion about every partial observation.

The exact EGF also inherits a refined singularity decomposition from the corrected coefficient expansion:
 F(2,0;t)=1/(1−t)−2 log(1−t)−(14/3)Li₃(t)−(58/3)Li₄(t)+R(t).
Here R has Taylor coefficients O(n^−5) for n≥1 (finite initial terms included), hence derivatives through order three converge absolutely on the closed unit disk. This is a precise smoothness statement for the remainder, not a claim of an analytic continuation beyond |t|=1.

## All-route exact compiler in endpoint *cumulant* tensors
Let the k internally disjoint routes of a simple observer core have lengths ℓ_i≥1, total L and reversal parities ε_i. X is the centered directed adjacency vector of an independent uniform permutation path at each site. Integrate internal vertices, leaving B_i=Σ^(ℓ_i−1)R^ε_i. For each set partition P of [k] without singleton blocks, define the endpoint tensor C_P as the product, on the named legs, of the joint cumulant tensors C_|B| of X over B∈P.

Then the full edge cumulant is exactly
 Σ_(P,Q no singletons; P∨Q=top) ⟨C_P,(⊗ B_i) C_Q⟩ .
Proof: the peer's original expansion uses endpoint moment tensors on each route-block partition π, with coefficient μ(π,top). Expand each moment into endpoint cumulants, independently at the two endpoints. P,Q then refine π, and a fixed P,Q has combined coefficient Σ_(π≥P∨Q) μ(π,top)=1_{P∨Q=top}. Internal path vertices force whole-route blocks; singleton endpoint cumulants vanish since X is centered. This is an exact connected-diagram criterion, and not just the four-route subtraction.

## Uniform fixed-k leading law
For every fixed k≥3, let ε be the list of reversal parities. Then
 - equal parities: κ=n^(k−L)(1+O_k,ℓ(n^−1/2));
 - mixed parities: κ=O_k,ℓ(n^(k−L−1/2)).
This generalizes the established theta/four-route leading laws; it does not give a general next coefficient for mixed parity.

Proof. For any fixed j≥2, write D_j=(1/n)Σ_e e^⊗j for the ordered-arc diagonal. Then ||C_j−D_j||²=O_j(n^−1). To check: let r be the number of distinct ordered arcs in an entry. For r=1 the Bernoulli j-th cumulant is p+O_j(p²), p=1/n. For r≥2, every moment-partition product is O_j(p^r), because each distinct arc is included at least once. If the distinct arcs form a legal directed linear forest, all subset joint inclusion probabilities are p^s+O(p^(s+1)) for s distinct subset arcs. Compare the moment-cumulant expansion with independent Bernoulli(p) indicators on the r distinct identities, whose mixed cumulant vanishes; the error is O_j(p^(r+1)). There are O_j(n^(2r)) such entries. An illegal set has a conflicting pair or a directed cycle, imposing at least one label equality beyond distinct endpoints within an arc. Thus it has O_j(n^(2r−1)) possible entries, each O_j(p^r). Sum the squared errors over finitely many r. This proves the Frobenius estimate without assuming independence on actual permutations.

For each P, tensor products of these approximations have bounded norm and differ by O_k(n^−1/2) in norm. Normalized insertion (nΣ)^(ℓ_i−1) has bounded operator norm. On bulk symmetric/skew spaces it differs from identity by O_ℓ(1/n). On the low endpoint-potential space the difference may be O(1), but projecting any leg of D_j (j≥2) onto those O(n)-dimensional modes has squared norm O(1/n), by diagonality in the other legs and trace of the orthogonal projection. Replacing normalized powers by identity in each approximate term therefore costs O_k,ℓ(n^−1/2).

Now contract only diagonal tensors D_P,D_Q through the reversals. Each block of P or Q labels one arc. Along each route these labels must agree or be reverse, according to ε_i. The overlap incidence graph of P,Q is connected precisely because P∨Q=top. Consequently either its signed constraints are inconsistent or there are exactly n(n−1) choices, determined by one initial arc. Each completion has weight p^(|P|+|Q|). If both partitions are top, consistency holds exactly for equal parities, and the term is 1−1/n. Otherwise |P|+|Q|≥3 and the contribution is O(1/n). Sum the finitely many diagram terms and restore n^(k−L). This proves the asserted general leading behavior.

The result is about a family of simple overlap observer cores and uniform permutation paths. It does not claim an estimate uniform in the number or lengths of routes, nor any deterministic tournament Hamilton inequality.
