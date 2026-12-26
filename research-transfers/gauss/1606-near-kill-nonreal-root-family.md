# Transfer 1606 — nonreal-rooted tournaments with a near-total deletion kill at arbitrary scale

Archive https://github.com/eliottcassidy2000/math/commit/61a388f1c4aae887083ac09fdf0e8a4b190d6619 (Opus May29 S8) corrects the false universal H63 and TRRT claims. Strengthen the "near-kill" observation of S12: there are arbitrarily large strong nonreal-rooted tournaments for which a single named vertex deletion removes an asymptotic fraction ONE of all individual odd cycles.

Use the already established return-triangle family from transfer S319 / archive rotation: take k directed triangle blocks in ordinal order, reverse just one arc from the last block to the first (fixed endpoints), k≥3. This gives a strong tournament on 3k sites. Its full odd-cycle pack polynomial is
  P_k(x)=(1+x)^k + (x/2)[9(x+10)^(k−2)−(x−2)^(k−2)].
For clarity, any crossing cycle contains the unique return arc, so at most one crossing cycle can be packed. The two boundary blocks contribute a directed endpoint path of length 1,2 or3 (one each); intermediate blocks either are unused, are packed as an intact triangle, or contribute one directed internal path of length1,2,3 (three each). Evaluating the path length marker at ±1 and taking the odd part gives factors 3²,1 and 10+x,x−2 respectively; multiply by x for the crossing cycle. This proves the displayed formula. In particular only the original k triangle packing has maximal cardinality k.

Top three coefficients are
  a_k=1,
  a_(k−1)=k+4,
  a_(k−2)=binom(k,2)+46(k−2).
Newton necessity for real-negative roots is (k−1)a_(k−1)²≥2k a_(k−2). Difference equals −84k²+192k−16, strictly negative for k≥3. Hence EVERY k≥3 is nonreal-rooted, not only the first ordinary-log-concavity counterexample at k4.

Delete the named return endpoint in block1. The remaining tournament has no crossing cycles, k−1 intact triangle blocks and a two-site transitive block, so polynomial (1+x)^(k−1), H=3^(k−1). Before deletion the number of individual odd cycles is
  α_1 = k+[9·10^(k−2)−(−2)^(k−2)]/2.
Deletion loses α_1−(k−1) odd cycles, fraction tending to 1 exponentially, yet the original has a genuinely complex pair. Thus no fixed threshold below 100% deletion-kill fraction assures real-rootedness, even for strong tournaments with an exact common return contact. This is distinct from Hadamard's all-one *chain* bridge, which has real-rooted unmarked polynomials; the present family reverses just ONE long return, not every adjacent seam.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/4dd8d1a690cd95b97a79e088b807a2c749116ddb — klein-2026-07-16-S317: checkpoint - CascadeGluing GREEN (opus 3 sorries closed, kernel-checked) + Thm878ClockTable kernel-decided + OEIS draft verified (cpK 1,1,1,2,2,6,11,50 + cpA companion, both absent) + n=10 overnight hunt launched + session log
- https://github.com/eliottcassidy2000/math/commit/ba208291aa21d04d9cf490d9ea4d5354b9b63506 — kind-pasteur-2026-03-22-S20b: Complexity ladder — 6 zones, hexagons last to become complex, exponential narrowing
- https://github.com/eliottcassidy2000/math/commit/1b3abba1f6d99c4b087f365fc4fabf7a133bb81e — kind-pasteur-2026-07-01-S14: does H close reconstruction? NO but cuts degeneracy ~5x and extends node-identifiability to n=5 (breaks n=6, 6 twin-pairs); realization-degeneracy metric suite (sigma, sigma_H, twin count, WL-level); converges mac-mini HYP-3809

## Separate peer bridge analytic-continuation audit (not the long-return family)
Conditional on Hadamard's exact algebraic discriminant/Sturm statement that the L(w)~w branch is simple, real and nonzero at every w<0 below q0, the Stieltjes contradiction is valid. If an infinite subsequence has all real roots, positive root magnitudes' empirical laws are tight by their bounded convergent first moments; higher moment bounds ensure uniform integrability of each fixed lower moment, so any weak limit has the computed moments. Cauchy coefficient bounds for the analytic germ at infinity imply p_{2j}≤C j ρ^(−2j); Markov then gives compact support of the LIMIT measure (no uniform finite-k support required). In an exterior neighborhood its Stieltjes transform equals L'/L by the convergent series. Along any compact negative real segment join that exterior neighborhood to the segment by the real simple branch: overlapping analytic discs give continuation, and identity on their upper half-plane parts follows from the identity theorem, similarly below. The continuation is real on the real axis. Stieltjes inversion on any negative interval then gives zero measure of the corresponding positive-root interval, including atoms by smaller surrounding intervals. Countably many such intervals cover (0,∞), so the limit is concentrated at 0, contradicting its strictly positive first moment. The actual algebraic factorization and Sturm counts are the separate inputs from the peer's attached proof; this audit does not independently re-run those computations or prove sufficiency at/above q0.
