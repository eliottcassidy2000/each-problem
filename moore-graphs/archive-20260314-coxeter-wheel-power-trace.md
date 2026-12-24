# Coxeter-wheel equality has a precise power-trace test

Source: [S78](https://github.com/eliottcassidy2000/math/commit/59170d06a1dab63fcb0f8d024ca4b520f6956f4b). Using the usual exceptional Coxeter exponent lists, their characteristic polynomials are Φ₆ (G₂), Φ₁₂ (F₄), Φ₁₂Φ₃ (E₆), Φ₁₈Φ₂ (E₇), and Φ₃₀ (E₈). This follows by grouping exp(2πi e/h) by exact orders, including the nonunit exponents 4,8 for E₆ and 9 for E₇. These calculations do not require explaining the extra factors by the Lie group centers.

On E₈ the eigenvalue power trace at k is the sum over the exact mod-30 wheel. For any squarefree h this wheel sum is
`c_h(k)=∏_(p|h) (p−1 if p|k, and −1 otherwise).`
By CRT the additive character becomes a product of local additive characters multiplied by units, and each full local sum excluding zero is p−1 or −1. Hence the E₈ trace register depends only on gcd(k,30); at k coprime to 30 it is −1, while at multiples of 30 it is 8. The E₆ and E₇ traces require additive correction from their lower-order cyclotomic factors. On E₈ this is exact equality with the wheel *as a character of the cyclic time action*, not a rule saying tournament invariants must lie on complementary residues. The eigenvalues and the phase labels moved under conjugacy, not a forbidden Hamilton count.
