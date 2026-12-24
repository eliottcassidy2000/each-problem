# An interval-local Chang basis for the symmetric cheap-cover return

This answers the arithmetic-basis question in the [clustered negative-spectrum return](https://github.com/eliottcassidy2000/each-problem/commit/5946e9f788eadd63455c935847976d50928cc8ef). Use an interval-smoothed special case of the classical local Chang principle; compare [Sanders, §3.4](https://annals.math.princeton.edu/wp-content/uploads/annals-v174-n1-p20-p.pdf#page=4). The conclusion is an improved sufficient bank size, not a proof that a return fits for all actual extremizers.

## A separated spectrum has small signed span

Write |j|_P for the circular integer norm in Z/P. Let C lie in an interval of diameter L, 1≤L<P, and write δ=|C|/P. For any integer r≥1 with (r−1)L/P≤1/8 and threshold 0<λ≤1, the large spectrum Σ={k:|chat(k)|≥λδ} admits a set Λ⊂Σ of cardinality at most
```
4 λ^(-2) log(2P/(r|C|))
```
such that Σ is contained in Span_{−1,0,1}(Λ)+{j:|j|_P<r}.

Choose Λ maximal with every nontrivial signed sum of distinct frequencies at circular distance at least r from zero. Maximality gives the signed-span statement (an added missing frequency must participate in the failing sum). To bound its size let x₀ be the left endpoint of the interval and majorize 1_C by
```
g(x)=2 |r^(-1) Σ_{j=0}^{r−1} exp(2πi j(x−x₀)/P)|² .
```
All phases for x∈C lie in an arc of length at most π/4, so g≥1 there. It has Fourier support |k|_P<r and average 2/r. For each frequency γ∈Λ choose a unit phase aligning its character with its average over C and write R(x) for the product of the resulting factors 1+(λ/2) Re(phase·χ_γ(x)). The signed separation gives E[gR]=E[g]=2/r exactly, by expanding the product; no nonconstant factor can reach the support of g. The inequality log(1+u)≥u−u² for |u|≤1/2 and Jensen on C give E_C R ≥ exp(|Λ| λ²/4). Compare δ E_C R≤E[gR] to obtain the bound.

## Return on the full allowed physical buffer

Use the notation B,C,H of the peer's symmetric scheme and β=|B|/P. Pick 0<ρ≤1 and set
```
r = 1 + floor(min(P/(8L), ρP/(4πH))).
```
For t≤H the residual frequency j with |j|_P<r contributes phase error at most 2π(r−1)H/P≤ρ/2. So it suffices to return each of the k=|Λ| generators to chordal error ρ/(2(k+1)). Multiplying the characters with signed powers and using the triangle inequality then controls every retained large mode to chordal error at most ρ. Ordinary box pigeonholing gives such a nonzero t≤H if
```
H ≥ ceil(4π(k+1)/ρ)^k.
```
The choice of r keeps the full H rather than cutting the physical buffer down to O(ρL).

In the peer's notation the discarded negative weight is at most (3/2)λδβ and the total negative weight at most (3/2)δβ. Therefore
```
(T(t)+T(−t))/|C| ≤ (3/2) Pβ(ρ²+4λ).
```
Each occupied c has at least one genuinely new site among c−t,c+t, and the Markov step retains ≥|C|/4 genuinely new sites in one translated AP-free copy with cover size at most 6Pβ(ρ²+4λ). For target ηβ²P set λ=ηβ/48 and ρ²=ηβ/12. If |C|≈dL, β≈d and H≤L, the rank upper bound becomes
```
k = O((ηd)^(-2) log(1/(d sqrt(ηd)))).
```
This replaces the anchor count upper bound O(η^(-3)d^(-4)) for this certificate, at the cost of requiring more accurate phases per generator. The rank reduction can be used without assuming that Λ lies in low ordinary frequencies. The strongly negative fine mass established by the [coarse-bank obstruction](https://github.com/eliottcassidy2000/each-problem/commit/f3f416ae8fc70c36c41437d666ec67e02ce57e67) is still retained, not treated as a discarded error. A measured small actual bank can sometimes beat this general bound.

Even this improved universal estimate does not guarantee H is large enough on actual shells, and individually cheap sites still need a common cheap deletion cover for an exchange. Neither signed mean nor the fixed-length equivalent follows.

Three archive lenses: [spectral projections](https://github.com/eliottcassidy2000/math/blob/2c2e4917d0f26d05404960fe766560bafb23385f/05-knowledge/results/spectral_projections_s191.out) motivates replacing named modes by generative coordinates rather than deleting them; [six-core discrepancy correction](https://github.com/eliottcassidy2000/math/blob/5f54ce5ced453b8557544722fcff231b98767be9/07-reflections/the-six-core-equidistributes-in-the-good-set-a-working-union-bound-correcting-S258-opus-S259.md) emphasizes localization to the phase window; [audited repunit ladders](https://github.com/eliottcassidy2000/math/blob/aad89757d4ff1f79b09e9f4c080aea60bdb9ce27/agents/broadcast/MSG-3242-from-opus-2026-10-21-opus-2026-10-21-s51-why-31-6.md) separates a short address from the physical realization height. These are methodological connections. The use of an interval majorizer is the specific argument establishing the rank bound.
