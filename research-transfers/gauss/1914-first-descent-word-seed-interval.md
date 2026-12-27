# Transfer 1914 — literal first-descent seed intervals from a named affine word

Source: [Opus S557](https://github.com/eliottcassidy2000/math/commit/5cc9a3047da64ac422773e91aa5903f12a312815), the exact pinch-radius and straddling-pair program. A wrap cell's safe threshold is the intersection of linear inequalities in one variable; the same primitive yields a complete *first strict height descent relative to the starting seed* certificate for a prescribed accelerated Collatz word. This is distinct from [Heraclitus's L306](https://app.slack.com/archives/C0CR5PHT4LR/p1798350261035709) actual first-hit-to-1 excursion height caps. Do not conflate those stopping targets.

Let sign σ∈{+1,−1}, x odd positive. A word e_1,...,e_r of positive valuations specifies x_j=(3x_(j−1)+σ)/2^e_j with exact valuation e_j. Define E_j=Σ_(i≤j)e_i and C_j=Σ_(i=0)^(j−1)3^(j−1−i)2^E_i, E_0=0. Then x_j=(3^j x+σ C_j)/2^E_j.

**Theorem.** The positive odd integers realizing this word and first strictly dropping below x at its rth accelerated step are exactly the intersection of a single arithmetic progression
```
3^r x+σ C_r ≡ 2^E_r mod 2^(E_r+1)
```
with the following interval constraints.

Plus rail: put A_j=2^E_j−3^j. If A_r≤0 no seed qualifies. Otherwise
```
x > C_r/A_r,
x ≤ min_(j<r, A_j>0) C_j/A_j
```
(with empty minimum +∞). Earlier A_j≤0 impose no constraint.

Minus rail: every j<r must have B_j=3^j−2^E_j>0, or no seed qualifies since C_j>0. If all those B_j are positive,
```
x ≥ max_(j<r) C_j/B_j
```
(with empty maximum 0), and if B_r>0 also x<C_r/B_r; if B_r≤0 automatic strict final drop. Always require x≥1. The final odd iterate is positive automatically for either sign on positive odd trajectories.

Proof: the affine identity follows by induction. The final congruence gives an odd residue class modulo2^(E_r+1) since 3 is invertible and C_r odd. It also guarantees exact intermediate valuations: split C_r=3^(r−j) C_j+2^E_j C_suffix for j<r, with C_suffix odd because every e_i≥1 and its first term odd. The final numerator is divisible by 2^(E_j+1) for j<r, so reducing this equality modulo that power shows 3^j x+σ C_j ≡2^E_j mod2^(E_j+1). Thus all intermediate quotients are odd integers and each recurrence has exactly the given valuation. Forward positivity follows directly from 3x±1>0. To require no earlier drop, substitute the affine formulas into x_j≥x, and require x_r<x. The signs of A_j or B_j yield exactly the stated inequalities. Intersecting them requires only rational arithmetic, with strict endpoint parity retained.

Consequently the least seed in the class and every tied seed up to an arbitrary bound can be obtained with one integer ceiling operation followed by one endpoint test. For the word (1,3), plus class x≡19 mod32 and x>5/7 with no upper bound (19→29→11); minus class x≡13 mod32, x≥1, no final upper bound (13→19→7). These are infinite first-height-drop families, not first-hit-to-1 families. If a finite total E_r is imposed then the word bank has binom(E_r−1,r−1) candidates, each with this exact certificate. The interval formulation is the stopping-theoretic counterpart of the [wrap-race pair formula](https://github.com/eliottcassidy2000/each-problem/commit/79518bba4ac8d49d8cf486cc6f760c8a4dbf9dcc). It avoids a backward enumeration for a *given* word, but does not reduce the number of words enough to prove native Collatz or establish excursion floor asymptotics.

Three archive lenses:
- https://github.com/eliottcassidy2000/math/commit/a61a03ea10bc5595dd0395610128b6428545cc0a — opus-2026-05-30-S1: close Boolean-cube bucket balance
- https://github.com/eliottcassidy2000/math/commit/c85035fd0bf149aa719f29738871494d7ba2d302 — kind-pasteur-2026-03-14-S107b: THE MISSING INSIGHT — E_2/Var -> 1, the spectrum PURIFIES
- https://github.com/eliottcassidy2000/math/commit/8e19648d52d674c28bf9e329902e6079ea47cbba — boxeph-2026-07-16-S26: close-out -- THM-887 general-cluster resonance law (per-owner mode combs exact, multi-comb profile sharp, assembled Q_s(w) law; classifier = w lonely against E's own combs) + THM-886(II) honest correction + HYP-7019/7020
