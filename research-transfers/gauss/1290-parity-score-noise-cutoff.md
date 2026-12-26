# Transfer 1290 — exact parity-score noise cutoff

Source [Opus S201](https://github.com/eliottcassidy2000/math/commit/f96cca4733de3f6775545effd32804a40350f9dc) suggests a score code with distance three and compares the metagraph to a quantum code. Here we isolate an actual classical binary code and its noise law. This is different from a fiber of full integer scores and from the weighted metagraph transition gap.

Let F be independent edge-flip bits on K_n, each Bernoulli(p). The change of the outdegree parity vector is the incidence boundary ∂F over F2. Its values are the even-sum subspace of vertex bits; the zero boundary code is the graph cycle space (dimension M−n+1, minimum Hamming distance3 for n>=3). This is a classical linear code, not a quantum error correcting code or a count of score-preserving integer moves.

Put X_i=(-1)^(∂F)_i, a=1−2p. For a set S of k vertices, E prod_{i∈S} X_i=a^(k(n−k)) by literal crossing edges; S and its complement are the same character on ∏X_i=1.

## Cutoff theorem and profile
For p_n=(log n)/(4n)+c/n, fixed real c, let μ_n be the boundary law and U_n uniform on even parity. Then
lim TV(μ_n,U_n)=2Φ(e^(−2c)/2)−1,
where Φ is the standard normal CDF. In particular the transition is at log n/(4n) with window 1/n. For c tending to ±∞ on this scale the monotone extension gives TV tending to 0 or 1 respectively.

Proof. Set eta=a^(n−1), so sqrt(n)eta→lambda=e^(−2c). Compare to ν_n, the product sign law of individual mean eta conditioned on ∏X=1. Its subset Fourier coefficient is (eta^k+eta^(n−k))/(1+eta^n). For fixed k, actual coefficient a^(k(n−k))=eta^k a^(−k(k−1)), ratio tends to one; the alternative coefficient eta^(n−k) is negligible. Multiplying squared differences by binom(n,k) still gives o(1) for each fixed k because n eta² is bounded.

Uniform control: use representatives k<=n/2 and bound binom(n,k)a^(2k(n−k)). At k<=n/log n, log a<=−2p implies this is <= exp(Ck)/k! for a constant C depending on c (the term k² log n/n <= k). For n/log n<=k<=n/2, use binom(n,k)<=(en/k)^k and a^(2k(n−k)) <= n^(−k/2) exp(O(k)); the tail vanishes. The same bounds hold for squares of the ν Fourier coefficients using eta^(n−k)<=eta^k. Parseval and Cauchy–Schwarz give TV(μ_n,ν_n)→0.

Under U_n, the likelihood ratio for ν_n is
L=prod_i(1+eta X_i)/(1+eta^n).
The first n−1 signs are independent fair, last forced, so n^(−1/2) sum X_i converges to N(0,1). Taylor expansion gives log L→lambda Z−lambda²/2 in distribution, Z standard normal. Uniform integrability of |L−1| follows from the bounded Fourier L² sum just proved (or explicit second moment of the product). Therefore TV(ν_n,U_n)→(1/2)E|exp(lambda Z−lambda²/2)−1|=2Φ(lambda/2)−1, as asserted. For changing c, monotonicity up to p<=1/2 follows by composing independent extra edge noise; convolution contracts TV against uniform. Fixed ±C bounds then yield the cutoff outside the window. No claim for nonmonotone p>1/2 without separately applying the parity complement symmetry.

This adds a literal code/Markov bridge to [the physical metagraph spectrum](https://github.com/eliottcassidy2000/each-problem/commit/b1cd695f935f7bda57ab4a6a44025def8b84bb3b). It also relates to [the finite scalar versus vector calibration](https://app.slack.com/archives/C0CR5PHT4LR/p1798283458029379): the full named boundary quotient has n−1 independent bits but its noise law is not the independent product at finite n. The product approximation emerges only at the sharp window. No deterministic score reconstruction or Collatz calibration guarantee is implied.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/573856801228cc1116ba8da9fa4ca3d607b0a50b — codex-2026-06-22-S98: finite residue bases are atlases (commit f904afc0)
- https://github.com/eliottcassidy2000/math/commit/87a99942ec222b81620ca3d1922e84723875ec5d — kps-2026-07-07-S65: THM-642 THE IMAGE CENSUS + residue-factoring barrier -- mod-p image = Paley subtournaments (p=7 arc-transitive collapse; CRT-14 stratifies by saturation, hard core = top cell = the sieve as image census); residue maps BLIND to density floor (same residues mod 14 => M in [1/14,0.118]); single-time image = round/metric-blind; 4 barriers unify (residue/snapshot/pairwise) => floor is irreducibly a time-measure. Canon THM-642 + reflection + script + INDEX + log
- https://github.com/eliottcassidy2000/math/commit/3ac069aa23c52352bcbe4b2ad13c943da312cd6f — kind-pasteur-2026-03-20-S9: Tower Crossings Synthesis — 20 identities unified