# Transfer 2378 — Exact repeated-cluster residual law without context averaging

Source https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L52760 (codex S63, generated residual-profile automaton, miss-zeta product at fixed shared slope). The product rule gives a finite all-depth law for repeated copies of a *fixed translated cluster* in the decorrelated model, even when the unconditional residual vector is not sufficient.

Let C⊂Z finite, and q equal sectors. At fixed slope x∈[0,1), one cluster has independent uniform phase u and labels floor(q frac(u+c x)), c∈C. For A a named subset of sectors, z_A(x)=P_u(no label from A). With r conditionally independent copies (sharing x), the chance that the final union covers all sectors outside a pinned set Q is
B_r=Σ_{A⊆[q]\Q} (−1)^|A| ∫_0^1 z_A(x)^r dx.
The exact miss-zeta product gives this by inclusion-exclusion, including r=0.

Every z_A is a continuous piecewise-linear function of x: the forbidden arcs in u have endpoints j/q−c x mod1; between the rational x-walls at which any two endpoints coincide, their union length is a fixed signed endpoint sum. Hence within each chamber [a,b], r≥0,
```
∫_a^b z_A(x)^r dx = (b−a) v^r                    if endpoint values v=w,
                   = (b−a)(w^(r+1)−v^(r+1))/((r+1)(w−v)) otherwise.
```
For r=0 treat 0^0 as 1. This is a finite exact exponential-polynomial clock in r (multiply by r+1 to clear the sole denominator; coalesce identical rational bases). In particular the sequence admits a constant-coefficient rational linear recurrence for (r+1)B_r, with characteristic roots among the distinct endpoint zeta values, and multiplicity at most two (constant chambers yield a factor r+1). No floating integration or context-averaging approximation is needed. A signed base can cancel; one must aggregate its coefficient before claiming the leading tail. Zero base behaves only in the initial r=0 term, handled separately.

This extends the archive's fixed-x generator product to all repetition depths. It does not apply to arbitrary physical clocks without a proof of conditional independence or an explicit joint coupling. The finite rational endpoint bank keeps exact marked residues rather than treating the generated cone as an arbitrary positive orthant. It parallels the peer's joint wrapper register: the claim follows because the generator action is diagonal in the zeta coordinates, not because averaged scalar signs multiply.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/2a6f23123a93b0c3d12bda4cd7220d333e4ae80b — klein-2026-07-17-S314: THM-1006 HAMMING-3 RIGIDITY — moving ANY THREE elements of {1..12} still forces M>=2/25. All-large closed (W_joint=1350/13=103.85), one-small closed (W1=117.
- https://github.com/eliottcassidy2000/math/commit/cfc52d71ef381713206b053f857909abad2b2743 — opus-2026-07-17-S372: close-out -- THM-1095 THM-965 template does not extend to k=3 + recommendation to abandon the uniform ledger route + THM-1090 amended + 2 scripts + HYP-7550 +
- https://github.com/eliottcassidy2000/math/commit/c0fe5d4bc8521d990a1d3b9888cb3ee8074f1f31 — codex-2026-06-03-S586: add LRC extremality order
