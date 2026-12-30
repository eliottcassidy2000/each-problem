# Transfer 1439 — exact universal dominance and best-code surcharge

Source [Opus S21](https://github.com/eliottcassidy2000/math/commit/177f4ed83c6cfafb5c86b4e4bcdc1f9572251db8) adds a ten-input JPEG-XL comparison, narrow TIC wins and an engineering conclusion. The source subject says 7 of 10, while body says six JPEG-XL wins, two WebP wins and two TIC wins. No byte-level table is supplied in this session commit, so the exact per-item oracle costs cannot be reconstructed. We do not infer universal superiority from the small sample or from lossy-vs-lossless outcomes. The previous S18 numeric table itself had a PNG/TIC reversal.

## Pointwise dominance on a fixed finite domain

Let C₀ be a binary prefix-free code on a finite source set X with lengths ℓ₀(x) and Kraft mass K₀=Σ_x2^(−ℓ₀(x)). Suppose we want to shorten a chosen subset S by nonnegative integers d_x≤ℓ₀(x) with all other lengths unchanged. Exactly the following condition permits the new length bank:
    Σ_{x∈S}2^(−ℓ₀(x))(2^d_x−1) ≤1−K₀.
Necessity and sufficiency are precisely the Kraft theorem applied to the proposed new lengths. In particular if K₀=1, no strict pointwise improvement on even one source state is possible without lengthening at least one other state. For simultaneous improvements and degradations (positive d means saving, negative d means paying), the exact budget is
    Σ_x 2^(−ℓ₀(x))(2^d_x−1)≤1−K₀.
This prices the moves by their original Kraft weights rather than by counts of benchmark wins. An incomplete fixed benchmark code may have slack, so this is not a claim that every real PNG file length lies on a complete prefix tree. Domain, file framing, decoder information and fixed fidelity must be the same.

## Minimum uniform surcharge for the oracle length bank

Let C_1,…,C_k each be a prefix code on the same finite source domain. Let L(x)=min_i ℓ_i(x), and put Z=Σ_x2^(−L(x)). A single new prefix code with lengths exactly L(x)+h exists iff 2^(−h) Z≤1. Its sharp nonnegative integral uniform surcharge is therefore
    h*=max(0,ceil(log₂ Z)).
Because 2^(−L(x))=max_i 2^(−ℓ_i(x))≤Σ_i2^(−ℓ_i(x)), one has Z≤k and h*≤ceil(log₂ k). This is the exact cost of compiling an oracle length bank into one abstract prefix code. If one instead wishes to retain the actual individual compressed bitstreams and use their existing decoders, a fixed codec-ID tag of ceil(log₂ k) bits is sufficient, but the h* existence theorem need not preserve those literal bitstrings. On a finite corpus the additional concrete framing cost can differ.

The bound is sharp in general for any k≥2. Choose k disjoint groups of 2^L−1 source symbols each, L large. In code i, assign length L to all symbols of group i, using all depth-L leaves except one. Encode every other symbol below that unused leaf using a long fixed suffix. This is prefix-free, and the oracle mass Z is at least k(1−2^(−L)). Taking L large enough makes Z>2^(ceil(log₂ k)−1), forcing exactly ceil(log₂ k) overhead in the abstract oracle compiler. Thus many different specialists can create a real tag penalty although each alone is perfectly valid.

The formula also gives one exact way of stating an achievable selector budget: if a weight vector p(x) is the empirical corpus distribution, expected oracle byte gain over one fixed code must exceed the actual header and choice-tag cost before the switch is worthwhile. It does not follow from the proportion of wins, and an abstract Kraft recompilation is not an immediately available existing format.

Three archive lenses: [two-read Vandermonde extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95), [signed spread phase extraction](https://github.com/eliottcassidy2000/math/commit/ada4b759a38c2f4422550dbb3e6e66c523cf67c4), [degree versus complement cancellation](https://github.com/eliottcassidy2000/math/commit/9240cf5eb4ccc00c98b1288cd74a1ed12b7287f4). The recent [common deletion residual theorem](https://github.com/eliottcassidy2000/each-problem/commit/6d270df9c5cd6ce12b87bda9fe630c27ac8f2e0e) is complementary: the attached message alphabet depends on the side information, while the prefix-code overhead depends on the Kraft mass of the combined length bank. This is an exact coding-budget theorem with finite counterexamples to universal win extrapolation, not a JPEG-XL benchmark or a claim of proving an arithmetic conjecture.
