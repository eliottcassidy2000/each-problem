# Transfer 1863 — blockwise resonance energy with a rigorous finite cross-tail

Source: https://github.com/eliottcassidy2000/math/commit/bd8edfe75853d6f97c8fe49e1668bdbf55515407 (S550o/HYP-2053). The original truncated resonance energy was not a certified tail. Rather than charge all relations, keep exact internal resonances and charge only inter-block coupling.

Let n>=3,r=n−1, θ=1/n, β=1−2/n. For positive speeds v_i, g(x)=1[||x||>=θ], and μ(B)=∫∏_(i∈B)g(v_i t)dt. Partition the r names into nonempty blocks B_1,...,B_h. A resonance k∈Z^r satisfies Σv_i k_i=0. Call it internal if every block sum is zero. Then the exact difference between μ(V) and ∏ μ(B_j) is the Fourier sum over non-internal resonances (not necessarily a signed-positive correction).

**Theorem.** If every resonance with max_i|k_i|<2^J is internal, and J>=4(r−1), then
`|μ(V)−∏ μ(B_j)| <= r[(β+2(J+1)/3)^(r−1)−β^(r−1)] 2^(−J).`
This certificate permits arbitrary strong short resonances *within* blocks. Proof: use bounded Fejer approximations, pointwise a.e. on each circle map, and the support-specific absolute convergence argument of transfer1828. On support of s>=2 nonzero coefficients, |ghat(k)|<=1/(π|k|); each missing coefficient contributes β. In a dyadic magnitude box 2^j_i<=|k_i|<2^(j_i+1), fix one coordinate of maximum j=L from the resonance equation. The number of choices of the others is at most ∏_(i≠max)2^(j_i+1), so weighted absolute mass <=2^(s−1)π^(−s)2^(−L). There are (L+1)^s−L^s boxes with max L. For L>=J, use <=s(L+1)^(s−1). Successive terms of this bound have ratio <=exp((s−1)/(J+1))/2 <2/3; sum ≤ three times the initial term. With π>3, sum over supports:
`3*2^(−J) Σ_(s=2)^r binom(r,s) β^(r−s) 2^(s−1)3^(−s) s(J+1)^(s−1).`
Binomial differentiation yields precisely the displayed result. Absolute convergence justifies separation of internal relations as a product, and dominated convergence supplies the Fejer limit (the finitely many endpoints have zero measure).

**n=14 concrete dispatch.** For blocks of sizes 6,6,1, each block has μ>=1−2|B|/14 by the union bound, so their product >=6/343. At J=79 the tail is <0.013793<6/343, certified by exact integer arithmetic:
`343*13*((18+14*80)^12−18^12) < 6*21^12*2^79.`
Therefore every 13-speed bank with this block split and no non-internal relation with all coefficients <2^79 has strict clearance >1/14 at some time. The absence of such a short relation is a finite condition on actual speeds, not a bound on their magnitudes. Example: take any distinct within-block speeds 1..6 in each of two blocks and one singleton, scale the second by U and the third by U² for U>36*2^79. Successive reduction of Σ U^j a_j=0 mod U forces all three block sums a_j=0 because |a_j|<U. This gives an infinite family but does not settle inter-block resonant cores. Singleton-block results and source's scalar energy estimate are special cases; the new statement retains internal resonances rather than requiring low *total* energy.

Three archive lenses:
- https://github.com/eliottcassidy2000/math/commit/0af3752f6b0b8f863f210e85f6e5514964937c58 — opus-2026-07-17-S388: close-out -- THM-1195 tent-integral criterion + the threshold coincidence explaining why LRC(n) is tight at lambda = 1/n + script + HYP-7740 + session log
- https://github.com/eliottcassidy2000/math/commit/9c9ee487fc05216bb6914348788a08a27cb45077 — opus-2026-03-05-S12: Knuth connections research — 7 channels to OCF
- https://github.com/eliottcassidy2000/math/commit/45c906494153c34e440aae67b91118469fb9d949 — kind-pasteur-2026-03-25-S17: ORACLE CODEC — mixture loses to instant switching
Tent-integral criteria are alternative sufficient reads, Knuth's typed modular decomposition suggests keeping actual blocks, and the oracle codec illustrates why adaptive mixture and independent product are different. The physical coefficient condition is indispensable: this is not an unrestricted LRC proof.
