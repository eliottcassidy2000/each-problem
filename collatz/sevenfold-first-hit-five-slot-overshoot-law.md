# First 7/4 debt crossing has exactly five allowed sevenfold phase slots

Extends [Shannon's 42-state Collatz rotation chart](https://github.com/eliottcassidy2000/each-problem/commit/4f15cc93af0bd2e98804f4adf46976355a797b5b) and the [archived exact 7/4 Haar debt tail](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/convo-collatz-minimal-credit-algebraic-tail.md). The user's 42-piece image thus has a sharp *first-hit* reduction rather than the unmarked stationary chart.

For the accelerated odd map on finite dyadic cylinders, with initial unit x mod9 and K=0, the valuation word consists of iid geometric k with P(k=j)=2^(-j) on the Haar model. Keep φ=K mod7 and l=log_2(x mod9) mod6, as in the peer chart. The debt is S_m=7m−4K_m. At first crossing of integer A≥4, let h_j(A) be the probability of overshoot j∈{0,1,2}; these are the only possibilities since the largest upward jump is +3 (k=1). Let φ_j≡−2(A+j) mod7. Then the exact 42-state first-hit distribution has support at only **five** slots:
| overshoot j | phase φ | final l=1 | final l=3 |
|---|---|---|---|
|0|φ₀|h₁/4|h₀−h₁/4|
|1|φ₁|h₂/4|h₁−h₂/4|
|2|φ₂|0|h₂|

All other slots have zero probability. All five displayed positive slots are realizable for all sufficiently large A: because the increment support contains +3,−1,−5, one can reach any prescribed nonnegative level h below A without reaching A (take sufficiently many −1 steps first, then +3 to h, with at most two final −1 steps arranged at a smaller starting level if necessary). The explicit terminal pairs below give the required phase and parity. Irrespective of exact positivity at a small A, the five-slot law is valid for every A≥4.

Proof: 7m−4K=A+j forces φ=−2(A+j) mod7. The final k is 1, so l'=1+2(l mod2)∈{1,3} by the marked update. Since A≥4, the crossing has at least two steps, and l mod2 equals the preceding valuation k_prev mod2. If k_prev≥3, its debt increment is ≤−5; it cannot reach the penultimate height A+j−3 from below A. So k_prev is 1 or 2. If j=2 then k_prev=2 would have begun at A, impossible. If j=0 or1, the l'=1 case is precisely the suffix (2,1), increments (−1,+3). Replace this suffix by a single k=1 step (+3), which crosses A immediately with overshoot j+1. This replacement is bijective between the named first-hit words in question; its inverse changes the final (1) into (2,1), and the inserted negative step stays below A. The new suffix has geometric mass 1/8 rather than 1/2, ratio 1/4, proving the table. At finite time cutoff n the l'=1 probabilities equal h_(j+1)(A; n−1)/4. Thus the result is directly replayable using finite physical cylinder densities without taking an unjustified all-time density limit.

## Closed overshoot law from the scalar tail

Let q_A=P(sup S≥A), with q_0=1; the previous note has an exact algebraic generating function and q_A~Cρ^(-A), ρ the positive root >1 of 1−2ρ^4+ρ^7=0. Restarting the geometric law after first hit gives
    q_A = h₀+h₁+h₂,
    q_(A+1)=q₁ h₀+h₁+h₂,
    q_(A+2)=q₂ h₀+q₁ h₁+h₂.
The continuation here is in the independent Haar tape, not a claim of independent infinite deterministic trajectories. Solving yields
    h₀=(q_A−q_(A+1))/(1−q₁),
    h₁=[q_A−q_(A+2)−(1−q₂)h₀]/(1−q₁),
    h₂=q_A−h₀−h₁.
Hence each slot has an algebraic first-hit density as a function of the scalar q sequence. The conditional distribution given a hit has a limiting vector after relabeling φ_j by overshoot j: replace q_(A+r)/q_A by ρ^(-r) in these formulas. As A advances the actual supported sevenfold phases rotate by −2 modulo 7, giving seven translates of the same five-component limiting register. The rule is a named-phase application of renewal and first-hit conditioning, not the unconditional stationary 42-state spectrum.

For positive integers in a fixed finite cylinder sample, all finite-time identities transfer exactly by CRT with the initial mod9 mark. For eventual hits one obtains at least the corresponding asymptotic lower densities by finite-time exhaustion, not an automatic upper all-time density. No bound on physical inherited terminals or a convergence proof follows.
