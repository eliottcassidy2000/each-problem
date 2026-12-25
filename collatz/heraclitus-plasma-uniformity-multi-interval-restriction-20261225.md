# Plasma cube uniformity: logarithmic rather than polynomial price for many cut intervals

2026-12-25. Actual source reading: [uniformity.tex L1–200](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p02_two_starts/uniformity.tex#L1-L200), pinned 356812b5. Contains centered square/cube identity, dyadic cell differences D_i, energy E_i, interval restriction and four comparable frequencies lemma, opening orbit-at-time observation. We extend the first two lemmas to disconnected cut masks, as in named ascent-window or staircase covers.

Let J be a union of at most K disjoint intervals on the circle/grid used in the source, K≥1. Let A be constant on M=2^n dyadic cells, D_i its dyadic martingale differences (i=0 mean), E_i=||D_i||₂², B_n=Σ E_i², Q_j dyadic Fourier bands (source convention). Then
    Σ_j ||Q_j(1_J A)||₂⁴ ≪ (1+ln K)^4 B_n.
For real |A|≤1 and every fixed s≥2, the source four-frequency lemma therefore gives
    ||1_J A||_{U^s}^{2^s} ≪_s (1+ln K)^4 B_n.
No new claim about the arithmetic marks' B_n decay or unrestricted integer Collatz.

Proof: the single input-output band estimate is
    ||Q_j(1_J D_i)||₂ ≤ C min(1, √K 2^{−|j−i|/2})√E_i.
Contraction handles the first term uniformly. For i<j use the exact source translation t≈2^{-j}, taking t=1/M at last grid band. Difference of D_i contributes ≤O(t2^i E_i) in squared L2 from cell boundaries. Difference of the indicator is supported within 2K translated boundary strips of total Haar measure ≤2K t. Multiplying by ||D_i||∞²≤2^i E_i costs O(K t 2^i E_i). Parseval and the same nonzero band multiplier give the stated estimate. On the circle endpoints may overlap; the union bound is enough. On the grid t is an allowed grid displacement, so the same count holds.

For i>j, at most 2K parent cells of size 2^{1-i} are cut. By Cauchy–Schwarz their total L1 norm is at most (2K·2^{1-i})^{1/2}√E_i. Projection onto O(2^j) frequencies costs O(√K 2^{(j−i)/2}√E_i). Entire parent cells have mean zero for D_i, so against band test ψ subtract P_{i-1}ψ exactly as source; L2 projection is O(2^{j-i}√E_i), smaller. For i=j contraction suffices. This proves the mixed-band estimate.

Put a_d=min(1,√K 2^{−|d|/2}). Its ℓ1 norm is O(1+ln K): at most 2ceil(log₂K)+1 offsets in the flat core, geometric tails beyond. By the triangle inequality in ℓ4 for each displacement and then summing over displacements (or discrete Young inequality),
 (Σ_j ||Q_j(1_J A)||₂⁴)^(1/4)≤C||a||₁(Σ_i E_i²)^(1/4).
Raise to fourth power, then apply the pinned source lemma. This avoids a naive K^4 loss from summing individual restrictions. K=1 recovers source constant. Uniform in positions, endpoints, number of cells. In particular if B_n≪n^{-η}, any K_n with log K_n=o(n^{η/4}) preserves cube cancellation (for each fixed dimension). No claim of sharpness in K. For a random/adaptive J chosen after A the bound still holds pathwise, provided interval count is bounded; no unsubstantiated cancellation for arbitrary masks.

Archive lenses: [moving ternary Ferrers cut](https://github.com/eliottcassidy2000/math/commit/f7e83f6c7127658f22bc3c1c5771ea4ac5c272d3) retains the physical boundary; [score-fiber Gowers wave inequality](https://github.com/eliottcassidy2000/math/commit/122ff8375b662e61e7885e5e46f05540785735c1) uses exact restrictions before global integration (mathematical only); [fixed interval/wiggle observer](https://github.com/eliottcassidy2000/math/commit/e6f40390f029d15032c6398b5c0683c89ac08251) is a parallel for retaining actual overlap geometry. The next source cursor is L201.
