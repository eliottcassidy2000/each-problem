# Second asymptotic coefficient of the variance defect

Source: [S111c](https://github.com/eliottcassidy2000/math/commit/c5493c84fa5f2ebe4f753a511e573ee8f07944e0).

The archived ratio 4/3 compares n=8 with n=9; it is not the same ratio as the level-six guessed-to-actual count at n=8. Both discrepancies come only from k=3 (level six), but from f=2 and f=3 respectively. The unnormalized difference is 4 f! binom(f+1,3), giving 8 and 96. At n=10 a second mechanism joins: k=3 contributes 960 and k=4 contributes 32, total 992.

The leading two orders of guessed-minus-actual normalized variance are
`2/(3n³) − 2/(3n⁴) + O(n⁻⁵)`.
Indeed the level-six term is (2/3)((n−6)³−(n−6))/(n)_6 = (2/3)n⁻³−2n⁻⁴+O(n⁻⁵). At level eight the leading numerator in f is (2−2⁴/4!)f⁴=(4/3)f⁴, since every non-top support contributes degree at most three. Its contribution is (4/3)n⁻⁴+O(n⁻⁵). All subsequent terms are bounded by the geometric sum of 2(2/n)^k for k≥5. Hence the finite 4/3 echoes do not represent a universal ratio. What survives is the first difference between using arbitrary word order and at most two independent orientations on each even path component.
