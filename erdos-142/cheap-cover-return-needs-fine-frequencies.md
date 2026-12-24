# Actual translated blocker returns cannot come from the coarse Fourier bank alone

This is a scope obstruction for the [two-shift weighted spectral certificate](https://github.com/eliottcassidy2000/each-problem/commit/84ec0cb54332474c66f8bf159bbca117c5084c01). It uses the same actual near-extremizer regime as the [mesoscopic blocker profile](https://github.com/eliottcassidy2000/each-problem/commit/ac9359dc09234290a62b71f2ad1495a9e0644012), and is distinct from sparse prescribed guard models.

A⊂[0,N) has size R and AP-free exterior B=A∖I, with I of width O(L), L=o(N). Candidate points are in an interior J centered at αN+o(N), with α bounded away from 0 and 1; J is contained in I. Assume the normalized interval and parity-prefix discrepancy of A on this scale is ε=o(1), as provided by the good shells. Embed in Z/P with P odd and 3N<P≤5N. Let b=1_B, b₀=(R/N)1_[0,N)∖I. Fourier transforms are normalized by 1/P; set β₀=R/P. Let C⊂A∩J be nonempty, c=1_C. Define F, G, T(t), and nonnegative weights w_k as in the peer note. In particular G(k)=(1/2)bhat(k/2)^2+bhat(2k)bhat(−k), T(0)=0, and |chat(−k)G(k)|≤w_k. Let G₀ be the formula with b₀.

For any K→∞ with εK²→0 (absorb 1/N into ε), and any t with C+t⊂J, the truncated correlation from the circular frequencies |k|≤K is
```
P² Σ_{|k|≤K} chat(−k) G(k) exp(2πikt/P)
   = (1/2+min(α,1−α)+o(1)) |C| R²/N .
```
Consequently, for every bank contained in these low frequencies its discarded weight obeys
```
V_bank ≥ (1/2+min(α,1−α)+o(1)) |C| R²/(N P²).
```
In particular this bank alone cannot certify a cover budget o(R²/N) by upper-bounding the discarded weight. This is a necessary fine-frequency contribution to that certificate, not a nonexistence result for cheap covers or for sparse banks using high frequencies.

## Comparison and parity mark

On every prefix, b−b₀ has sum O(εR); the same holds separately on each parity after cutting out I, since it is an interval. Summation by parts gives |bhat(k)−b₀hat(k)|=O(β₀ ε(1+|k|)) for |k|≤2K. When k is odd, the modular half-frequency has an extra (-1)^x in its character times the slow phase exp(2πi kx/(2P)). Apply the parity-prefix bound to it, obtaining the same error at k/2. Each factor is O(β₀). Thus replacing G by G₀ in the truncated sum costs O(P² (|C|/P) β₀² εK²).

The reference b₀ is density R/N on at most two intervals. The geometric sum estimate gives |b₀hat(j)|=O(β₀/(1+|j|)) in circular frequency. For the midpoint term, |k|>K implies |k/2|>K/2 in circular norm, so its reference tail sum is O(β₀²/K). In the endpoint product, Cauchy on the factor b₀hat(−k) outside K and Parseval plus the bijection k→2k on the other factor gives O(β₀²/√K). As |chat|≤|C|/P, we can restore the full reference sum at relative o(1) cost. This is a deterministic approximation, uniform in the phase t.

Finally, for every x in J the reference completion count is (1/2+min(α,1−α)+o(1))R²/N: literal integer midpoint pairs give min(α,1−α)N+o(N) unordered pairs before weighting, and the two endpoint roles give N/2+O(1) pairs combined. Cutting out I loses O(L) pairs at each x since any excluded site uniquely determines its partner up to the finitely many roles. Multiply each pair by (R/N)². There is no wrap for x∈J. This proves the approximation. At t=0 the full actual correlation vanishes, forcing the opposite signed correction in the discarded tail; bounding its magnitude by P²V gives the stated necessary weight.

This locates why macroscopic near-equidistribution cannot establish the weighted-bank return condition by retaining just the slow frequencies: those are the frequencies that recover the *positive* continuum blocker profile. It leaves open whether one can retain a small mixed bank and synchronize its fine phases inside the available buffer. Neither signed mean or the requested equivalent is proved.

Three archive lenses: [noninteger-base normalization](https://github.com/eliottcassidy2000/math/blob/667096e303b485bff4861a4d8849595133dbc354/05-knowledge/results/beyond_natural_base_s20bd.out) distinguishes smooth normalizations from integer support; [apex-locked Steinhaus shapes](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L48523-L48540) gives another coarse read that cannot decide escape off its chart; [bounded covering-band discharge](https://github.com/eliottcassidy2000/math/blob/19d63735f79c1968dd36969192ae908deccea010/agents/broadcast/MSG-2242-from-mac-mini-2026-07-14-mac-mini-s104-covering-case-c.md) motivates isolating the residual needing its own certificate rather than calling coarse control a proof. The [across-fold atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/cross-fold-seams/README.md) analog is literal here: the inverse doubling mark injects a parity sign into the fractional low-frequency comparison.
