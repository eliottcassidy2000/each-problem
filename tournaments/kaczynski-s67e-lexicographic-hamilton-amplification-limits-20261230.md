# S67e transfer: exact lexicographic Hamilton amplification limits

Source [opus S67e](https://github.com/eliottcassidy2000/math/commit/1e9ddd9d69d408570f70cb350a41615e231bf5f3). The archived computational data do not prove an all-prime Hamilton extremum; comparing only Paley vs interval at p=23 is not an exhaustive circulant census. We sharpen the growth model using the [regular determinant evaluation derived from Divoux–Wang's preprint](https://github.com/eliottcassidy2000/each-problem/commit/094cece203a187d1ccad7b2fc812f0a80e62a8e6). All Hamilton asymptotics here explicitly depend on that literature result, not on an independently reproved t=1 tail estimate.

For a regular q-site base T with normalized skew frequencies ±iσ_i (S_T/q), define its iterated lexicographic powers T^{∘h} of order n=q^h. The skew matrix satisfies S_h=S_T⊗J_(q^(h−1))+I_q⊗S_(h−1). Decomposing into constant and sum-zero fiber subspaces gives the normalized squared frequencies x_i/q^(2j), multiplicity q^j, j=0,…,h−1, with x_i=σ_i². This is exact; each base has Σ_i x_i=(q−1)/(2q).

The uniform regular determinant asymptotic therefore yields the limiting normalized Hamilton ratio

    L(T)=lim H(T^{∘h})/(n!/2^(n−1))
         = ∏_{j≥0} ∏_i [(1+x_i/q^(2j))/(1−x_i/q^(2j))]^(q^j),

    log L(T)=2 Σ_{k≥1 odd} [Σ_i x_i^k]/[k(1−q^(1−2k))].

Absolute convergence follows from x_i≤1/2 and the fixed total mass. The k=1 term is exactly 1; all higher terms are nonnegative. This is a literal spectral cascade at every fixed regular base, not an analogy with Fibonacci growth. The full normalized determinant at finite h increases strictly to this limit; no monotonicity of actual finite Hamilton ratios is inferred.

For the q-site carousel, x_i=cot²(π(2i−1)/(2q))/q². The cascade limit is strictly increasing with odd q≥3 and converges to cosh(1)/cos(1). To prove monotonicity, fix k≥3 odd and i, and allow real q>2i−1; set θ=π(2i−1)/(2q). Then

    (log [(cot θ/q)^(2k)])' = (2k/q)(θ/(sin θ cos θ)−1)
                            ≥ kπ²/(6q³).

Indeed sin(2θ)≤2θ−(2θ)^3/12 on 0<2θ<π by the alternating Taylor estimate, hence θ/(sin θ cos θ)−1≥θ²/3. Meanwhile (log(1−q^(1−2k)))'=(2k−1)q^(−2k)/(1−q^(1−2k)) is strictly smaller than kπ²/(6q³) for q≥3, k≥3. So every existing normalized kth contribution strictly increases; new frequencies are positive. The k=1 term remains 1. Uniform summability and the prior carousel determinant limit give the claimed convergence as q→∞; the denominator correction for k≥3 is O(q^-5).

For doubly regular q, x_i=1/q, so each k≥3 term is (q−1)q^(-k)/[k(1−q^(1−2k))], strictly decreasing with q≥3 (differentiate log of each positive factor); hence L(T) decreases to e along doubly regular orders. The same formulas furnish numerical sanity checks (not used as proof): [[3,2.791509888195476,2.7915098881954754],[5,2.828544491461462,null],[7,2.8412814059003635,2.7343772329027662],[9,2.8468979274403305,null],[11,2.849829671816382,2.7251320630056766],[13,2.851543730613071,null],[17,2.8533601465112834,null],[19,2.85387451717406,2.720664685765179],[23,2.854532883448209,2.719922556014661]].

Finally, for a fixed regular base q, replacing each base vertex by the SAME arbitrary regular growing fiber yields a log ratio differing from the base determinant log by 1/q+O(q^-5) uniformly as the fiber grows: its normalized inner modes have squared magnitudes divided by q² and multiplicity q, so the k=1 contribution tends to 1/q, and the remaining tail is bounded by 2q Σ_{k≥3 odd}[(1/2)^k q^(-2k)/k]. Thus the coarse base controls the limiting logarithmic ratio up to a fifth-power tolerance independent of inner structure.

This also gives the archived Fibonacci amplification asymptotic for an actual single carousel:
   H/(n F_n) ~ [2√5 cosh(1)/cos(1)] (n−1)!/(2φ)^n.
Its superexponential growth comes from factorial normalization. It does not alone explain a finite Paley crossover or prove monotonic increments of log A.

Three archive lenses: [chained Lucas/Fibonacci products](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac) supply the literal recurrence analogy; [separate zero-mode register](https://github.com/eliottcassidy2000/math/commit/ef15f82a6575f8c2ad51d8022699ca2365f4b06c) must distinguish the constant-fiber and inner subspaces; [Fibonacci-Fourier Fredholm duality](https://github.com/eliottcassidy2000/math/commit/58ef3967b451589ea4ab9e1d5140b5dbc6099114) motivates summing the exact log product. No unrestricted cubic decision, Chan–Pak, or new unconditional Hamilton-extremal theorem.
