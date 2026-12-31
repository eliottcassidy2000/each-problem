# Three-phase energy bound for the alternating-zero stationary measure

Use the [stationary density compiler](https://github.com/eliottcassidy2000/each-problem/commit/d02184fe64da3c4ab5e5baf629154b2c96682ba8), with conditional densities P_d on X=1+3 Z_3 and Haar probability. Define Delta_d=P_d-P_(d−1). For every d>=3,

    ||Delta_d||_2² <= (6627/6553) ||Delta_(d−1)||_2².

Consequently the apparent boundedness of the second moments is *not* proved, but unconditionally ||P_d||_2²=O((6627/6553)^d). The stationary law has 3-adic lower correlation dimension and Hausdorff dimension at least 1−log_3(6627/6553)=0.9897786933... . This is a uniform cylinder-energy estimate, not pointwise convergence at root 4.

## Phase norm calculation

Put a=3/4, b=a^3, D(y)=4y and B(y)=2(y−1)/3 on the ready phase E={y=7 mod 9}. Both P_d and P_(d−1) satisfy the stationary recursion at their respective precisions. Hence g=Delta_d satisfies

    g=a g∘D+a 1_E f∘B, f=Delta_(d−1).

Let E_i be the phase reaching E after exactly i steps of D, i=0,1,2. The three phase norms of g are in ratios 1:a:a², because off E the relation is g=a g∘D and D carries the phases by Haar-preserving bijections. Under z=B(y) on E, D³ becomes the affine isometry U:z->64z+42 of X, cycling its three phases mod9. The conditional norm on E is the norm on X of a(I−bU)^−1 f, where U acts by composition. Restoring the other phases therefore gives exactly

    ||g||_2² = a²(1+a²+a⁴)/3 · ||(I−bU)^−1 f||_2².

Since d>=3, f itself satisfies the off-ready relation and has the same phase norm ratios. For q not divisible by 3, Cauchy–Schwarz separately on each phase gives

    Re <f,f∘U^q> ≤ C ||f||_2²,   C=(a+a²+a³)/(1+a²+a⁴)=12/13.

For the other q use 1. In the Neumann series square, the cross terms with shift q have geometric coefficient b^q/(1−b²). Summing the three classes gives

    ||(I−bU)^−1 f||² / ||f||²
      <= (1−b)^−2 [1−2(1−C)(b+b²)/((1+b)(1+b+b²))].

Multiplying the prefactor gives exactly 6627/6553. All norms are Haar norms on the true affine maps; no independence across phases is assumed. Martingale orthogonality sums the squared increments. Finally the chance that two independent stationary samples agree to depth d is 3^(−d)||P_d||². Summing this bound against 3^(s d) for any s below the displayed dimension yields finite s-energy, hence the Hausdorff dimension lower bound. It also gives the lower correlation dimension directly from the same agreement probability. Bounding the growth rate by a number still larger than 1 is not a summable increment estimate. One needs a joint higher-phase correlation bound or another improvement to cross that threshold.

Archive parallels: [Plasma macro-cylinder energies](https://github.com/eliottcassidy2000/math/commit/10f14831b966aacfe46248fcd66e9e2772cd2bb9) retain actual joint phases; [Pell phase correlation dimension](https://github.com/eliottcassidy2000/math/commit/9e6494759a1b26187788473cae4ccef2da8eac03) turns pair concentration into an analytic estimate; [Fermat two-rung correlation](https://github.com/eliottcassidy2000/math/commit/cbfdb642936e6cc58aee431853d44f267363958f) is a separate case where a phase-conditioned correlation replaces a false product rule.
