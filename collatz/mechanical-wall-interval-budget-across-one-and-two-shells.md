# Collatz: physical interval budgets for one- and two-shell residence

An ordinary accelerated odd step is x ↦ (3x+1)/2^e with e=v₂(3x+1). Let A>0 be fixed, W large and 1≤h≤A log₃ W. Count actual positive odd starting integers whose first h accelerated steps, including the starting value, stay in one prescribed band. Then
```
[W,2W):   O_A(h+W/3^h);
[W,4W):   O_A(ρ^h (h+W/3^h)),
ρ=2^(2α−3)·3^(2−α), α=log₂ 3.
```
In particular the one-shell count stays O(log W) at *any fixed larger multiple* of log₃ W. At h=floor(log₃(W/(10 log W))), the two-shell count is O(W^σ (log W)^(1−σ)), σ=log₃ρ, saving one log over the [two-shell transfer estimate](https://app.slack.com/archives/C0CR5PHT4LR/p1798284376806049). This uses [the one-shell interval charging](https://github.com/eliottcassidy2000/each-problem/commit/bb9277dab7932065bd43cf49e5be8efdea6d4338) and removes its requirement that at most one wall can move.

## Bounded ambiguity of the wall vector

Write log₂(x₀/W)=θ+ℓ₀ with 0≤θ<1 and ℓ₀ a sheet. With E_j the cumulative halving count,
```
log₂(x_j/W)=θ+ℓ₀+jα−E_j+ε_j,
ε_j=∑_{i<j} log₂(1+1/(3x_i)),  0≤ε_j≤η=h/(3W ln 2).
```
Thus B_j=floor(θ+jα+ε_j) is a mechanical floor with nonnegative uncertainty η, and E_j=B_j−ℓ_j+ℓ₀. A floor can change from its unperturbed value only if θ lies within η to the left of the corresponding wall −jα mod 1. Two walls from times at distance d have circular separation at least (2 ln 2·3^d)^−1, by the nonzero integer difference between 3^d and the nearest power of two and the mean value theorem for log. In a window of length η, their time separation must thus be at least log₃(W/(C h)) for an absolute C. As h≤A log₃W, only O_A(1) wall indices can be ambiguous simultaneously (sort the ambiguous indices by time and charge this separation to each adjacent pair). Partition [0,1) at the unperturbed walls and at their left-shifted endpoints; include boundary points as singleton cells if necessary. There are O(h) cells. Each has constant unperturbed floor vector and a fixed set of O_A(1) candidate changed entries. Thus it carries O_A(1) actual B words even if individual corrections are chosen adversarially.

## Charge each congruence only its own physical interval

On one sheet there is one valuation word per B. On two sheets actual increments d_j=B_j−B_(j−1) lie in {1,2}; no two consecutive ones occur, because 2α>3 and ε_j is nondecreasing. The sheet transfer matrices are [[1,0],[1,1]] at increment one and the all-ones 2×2 matrix at increment two. Isolated ones and the rank-one reset give exactly 3^a·2^(b+1−a) sheet histories in the unconstrained transfer for a ones and b twos. Since a=(2−α)h+O(1), this is O(ρ^h). The actual words are a subset of these. Including both start sheets is harmless.

Any odd valuation word of total E_h has one odd residue modulo 2^(E_h+1). Indeed from the exact signed affine composition, the sole oddness condition at the last iterate fixes one class; or induct inductively over the odd-step residues. Here E_h≥floor(hα)−1 even in two shells, so the modulus is at least 3^h/2. On a given θ-cell, each such class contributes at most 1+2|J|/3^h starts, where J is that cell's image in the specified initial sheet. The images of disjoint θ-cells partition the physical band on each initial sheet. Sum their lengths once, with the uniform per-cell word bound, instead of charging W to each word. This proves both counts. The argument makes no claim about exits and returns or ordinary convergence.
