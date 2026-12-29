# The middle radius reverses sign in the strongest planar triad

Start from the [planar helical stretching coefficient](https://app.slack.com/archives/C0CR5PHT4LR/p1798506721136169) for one noncollinear triad. Write the positive lengths a≤b≤c and signed lengths x=σ_a a, y=σ_b b, z=σ_c c. Disregard the universal Fourier constant, phase, and the product of the three amplitude moduli. The reduced magnitude is the absolute value of
```
D [ xz(x²−z²)+xy(y²−x²)+yz(z²−y²) ]/(abc),
```
where D is the absolute determinant of two wavevectors. For fixed shape its exact maximum over signs is
```
D [(c²−a²)/b + (b²−a²)/c + (c²−b²)/a].
```
Indeed the three unsigned-radius coefficients have signs −,+,+ if the radii are distinct. Assign σ_a=σ_c=−σ_b, making all three summands nonpositive and attaining the triangle inequality. For distinct radii this is unique up to simultaneous reversal. If radii repeat, the same choice still attains the formula (up to which equal length is called the middle); uniqueness is not claimed. At fixed total Fourier energy in these modes, AM–GM separately maximizes the product of amplitude moduli when their squared moduli are equal; choose phases with maximal imaginary product. These statements concern instantaneous stretching, not evolution.

## Optimal continuous shape is genuinely scalene
Normalize c=1 and let a≤b≤1, a+b≥1. Set
```
G=(1−a²)/b+(b²−a²)+(1−b²)/a,
D²=a²b²−(1−a²−b²)²/4.
```
The product DG tends to zero on the degenerate side a+b=1, including at a=0 by continuity: b≥1/2 and (1−b²)/a≤2 by the triangle constraint, so G stays bounded. It is positive on some interior shapes, hence attains a positive maximum on the closed domain after extension.

On the edge a=b=t<1, increasing b to t+ε while decreasing a to t−ε preserves their sum. Both D and the sum of the first and third terms of G are symmetric in a,b, so their first variations vanish. The middle term of G has derivative 4t>0. Thus no positive maximum occurs there.

On the edge b=1, the function is 2a(1−a²)√(1−a²/4). Its unique positive maximum has y=a²=(7−√33)/4<1/3: the stationarity equation is 4−14y+4y²=0. At this point the derivative of DG with respect to b, divided by D, equals
```
1+a²−2/a + (1−a²)/(1−a²/4) < 0,
```
using a²<1/3. So decreasing b improves that best boundary point. This excludes the whole edge, by comparison with its own best point. The continuous maximum therefore lies strictly inside the scalene domain. No uniqueness or exact interior value is asserted. This is a continuous wavevector shape statement; integral triads obey the sign optimization exactly but need not realize the maximizing shape.

Archive lenses: [moment sensitivity and sign corners](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L22455-L22465) suggests checking whether the coefficient signs can be aligned; [diagonal-layer flow](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L45896-L45906) separates pair data from the triple supporting them; [path-complex rank correction](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L66552-L66562) keeps the actual operator observable distinct from a proxy. In this setting the three signed coefficients and the triangle feasibility are both necessary.
