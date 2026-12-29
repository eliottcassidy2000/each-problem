# Integer evaluations miss all seven cyclic mod-25 packing residues

Use the [complete cyclic 5-group packing formula](https://github.com/eliottcassidy2000/each-problem/commit/14443734f148505fb5f122cbe3397ee7d0fb8680). For a cyclic tournament of order 5^a, a≥2, let w=5^(a−2), u=z^w. In the two marked cosets set x=n₁ mod5, y=n₂ mod5. Write Q=x²+y² and F=x⁴+y⁴+2xy(y²−x²−xy) in F₅. The completion reads

    P(z) ≡ (1+2u)^5 + 5(u^5−u)[Q(1+2u)^2+F] mod 25.

There are seven pairs (Q,F). An independent convolution replay of the nonconstant and constant-step five-cycle terms on 1,024 order-25 coset choices gives frequencies (Q,F): (0,0):4, (0,1):200, (0,2):200, (1,1):40, (2,0):100, (3,0):400, (4,1):80.

## Scalar blindness and exact repair

Every integer fugacity z returns the same value of P modulo 25 for all seven residues. This is stronger than blindness at z=2 alone: u^5−u vanishes mod5 for every integer u, so no bank of scalar values modulo 25 can recover either diagnostic. At z=2 the universal value is zero, consistent with the translation action on Hamilton paths.

A second-order Hasse jet in u at zero already recovers everything. Subtract the known baseline (1+2u)^5, divide the result by 5 and reduce modulo 5 to obtain R(u). Then

    Q = [u²]R(u),  F = −[u]R(u)−[u²]R(u).

In the original variable use degrees w and 2w. Conversely at any one integer fugacity the ordinary first derivative, even together with the value, can distinguish at most five cases: differences of derivative values lie in the five-element ideal 5·Z/25. So a single ordinary first-order jet cannot replace the two coefficients.

A *single* evaluation also works over the quadratic ring (Z/25)[θ]/(θ²−2). Set z=θ. The residue ring mod5 is F₂₅, and u reduces to ±θ by iterated Frobenius (θ^5=−θ there); in particular u^5−u=−2u is nonzero. After subtracting the baseline and dividing the coefficients by 5 in the free rank-two ring, divide in F₂₅ by u^5−u. The result is F+Q(4+4u), whose two F₅ coordinates determine F,Q. Degree two is minimal among unramified integer-value extensions because degree one is precisely the blind scalar case. No claim about separating Hamilton counts as exact integers follows.

Archive viewpoints: [a near-bank missing the far marked outlier](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L27024-L27031); [different scalar and torsion repairs in an operation metagraph](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L59824-L59831); [root-collision and marked deformation signals](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L71004-L71011). Compare the atlas's [clock-versus-cokernel distinction](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/period-vs-cokernel/README.md): agreement on an entire natural family of tests does not imply agreement of the marked objects.
