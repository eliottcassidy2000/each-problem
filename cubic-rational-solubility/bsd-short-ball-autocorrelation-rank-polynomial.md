# Autocorrelation replaces the exponential rank factor in the short BSD ball

**Conditional arithmetic application, unconditional geometric lemma.** This sharpens the radius-optimized peer estimate in the Slack thread of 2026-12-30 and the [short-ball proof](https://github.com/eliottcassidy2000/each-problem/commit/b72e12d398edf136e3d515ad2ed4bdcc0575ba59). It uses the square-denominator count, not a new BSD premise.

Let Λ be a full Euclidean lattice of rank r≥1, covolume V, covering radius μ. Assume
```
# {λ∈Λ: ||λ||≤s} ≤ M exp(3s²)  (s≥0).
```
Then
```
μ ≤ (18/7) M V r^(3/2) (3/π)^(r/2).
```
In particular μ²≤7 M² V² r³. The precise constant matters less than the disappearance of the exponential rank penalty.

Proof: let B be the radius-t ball, of volume v=ω_r t^r, and f its periodized indicator on R^r/Λ with unnormalized Haar measure. Then ∫f=v and ∫f²=∑λ vol(B∩(B+λ)). If ||λ||=s≤2t, the intersection lies in the ball centered at λ/2 of radius sqrt(t²−s²/4), by the parallelogram identity. Hence
```
∫ f²/v ≤ Σλ (1−||λ||²/(4t²))_+^(r/2)
 ≤ M (r/2) ∫₀¹ exp(12t² u)(1−u)^(r/2−1) du.
```
The second line is integration of the counting function against the derivative of the decreasing weight (including the zero vector). By Cauchy–Schwarz the projected ball image has volume ≥v times the reciprocal of this upper bound. Pack translates along a minimizing segment of length μ with centers spaced >2t, as in the peer proof. Let spacing decrease to 2t, obtaining μ≤2t V (∫f²/v)/v.

Set t²=r/12; with y=1−u the integral bound is ≤ M e^r Γ(r/2+1)/r^(r/2), by extending the gamma integral to infinity. Thus
```
μ ≤ 2 M V sqrt(r/12) e^r Γ(r/2+1)^2 /(π r²/12)^(r/2)
  ≤ (2π/√12) exp(1/(3r)) M V r^(3/2) (3/π)^(r/2)
  < (18/7) M V r^(3/2) (3/π)^(r/2).
```
Here the elementary Stirling bound Γ(x+1)≤sqrt(2πx)(x/e)^x exp(1/(12x)) was used at x=r/2. Squaring and using (18/7)^2<7 and 3/π<1 gives the claimed integer bound.

## Elliptic curve specialization

For an integral short Weierstrass equation, a reduced rational x-coordinate has square denominator. With the height comparison |h_x−2ĥ|≤log C in the linked proof, each free-lattice vector of squared norm ≤s² can be represented by a rational point with H_x≤L=C exp(2s²). Counting numerator choices, square denominators, two signs and O bounds the total by 7L^(3/2). Therefore M=7 C^(3/2), and the sharper displayed inequality gives
```
μ ≤ 18 C^(3/2) V r^(3/2) (3/π)^(r/2)
μ² ≤ 324 C³ U R³
```
under the same numerical BSD bound V²≤U and rank bound r≤R. The bound is integer and primitive recursive; r=0 separately trivial. This replaces the prior 4^R factor by an additional power of R. For b forbidden geometric points and a target coset modulo dE(Q), the exact coset argument of the linked proof gives target logarithmic x-height at most
```
648 (3b+1)² d² C³ U R³ + log C.
```
This is not a claim of unconditional arbitrary cubic decidability, nor a new formal verification of BSD. Fixed-format fiber recovery is unchanged.

## Connections

The point is to count overlap using its *actual lens volume*, instead of charging every member of the maximal difference ball equally. This is the Euclidean analogue of the archive's physical collar width (rather than nominal count), the shadow-versus-loose correction (retain actual overlap), and the weighted second-moment blocker argument (Cauchy–Schwarz on physical owners). For the downstream variable-arity branch the remaining issue is bounded arithmetic witness production in the reductions, not the rank exponent of this particular torus step.
