# A triangular recurrence for the entire Hamilton-count variance table

Source: [pinned March 14 S105d revision](https://github.com/eliottcassidy2000/math/commit/678c69a0fd4d578c281b40bad9d11e99eec1c855), whose script is marked S105e internally. It seeks a closed formula for the variance ratios. There is a two-index recurrence without enumerating tournaments or even support types. Let L(c,j) be the coefficient of z^j in ((1+z)/(1−z))^c for c≥0. Then L(c,0)=1, L(0,j)=0 for j>0, and

    L(c,j)=L(c,j−1)+L(c−1,j)+L(c−1,j−1)  (c,j≥1).
    Var(H)/M²=Σ_(j≥1, n−2j≥1) (n−2j)! L(n−2j,j)/n!.

The recurrence is multiplication by 1−z and follows from S73: each of the c ordered forest components has weight 1 for a singleton or 2z^h for a path with 2h edges. Thus the factor per component is (1+z)/(1−z). The full triangle through order N takes O(N²) integer additions, with factorial-weighted summation after. This table is a signed-support count only after squaring the Fourier coefficients; it does not enumerate actual Hamilton-count fibers.

A concrete new coefficient: R₃=(c!/n!)(4c³+2c)/3 with c=n−6. Expanding gives R₃=4/(3n³)−4/n⁴+O(n⁻⁵), while R₄=2/(3n⁴)+O(n⁻⁵) and Σ_(j≥5)Rⱼ=O(n⁻⁵) by the earlier factorial bound. Since R₁+R₂=2/n−4/[n(n−1)(n−2)], the total is

    Var(H)/M²=2/n−8/(3n³)−46/(3n⁴)+O(n⁻⁵).

Roots S73 exact energy, S85 weighted recurrence, S104 third-order cancellation. No normal approximation is needed for the coefficients; the separate S105b limit law answers a different question.
