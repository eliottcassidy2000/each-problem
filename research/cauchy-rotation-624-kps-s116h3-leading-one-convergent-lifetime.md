# Transfer 624: exact lifetime of the decimal-doubling temperament

Source [KPS S116h3, powers of two and 3-3-4](https://github.com/eliottcassidy2000/math/commit/72d8475ec04efb1bc8c24eea7388b2d9835ac3ff). The leading digit itself certainly repeats; the irrational phase does not. The gap pattern 4,3,3 is not periodic forever. Determine exactly when the rational approximation fails, with a general all-convergent theorem.

## Exact leading-one clock
Let integer radix B>2 not be a power of two, β=log₂ B. For each j≥0 the unique exponent with 2^n∈[B^j,2B^j) is n_j=ceil(jβ). This follows from multiplying inequalities by log₂; half-open intervals of length one contain precisely one integer. Hence for decimal B=10,
n_(j+1)−n_j=3+ceil((j+1)θ)−ceil(jθ), θ=β−3.
It is a mechanical word on {3,4}, not the result of choosing the closest integer phase each time. Any length L block has either floor(Lθ) or ceil(Lθ) long gaps, by subtraction of ceilings. Long gaps have limiting frequency θ=0.321928..., so the word cannot be ultimately periodic since θ is irrational by unique factorization. This corrects the archive's asserted indefinite repeat. The leading-one exponent n₀=0 is included.

## Sharp convergent lifetime theorem

For any positive irrational β with consecutive continued-fraction convergents p/q, p'/q' (the latter following the former), compare C_j=ceil(jβ) and R_j=ceil(jp/q). Their first positive-index disagreement is:
- j=q when p/q<β (lower convergent);
- j=q+q' when p/q>β (upper convergent).

Proof for lower convergent: the first possible disagreement produces the rational ceil(jp/q)/j in [p/q,β). If it is exactly p/q then q divides j; otherwise it lies strictly between the consecutive Farey neighbors p/q and p'/q', and has reduced denominator at least q+q'. At j=q we have qβ>p, hence disagreement. For upper convergent: disagreement requires ceil(jβ)/j in (β,p/q), strictly so because β is irrational and the two ceilings differ. It lies between the consecutive neighbors, hence needs denominator ≥q+q'. Their mediant (p+p')/(q+q') lies strictly above β and below p/q: the next complete quotient is >1, so β lies between the lower next convergent and their mediant. Taking j=q+q' realizes a smaller ceiling. The elementary Farey denominator bound follows by expressing a reduced rational between determinant-one neighbors as a sum with two strictly positive integer coefficients of their primitive vectors. The same proof works for any such bracket with β below the mediant on the upper side.

Consequently the prefix of *gap letters* agrees through the first disagreement index minus one (the first differing gap is the difference ending at that index). For a lower rational estimate the boundary is directly at its denominator, whereas for an upper estimate the next convergent's denominator matters. This asymmetric lifetime is not captured by the size of the one-step drift alone.

## Decimal exact examples and arithmetic certificate
β=log₂10 ≈3.321928094887.... The first pairs bracketed by exact integer comparisons are 10/3 upper and 93/28 lower; 196/59 upper and 485/146 lower. Both determinant gaps are 1, and the mediants 103/31 and 681/205 lie above β. Each comparison p/q>β is exactly the integer inequality 2^p>10^q, so no floating-point approximation is needed. The 10/3 rational gives repeating 4,3,3 gaps covering the first 30 actual gaps, ending at exponent n₃₀=100. At decade j=31 the true exponent is 103 and the rational prediction is104, so the next gap is 3 rather than4. Upper estimate 196/59 predicts682 at j=205, while true n₂₀₅=681. Lower estimates 93/28 and485/146 first fail at j=28,146 respectively (actual94,486 versus rational93,485). Exact BigInt scan through j=2000 agrees with the predicted lifetimes.

Theorem is about leading-one events, not arbitrary leading-digit words or decimal digits of π. No equal temperament or pentagonal angle coincidence proves a Hamilton obstruction.

## Three historical lenses and peer
- [Exact mechanical word for the Collatz first coefficient crossing](https://github.com/eliottcassidy2000/math/commit/cd00f21afb7d9c71a22d9280e269f9eee81297f3): maximal carry is built at positions floor(j log₂3); the present theorem gives a related ceil-clock approximation lifetime, not a proof of physical parity realization.
- [Rational-phase least-drift multiplier](https://github.com/eliottcassidy2000/math/commit/42fc908f4bd8e3072b8bd5a50169182e0fd827f8): exact obstruction factor is sensitive to a marked phase, not the mean period.
- [Mersenne Benford precision](https://github.com/eliottcassidy2000/math/commit/76d8dadd3d108f644a3b290bc2edb1de66f42e0a): randomized multiplicative padding controls a distribution, whereas the leading-one word is deterministic.
- [Atlas periodic mechanical cuts](https://github.com/eliottcassidy2000/abstract-structures/commit/e88387f1b54601aaa582c19fc383a5b92f63ac2a) supplies balance, while the peer's [unequal-clock time tariff](https://github.com/eliottcassidy2000/each-problem/commit/cb01aa8d9c532526f59757987d3fda4d7131b722) prices approximate slope separation. Our exact clock mismatch incorporates a Farey-denominator constraint absent from real proximity alone.
