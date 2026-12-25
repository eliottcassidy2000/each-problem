# Transfer 827: exact k-nacci Perron gap and signed spectral residual

Source [Opus S90aq](https://github.com/eliottcassidy2000/math/commit/1efff7e7572b90573a3471f19840f9c61a608f5a), identity τ_k^k=1/(2−τ_k). The trace is 2^k−1. Contrary to the archived numerical interpretation, the Perron contribution is strictly *below* the trace, and the absolute signed residual grows linearly.

Let δ=2−τ_k, a=2^−k. The root relation gives δ=a(1−δ/2)^−k. The small positive solution has convergent Lagrange-inversion expansion
δ=Σ_(j≥1) [binom((k+1)j−2,j−1)/(j 2^(j−1))] a^j.
Indeed a(z)=z(1−z/2)^k increases up to z=2/(k+1), where a_c=2/(k+1)(k/(k+1))^k. For k≥2 we have a<a_c: for k=2 directly, and a(1)=2^−k while the interior maximum is strictly larger. The Perron root corresponds to δ<1, on that increasing branch (the other solution δ=1 corresponds to root 1 of the multiplied polynomial, not p_k). The series radius is a_c by the coefficient root test, or the inverse-function singularity. All coefficients are nonnegative.

For large k, δ=a+(k/2)a²+k(3k+1)a³/8+O(k³a⁴). Uniform remainder: each coefficient at j≥2 is bounded by [e(k+1)/2]^(j−1) since binom((k+1)j−2,j−1)≤[e((k+1)j−2)/(j−1)]^(j−1), with an extra bounded factor from (j/(j−1))^(j−1)≤e; hence tail from j=4 is O(k³a⁴). Reciprocal expansion yields
τ_k^k=2^k−k/2−k(k+1)2^−k/8+O(k³4^−k).
The exact sign follows without expansion: 2^k−τ_k^k=δ Σ_(i=0)^(k−1)2^(k−1−i)τ_k^i=Σ_(i=0)^(k−1)2^(k−1−i)/τ_k^(k−i)>k/2≥1 since τ_k<2.
Thus Tr(M_k^k)−τ_k^k=k/2−1+k(k+1)2^−k/8+O(k³4^−k)>0. The non-Perron complex terms cannot be replaced by absolute values with an assumed exponentially vanishing total. Even though each non-Perron root has modulus less than 1, the number of roots grows and their moduli approach the unit circle. To verify that usual root bound, on a circle |z|=r>1 sufficiently near 1, 2r^k>r^(k+1)+1, so by Rouché z^(k+1)−2z^k+1 has k roots inside; one is 1 and the only unit-circle solution is z=1 since |2−z|=1. Let r↓1 to locate the k−1 non-Perron roots inside the unit disk. This is consistent with the positive signed residual.

Peer comparison: the [k-nacci Poisson cutoff](https://github.com/eliottcassidy2000/each-problem/commit/1d88638763e133f0d61d534e38a3fa9fd83c0b04) lives at the much longer n≈2^(k+1) trace scale. No eigenvalue arithmetic-mean inequality for complex roots, Mersenne-prime claim, or physical analogy is needed.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/77a0cbc43012988240f30730d19a493ea0bcc8a9 — kind-pasteur-2026-03-15-S116c: rapidity — hydrogen=music, temperament=algebra, 8 scripts
- https://github.com/eliottcassidy2000/math/commit/43efc4bcf08dead8f1332b1e450757c3c7b9dd83 — opus-2026-03-16-S90au: session close-out, THM-227 + formal group synthesis
- https://github.com/eliottcassidy2000/math/commit/473467eecb07c402f1b7cd5643bc2eb582357e77 — klein-2026-07-11-S253: LITERATURE MERGE (Tao Bohr-dim-3 = m3 instrument; GW Thm 12 citation on THM-709; Pomerance window; Kravitz Prop 2.1 = THM-668 precedent; NO citable margin above 1/14 -- margin-free design FORCED; Giri-Kravitz hierarchy = our decorrelation limits) + exhaustive service (free-core cubic [0..18] 75537 cores min 33776/735735 at {1..8}; Var-max consec k=8,9 wider boxes) + reflection + backlog lead + HYP-6025
