# Complementary Pollock targets: exact conic root bijection and paired 2-torsion census

Extends [the smooth elliptic torsion census](https://github.com/eliottcassidy2000/each-problem/commit/8926bb9a3c020ed1650ca0b288777bb158e9454e) and [Euler's paired twist law](https://app.slack.com/archives/C0CR5PHT4LR/p1798490144810819). Suppose p≥5 and G,H∈F_p satisfy G²+H²=16/27, GH≠0. Both targets are then smooth. The rational 2-torsion read across the complementary pair has a stronger exact classification than twist invariance alone.

## Root-level map

Let f(x)=x³−x. The identity

27f(x)²−4=(3x²−1)²(3x²−4)

gives the following: for every x with 2f(x)=G, put

y=−3H/[2(3x²−1)].

The denominator is nonzero at a smooth target. From the complementary conic and the identity, y²=4/3−x². Then f(y)=y(1/3−x²)=H/2. Conversely every root y of 2f(y)=H gives x=−3G/[2(3y²−1)] by the same argument. The two maps are inverse because any such (x,y) on x²+y²=4/3 satisfies 2f(x)=−2x(3y²−1)/3. This is an explicit rational bijection of diagonal fibers, not merely equal cardinalities from an elliptic twist. It gives the physical root-level form of the paired 2-torsion read.

## Exact aggregate census

Write b=1+χ(3), ε=χ(−1). The number of ordered smooth complementary target pairs is L=p−ε−2b: the conic G²+H²=16/27 has p−ε points, and each axis contributes b excluded points.

The number of rooted complementary pairs, each target pair repeated according to its number k_G of roots of 2f(x)=G, is obtained by the explicit conic lift x²+y²=4/3. That conic also has p−ε points. Exclude f(x)=0 (x∈{0,±1}), giving 3b excluded points; similarly f(y)=0 gives 3b. These exclusions are disjoint at p≥5, since x²+y² for two such zero roots can only be 0,1,2, none equal to 4/3. Hence

Σ_(smooth G,H) k_G = p−ε−6b.

For any rooted pair the quadratic factor of f(z)−f(x) after dividing by z−x is z²+xz+x²−1. Its discriminant is 4−3x²=3y². Since y≠0 for H≠0, its square class is exactly χ(3).

- If χ(3)=−1, every nonempty fiber has one root, not three. But b=0 and the weighted and unweighted conic counts coincide, so EVERY smooth complementary target has exactly one rational nonidentity 2-torsion point. The exact parameter-pair count is p−ε, all in the cyclic order-two stratum.
- If χ(3)=1, every nonempty fiber has three roots, not one. With b=2, the full rational 2-torsion pair count is (p−ε−12)/3; the remaining 2(p−ε)/3 smooth pairs have trivial rational 2-torsion. There are NO cyclic order-two pairs.

These are counts of ordered parameter pairs, including sign choices, not isomorphism classes of elliptic curves. At p=11 or13, for example, all eight smooth paired marks have trivial rational 2-torsion; at p=7 all eight have exactly one rational nonidentity 2-torsion point.

The cubic discriminant conic naturally connects the Pollock correction and Pythagorean/reciprocal geometry. The two-torsion distinction is driven by χ(3), whereas the trace twist sign is driven by χ(−1): two different local symmetry bits. This is not a global rank, BSD, or positive tetrahedral representation conclusion.
