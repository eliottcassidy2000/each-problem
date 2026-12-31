# S19 transfer: the trapezoid has a sharp sampled-area tariff and a full moment law

[Source S19](https://github.com/eliottcassidy2000/math/commit/f7f8b4387caa45baba41b8b462dbde214fd03615) and actual [LRCTrapArea.lean](https://github.com/eliottcassidy2000/math/blob/f7f8b4387caa45baba41b8b462dbde214fd03615/04-computation/lean/TournamentH7/TournamentH7/LRCTrapArea.lean) prove the continuous trapezoid area 1/49. The source also reports that a forced build of another module failed against the pinned mathlib v4.30.0 even though fleet builds had been green; I did not repeat those builds. The mathematics below supplies an exact discrete sampling correction, rather than identifying the continuous area with every actual finite overlap.

For 0<a≤b and radius h, put S=h(a+b), D=h(b-a), H=2h/b. The overlap shape is T(r)=[(S-|r|)_+-(D-|r|)_+]/(ab). Its plateau is 2D long and its two slopes have length S-D=2ha. For every real k>0,
 integral T(r)^k dr = H^k [2D+2(S-D)/(k+1)]
 = (2h/b)^k * 2h [b-(k-1)a/(k+1)].
Thus only k=1 has the area cancellation for all speeds; higher moments retain the aspect ratio. In particular the squared-overlap integral is (2h/b)^2 * 2h(b-a/3). This is the direct plateau/slope integration, not an independence assumption.

## Exact whole-lattice sampling law

Let s>0 denote lattice spacing (not a speed). For periodic Bernoulli B2(x)={x}²-{x}+1/6, the complete tent sum is
 s Σ_m (U-|δ+sm|)_+ = U² + s²[B2(δ/s) -(B2((δ+U)/s)+B2((δ-U)/s))/2].
Proof via Poisson summation: the tent Fourier transform is sin²(πUξ)/(π²ξ²); the absolutely convergent cosine series at nonzero frequencies gives precisely the displayed term including the zero-frequency U². Subtract the D tent from the S tent to get
 s Σ_m T(δ+sm)-4h²
 = s²/(2ab) [B2((δ+D)/s)+B2((δ-D)/s)-B2((δ+S)/s)-B2((δ-S)/s)].
The correction is always ≤s²/(4ab) in absolute value from the range 1/4 of B2. For h=1/14 and actual integer speeds a,b with s=gcd(a,b), the sharp coefficient is instead 12/49:
 |s Σ_m T(δ+sm)-1/49| ≤ (12/49) s²/(ab).
Indeed the bracket is piecewise linear in δ/s, since the equal-number quadratic terms cancel, so extrema occur at δ/s≡±S/s,±D/s mod1. At those breakpoints all four Bernoulli arguments are multiples of 1/7 because a/s,b/s are integers. The range of B2 on that seven-tick set is exactly 12/49 (at 0 versus 3/7,4/7). Two positive and two negative terms yield the stated bound. Attainment: a=3,b=17,s=1,δ=0 has D=1 and S=10/7, so the two D terms evaluate at 0 and the S terms at ±3/7. Thus the coefficient cannot be improved even for coprime speeds. No 1/49 lower bound follows from the continuous area alone: the signed term may be negative.

For integer speeds and s=gcd(a,b), the gcd-step sampling formula is exactly the physical whole-circle overlap (Bézout gives one tooth-pair per residue after scaling and periodicity). Arbitrary incomplete windows are different and still need endpoint or progression control. The 2,940 direct sums at a,b≤20 and δ=j/14,0≤j<14, independently confirm the Bernoulli identity and bound at s=1, including coprime attainment. The proof is independent of these checks.

Three archive lenses:
- [Total variation far-element contraction](https://github.com/eliottcassidy2000/math/commit/b496165fe2f5e6fa3c500d45b997319c6a5578c9): the first moment comparison differs from a pointwise collision statement.
- [Closed density second moment](https://github.com/eliottcassidy2000/math/commit/ec53fa4cb08bd236cbc1adea97b052052b3e25bd): Bernoulli quadratic forms retain signed correction.
- [Circle window margin generator](https://github.com/eliottcassidy2000/math/commit/b40225d4d19e4a1d1e6fa0037f564089e2140181): separating the cutoff width from the physical return value.

The sharp full-period tariff supplies one input to the S18 weighted Hunter forest. It is not a local drift discrepancy bound, a fresh Lean replay, or unrestricted LRC(14).
