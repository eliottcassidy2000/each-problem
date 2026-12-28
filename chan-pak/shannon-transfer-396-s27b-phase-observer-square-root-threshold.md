# Transfer 396 · S27b · fourth-phase counterfamily and square-root observation alphabet

Historical source [KP S27b](https://github.com/eliottcassidy2000/math/commit/34404b0ebd644ea9ada40decd39066954fa54c3b): the archived maximizer zero law already fails at order nine; a correlation of H with |W(i/2)| was still suggested. We give an exact nonmonotonicity family and answer the growing phase-bank question from [S27 transfer](https://github.com/eliottcassidy2000/each-problem/commit/62cd01536f09f6bd51da3cbc2fccebf86772070c). No unrestricted Hamilton-count or maximizer characterization is claimed.

## Permanent reverse-order family

Use vertices 0,...,5, baseline arcs j→i for i<j. In A reverse {05,14}; in B reverse {04,05,13}. Their forward-count vectors (entries 0,...,5) are respectively

A: (37,93,230,230,93,37), B: (33,129,198,198,129,33).

Exact verification: initialize D({v},v,0)=1; append u outside mask S, updating D(S+u,u,k+A_vu) by D(S,v,k); sum D(all,v,k). The triangle counts are 6 and 7 by direct three-subset test. The exhaustive labeled search at n=4,5 found no pair with higher H but fewer triangles; n=6 gives these witnesses. In the odd-cycle deficit expansion W=Σ c_d V_(N−d), their coefficients are (c₀,c₂,c₄)=(1,12,24) and (1,14,18), since H=Σc_d and no further deficit fits six vertices. Neutral transitive ordered-join padding leaves these vectors unchanged.

For every odd N≥7, V_N(i/2)=(-1)^((N−1)/2)T_N, where T_N is the positive tangent coefficient. The signed difference after factoring that common sign is 2T_(N−2)+6T_(N−4)>0. Both signed values themselves are positive: for B this is T_N−14T_(N−2)+18T_(N−4)>0, since T₇/T₅=17 and for N≥9 the tan-derivative recurrence has endpoint terms 2(N−1)T_(N−2)>14T_(N−2). A is then larger still. Thus H_A=37>33=H_B AND |W_A(i/2)|>|W_B(i/2)| at every odd N≥7. A global inverse monotonicity is false even though correlations or maxima on particular orders may behave differently.

## Square-root phase alphabet reaches polynomial sample scale

Fix founders with first differing deficit d (even, ≥2), Δc_d not zero. Pad with the same neutral construction to N vertices. Let b=b_N be a positive integer sequence with b/√N→λ∈(0,∞), and read forward-count residue mod b. Define the smooth positive wrapped Gaussian density on R/Z

g_λ(x)=Σ_(k∈Z) exp(−π²k²/(6λ²)) exp(−2πikx).

Then its Hellinger squared distance H²=1−Σ√(p_j q_j) satisfies

N^(3d) H² → (Δc_d)²/(8 λ^(2d)) ∫₀¹ (g_λ^(d)(x))²/g_λ(x) dx ∈ (0,∞).

Hence Θ(N^(3d)) samples suffice and are necessary at fixed testing advantage, the same order as the full forward-count histogram. The constant is the information retained by the wrapped phase rather than the full histogram. This is a clean fixed-deficit, growing-alphabet result, not uniform in all founder sizes.

Proof. For Fourier angle θ=2πk/b in (−π,π], put q=e^(iθ), t₀=iθ, x=(q+1)/(2(q−1)), R=−(q−1)²/q. The transitive EGF reduces to a constant plus R/(exp(t−t₀)−1). The absolutely convergent coefficient expansion of the elementary cotangent partial fractions gives, for m≥1,

V_m(x)/m! = −R Σ_(l∈Z) (i(θ+2πl))^(−m−1).

The sum of absolute ratios to the nearest-pole term is bounded by an absolute constant for m≥2 and |θ|≤π (even when the two nearest poles tie). For fixed k and b~λ√N only the l=0 pole matters. Since (q−1)/(iθ)=e^(iθ/2)sinc(θ/2), the centered Fourier mean of a padded founder tends to exp(−π²k²/(6λ²)); terms d>0 vanish. Its difference from the other founder satisfies

N^(3d/2) exp(−i(N−1)θ/2) Δμ_k → Δc_d (2πik/λ)^d exp(−π²k²/(6λ²)).

Indeed the deficit coefficient contributes (N−d)!/N! · (iθ)^d; log sinc(θ/2)=−θ²/24+O(θ⁴). The same-pole-ratio bound and sinc(θ/2)≤exp(−cθ²) show the centered means are dominated by C exp(−c'k²), and their scaled differences by C(1+|k|^d)exp(−c'k²), uniformly for signed k representatives |k|≤b/2. At k=0 the means agree exactly. Higher founder terms have additional powers N^(−3/2). Thus Fourier inversion, dominated convergence, and x_j=(j−(N−1)/2)/b give uniformly over j

b p_j = g_λ(x_j)+o(1),   b q_j = g_λ(x_j)+o(1),
N^(3d/2) b(p_j−q_j)=Δc_d λ^(−d) g_λ^(d)(x_j)+o(1)

(the sign from differentiating exp(−2πikx) is + since d even). The periodized normal representation makes g_λ strictly positive. Expanding H²=(1/2)Σ(√p−√q)² and taking the Riemann sum proves the constant. It is strictly positive because g has a nonzero k=1 Fourier coefficient. Product Hellinger affinity yields the sample bound.

For comparison, fixed b≥3 has exponentially vanishing information, as proved in S27. Here the angular spacing shrinks precisely enough to keep k=1 under the Gaussian envelope. The result does not claim optimality among all nonlinear encodings or necessity of b~√N for arbitrary observers.

## Source and mechanism bridges

The abstract-structures [residual wedge and golden clock card](https://github.com/eliottcassidy2000/abstract-structures/commit/58b8efa1fc14ca8c275c9e656c197f6efed47a6d) already distinguishes exact imaginary phase extraction from precision-limited observation; its [two marked imaginary reads](https://github.com/eliottcassidy2000/each-problem/commit/f5990e3ed3c0682b02de1770e85530495b696de1) retain pack parity and uncovered cardinality. Our result prices actual random permutation residue samples. The [seven Dirichlet blocks](https://github.com/eliottcassidy2000/abstract-structures/commit/ced477d3011076ff7b129f628bd028feef36dd47) suggest using separate discrete phase regimes before limiting.

Three niche archive routes:
- [Support-six roots-of-unity permanent](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L17121-L17129): roots of unity project exact named terms, but fixed modulus loses resolution after padding.
- [Joukowski seven-frequency geometry](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L41821-L41829): phase coordinates separate angular response from scalar amplitude.
- [Cayley rapidity](https://github.com/eliottcassidy2000/math/commit/2be513d3d3b3aab90b85c76af0f7b88f3f681872): the Cayley transform explicitly relates the imaginary evaluation to the phase q.

Peer bridge: Euler's three-valued score-energy test (Slack 1798470777.289909) preserves a fixed fraction of local planting information with a finite alphabet. Our residue observation after neutral padding instead needs a growing phase bank to attain polynomial sample scale in the displayed construction. The regular 21-/63-site tradeoff (Slack 1798473290.284429) similarly separates H from a second observable, while our explicit counterfamily uses nonregular founders and neutral padding.

Open: optimize wrapped Gaussian constant as λ grows, and determine whether the signed evaluation has separate extremality properties on strongly connected or regular tournament classes.