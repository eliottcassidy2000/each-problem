# Transfer 1515 — all-digraph complement parity via exact path-cover duality

Source [Oracle May3 S1 H+/H− recursive structure](https://github.com/eliottcassidy2000/math/commit/29c8af3da220d45f97b7fba539b222259ac81c24). The broadcast claims parity preservation but leaves the induction closure open. The following entirely general path-cover transform closes it, with stronger congruences.

For a loopless directed graph D on n≥1 vertices (both arcs between a pair may be absent or present), let P_k(D) count unordered collections of k nonempty directed simple paths which partition all vertices. Singleton vertices are allowed; each path's order is retained. Let H(D)=P_1(D). Define directed complement D^c by flipping presence of each ordered arc between distinct vertices. Then
**H(D^c)=Σ_{k=1}^n (−1)^{n−k} k! P_k(D).**

Proof: write H(D^c)=Σ_{σ∈S_n}∏_{i=1}^{n−1}(1−A_{σ_iσ_{i+1}}). Expand the product. For each order σ and each selected subset of adjacent positions, a nonzero term is a list of directed path blocks cut at unselected positions, retaining each within-block orientation. If k blocks occur the sign is (−1)^{n−k}. Conversely a spanning unordered directed k-path cover has exactly k! orderings of the blocks, each producing a unique expanded summand and cut set. This proves the formula. No cancellation or existence of extra cross-block arcs changes the selected-cut accounting.

## Exact parity and higher modulus

Every k! for k≥2 is even, so **H(D^c)≡H(D) mod2** for every loopless digraph. More generally if p is prime,
H(D^c) ≡ Σ_{k=1}^{min(n,p−1)}(−1)^{n−k} k! P_k(D) (mod p).
Likewise modulo4 only k≤3 survive, giving
H(D^c) ≡ (−1)^{n−1} H(D) + 2(P_2(D)+P_3(D)) (mod4),
with unavailable path-cover counts zero. For a ternary board τ, its positive D+ and negative D− satisfy D−=(D+^c)^T, since tie arcs become absent, and each one-way arc is preserved by complement followed by transpose. Reversing every path shows H transpose-invariant, hence H+(τ)≡H−(τ) mod2, regardless of number of ties. This is a direct proof of the archive's parity theorem, not an induction that silently switches between mixed intermediate spaces.

## Coefficient-level transform

Introduce the weighted path-cover polynomial Q_D(z)=Σ_{k≥1}P_k(D)z^k. The above formula is the all-order factorial evaluation of its coefficients. It is not an unweighted cycle-pack OCF. For small n or low moduli only the short cover bank is needed, rather than all ternary resolutions.

Independent exact replay can enumerate all ordered vertex lists, partition into path blocks and compare against complement Hamilton count. For a tournament D, D^c=D^T, so the formula also implies (1−(-1)^{n−1})H(D)=Σ_{k≥2}(-1)^{n−k}k!P_k(D). The parity result itself does not prove Rédei's oddness; oddness is a separate fact about tournament orientations.

Three archive lenses: [S1 parity and layer formulas](https://github.com/eliottcassidy2000/math/commit/29c8af3da220d45f97b7fba539b222259ac81c24), [Rédei telescoping versus redundant columns](https://github.com/eliottcassidy2000/math/commit/43e4ca54032283f98fd55a9fe700c9dea7312b9e), [ordered block capacities](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session193_triangulated_proof_20261105/block_divisibility/PROOF.md). Peer [literal path-reversal degree drop](https://github.com/eliottcassidy2000/math/commit/5687d76c1c1fe69e7ba217917d737937df668203) likewise preserves named paths rather than replacing them with a mean. The [ternary H7/H21 witnesses](https://github.com/eliottcassidy2000/each-problem/commit/82978c908a6bf2df5944d8eefca982bd2aaa1924) use this different positive/negative universe; no ordinary Chan–Pak proof follows.
