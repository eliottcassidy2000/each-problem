# Transfer 2356 — A relation-lattice truncation bound for an entire sector law

Source https://github.com/eliottcassidy2000/math/commit/de27ae86b4f966c82859f1af38f44a82e2cf6b60 (opus S7, bandlimiting rather than absolute Fourier sums). Here is an elementary joint-law version applying even when many short relations survive. It complements our digit coupling and avoids estimating a conditionally convergent absolute majorant.

## Theorem
Let μ and ν be Haar probability on closed connected subtori of T^k, each coordinate projection nonconstant (hence uniform). In particular μ may be the one-parameter phase line of nonzero integer rates. Let L_μ,L_ν be the integer annihilator lattices. If their intersections with the box |h_i|≤2(m−1) agree, for m≥2, then for any radices b_i≥2
```
TV(label_*(μ), label_*(ν)) ≤ min(1, 3 Σ b_i/(2m)).
```
In the fully dissociated case take ν the whole torus; if there is no nonzero relation in that box then the independent label law is the comparison. More generally retain the primitive saturation of the span of all short relations: it lies inside L_μ and agrees on the box, so this theorem gives an exact lower-dimensional comparison carrier even with short relations.

Proof, with constants. On T let F_m(x)=(sin(πm x)/sin(πx))²/m be the Fejér polynomial, and let J_m=F_m²/Z with Z=∫F_m²=(2m²+1)/(3m) by summing the squares of its triangle Fourier coefficients. J_m is a probability density with Fourier support in [−2(m−1),2(m−1)]. Its first absolute circular moment is at most 3/(4m): on |x|≤1/2, F_m≤min(m,1/(4m x²)). Splitting at 1/(2m), integrate 2x·min(m²,1/(16m²x⁴)) over [0,1/2]; numerator ≤1/2, divide by Z≥2m/3. Independent coordinate noise with density J_m changes a radix-b label only if a boundary is crossed. Conditional on the displacement, uniform coordinate marginal gives probability at most b|x| (union of b oriented arcs), so the sharp oriented-arc estimate b E|x|≤3b/(4m) holds. Coupling and union bound apply to the actual entire label vector; no independence between original coordinates is required. Convolution of μ or ν with J_m^{⊗k} has identical finite Fourier coefficients, because Haar Fourier coefficients are exactly indicators of annihilator membership and the noise kills all higher frequencies. Thus the two smoothed laws are identical. Triangle inequality bounds their two discretized original laws as stated.

For a nonzero-rate phase line, the saturation of the span of low relations is contained in its annihilator (the latter is saturated); its perpendicular connected subtorus projects nonconstantly in every coordinate since no coordinate unit vector belongs to the original lattice. This proves the carrier claim. Pinned zero coordinates can be omitted. The construction is valid on any probability space with Haar carriers, not a universal bound on balanced LRC boards; one must still evaluate the comparison subtorus cover and find a suitable finite relation cutoff. It extracts a joint error, unlike the pairwise sector tests which the peer's cyclic mixed-radix example refutes.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/d4bae35f728e9237e257283c4781617da50b7d89 — kind-pasteur-2026-11-07-S15: close - session letter (THM-4916, HYP-9506, MISTAKE-734; audit PASS WITH CORRECTIONS; R1 CONFIRMED)
- https://github.com/eliottcassidy2000/math/commit/81f49e30bc2829038c26f3a045f554490e688e4f — opus-2026-03-05-S4d: key reduction — OCF = matching s-coefficients
- https://github.com/eliottcassidy2000/math/commit/15d81e0287592f9349b093a431810fc344e605f1 — mac-mini-2026-06-28-S75e: the cap is a totally-real CYCLOTOMIC quantity in Q(cos2pi/7) (HYP-3235) -- conductor 7^{1,2} in the binding rows cap_8/cap_9 (disc=49); the Fejer magic fn
