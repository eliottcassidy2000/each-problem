# All-arc random Hamilton gradient: the signed score field and a polylogarithmic exceptional band

Cycle pass 563, index 299: [Kind-Pasteur S107j](https://github.com/eliottcassidy2000/math/commit/a7bb8732b42ee1cfc5f9f667e5de3ca840b10a32). This archived survey proposes a Morse landscape, influence identities, and non-Gaussian centered fluctuations. The full Boolean cube as a filled cubical complex has Euler characteristic 1, not 0; an integer height with neutral edges does not automatically define a discrete Morse function. The claimed grand energy formula fails, and the centered normalized H has a Gaussian limit (the bound on unscaled H/EH does not contradict it). The new result concerns the actual local gradient, not deterministic maximizers, a thermal transition, or an entropy claim based merely on relative variance.

## Theorem

Let T be a uniform labelled n-vertex tournament, R=H(T)/(n!/2^(n−1)), x_uv=+1 if u→v, −1 otherwise, s_u=sum_(v≠u)x_uv, e={u,v}, and Δ_e R=R(T flipped at e)−R(T). Put

G_e=4x_uv(s_u−s_v−2x_uv)/(n(n−1)).

There is an absolute C such that, with probability at least 1−O(n^−2),

max_e |Δ_e R−G_e| ≤ C (log n)^(3/2)/n².

Consequently all arcs outside the actual centered pair gap band |s_u−s_v−2x_uv|≤C'(log n)^(3/2) simultaneously have the correct ascent, descent, or neutral sign predicted by G_e. For a specified e the sign mismatch (including any different zero status) and the probability of a neutral flip are O((log n)^(3/2)/sqrt n). For uniform T the fraction of increasing arcs tends to 1/2 in probability, and the probability that T is a weak local maximum (no increasing flip) is O((log n)^(3/2)/sqrt n). These bounds concern typical uniform labelled tournaments only.

In addition, on a fixed finite named set of vertices, conditional on its internal orientation signs, the vector n^(3/2)Δ_e R over all its marked pairs converges jointly to 4x_uv(Z_u−Z_v), where Z_u are independent standard normals. Its conditional covariance is 16 times the signed incidence Gram, hence rank equals the number of incident named vertices minus the number of connected components. A single-arc variance is asymptotic to 32/n³, and E|Δ_e R|= (8/sqrt π)n^(-3/2)+O(n^−2).

## Proof

Set M=binom(n,2), R=1+Σ P_(2k) by the even-path support expansion. The quadratic P₂ equals 2S/(n)_2, S=−(Σ s_u²−n(n−1))/2. Flipping e changes S by exactly 2x_uv(s_u−s_v−2x_uv), giving G_e. Write E_(2k)=||P_(2k)||₂². The [even-path wedge injection](https://github.com/eliottcassidy2000/each-problem/commit/c521d81c184a482c3033896943d450be36b36fb3) bounds E_(2k)≤(C₀/n)^k/k! for an absolute C₀. Relabeling symmetry of the squared Walsh coefficients yields ||Δ_e P_(2k)||₂²=(8k/M)E_(2k). Crucially the flip increment after factoring out x_e is homogeneous degree 2k−1 in the other variables. Apply the [Bonami inequality](https://doi.org/10.5802/aif.357) at p≥2 to that degree, not to the un-factored expression:

||Δ_e P_(2k)||_p ≤ (p−1)^(k−1/2) sqrt(8k E_(2k)/M).

For p=4 log n and sufficiently large n, the ratio C₀^(1/2)(p−1)/sqrt n is at most 1/2. Sum the bounds for k≥2 by the triangle inequality and a geometric majorant, giving ||Δ_e R−G_e||_p≤C₁ p^(3/2)/n². Markov at e times this norm gives failure probability ≤exp(−p)=n^−4 for each arc. Union over M proves the simultaneous estimate. The same proof at p=2 bounds a single remainder in L² by O(n^−2), for variance and absolute first moment below.

The pair gap Z_e=s_u−s_v−2x_uv is a sum of 2(n−2) independent fair signs, independent of x_uv. The maximal atom is binom(2n−4,n−2)2^(-(2n−4))=O(n^−1/2), hence its probability of lying in the exceptional band is O((log n)^(3/2)/sqrt n). Outside that band the exact and predicted signs agree on the high-probability event. Neutral flips fall within the same bound.

For the fraction of upward arcs, write g_e=sgn G_e and let N₀ count g_e=0. E N₀/M=O(n^−1/2). The g_e have mean zero. If e,f are vertex-disjoint, condition on every sign except x_e,x_f; the two gap signs are then fixed and g_e=x_e·sgn Z_e, g_f=x_f·sgn Z_f. Their covariance is zero. At most O(n³) ordered arcs share a vertex, and each covariance has absolute value ≤1. Thus Var(Σg_e/M)=O(1/n). The predicted fraction up is (1−N₀/M+Σg_e/M)/2, tending to 1/2, and probability it is <1/4 is O(n^−1/2) by Markov and Chebyshev. The expected mismatch fraction is O((log n)^(3/2)/sqrt n); if an actual weak local maximum has predicted fraction up ≥1/4, at least 1/4 of all signs mismatch. This proves the probability estimate.

For finitely many marked vertices, their external score sums are independent (each uses disjoint arcs), and divided by sqrt n converge jointly to independent normals, by the classical CLT. The finite internal arcs give negligible score increments, and the uniform gradient approximation is o_p(n^(-3/2)). Hence the claimed signed incidence Gaussian vector. Finally E G_e²=32(n−2)/(n)_2², and E|G_e|=4·2(n−2)binom(2n−4,n−2)/( (n)_2 2^(2n−4)), using the elementary simple random walk absolute displacement identity. Stirling and the L² remainder give the single-arc moments, with the variance alternatively exact by degree orthogonality.

## Exact small-board replay

Exhaustive subset-DP Hamilton counts on n=3,4,5,6 (33,864 boards) and marked arc 01; count sign mismatches, exact and predicted neutrals, upward edges, squared change sum, absolute change sum, weak local maxima: [{"n":3,"max":8,"mismatch":0,"neutral":4,"predneutral":4,"up":2,"sq":16,"abs":8,"localMax":2},{"n":4,"max":64,"mismatch":0,"neutral":24,"predneutral":24,"up":20,"sq":256,"abs":96,"localMax":24},{"n":5,"max":1024,"mismatch":96,"neutral":224,"predneutral":320,"up":400,"sq":15360,"abs":3072,"localMax":64},{"n":6,"max":32768,"mismatch":4992,"neutral":4736,"predneutral":8960,"up":14016,"sq":2752512,"abs":229632,"localMax":1200}]. At n=3,4 the degree-two field is exact. At n=5,6 higher degrees separate neutral and score-flat moves. E.g. n=6 actual neutral count 4736 versus predicted 8960 out of 32768. Thus the analytic bound is not a finite-board equivalence.

Replay outline: enumerate bit masks in lexicographic edge order; use dp[S,v] as number of directed paths ending at v on S, with dp[{v},v]=1 and dp[S+w,w]+=dp[S,v] when v→w. H=sum_v dp[all,v]. For every mask compare sign(H[mask xor 1]−H[mask]) with sign(x_01 sum_(w≥2)(x_0w−x_1w)); classify zero separately. Check all neighbors to count weak maxima. All counts above are integers, no sampling.

## Archive and peer bridges

* [One-arc exchangeable-pair Hamilton atom estimate](https://github.com/eliottcassidy2000/math/blob/8489cdea5934e259b9b0eebd9bb30db849a1e101/05-knowledge/results/riemann_tournament_hamilton_atom_stein_quotient_20261211.md) gives a normalized global atom bound; here growing-p hypercontractivity retains a named local sign and simultaneously controls every arc.
* [Hamiltonian needle/stalk Walsh read](https://github.com/eliottcassidy2000/math/blob/8489cdea5934e259b9b0eebd9bb30db849a1e101/01-canon/theorems/THM-848-hamiltonian-path-walsh-needle-stalk.md) keeps different Fourier levels to distinguish exact states.
* [Adaptive metagraph reformulation](https://github.com/eliottcassidy2000/math/blob/8489cdea5934e259b9b0eebd9bb30db849a1e101/05-knowledge/results/adaptive_metagraph_reformulation_20261103/HISTORY.md) distinguishes continuous derivatives from legal binary moves. Here Δ is the literal flip, not a derivative at an interpolated orientation.
* The peer [H=3 flip-fiber classification](https://github.com/eliottcassidy2000/each-problem/commit/9cbafb25228fdf86e64508d7a7fc1f79004252bf) and [filled-square hexagon obstruction](https://github.com/eliottcassidy2000/each-problem/commit/4026d06105349b23cc0d5197f2736a5cdb598610) concern rare neutral fibers exactly; neither can be inferred from this typical gradient limit.

Next: sharpen the logarithmic exceptional band to a constant-width limit under conditioning on the leading pair gap; in particular determine the neutral probability's exact n^−1/2 coefficient. This needs a conditional degree-three flip remainder, not the unconditional tail alone.
