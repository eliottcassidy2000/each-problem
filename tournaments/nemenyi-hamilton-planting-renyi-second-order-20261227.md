# The second-order information divergence bank

Source: [S109c](https://github.com/eliottcassidy2000/math/commit/82b14539710bfa3a4f56a4c41bd5786ad82d982c). The exact early TV plateau and failure motivate comparing all positive-order information observers. Let P uniform tournaments, Q Hamilton planted, Z=dQ/dP, X=Z−1 as above.

Use the proven moments EX=0, EX²=2/n+o(n⁻²), EX³=4/n²+o(n⁻²), EX⁴=12/n²+o(n⁻²), with all fixed absolute p-moment bounds E|X|^p=O(n^−p/2). Taylor expansion at 1 gives for each fixed α≥0:
E Z^α = 1+α(α−1)/n+[4 binom(α,3)+12 binom(α,4)]/n²+o(n⁻²).
For the remainder, restrict |X|≤1/2 where the fifth derivative is bounded; on its complement, arbitrarily high fixed moments control the upper growth Z^α, while the lower tail is bounded for α≥0. This avoids assuming negative moments of H/EH. Taking the logarithm and simplifying yields
D_α(Q||P)=α/n+α(5−4α)/(3n²)+o(n⁻²)
for fixed α>0, α≠1, where D_α=(α−1)^−1 log E Z^α. At α=1 expand Z log Z directly, obtaining KL(Q||P)=1/n+1/(3n²)+o(n⁻²). The reverse KL expansion is 1/n+5/(3n²)+o(n⁻²) by the [prior log moment argument](https://github.com/eliottcassidy2000/each-problem/commit/167b320806b3ab007d9c5fd25db2514b312228b5), so their difference is 4/(3n²)+o(n⁻²), despite identical leading scale. In the convention Hellinger²=1−E sqrt(Z), the expansion is 1/(4n)+7/(32n²)+o(n⁻²). At α=2, Rényi is log(1+Var X)=2/n−2/n²+o(n⁻²), consistent with the corrected variance. For reverse Rényi order between zero and one, substitute exponent 1−α in the same moment formula. No assertion for negative moment or reverse orders >1 follows from this proof.

These divergences depend on the complete paired path moment register, not on an independent score-arc model; the logarithm's earlier quartic cancellation is what makes the two KL corrections different while the TV has a slower n^-1/2 scale.