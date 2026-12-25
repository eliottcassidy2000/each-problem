# Fixed-order Chan–Pak unit-shore stock: quartic edge tails and quantitative distribution

2026-12-25. Extend [Lagrange's fixed-order law](https://app.slack.com/archives/C0CR5PHT4LR/p1798223826445319) for the same marked two-shore construction as [second-order height-cutoff count](https://github.com/eliottcassidy2000/each-problem/commit/5ff41f579304d7eaac7e64b565ae716629c3d3dd), using [Gauss's exact dyadic shells](https://github.com/eliottcassidy2000/each-problem/commit/02880076b1a2dd5e009fe0fa7ce9ff76a4fd86f3).

At fixed order S+2 sample uniformly from ordered nontrivial unit-shore inputs, so the split a,S−a, 2≤a≤S−2, is uniform and the two registers are uniform odd a-bit and (S−a)-bit words. Let Y_S=(uv+h(u)h(v)−1)/2^S. The limit Y=X₁X₂(1+R₁R₂) uses four independent uniforms on [1/2,1].

**All moments.** Let m_j=2(1−2^(−j−1))/(j+1), the jth moment of such a uniform. Then, for integer k≥0,
    E Y^k = m_k² Σ_(j=0)^k binom(k,j)m_j².
This is simply independence and the binomial theorem. In particular E Y=225/256 (as in the peer proof), and
    E Y²=(7/12)² [1+2(3/4)²+(7/12)²] = 17395/20736.
Hence variance = 17395/20736−(225/256)². This fixes the entire compactly supported law by its moment sequence.

**Sharp quartic boundary law.** As ε→0+,
    Pr(Y≤5/16+ε) ~ (8192/75) ε⁴,
    Pr(Y≥2−ε) ~ (1/6) ε⁴.
The map is strictly coordinate-increasing on the box, so at bottom threshold all four coordinates must approach their lower endpoints, and at top all must approach their upper endpoints. At the lower corner the gradient is (5/8,5/8,1/8,1/8); at the upper corner it is (2,2,1,1). Uniform density on the four-box is 16. Scale four coordinate distances by ε; the first-order simplex volume is 1/(4! times product of gradients). Compactness, strict derivative lower bounds and dominated convergence justify replacing the boundary by its tangent simplex. Multiplying by 16 yields the displayed constants. The two tails have sharply different coefficients even though both have exponent four.

**Uniform finite-order convergence.** Kolmogorov distance of Y_S to Y is O(1/S). Proof: conditional on a fixed a-bit shore, sample its independent free bits between the leading 1 and terminal 1. Couple the high prefix of u/2^a and the reversed low prefix determining h(u)/u to independent continuous uniform variables on [1/2,1], using disjoint stretches of floor((a−2)/2) free bits each, and fill each missing tail independently with fair bits. Their discrepancies are bounded deterministically by O(2^(−a/2)+a 2^(−a)) from the binary h formula. Use the same construction for the other shore independently. The polynomial Y on the compact box is Lipschitz; the additional 2^(−S) in Y_S is negligible. Conditional on the split, a coupling thus has deterministic discrepancy ε_a=O(2^(−a/2)+2^(−(S−a)/2)+a2^(−a)+(S−a)2^(−(S−a))). The continuous limit has bounded density: condition on the other variables and transform X₁, whose derivative is X₂(1+R₁R₂)≥5/8, so density≤16/5. The conditional CDF difference is O(ε_a). The average of ε_a over the S−3 equal-weight splits is O(1/S), because the exponential sequences are summable. This also proves O(1/S) convergence for every fixed moment and yields relative quartic tail asymptotics when ε→0 with S ε⁴→∞.

These are input-weighted marked counts, not statements about density of distinct Hamilton heights, uniqueness of classes, or Collatz convergence. The quartic tail may be used to quantify that a fixed-order window chosen very near either extremum is intrinsically small even with complete marked U coverage.

Three historical lenses: [signed polygonal drift](https://github.com/eliottcassidy2000/math/blob/97f7fb63b999a5cd5005699ff9879ece7eede39f/01-canon/theorems/THM-742-exact-fiber-second-order-drift-sharpening.md) distinguishes named boundary rates; [radius versus all pair distances](https://github.com/eliottcassidy2000/math/commit/63f7b9f03cc32885d49cfff0aed862e87d9ce611) motivates the extreme envelope rather than the average; [finite value gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151) separates fixed-order tails from absolute coverage.
