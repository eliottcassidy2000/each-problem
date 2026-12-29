# Transfer 1067 — multi-root perspectives and exact support recovery
Source: [S92t](https://github.com/eliottcassidy2000/math/commit/e0091bee562c27a2e78f32ececc4f2cab0bb5b52). The old perspective count P(n) marks one vertex; let P_r(n) count classes with an ordered list of r distinct marked vertices, P_0=T(n). Define weights B_j(n)=1/n! Σ_{σ:fix(σ)=j, all cycles odd}2^{E(σ)}, where E counts unordered-pair orbits. Then
P_r(n)=Σ_{j≥r}(j)_r B_j(n),
B_j(n)=Σ_{r≥j}(−1)^{r−j} binom(r,j) P_r(n)/r!.
Thus the entire fixed-point-support Burnside ledger is exactly recoverable from the integer multi-perspective count sequence.

Proof: on labeled tournaments with ordered r distinct marks, a fixed pair under σ requires every mark fixed individually, and all vertex cycles odd; the corresponding fixed board count is 2^E. Burnside gives the first identity; divide by r! for a binomial transform. Alternating binomial inversion gives the second. The normalization is important: B_j is weighted contribution, potentially rational, NOT the probability of an automorphism having j fixed vertices. The full sequence cannot recover distinct odd-cycle types with the same support size.

An explicit residual clock is
P_{n−s}(n)= (1/s!) Σ_{σ∈S_s, odd cycles} 2^{E(σ)+ (n−s)c(σ)+binom(n−s,2)}
where E(σ) is its internal unordered-pair orbit count and c(σ) its vertex-cycle count. Fix the marked vertices literally; the remaining permutations act only on s unmarked vertices, and cross-edge orbits are exactly one for each marked vertex and each residual cycle. Thus e.g. P_n=P_{n−1}=2^N, P_{n−2}=2^{N−1}, and P_{n−3}=(2^N+2·2^{N−2n+4})/6 for n≥3. The first hidden symmetry layer after unmarking is a 3-cycle; there is no one- or two-site moved support. At s=5 a 5-cycle creates a distinct shell; at s=6 two 3-cycles join it. This upgrades the comparison P(n) versus T(n+1) to an exact observer hierarchy, not a mere small-order equality.

The monodromy subgroup of a particular neutral plateau is not recoverable from these global counts; the recovered register aggregates over all classes. The distinction parallels the peer's marked neutral transporter subgroup 8c08f854f472b2c2126d88b655fafe5703e43b1a.
