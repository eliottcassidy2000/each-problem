# First-dip carry ceiling: explicit heavy-tail law and one-sided record exponent

This extends the [sharp first-dip envelope](https://github.com/eliottcassidy2000/math/commit/4839895c6d8928bd255a92c5c06fe54054cf931b). Write λ=log₂ 3, j_a=ceil(aλ), and let
`T_a = R_a/(2^(j_a)−3^a),    R_a=Σ_(i=0)^(a−1) 3^(a−1−i) 2^floor(iλ)`.
If an actual first coefficient dip has a odd steps, then starting seeds greater than T_a descend at that dip. T_a is the sharp **unrestricted parity carry ceiling** divided by the coefficient gap. It is not the largest actual exceptional seed.

## Law across odd counts

Put c=1/(6 ln 2) and ε_a=j_a−aλ. Directly summing the delay ledger gives
`R_a/(a 3^a) = (1/(3a)) Σ_(i=0)^(a−1) 2^(−{iλ}) → c`.
Since λ is irrational, its fractional parts are equidistributed; integrating 2^(-x) on [0,1] gives the constant. Thus
`T_a/a=(c+o(1))/(2^ε_a−1)`
with a *relative* asymptotic valid even arbitrarily close to the resonant denominator. Independently of the running sum, ε_a itself is equidistributed. For every t>0,
`lim_(A→∞) #{a≤A : T_a/a>t}/A = min(1, log₂(1+c/t))`.
For a rigorous sandwich replace c+o(1) by c±δ, convert the threshold into an interval in ε, apply equidistribution and let δ→0. The support starts at c. The tail behaves as c/(t ln 2), so the limiting distribution has infinite mean. For example the median is c/(sqrt(2)−1) and the 95% quantile is c/(2^.05−1). Hence a linear seed ceiling covers any fixed fraction less than one of the odd counts, but the required coefficient grows with the chosen coverage. This is not a density result for starting seeds or actual first-dip times.

Illustrative floating-point cross-check at A=32768, used only for checking the limiting CDF, not for certifying any single seed:
```
quantile        .50      .90      .95       .99
finite       .580550  3.34892  6.81303  34.34122
limit        .580496  3.35011  6.81837  34.56940
```

## Records are governed by upper rational approximants

Define μ_+(λ) as the limsup over positive integers a of −log( ceil(aλ)/a−λ ) / log a. Equivalently it is the optimal infinitely-often irrationality exponent for rational approximants strictly **above** λ. Since on 0<ε≤1 we have 2^ε−1 comparable to ε and R_a/(a3^a) stays between 1/6 and 1/3, uniformly
`T_a ≍ a/ε_a = 1/(ceil(aλ)/a−λ)`.
It follows that the limsup log(max_(a≤A) T_a)/log A is exactly μ_+(λ) (including the infinite case). The lower bound uses the same index a as A; for the upper bound any larger exponent bounds all sufficiently large individual terms and therefore their running maximum. A two-sided Diophantine estimate suffices for a record upper bound, but the exponent of this carry envelope itself only reads the upper approximants.

## Exact cylinder refinement

Suppose a fixed p-step parity prefix has b odd departures and carry B, and has not already dipped. For a future first dip at odd count a≥b the exact maximum possible carry *among completions of that prefix* is
`R_a−3^(a−b)(R_b−B)`.
The future odd positions can still be placed at their globally latest legal positions, since the accepted prefix stops no later than floor(bλ). Only the contribution of the first b actual odd positions is different. For a=b the unused portion is the string of even steps to the dip. This refinement keeps the previously observed parity cylinder without assuming the maximizing completion occurs at a small seed.

Archive lenses: [Leech next-shell failure](https://github.com/eliottcassidy2000/math/commit/3213e32330252f94b2065f2f660569a7b1451279) distinguishes a finite maximum from a lasting scale; [two square-run windings](https://github.com/eliottcassidy2000/math/commit/b896e8727c3d142f5e7a33cdd21cd2554cf0f24f) is a separate case where the arithmetic rail chooses the branch; [book vs triangle-score extrema](https://github.com/eliottcassidy2000/math/commit/f8810ed7736b633c34f1dba5f9d00f944bad47e4) separates two maxima supported on the same carrier. Closest atlas A09. This is a result about the known envelope, not a proof that any given start has a coefficient dip.
