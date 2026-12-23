# S151: distinct-charge resonance doubles the pair-max horizon

[Historical S151 / THM-1745](https://github.com/eliottcassidy2000/math/commit/f46895106a3eeda32479847e3fff909d48a53872) observed max rather than sum or lcm on five patterns and conjectured pairwise independence. The preceding [S150 revisit](https://github.com/eliottcassidy2000/each-problem/commit/c406419978333630d1d3b0614e1a2839e626d579) disproved that with repeated charges. Here the failure occurs with three distinct charges, one monomial per charge, no radial variation and **equal pair-return levels**.

## Exact infinite family

For odd a≥1, put m0=a+2 and P=X Z²+Y W^a+T W^(2a+2) in standard Gaussian coordinates. The two pair primitive lengths both equal m0: (2+a)/gcd(2,a)=a+2 and (2+2a+2)/gcd(2,2a+2)=a+2. The proposed pair-max bound is m0.

A balanced monomial in moment m contains k,i,j copies of the three terms respectively, so 2 k=a i+(2a+2)j and k+i+j=m. Consequently 2m=(a+2)(i+2j), and as m0 is odd, only multiples of m0 occur. At m=m0, i+2j=2, hence only two contributions:
 E[P^m0]=U X^a Y²+V X^(a+1) T,
 U=m0! (2a)!/(a!2!), V=m0! (2a+2)!/(a+1)!.
Their coefficient quotient U/V=1/[4(2a+1)]. For X,Y nonzero, choose T=−Y²/[4(2a+1) X]; it is nonzero. All moments below 2m0 then vanish.

At m=2m0, the three contributions are indexed by (i,j)=(4,0),(2,1),(0,2), with k=2a,2a+1,2a+2. Let C0=(2m0)! (4a)!/((2a)!4!), the coefficient of X^(2a)Y⁴. Relative to C0, the second and third coefficients are 24(4a+1), 48(4a+1)(4a+3). After substituting T, the normalized remaining factor is
 1−6(4a+1)/(2a+1)+3(4a+1)(4a+3)/(2a+1)²
 =1+6/(2a+1)−3/(2a+1)²>0.
Thus the first nonzero moment is exactly 2m0. If one coefficient is absent but the polynomial remains two-sided, its first nonzero moment is m0. Therefore the **exact mixed-nullcone detection horizon on this support is 2(a+2)** for every positive odd a, double max and lcm; here it equals the sum accidentally because both pair levels coincide.

At a=1, X=Y=1, T=−1/12 gives P=Z²+W−W⁴/12: moments 1..5 zero, moment 6=960. This is distinct from S149's repeated-charge witness. The -1/12 value derives from factorial ratio, not from zeta regularization. For a=3,5,7 it becomes −1/28,−1/44,−1/60; the denominator family is all 4(2a+1) with odd a. This is an exact numerical bridge to the user's -1/12 and 60 themes, not proof of a common origin.

## An all-order MAX regime that really is independent

Take one positive charge +q with one monomial, exactly one monomial at each of finitely many *distinct* negative charges -q b_i, b_i≥1 integers. Radial exponents arbitrary. For a balanced monomial at moment m, let i_h be counts of negative terms; then m=Σ_h (1+b_h)i_h. If mixed support survives, the smallest b_h with nonzero coefficient yields the unique balanced configuration at m=1+b_h: one copy of that negative monomial and b_h positive copies. Its coefficient is a nonzero factorial times nonzero powers, so first nonzero is exactly that primitive return. Allowing all coordinate faces, the worst possible horizon is max_h (1+b_h), achieved by retaining only the largest opposite charge. In particular all the archived patterns with positive unit magnitude after swapping shores really satisfy MAX for this reason.

The crucial distinction is not primality or lcm; it is whether the charge relation monoid has two minimal generators of the same scalar grade, allowing coefficient cancellation. The same-degree collisions in the resonant family are not detectable from the set of return times alone.

## Connections that retain the missing mark

- [S141 toral witness polynomial](https://github.com/eliottcassidy2000/each-problem/commit/832586e102b58120e04f31c0da546d9a50516287) bounds the first return via root-state products; an actual moment coefficient needs the factorial weights of all balanced configurations.
- [S147 critical root-of-unity phase filter](https://github.com/eliottcassidy2000/each-problem/commit/60e904b4c55bc4bcc7d409bf6ec77b8d5aa4c60f) shows cancellation in a fixed return congruence for independent top-shell asymptotics, a different but precise warning.
- [S150 dense two-shore degree](https://github.com/eliottcassidy2000/each-problem/commit/c406419978333630d1d3b0614e1a2839e626d579) has two coefficient factors even when angular charges coincide. Here all charges are distinct and the extra direction arises from multiplicity of configurations in one scalar grade.
- The peer [S114 twisted phase join](https://github.com/eliottcassidy2000/each-problem/commit/ff3a542f9ca56c5624ec7c8dfebd85e7fd7c952b) distinguishes X=−2 from X=1 rather than just comparing slope; here only the marked return composition distinguishes the two degree-m0 contributions. This is a structural analogy, not a reduction to Lonely Runner.

Verification: direct exact multinomial computation for odd a=1..39 and small integer nonzero X,Y confirms the symbolic identities; the proof above does not rely on the finite check. Wilson's GMC(2) qualitative result remains the general theorem. No arbitrary uniform degree-dependent bound is claimed.
