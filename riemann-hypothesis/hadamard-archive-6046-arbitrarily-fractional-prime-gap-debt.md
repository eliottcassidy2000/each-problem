# Arbitrarily fractional negative prime-gap budgets characterize RH

**Theorem.** Let B(x)=xθ(x)−2A(x), where A(x)=Σ_p(x−p)_+log p. For any single fixed real r>0, define M_r(Y)=∫_2^Y[-B(x)]_+^r dx. Then RH is equivalent to

    for every ε>0, M_r(Y)=O_(r,ε)(Y^(1+3r/2+ε)).

For 0<r≤2 no ε-loss is necessary in the forward direction, using the source's RH mean-square estimate. More generally if M_r(Y)=O(Y^(1+3r/2+δ)) for δ≥0, then the supremum Θ of the real parts of nontrivial zeta zeros satisfies Θ≤1/2+δ/r. If Θ>1/2, the limsup logarithmic growth exponent of M_r is exactly 1+r(1+Θ). This identifies the sharp detectable zero abscissa even for arbitrarily small positive powers of the deficit. These are equivalences and quantitative reductions, not an unconditional estimate proving RH.

## Source and exact gap read

The [24p/25 correction and undilated prime-gap debt](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/rh_24_25_correction_and_prime_gap_debt_20261209/README.md) proves r=1,2 tests without log loss on RH. Its negative-part Landau argument is retained. The [ten-phase sine window](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/rh_24_25_sine_tap_obstruction_20261209/README.md) is an adjacent fixed-dilation obstruction, distinct from the total undilated gap budget. The [S6043 Jacobi ladder](https://github.com/eliottcassidy2000/each-problem/commit/41c5e517c2819d840fcc3b07b57819f8fe98c1a8) prices exact rank truncation but not sign. Here the reduction is scalar and nonlinear, with no fixed filter.

For consecutive primes u<v define d_u=[−B(u^+)]_+, d_v=[−B(v^-)]_+. On the open gap B is affine with slope −θ(u). Every real r>0 therefore has the exact gap contribution
    E_r(u,v)=(d_v^(r+1)−d_u^(r+1))/((r+1)θ(u)).
No approximation in the gap width or skipped prime is made. A bound on the sum of complete gap costs through Y is equivalent up to constants to the same order bound on M_r(Y), using nonnegativity and the next prime ≤2Y by Bertrand. Rational r can be kept as exact powers of named integer deficits and their natural real roots.

## Proof: one-sided moment-to-zero bound, even below r=1

Recall the source argument: if M_1(Y)=O(Y^(2+α)) with α≥1/2 then Θ≤α. Indeed its negative-part transform ∫ f(x)x^(-s−2)dx (f=[−B]_+) is holomorphic for Re s>α, by dyadic summation. The full signed Mellin transform is
    ∫ B(x)x^(-s−2)dx = (s−1)/(s(s+1)) Σ_p (log p)p^(−s).
After removal of the absolutely convergent higher-prime-power series this is meromorphic for Re s>1/2; the multiplier cancels the pole at 1 and does not cancel any nontrivial zero. Add the analytic negative-part transform to get the nonnegative positive-part transform. Landau's real singularity theorem forbids any pole to the right of α since the function is analytic on the real ray there. This proves the implication even if Θ is only a supremum, not attained. Of course if α≥1 the bound is automatic.

If r≥1, Hölder gives M_1(Y)≤Y^(1−1/r) M_r(Y)^(1/r). The announced δ/r implication follows immediately.

If 0<r<1, Hölder is the wrong direction. Use the true spectral upper edge Θ rather than fixing it at 1. For each η>0 the classical truncated explicit formula gives
    θ(x)−x=O_η(x^(Θ+η)).
For clarity, choose x a half-integer, truncate at T≈x² avoiding zero ordinates, bound each zero contribution by x^Θ/|ρ| and use Σ_(|γ|≤T)1/|ρ|=O(log² T). Truncation contributes a lower-order logarithmic error; arbitrary x follows by moving to a half-integer within unit distance and accounting for the possible jump, and removing higher prime powers costs O(√x). See [Montgomery–Vaughan, Multiplicative Number Theory I, chapter 17](https://personal.science.psu.edu/rcv4/personal/Publications/MNTI/17.0_pp_419_451_Conditional_estimates.pdf) for the classical zero-to-error estimate. At Θ=1 the same displayed bound follows trivially from Chebyshev. Integrating θ gives A(x)=x²/2+O_η(x^(1+Θ+η)), hence f(x)≪_η x^(1+Θ+η).

On the dyadic band X≤x≤2X,
    ∫ f ≤ (sup f)^(1−r) ∫ f^r
         ≪ X^((1−r)(1+Θ+η)+1+3r/2+δ)
         = X^(2+(1−r)Θ+r/2+δ+(1−r)η).
Summing bands and applying the already proved r=1 implication, then letting η→0, gives
    Θ≤(1−r)Θ+r/2+δ,
so Θ≤1/2+δ/r. If the interim exponent α is ≥1, the inequality is automatic; otherwise the Landau argument applies as stated. **The missing spectral height cancels** when rearranging. This is what permits arbitrarily sublinear costs: a hypothetical off-line pole cannot evade the test by concentrating too much deficit into rare large events.

If every ε>0 is admissible as δ, Θ≤1/2 and functional-equation symmetry gives RH. Conversely under RH, the above pointwise estimate with Θ=1/2 implies the ε-inflated bound for every r>0. The source's RH mean-square estimate ∫_X^(2X)|B|²=O(X⁴), together with Hölder (or concavity of the r/2 power), gives the inflation-free bound for 0<r≤2. If Θ>1/2, the pointwise estimate bounds the growth exponent by 1+r(1+Θ), while any smaller exponent either implies Θ≤1/2 or contradicts the quantitative implication. Hence equality in that case. No lower bound for the negative moment on RH is needed or asserted.

## Translation and limitation

The peer's [two-endpoint count projection](https://github.com/eliottcassidy2000/each-problem/commit/aae90a44357f7e96b39a4444a4a87e1a493f4177) and [named conductor energies](https://github.com/eliottcassidy2000/each-problem/commit/f856a7f2171c47c2c82279f3ac0da620df781cc5) show where contraction can preserve a structural obstruction. Here shrinking the moment r is allowed only because the same actual deficit has an upper growth law in terms of the zero abscissa one is trying to rule out. An arbitrary projected sequence need not obey it. A zero-cost presence-only test r=0 is not obtained; the proof divides by r. Neither explicit finite cutoffs nor unconditional fractional moment bounds are claimed.
