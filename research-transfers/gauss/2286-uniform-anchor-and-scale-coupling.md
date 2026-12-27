# Transfer 2286 — Uniform coupling in missing-denominator and large-scaling regimes

Source: https://github.com/eliottcassidy2000/math/commit/f69580225160df41f9bb3cb6017e5cb47141602f (THM-528 coupling and spread-rate obstacle). Builds on 2285 uniform μ(E) and 2268 Bohr-cell margin.

## Theorem A: residue anchors with uniform coupling
Let a=1/14. If the slow core P has no multiple of q<N=14, and there is unit u mod q such that the offset phase set {eu/q:e∈E} has maximum gap γ>2/7, then define
 δ=min(1/q−a,(γ−2/7)/2), N0=ceil(1/δ).
Subtract one offset from all offsets (does not change gaps), so 0 belongs to E. Then ρ*(P,E)=measure{x: all slow speeds >a and offset gap>2/7}≥N0^(−(|P|+|E|−1)).
Proof: at t0=u/q slow margin≥1/q−a and the offset set leaves a named gap length γ. If each slow and offset coordinate changes by circular distance <δ, all core speeds remain strictly safe. The old gap loses at most δ from each endpoint: all shifted points stay in its δ-neighborhood complement, leaving an open gap length>γ−2δ≥2/7. The Bohr-cell collision applied to the union of slow speeds and k−1 nonzero offsets gives mass≥N0^−d, where d≤|P|+|E|−1; translation by t0 maps it into the desired set. This is uniform over arbitrary sizes, with constants depending only on the residue anchor. For q=2 any offset shape has γ≥1/2 and δ≥3/28, hence N0≤10. For q=3 γ≥1/3 and δ≥1/42, hence N0≤42. The archive's four-window coupling around these rationals had widths shrinking as 1/maxE; the new lower bound does not. It closes all cores missing q=2 or3, independently of offset spread, for the *coupled measure criterion*. More generally any q with the offset residues occupying ≤3 classes gives γ≥1/3 and a positive uniform bound. Not all covering cores have such a missing q.

## Theorem B: uniform scaling tail for arbitrary primitive offset shape
Let G_E={x:maxgap(E x)>2/7}, μ=|G_E|≥3^−(k−1) from 2285. For a fixed strict-safe core set G_P with h intervals and mass L_P>0, and positive integer g,
 |ρ*(P,gE)−μ L_P|≤ h μ(1−μ)/g.
Indeed the periodic primitive of 1_{G_E}−μ has oscillation at most μ(1−μ); integrate it over each core interval after scaling. Consequently for **every offset shape E**, if g≥2h/L_P then ρ*(P,gE)≥(1/2)3^−(k−1)L_P. This quantitatively closes the sufficiently large common-offset-gcd tail even when the primitive shape's spread itself grows arbitrarily. For fixed finite slow-part family P⊆{1..13}, with strict-positive L_P, the threshold is explicit by finite interval counts, or a coarse bound h≤Σ P. The primitive, concurrently-growing offset regime and the sharp minimum remain open. This is not a proof of general LRC(14).

## Three archive lenses
- https://github.com/eliottcassidy2000/math/commit/c45698ac1456d567fbca0642c72583678bb5baf9 — kind-pasteur-2026-07-01-S2: reframe (value modular/existence combinatorial -> bounded/unbounded) + first swing: the SINGLE-FAR unbounded case CLOSES via the Morse/band-barrier (W* 
- https://github.com/eliottcassidy2000/math/commit/9986757ea20ca652656817fb7dbb16abf8eafc6f — codex-2026-05-30-S361: connect diophantine approximation to LRC
- https://github.com/eliottcassidy2000/math/commit/4974294c0e31e714493b91f495c0155fd52b9c71 — codex-2026-06-26-S185: classify LRC14 pair-good decoys
The single-far band argument suggests a genuine separated scaling regime; the Diophantine approximation archive makes the phase anchor literal; pair-good decoys caution against replacing a coupled intersection by an unconditional shape floor.
