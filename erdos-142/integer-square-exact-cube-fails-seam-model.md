# An integer extremal-size model passes the square test and fails the cube test

This sharpens the [real oscillatory control](https://github.com/eliottcassidy2000/each-problem/blob/79da22e28aff8d69513162c87d147251a088d2b2/erdos-142/mesoscopic-partition-stability-and-oscillatory-control.md). It is a scalar countermodel to proposed proof routes, not an extremizer construction or a disproof of the [actual Erdős #142 criterion](https://github.com/0thernes/erdos-142-frontier-dossier/issues/5).

There is an integer nondecreasing sequence r(n) with increments in {0,1}, r(1)=1, subadditivity, the separated-product inequality r(2mn)≥r(m)r(n), and square-root logarithmic loss. For all sufficiently large n it satisfies the jump-sensitive square packing ceiling r(n²)≤min((n−1)r(n), n r(n−1)), and even r(qn+s)≤q r(n) uniformly in integers q≥2 and 0≤s≤n/(10√log n). Nonetheless for one fixed pair (d,B) the dossier's square defect tends pointwise to zero, and its cubic arithmetic mean takes unbounded positive and negative values along subsequences. No fixed alternate d,B repairs that cubic mean for this model.

**Construction.** For t≥10⁴ set
```
G(t)=√t [1+10⁻³ cos(2π log₂ t)].
```
On [0,10⁴] interpolate linearly from G(0)=0 to that endpoint. This is positive off zero, increasing, concave and globally 0≤G'≤0.02 (one-sided at the corner). Indeed with h(z)=1+10⁻³cos(2πz) and λ=2π/log2, on the tail the first derivative is t⁻¹/²[1/2+10⁻³((1/2)cos−λ sin)], and the second is t⁻³/²[−1/4−10⁻³(1/4+λ²)cos]. The right derivative at the join is smaller than the left, and G'(t)≥0.48/√t on the tail. Put R(x)=x exp(−G(log x))/2, r(n)=ceil R(n). The real sequence is increasing with derivative at most 1/2; its normalized density decreases, hence R is subadditive, and ceiling preserves that inequality. Concavity at the origin gives subadditivity of G, hence R(2mn)≥2^(2−0.02)R(m)R(n). For n≥3, R(n)≥n^0.98/2 and r(n)/R(n)≤1+2/(3^0.98)<1.7. Thus product rounding is absorbed even on both factors. If either argument is 1 or 2 its rounded value is one, and monotonicity suffices.

**Seams.** For q≥2, G(log(qn+s))−G(log n)≥G(log(2n))−G(log n)≥1/(4√log n) for n large. Meanwhile log(1+s/(qn))≤1/(20√log n) in the stated seam band. Therefore R(qn+s)≤qR(n), preserved by ceiling. At square length the ratio R(n²)/(nR(n))=exp(−(√2−1)G(log n)) goes to zero, while R(n)/R(n−1)=1+O(1/n); both square ceilings follow, also after ceiling.

**Defects.** Set d=0 and B=log 2. Then f(n)=log(n/r(n))−B=G(log n)+O(1/R(n)), and the rounding error changes each fixed-power defect by o(1), since the relevant ratios of G stay bounded. The exact tail law G(2t)=√2G(t) forces E₂(n)=o(1). Set a=log₂3, z=log₂log n. The cubic defect equals √log n times
```
V(z)=3[h(z+2a)−h(z+a)^2/h(z)]
```
up to o(1). The continuous phase function V has both signs: its sign is that of log h(z+2a)−2log h(z+a)+log h(z), which has zero mean. It is not identically zero because irrational rotation invariance would force log h constant (its first difference would first be invariant, then have zero integral). With T=log N, the continuous defect has t-derivative O(T⁻¹/²) on [T−2log T,T], so its value differs from the endpoint by O(log T/√T)=o(1) there. The first N/T² terms have total average O(√T/T²). Thus the arithmetic mean is E₃(N)+o(1). Integers sample any fixed phase along subsequences by rounding exp(2^(j+z)). Both signs are unbounded. Changing d,B perturbs each cubic defect by only O(loglog n), which is smaller than √log n and cannot remove either divergent subsequence.

The coefficient failure thus persists even with integer jumps, a genuine product-size constraint, a growing zero-gain seam band, and an additively exact square test. It does not respect every finite requirement on true AP-free families. A proof for r₃ must use additional progression-specific structure to compare the squaring phases to cubic ones.

Archive parallels: [tile diagonal classes](https://github.com/eliottcassidy2000/math/commit/9ca37b535e335deca68965cbe6315dccf5f8f483) retain different scales of identification, [shadow-versus-loose correction](https://github.com/eliottcassidy2000/math/commit/9fa4a94ab9a22f92b8b7f3082ed73699bd1c7d83) separates the regime with a controlled shadow from the one still requiring a bound, and [one-pass pair-score compression](https://github.com/eliottcassidy2000/math/commit/20d6c0a539f4466b4939ce1c128bae8684885183) warns against replacing a shared phase by its aggregate.
