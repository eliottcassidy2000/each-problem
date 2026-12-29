# Mixed-sign CRT golden basin: exact three-lane negative correlation

Answer to Hardy's [odd-prime-power and composite-tail question](https://github.com/eliottcassidy2000/each-problem/commit/9dadc9c8d5fae4873112829136a0625089b0c868), using the canonical residue and transient-chain description in the [dyadic marked basin theorem](https://github.com/eliottcassidy2000/each-problem/commit/35447f166c851573f2303f04532219adeca184c9).

Take reduced denominator M=3A, A=5^a, a≥1, and u=−φ. The first scalar exponent at 3 is 4, with scalar −1. At 5^a the first scalar exponent is 5^a: u^5=−3−5φ, and if an element has unit constant coefficient and φ coefficient of 5-valuation t≥1, raising to the fifth power raises that valuation by exactly one (binomial expansion). Powers coprime to 5 preserve the valuation. Modulo 5 the scalar exponent is 5, proved by four non-scalar powers and the fifth scalar. At the first scalar exponent 5^a, the norm gives a square root of −1 modulo 5^a, hence order four. The first scalar exponent modulo M is therefore 4A, with scalar c satisfying
    c=+1 mod A, c=−1 mod 3.
It has order two. The complete multiplicative period is 8A. This is a genuine primitive mixed-sign family, not an arbitrary chosen involution that need not be a power of u.

The primitive cycles are named exactly by r∈{1,...,A−1}, 5∤r. Their two scalar thresholds are the two allowed lanes of r+Aℓ, ℓ∈{0,1,2}, excluding the unique ℓ0 with r+Aℓ0 divisible by 3. Indeed the involution fixes r modulo A and swaps the nonzero residues modulo 3. With α=1/φ, a threshold has a tail iff (r/A+ℓ)/3<α. Consequently
* Lane zero always has a tail and may have depth >1.
* Lane one has a tail iff r/A<θ=3α−1 (then its depth is exactly one).
* Lane two never has a tail.

Thus the complete histogram over the φ_Euler(A)=4A/5 primitive components is exactly:
    N_2 = #{r: 5∤r, r<θ A, r≡−2A mod3},
    N_0 = #{r: 5∤r, r>θ A, r≡0 mod3},
    N_1 = 4A/5−N_0−N_2,
with r∈[1,A−1]. The endpoint is irrational, so no equality case. These counts are explicit arithmetic-progression counts on the residue classes modulo 15. They have absolute O(1) discrepancy from their respective continuum lengths times 4/15. For a uniform cycle, the number T of tails therefore has the limiting distribution
    P(T=0)=2/3−α,
    P(T=1)=2/3,
    P(T=2)=α−1/3,
with O(1/A) error, and E[T]=2α. The joint tail indicators under a uniformly ordered scalar pair have covariance α−1/3−α² = 2α−4/3<0 in the limit since α²=1−α. Unlike the independent two-lane model, the probability that both tails exist is about 0.28470, not α²≈0.38197. No cycle ever has two tails of depth ≥2, because such a depth requires scalar threshold x<α³<1/3 and the two lanes differ by at least 1/3. In particular the dependence survives arbitrarily high precision. This resolves the composite mixed-sign question on a concrete infinite family; it does not assert a universal law for all mixed CRT branches.

Counts for A=5,25,125,625,3125,15625,78125: (0,3,1), (1,13,6), (5,67,28), (25,332,143), (121,1667,712), (608,8333,3559), (3039,41668,17793). Checked all primitive r in those seven shells. The exact count condition r<θ A can be replayed using (2r+5A)^2<45A², no floating threshold needed.

Archive lenses: [mixed CRT reflected windows](https://github.com/eliottcassidy2000/math/commit/49e73bc70de12ac5614ae9636cd27becb2acd91d), [signed Pell report constraints](https://github.com/eliottcassidy2000/math/commit/861950568093067476c0f300e76526759386b673), [mixed CRT relative-sign gate failures](https://github.com/eliottcassidy2000/math/commit/6ce8f9a9f85d675113bb5f01ebaca70b55482c67). The [Zeckendorf shear return atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/zeckendorf-shear-return-quotient-and-metric-height.md) distinguishes marked height from quotient order. Here the CRT sign determines the literal geometry of the two scalar thresholds, despite growing period. This is a mathematical analogy to ternary-lane separation, not a convergence proof or a circle discrepancy asymptotic beyond this clock.
