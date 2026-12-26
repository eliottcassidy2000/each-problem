# S106f — The near 2/9 overshoot is an exact unit identity

Source [S106f](https://github.com/eliottcassidy2000/math/commit/c0473e72d07195e24d63e35acb7f6ca4b9138866) notices τ³−6≈2/9, but incorrectly treats identities valid at the algebraic root as functions of a free τ. In particular x³=6 has real solution cube root of 6, rather than (√21−1)/2 (the latter solves x²+x+1=6).

The tiny error has a stronger exact description:
`9τ³−56 = τ^(-13)`,
or equivalently τ³−56/9=1/(9τ^13)>0.
Indeed reduction using τ³=τ²+τ+1 gives
`τ^13=274+423τ+504τ², τ^16=1705+2632τ+3136τ²`;
9τ^16−56τ^13=1 coefficient by coefficient. The exponents 13 and 16 are not a claim about forbidden Hamilton counts; they arise from a literal unit relation.

Let y=τ³. The elementary symmetric functions of the three cubed conjugates are 7,5,1 (Newton identities on τ and on reciprocal roots). Thus y solves y³−7y²+5y−1=0, which is irreducible by the rational-root test. The homogenized polynomial evaluated at (56,9) is −1:
`56³−7·56²·9+5·56·9²−9³=−1`.
Consequently 56−9y is a unit of norm −1, and the tiny real error is exactly balanced by the other embeddings. The unit identity explains the approximate 6+2/9 without a floating-point coincidence.

A continued-fraction check gives y=[6;4,2,305,1,8,2,…]. Exact bisection for τ with denominator 2^100 gives rational cubed lower and upper endpoints having those same first seven continued-fraction terms, so the large 305 is certified. The convergents 56/9 and 17105/2749 are consecutive. Thus 56/9 is a best approximation of the second kind for denominators below 2749. This statement concerns |qy−p|, not arbitrary absolute error or other notions of approximation.

An open extension within this transfer is classification of units of the form a−bτ³, equivalently solutions of the associated cubic Thue equation of norm ±1. The single explicit unit and certified convergent do not classify that equation. The result is a precise numerical bridge to the user's 13/16/9 themes and the earlier valuation seam, with no inference about Collatz, five Fermat primes, or Hamilton-number coverage.
