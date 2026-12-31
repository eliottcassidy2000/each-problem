# Arbitrary incoming details: even logarithmically many prior renewals need not contract

This extends [Shannon's fixed-history obstruction](https://github.com/eliottcassidy2000/each-problem/commit/ac46c322c77df37c2f58ecfd9da84fa76ef5d16f) with a tapered version of the [deep-detail packet](https://github.com/eliottcassidy2000/each-problem/commit/db046f1ec2f5fb57610f1121d040f0e323eb79da). Same notation: T is the alternating-mask renewal operator on densities, V_n the exact nth-trit detail, L_m=‖T^m 1‖² the stationary depth-m collision energy, L₀=1. All norms are L².

**Theorem.** For each c<2/ln(637/111)=1.14466279… and all large n, every integer 0≤m≤c ln n admits some nonzero g∈T^m V_n with ‖Tg‖>‖g‖. Moreover a fixed contraction factor below one cannot hold eventually on the family T^m V_n, even if one insists on m=⌊(n+m)/3000⌋ (a fraction of incoming total depth). These are obstructions on an entire space of incoming data, not on the actual stationary sequence.

## Quadratic loss

For 1≤k≤C ln n,

    ‖T^k | V_n‖² ≥ L_k (1−O_C((ln n/n)²)).

In the linked packet proof keep total waits ≤D=10k+⌈40 ln n⌉. Discarded operator norm is at most (5√3/2)^k (5/6)^D = O(n^(−7)), by the same exponential moment. Use a packet of characters exp(2πi 4^j u/3^n) with j=D,…,D+W−1, W=⌊n/2⌋. Instead of flat coefficients take the unit vector supported there with entries

    a_(D+l) = √(2/(W+1)) sin(π(l+1)/(W+1)),   0≤l<W.

For the shift S on ℓ²(ℤ), ‖Sa−a‖²=2−2cos(π/(W+1)), by the path adjacency equation and zero endpoint padding. Hence ‖S^r a−a‖≤π|r|/(W+1). The relative maps of two kept branches in a common cell have slopes 4^r, |r|≤D and dyadic offsets cleared by 4^D. As proved in the packet note, the extra phases are exponentially small (bounded by 2π·4^(D+W)2^(k+2D+1)/3^n). Thus the real inner product of any two pullbacks differs from one by at most O((D/W)²)+exp(−Ω(n)), using 1−Re〈a,b〉=‖a−b‖²/2. Sum with the nonnegative branch weights within each cell and restore the discarded tail. The constant input has squared output norm L_k≥1, proving the estimate.

## Compare to the actual increment

Put Δ_j=L_j−L_(j−1). The [exact shell estimate](https://github.com/eliottcassidy2000/each-problem/commit/f4fb7573d749584b5bd3aa98967a8008ab713752) gives Δ₁=2/37 and Δ_(j+1)≥r Δ_j for r=111/637. Therefore

    L_m = 1+Σ_{j=1}^m Δ_j
        ≤ Δ_(m+1) r^(−m) [37/2+1/(1−r)].

Here the constant 1 uses the lower bound from Δ₁ and the sum uses backward comparison from Δ_(m+1). This avoids paying any exponential upper estimate for L_m. For a maximizing input to T^(m+1) on V_n, take its m-step image g. Since ‖T^m‖²=L_m,

    ‖Tg‖²/‖g‖² ≥ (1−O_C((ln n/n)²)) (1+const·r^m)>1

in the claimed range. Complex inputs can be split into real and imaginary parts.

## A separate linear-history obstruction

At total detail depth d suppose a fixed norm factor ρ<1 works for all sufficiently large d on T^m V_(d−m), m=⌊d/3000⌋. Start at V_N and put j₀=⌈N/2000⌉, j₁=⌊N/1000⌋. For j₀≤j<j₁ choose d=N+j. Since m≤j, every j-step image from V_N is in the indicated history space: apply the first j−m steps to reach V_(d−m). Then

    ‖T^j₁ | V_N‖² ≤ ρ^(2(j₁−j₀)) L_(j₀).

But the linked deep-detail lower bound gives ≥0.97 L_(j₁) for large N, contradicting monotonicity of L. The same applies to any schedule bounded above by ⌊d/3000⌋ eventually. This rules out a fixed uniform factor, not strict contraction with a variable factor tending to one. It also does not rule out proving the necessary decay on the single distinguished sequence via a condition other than membership in the full history space.
