# Transfer 1911 — self-complement simple graphs and arc-complement digraphs share one 16/4 palette

Source: [Monad S566](https://github.com/eliottcassidy2000/math/commit/430e71f3f371a411573769a9d1914189cf04195c), undirected complement with swap override. The archived pair-orbit test and support filter are accepted. Combine it with the directed arc-complement result of transfer 1910.

Define the partition polynomial
```
P_m(z)=Σ_(λ⊢m) z^ℓ(λ) 16^c(λ) 4^(−e(λ)) / z_λ,
c=Σ floor(λ_i/2)+Σ_(i<j)gcd(λ_i,λ_j),
e=#even parts, ℓ=#parts, z_λ=Π d^m_d m_d!.
```
The variable z marks vertex cycles (not a centralizer denominator). Then
```
simple graph self-complement count at 4m = P_m(1),
simple graph self-complement count at 4m+1 = P_m(2),
loopless digraph self-arc-complement count at 2m = P_m(1),
loopless digraph self-arc-complement count at 2m+1 = P_m(4).
```
In particular there is an exact identity of isomorphism-class counts at orders 4m and 2m, despite the very different carriers. P_m(1) is a genuine pair-color orbit count with 16 colors and a reversal involution fixing four. P_m(z) for integer z≥1 is that same count with z inert colors on each vertex. This is not a proposed physical tournament construction.

Proof: for undirected complement every pair orbit length must be even. Any odd vertex cycle of length>1 yields an odd internal orbit; at most one singleton can remain. An even cycle's antipodal orbit has length d/2, so d must be divisible by four. Conversely these conditions suffice, since every remaining pair orbit is even. Thus vertex type is 4λ with optional fixed point ε. Its pair-orbit count is 2m+4G+εℓ, where G=Σ gcd between λ parts, and denominator 4^ℓ z_λ. The term is 2^(2m+4G+εℓ−2ℓ)/z_λ = 2^(εℓ)4^(m−ℓ)16^G/z_λ. Since m−ℓ=2Σ floor(λ_i/2)−e, this is 2^(εℓ)16^c4^−e/z_λ. Summing gives the first two identities.

For digraph arc complement, by the preceding monodromy theorem the permissible type is 2λ with optional singleton ε, pair-orbit count m+2G+εℓ, and e_original=ℓ antipodal exceptions. Fixed count is 4^(m+2G+εℓ−ℓ)2^ℓ, denominator 2^ℓ z_λ. This yields 4^(εℓ)4^(m−ℓ)16^G/z_λ, the last two identities. The inert vertex-color interpretation follows because a fixed coloring is constant on each permutation cycle and contributes z^ℓ.

Example m=2: λ=(1,1) contributes 8z² and λ=(2) contributes 2z, so P_2(1)=10, P_2(2)=36, P_2(4)=136. This recovers the graph 8/9 counts from archive and predicts the corresponding digraph 4/5 arc-complement counts. The equality is a Burnside weight identity, not yet a canonical object bijection. It gives a precise 2→4 carrier dilation that could guide a later construction, distinct from the usual self-converse bisection. No external novelty claim.

Three archive lenses:
- https://github.com/eliottcassidy2000/math/commit/63142f29d985297f3cf7e158e4e6abbb67c03d89 — codex-2026-06-05-S665: complete address derivative atlas
- https://github.com/eliottcassidy2000/math/commit/f8ddaec60a4cd7bfc390541f79ae1f334f6a2bde — kind-pasteur-2026-07-01-S21: spine eigenvalues stay quadratic {0,±i√p}=Q(√-p) at all p=3mod4, but covering field is Q(√-3) (Φ6) -- match ONLY at n=6, split at n=14 (Q√-7 vs Q√-3) forces biquadratic; deep-well CF sees compositum √21; field-split = the LRC(14) difficulty
- https://github.com/eliottcassidy2000/math/commit/9e28ca545304f34b4e703047d3c140bf559a3dce — opus-2026-03-14-S71t: golden depths — ontological monogeneration, 7-session chain complete
