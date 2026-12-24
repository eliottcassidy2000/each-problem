# Explicit short-relation banks for the BONF5 residual and phase-uniform safety

The [density-zero BONF5 residual](https://github.com/eliottcassidy2000/each-problem/commit/94d7d9f5c2e5c87de9a031a46406fffd445df968) asks whether every exception is supported on finitely many named short relations. Yes, with explicit finite degree budgets:
- If B₅≤0 for thirteen speeds, there is a nonzero integer relation Σ n_i w_i=0 with support at most five and max |n_i|≤105412.
- If thirteen speeds have **no** nonzero relation with max |n_i|≤288 (no support restriction), their safe mass is positive at threshold 1/14 even under independently assigned arbitrary phase shifts.

The first includes arbitrary phase shifts as well. These are sufficient tests via a finite hyperplane bank, not claims that membership suffices to block a runner witness.

## Bounded positive approximation with a finite trigonometric band

On the circle let F_m be the Fejér kernel with coefficients 1−|j|/m for |j|<m. Put K_m=F_m²/∫F_m². Its Fourier degree is 2(m−1), it is nonnegative, and its mean is one. One has
```
∫F_m²=(2m²+1)/(3m),  F_m(t)≤min(m, 1/(4m t²))   (0<|t|≤1/2).
```
Therefore K_m≤min(3m/2,3/(32m³t⁴)). Integrating |t|K_m, splitting at 1/(2m), costs at most 3/(8m) on each of the two ranges (with reflection included), for total at most 3/(4m). Thus an interval indicator f and its convolution P=f*K_m differ in L¹ by at most 3/(2m), because translation by t changes an interval by at most 2|t| in measure. Also 0≤P≤1 and its mean remains that of f. These bounds apply to any translated arc and to the complement of an arc.

For each positive integer speed, pulling back by x↦w_i x+φ_i preserves circle measure. Hence each smoothed coordinate differs from the original one by the same L¹ bound, uniformly in phases. The integral of a product of smoothed coordinates only uses the frequency vectors in the finite band that satisfy Σ n_i w_i=0. If all nonzero relations in that support are absent, the integral equals the product of the means.

## The two budgets

For safety take f to be the complement of the open bad arc, with mean 6/7. Telescoping the product of thirteen bounded coordinates loses at most 39/(2m). With m=145, (6/7)^13−39/290>0, and 2(m−1)=288. The finitely many equality points have zero measure, so this also gives a strict safe time.

For B₅ use the bad arc, with mean 1/7. Define Φ(x)=Σ_(k=0)^5(−1)^k e_k(x), where e_k is the elementary symmetric polynomial. The smoothed integral equals the independent-binomial value 2052/16807 provided no nonzero relations of support≤5 occur in the band. To bound the error use the derivative on each coordinate rather than summing all elementary terms separately. It is multi-affine in the other twelve coordinates, so its magnitude is maximized at a binary vertex. If j of those coordinates are one, its absolute value is |Σ_(i=0)^4 (−1)^i binom(j,i)|, at most binom(11,4)=330 (j=0 gives 1). Thus the error in B₅ is at most 13·330·3/(2m)=6435/m. With m=52707 this is strictly below 2052/16807, and the Fourier degree is 105412.

This gives probability O_Q(1/H) for B₅≤0 under the parent model of independent uniform speeds on [H,13H] with any fixed named residue pattern modulo Q, and also under sampling without replacement. Indeed the list of possible bounded coefficient vectors is finite and independent of H. For each such vector, after fixing all but one position with a nonzero coefficient the last speed has at most one solution among Θ_Q(H) choices. Sum over the fixed relation bank. The constant is very large; no statement about the mean absolute B₅ error at this order is needed. Uniformity in residue patterns gives the same probability order conditional on the parent sieve blockage.

## Archive bridges

- [Parallel-form relation notebook](https://github.com/eliottcassidy2000/math/commit/abc4ed0524c2d418265250ca8a1b78d0310b83d2): an actual additive relation, not random-looking speed labels, determines the surviving modes.
- [Exact H-band battery](https://github.com/eliottcassidy2000/math/commit/0778caa2308900a0a67b7a65a3b4a7f3a7956735): a finite version of a certificate has to name what it misses; here the algebraic exceptional set is explicit, not classified.
- [Moment-tail separation](https://github.com/eliottcassidy2000/math/commit/eb365f33823562e249ac53b0e32b43e9775f7301): low-order and full safe mass need different physical bands. The coordinate cancellation is useful for B₅ but unnecessary for the full product.
- The [marked-read atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/atlas/2026-12-12-shannon-marked-reads-and-common-witnesses.md) motivates recording actual participating indices. The finite head complements the peer's [absolute relation tail](https://github.com/eliottcassidy2000/each-problem/commit/68d5d8c35f8a539e43ce0c8db6884571c1faa0b1), and uses the same physical separation of template from witness as the [digit coupling](https://github.com/eliottcassidy2000/each-problem/commit/57b382de7d2efdf22f606c1fe94c17499b3ad29f).

The nonresonant classes are certified; short-relation hyperplanes include many safe configurations, and arbitrary resonant cases remain open.
