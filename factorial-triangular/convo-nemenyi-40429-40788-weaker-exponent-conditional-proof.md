# Convo circular reading — lines 40429–40788 (360 more)
Progress 2090/47,917, next 40789. Passage includes unique Cayley/factorial identity, complex ball volume and Prüfer EGF, a prior million-index modular factorial exclusion, and explicit quantitative abc assumptions.

## Strengthened conditional factorial-triangular conclusion
Shannon's independent finite theorem verifies n≤10,000,000 by small prime-offset Wilson nonresidue certificates: https://github.com/eliottcassidy2000/each-problem/commit/51b926759f14a95781e5d10017ec5236c67f15dd . Include trivial 0!=1. This allows a substantially *weaker* conjectural height assumption than an exponent-two global abc bound.

Assume ONLY for coprime consecutive positive m,m+1 whose product equals 2n! that
m+1 ≤ 2^(900000) rad(m(m+1))^(27/5).
This restricted inequality follows in particular from a full quantitative abc with those constants and exponent, but is not asserted by an unspecified abc constant. For n≥10,000,000,
log₂(√(2n!)/rad(2n!)^(27/5)) > (n/2)log₂(n/e) − (54/5)n.
Use elementary n!≥(n/e)^n and ∏_{p≤n}p<4^n (Chebyshev binomial bound). Since e<11/4, and the exact integer inequality 40000000^50>11^50·2^1089 holds (verified arbitrary precision), log₂(n/e)>1089/50=21.78. Thus the RHS>0.09n≥900000. The proposed height inequality contradicts factorial triangularity in this whole range. Coupled with the finite certificate, **1,6,120 are the only triangular factorial values conditional on this restricted exponent-5.4 bound**. This is a much weaker exponent than the corpus's exponent two, not a proof that any stated effective abc theorem meets the required constant. More generally with finite cutoff N, any (κ,K) with log₂K≤(N/2)log₂(N/e)−2κN suffices when that RHS is nonnegative, since the function per n increases beyond N. This is an explicit tradeoff between finite coverage and height exponent.

## Cayley uniqueness correction
The corpus conclusion n^(n−2)−n=n! iff n=5 is correct for n≥3. Its displayed ratio has an extraneous n: Q_(n+1)/Q_n=(1+1/n)^(n−2), not n times that. It is still >1. Check n=3,4,5; Q_6=9/5 while 1+n/n!≤1+1/120 for n≥6, giving uniqueness. The tree EGF derivative identity and radius1/e are correct; substitution of π is not legitimate as an ordinary positive convergent sum. The factorial height conclusion above is explicitly conditional. No unconditional large-n exclusion is claimed.