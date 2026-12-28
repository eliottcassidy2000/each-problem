# Transfer 395 · kind-pasteur S27 · signed fourth-root arithmetic and phase observer

Pinned historical source: [S27](https://github.com/eliottcassidy2000/math/commit/a146ff9ba5bff33b661ee08898b8436e61fe4cac), 2026-03-07. It discusses W(i/2)=0, even-order nonvanishing and its failed extrapolation to Paley order 11, free-position universality, and missing Hamilton value 21. One historical script counts odd-cycle supports rather than distinct cycles on each support; that is not the OCF weight if multiple directed cycles occupy the same support. We retain actual named oriented cycles throughout. No maximizer characterization or new whole Chan–Pak coverage is asserted.

Use the previously transferred [tangent compiler](https://github.com/eliottcassidy2000/each-problem/commit/4a90149a72688a2c0d66f31b23b25ade5cb811d8): W_T(x)=Σ_d c_d V_(n−d)(x), where c_d sums 2^number of cycles over packings of deficit d=Σ(length−1); V denotes the transitive tournament. The EGF is 2tanh(t/2)/(1−2x tanh(t/2)).

## Exact fourth-root chart

With u=tanh(t/2), rationalizing at x=i/2 gives 2u/(1+u²)+2iu²/(1+u²), hence the entire EGF is

tanh t + i(1−sech t).

Thus V_(2k−1)(i/2)=(-1)^(k−1) T_(2k−1), the signed positive tangent number, and V_(2k)(i/2)=−i(-1)^k E_(2k), the signed positive secant number. All even secant numbers are odd: from cosh t·sech t=1, the even signed coefficient recursion modulo 2 is the sum of even binomial coefficients, 2^(2k−1), zero for k≥1; induction forces the top coefficient odd. Since c_0=1 and all other c_d even, W_T(i/2)/i is an odd integer at every positive even order. This proves the archival nonzero statement without a finite census.

At odd n≥5, tangent valuations from [S26 transfer](https://github.com/eliottcassidy2000/each-problem/commit/395d554313554cf65333c9650747b7a93937ad1e) give v₂(T_(2k−1))=2k−2−v₂(k). For k≥3 this is at least 4. Consequently mod 16 only V₁=1 and V₃=−2 survive:
W_T(i/2) ≡ c_(n−1)−2c_(n−3) (mod 16).
Write C_n for the number of directed Hamilton cycles and P₂ for the number of two-cycle packings of deficit n−3. As c_(n−1)=2C_n and the single-cycle term of c_(n−3) is 2C_(n−2), this is
W_T(i/2)/2 ≡ C_n−2C_(n−2)−4P₂ (mod 8),
where C_(n−2) counts directed cycles of that size throughout the board. In particular W=0 implies C_n even, and reads a disjoint-pair correction two bits deeper. It cannot be inferred merely from the number of feasible cycle supports. The next deficit is controlled by the exact tangent valuation, not a separate regression.

## Every fixed Fourier phase observer

Let A_T(q)=Σ_π q^forward(π) = (q−1)^(N−1)W_T((q+1)/(2(q−1))). Fix two founders whose first differing deficit is d≥2, with Δc_d≠0; pad them by transitive ordered joins to the same order N. Their c vectors are unchanged. Fix an integer b≥3. A sampled permutation is observed only through its forward-count residue mod b. Then for fixed b its testing cost is

Θ_b((π/[b sin(π/b)])^(2N) N^(2d)).

Proof: for q=exp(2πik/b), the transitive EGF at the corresponding x becomes
2(e^t−1)/[(1−2x)e^t+(1+2x)].
Its poles are t=log q+2πij, residue R=−(q−1)^2/q. For q≠±1 the unique closest pole t₀=iArg(q) has |t₀|<π and every other pole is farther. Subtract the principal part and apply Cauchy's estimate on an intermediate radius. This gives V_m(x)/m!=−R t₀^(−m−1)(1+O(ρ^m)), ρ<1. Set r_k=|q−1|/|t₀|=sin(|Arg q|/2)/(|Arg q|/2). The Fourier mean difference of the residue laws satisfies
|Δμ_k| ~ |Δc_d| |t₀|^d r_k^(N+1) N^(−d).
All nonconstant means themselves tend to zero. At q=−1 the two nearest poles tie; the parity calculation already bounds this contribution at rate 2/π, strictly less than r₁. Since sinc strictly decreases on (0,π/2], exactly k=1,b−1 attain the largest rate r=sin(π/b)/(π/b). Parseval and the quadratic expansion of Hellinger distance around the uniform b-point law give
H² ~ (1/8)Σ_(k≠0)|Δμ_k|² ~ (Δc_d)² (2π/b)^(2d) r^(2N+2) N^(−2d)/4.
Product Hellinger affinity then implies the stated sample count for fixed nontrivial advantage. In particular b=4 gives Θ((π/(2√2))^(2N) N^(2d)), on BOTH parities, in contrast with the parity-only observer which is blind at even N. This is an exact asymptotic for fixed founders and fixed b, not an estimate uniform in growing b.

The same closest-pole dominance gives W_T(i/2)≠0 eventually on every fixed neutrally padded founder: c₀=1 supplies the leading pole term, and the finitely many higher deficits are relatively O(N^−2). No global maximizer claim follows.

## Connections

* [Separate Lucas/Mersenne returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac) separates two exact arithmetic phases; here tangent and secant valuations give distinct parity registers.
* [Signed polygonal drift](https://github.com/eliottcassidy2000/math/blob/97f7fb63b999a5cd5005699ff9879ece7eede39f/01-canon/theorems/THM-742-exact-fiber-second-order-drift-sharpening.md) keeps the sign of the first nonzero residual, here recovered by complex phase rather than only magnitude.
* [Degree-dependent moment detection](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033) distinguishes finite exact testing from variance-limited samples.
* Peer three-label score-energy compression (Slack 1798470777.289909) is the complementary question: a deliberately coarsened observer can retain most local planting information. The phase observer above instead shows an explicit exponential loss after neutral padding.

Open: growing phase-alphabet size versus full histogram, signed zeros at actual maximizers, and unrestricted odd Hamilton count coverage.