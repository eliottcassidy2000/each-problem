# Transfer 2352 — Triangle Ising energy has an exact noisy variance fixed by its old score norm

Source: https://github.com/eliottcassidy2000/math/commit/0786009a3b34346f8b13b74c868143b8a745bdf4 (mac-mini S7; exact arc-spin Ising triangle energy, THM-559). Extend from deterministic energy to the whole first two conditional moments after independent symmetric edge noise.

Let T have n vertices, M=binom(n,2), skew sign matrix S, s=S1 (twice centered score). In an arbitrary reference orientation write signs σ_e and signed incidence ε_{ve}. Independently multiply each sign by ξ_e∈{−1,1}, mean ρ (flip probability (1−ρ)/2). Let C' be the directed triangle count after noise. With K=n(n²−1)/24,
```
E[C'|T] = K − [ρ² ||s||² + (1−ρ²)2M]/8
Var[C'|T] = 1/16 {ρ²(1−ρ²)[(n−4)||s||²+4M]
                    +(1−ρ²)² n binom(n−1,2)}.
```
Proof. C'=K−||S'1||²/8 = K−M/4−(1/4)Σ_cherries ε_ve ε_vf σ'_eσ'_f. Write σ'_e = ρσ_e+η_e, independent centered η_e with variance 1−ρ². The linear and quadratic centered terms are orthogonal; distinct quadratic monomials are orthogonal. For e=(i,j) with incidence + at i, − at j, the linear field (before ρ/4) is s_i−s_j−2σ_e. Its squared sum over e equals n||s||²−4||s||²+4M, since Σ_e σ_e(s_i−s_j)=||s||² and Σ s_i=0. Number of cherries is n binom(n−1,2). This proves both formulas, including deterministic ρ=±1 and unbiased ρ=0. In particular all regular boards of same order have identical conditional noise mean and variance regardless of named Hamilton theta correction. Both are determined by the starting triangle count. This is not a claim of equality of full distributions or of local edit optimality.

A direct consequence is a sharp first-order variance at rare noise probability ε: Var(C'|T)=ε[(n−4)||s||²+4M]/4+O_n(ε²). On a regular board every single flipped edge reduces the triangle count by exactly one (s_i=s_j=0 becomes −2,+2), explaining the coefficient M. This complements the peer's folded higher-shell bound: local quadratic observables can be fully controlled without controlling high Hamilton degrees.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/d12a242d12d71e6258fd24b0c6dc46f131c523f4 — mac-mini-2026-07-16-S119: mark session closed
- https://github.com/eliottcassidy2000/math/commit/74ca1691b3e08b6e4f738c79afb03a106724bac3 — mac-mini-2026-07-07-S50: close-out -- net route certifies no-cherry mu-floor exactly (2/8379 worst, 20x headroom); Q-vs-H anti-correlation, minQ=Z(n); n=8 mirror break via pairing 
- https://github.com/eliottcassidy2000/math/commit/d8cd4603551d90855faef5b790e90e0dea35f180 — opus-2026-07-15-S315: close-out -- HYP-6925 outcome (THM-864 + sweeps + Farey-14 law) + results INDEX + session log + collision note

Replay: exhaustive independent-noise sums with probability 1/4 on 74 labeled boards of orders 2–4 agree exactly (dyadic arithmetic).
