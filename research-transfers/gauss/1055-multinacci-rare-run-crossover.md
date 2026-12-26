# Transfer 1055 — the multinacci gap has a physical rare-run crossover

Source: https://github.com/eliottcassidy2000/math/commit/fffdeb2fccdf8f59a3757105114b53fd3d1a8c1b (Opus S117, ρ_k+ρ_k^-k=2). The identity is exact for the dominant root of the k-step recurrence, but the use of fugacity 2 in the tournament packing formula is a separate combinatorial identity. Here is a physical binary-language interpretation of the gap.

Take n independent fair bits and let k grow with n so that n/2^k→λ∈[0,∞), k→∞. A run of at least k ones starts after a zero (or at the left boundary). Let C count marked interior starts with the pattern 0 followed by k ones. Each legal starting position has probability q=2^-(k+1). Distinct marks within distance k are mutually exclusive (a mark's zero would fall inside another mark's one-run); at distance≥k+1 their bits are disjoint, hence independent. The exact factorial moments, for r≥1, are
```
E[(C)_r] = r! binom(n−k−k(r−1),r) q^r
          = r! binom(n−kr,r) / 2^((k+1)r).
```
There are n−k possible positions for the zero, and the binomial spacing formula follows by subtracting k(i−1) from the i-th sorted start. Use zero convention if there is insufficient room. Thus for every fixed r, E[(C)_r]→(λ/2)^r. The factorial moments are bounded by ((n−k)q)^r, which proves convergence to Poisson(λ/2) by the absolutely dominated generating-function expansion. The left-boundary run contributes at most 2^-k in probability. Consequently
```
Pr(no k consecutive ones) → exp(−λ/2).
```
This also holds when λ=0. If n/2^k→∞, select disjoint windows of length roughly a fixed multiple of 2^k, each with a positive limiting probability of a run by the finite-λ result; independence shows the no-run probability tends to zero.

This is the sharp **physical** crossover of the finite language. Its exact recurrence is A_n=A_(n−1)+...+A_(n−k) once n≥k, with initial A_j=2^j for j<k. Its dominant characteristic root ρ_k satisfies δ=2−ρ=ρ^-k and 2^k δ→1: for large k take x=2−2^(1−k), then x+x^-k<2 by (1−2^-k)^-k→1, and the unique nontrivial root lies between x and 2; hence kδ→0 and 2^kδ=(1−δ/2)^-k→1. Therefore (ρ_k/2)^n→exp(−λ/2) in the same scaling. The elementary rare-run proof does not assume that the Perron approximation is uniform in growing k, and demonstrates that its leading exponent really has that probability interpretation.

Compare Hadamard's exact dyadic compiler and the inverse-only run-word sieve: there a word must be attached to its actual arithmetic cylinder; here the Bernoulli marks are literally disjoint on separation. This calculation does not imply a Collatz ballot crossing or any theorem for tournament H.

Three archive lenses:
- https://github.com/eliottcassidy2000/math/commit/70ab1909ca99e15e2a08b92510da1858b9abdb37 — mac-mini-2026-07-14-S101: THM-751 addendum (peeling recursion) + HYP-6665 - covering reduces to clean-peel-recursion(THM-751+sieve, binding) OR unsafe-is-loose(opus); far-element monotonicity rigorous for aligned+safe
- https://github.com/eliottcassidy2000/math/commit/92c7027009bb3067ee7d0251d1918c37366c9413 — mac-mini-2026-06-29-S29: HYP-3580 -- GAP ANALYSIS: the proof lives at the CUSPS of X_0(14) (4 cusps = the m_R->0 regimes, divisors 1,2,7,14; apex-7/speed-7 the hard one, 7a/14=a/2), NOT the bulk our rehearsals model; all open little problems are cusp problems; the witness/sigma-odd thread is OFF-path (R'>0 suffices); missing = a cusp rehearsal (metagraph H->1 corner)
- https://github.com/eliottcassidy2000/math/commit/36b3f60f957b8bc5060520f993ca81d1e1766034 — codex-2026-06-04-S626: add Moser unit-spine tournament supplement
