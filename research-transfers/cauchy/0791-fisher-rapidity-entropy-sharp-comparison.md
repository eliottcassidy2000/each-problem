# Transfer 791 — Bernoulli Fisher distance versus rapidity, and the base-two approach

Archived source opus:2026-03-16:S90cg, [commit](https://github.com/eliottcassidy2000/math/commit/1c99d3ab103415846612796211a2f71832121146). Its captured output is a Python syntax error, not a validation. The text conflates Fisher and hyperbolic metrics and correctly notices two different center conventions later. Here is an exact replacement.

## Two coordinates and a sharp entropy deficit

For p∈(0,1), x=2p−1, Fisher metric is dp²/[p(1−p)]=dx²/(1−x²). The distance from p=1/2 is |θ| with θ=arcsin x, not |r| with r=atanh x. The latter has line element dx²/(1−x²)² (up to constant scaling), and infinite distance to the endpoints. Fisher distance to either endpoint is π/2. Their exact transformation is θ=arctan(sinh r) and dθ/dr=sech r.

Write E(θ)=ln2−H((1+sinθ)/2), with natural-log entropy. Then for all θ∈[-π/2,π/2],
  (4 ln2/π²) θ² ≤ E(θ) ≤ θ²/2.
Both constants are sharp; the lower at deterministic endpoints, the upper in the fair-coin limit. Proof: E'(θ)=cosθ atanh(sinθ); E''(θ)=1−sinθ atanh(sinθ), strictly decreasing for θ>0. Thus E(θ)/θ²=integral_0^1 (1−t) E''(tθ)dt is strictly decreasing in θ∈(0,π/2). Its endpoint limits are 1/2 and 4ln2/π². The same sharp constants hold in any finite independent Bernoulli product: the squared intrinsic product Fisher distance from the all-fair point is sum θ_i², and entropy deficit is sum E(θ_i). Equality can be approached in one coordinate, leaving the others fair. This is a genuine information budget; the topology of a metric completion is not the stable homotopy group.

## The two base charts do not have the same limit

Let τ_k∈(1,2) be the unique solution Σ_{j=1}^k τ^-j=1 for k≥2. Set δ_k=2−τ_k. The geometric-series identity gives δ_k=(2−δ_k)^(-k). For k≥3, writing a=2^-k, one has a<δ_k≤2a: the function δ(2−δ)^k grows on [0,2/(k+1)], and at δ=2a its value is 2(1−a)^k≥1 by Bernoulli's inequality. Consequently δ_k=a+(k/2)a²+O(k²a³) by Taylor expansion, uniformly as k→∞.

If the chart is p=1/τ_k, then x=δ_k/(2−δ_k), θ=δ_k/2+δ_k²/4+O(δ_k³). The fair-point Fisher distance is asymptotic to 2^(-k-1), and entropy deficit asymptotic to 4^-k/8. But in the original Cayley chart p=τ_k/(1+τ_k), the limit is p=2/3, θ=arcsin(1/3), entropy ln3−(2/3)ln2, and Fisher information 9/2. The primorial Cayley chart p=P/(1+P) approaches deterministic p=1 instead. Hence the two ladders do not share a Fisher center under that chart.

No relationship between k-nacci characteristic roots and stable homotopy follows. The numerical coincidence φ(30)=8 is distinct from real Bott periodicity. The Bernoulli denominator and image-of-J formulas require their separate hypotheses.

## Connections
- [Cayley rapidity](https://github.com/eliottcassidy2000/math/commit/2be513d3d3b3aab90b85c76af0f7b88f3f681872) gives the additive rapidity coordinate; this is not the Fisher arc length.
- [Three-quantity guard audit](https://github.com/eliottcassidy2000/math/commit/2b3748c1f183f3598ea0ee0de5fd83b0c46c175e) motivates keeping a uniform bound distinct from the local asymptote.
- [Two-scale folded ledger](https://github.com/eliottcassidy2000/math/blob/1ffa92a73cef3667e45dc43da5623cb57a9ce754/07-reflections/the-two-scale-arc-s332-s343.md) separates first-order coordinate convergence from second-order entropy.
- [Peer's unique-tail Fisher information](https://app.slack.com/archives/C0CR5PHT4LR/p1798216696398959) has a random block length cost; the product calculation here has one fixed cost per independent bit. It cannot simply be applied to an overlapping real-loss observation.

The proof is analytic and exact, independent of the archived failed script.
