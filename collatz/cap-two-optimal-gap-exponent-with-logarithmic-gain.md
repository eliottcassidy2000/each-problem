# Collatz with an eventual odd-run cap of two: the logarithmic record-height gain

For a nonrepeating positive shortcut orbit whose odd runs eventually have length at most two, the record M(T) satisfies
```
M(T) ≫ T^β₂ (log T)^(β₂/2),   β₂ = 2.784010903… .
```
There is no restriction on the duration of even runs. This refines the odd-gap ternary pressure argument and is distinct from the [finite waiting bound for the exceptional B³ block](https://github.com/eliottcassidy2000/each-problem/commit/018cf8107d73c2a4162d3e279cc6054773ad9a3a). It does not show that actual arbitrary tails satisfy the cap, and even under the cap it does not exclude an escaping orbit.

Let ρ=log₂3−1. For t∈(0,1) put w=t/(1−t) and let λ solve λ²=w(λ+1). Set Λ=min_{0<t<1} λ(t)t^(−ρ), β₂=log 3/log Λ. The minimum is internal and explicit: solve λ²+(1−ρ)λ+(1−2ρ)=0 for its positive root, and set t=λ²/(λ²+λ+1). This follows by differentiating log λ−ρ log t, whose derivative has the sign of λ²+(1−ρ)λ+(1−2ρ); the endpoint values diverge. Numerically λ=0.253988599…, t=0.048927013…, Λ=1.483812720….

## Physical backward register

Discard the fixed initial portion before the cap applies. Mark the states **after** odd steps, within the record box. Apart from endpoint conventions changing O(1) terms, if there are O odd steps and Z even steps then Z≤ρ O+O_seed(log T), from the log telescope and distinct-state harmonic correction. Thus O is a positive fraction of T. The gaps gᵢ are counts of even steps between odd steps and have no adjacent zeroes. For every sliding r-odd history after the first r odd endpoints use its total gap cost. Each gap contributes to at most r such histories, so their mean cost is at most
```
ρr + O_seed(r log T/T + r²/T).
```
We take r=⌊log₃M⌋, and may assume M≤T⁴ to prove the claim, so the extra term tends to zero.

For any specific gap word ending at an odd output, the affine composition is (3^r x+c)/2^(r+Σgᵢ). Consequently the endpoint lies in one residue class modulo 3^r, regardless of the earlier seed. Each word accounts for at most three physical endpoints in [1,M], since all those states are distinct and M<3^(r+1). Distinct words need not have distinct residue classes; the upper bound remains valid.

## Lattice atom sharpening

Let a_r(s) count the r-gap words with total cost s and no adjacent zeros. Their tilted partition function Fᵣ(t)=Σ_s a_r(s)t^s has F₀=1, F₁=1+w and Fᵣ=w(Fᵣ₋₁+Fᵣ₋₂), by a final positive gap or final positive-zero pair. Hence Fᵣ(t)≪_t λ(t)^r. **The individual cost atoms lose √r:**
```
a_r(s)t^s ≪_t λ(t)^r / √r    uniformly in s.
```
To see this, condition the tilted word on its exact zero positions. At each remaining position the gap is an independent positive geometric variable with generating function (1−t)z/(1−tz). There are at least ⌊r/2⌋ such positions in every admissible zero pattern. The modulus of the geometric characteristic function on [−π,π] is at most exp(−c_t u²), by |1−te^(iu)|²=(1−t)²+2t(1−cos u). Fourier inversion gives a maximum atom O_t(r^−1/2) uniformly in the pattern, hence also in the mixture. This is a counting measure on available words, not a random-word assumption for the Collatz orbit.

Choose s₀=⌈ρr⌉+1. Summing (s₀−s)₊ over the actual sliding histories is at least (1−o(1))(O−r), by their mean-cost bound. On the other side the residue bound and the uniform cost atoms give
```
3 Σ_{s<s₀}(s₀−s)a_r(s)
  ≪_t λ(t)^r t^(−s₀) / √r · Σ_{j≥1} j t^j
  ≪ Λ^r/√r
```
at the minimizing t. Therefore T≪Λ^r/√r. First this gives r≫log T, then M≥3^r gives the asserted log factor. Keeping the hinge instead of Markov allows the optimizing exponent itself, with no ε-loss from enlarging the permitted mean cost.

## Archive links

- [Labelled Frobenius repair deficits](https://github.com/eliottcassidy2000/math/commit/cd120bd6b077dfea1c60431f7132e2ed2e85d637) suggest using fixed-pattern geometric factors for the exact lattice atom, not only the total partition function.
- [Finite Gilbreath-strip entry clock](https://github.com/eliottcassidy2000/math/commit/8794c17afdb664cb5b5d561a667e3d32d7664fd8) distinguishes finite-entry event counts from identification of the driving orbit.
- [Dyadic plateau lattice correction](https://github.com/eliottcassidy2000/math/commit/d7db99e86f2fd220c42ad71307e324aa730c8162) keeps the square-root correction after a fixed-occupancy normalization; here the normalization is conditional on zero-gap positions.
- [Growing-wheel checkpoint atlas](https://github.com/eliottcassidy2000/abstract-structures/commit/9953a18242cdf48b0cf8c2fdf50b0747e68ced98) motivates pricing the actual ternary residue register rather than the number of labels alone.
