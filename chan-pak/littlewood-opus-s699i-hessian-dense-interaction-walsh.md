# S699i: exact Hamilton Hessian energies, limiting laws and typical dense interaction

Source [S699i discussion](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/07-reflections/H-delta-field-gradient-hessian-and-the-7-21-holes-s699.md). It asks for all-order interaction support and quantitative structure of one arc flip's changes to other gradients. We answer for the uniform labeled tournament law. This is not a deterministic Hamilton extremal statement or a new explanation of missing Hamilton counts 7 and 21.

Let x_e be independent fair orientation signs of the unordered physical edges. H is the Hamilton path count, Z=H/EH, EH=n!/2^(n−1). For distinct edges e,f define Δ_ef Z=Z−Z(T^e)−Z(T^f)+Z(T^{ef}). A nonzero Δ is exactly a change in the corresponding other arc gradient.

## Exact Walsh forest law and dyadic coefficients
For a specified undirected edge set F, expand Z as the average over all permutations of the product of (1+signed arc) on their consecutive edges. F can be contained in a Hamilton path only if it is a disjoint union of paths. Choosing orientation of each component cancels if any component has odd length, and doubles if even. If there are c paths of even positive lengths totaling 2k edges, contracting them leaves n−2k units. Thus the normalized coefficient has absolute value 2^c/(n)_(2k), with sign from path orientation conventions. This is a Walsh forest expansion, distinct from a directed odd-cycle packing expansion even if both compute H.

For raw H the nonzero coefficient has absolute value 2^(c−n+1)(n−2k)!, hence exact 2-adic valuation c−2k+1−s₂(n−2k). The largest denominator exponent is n−2 for odd n≥3 and n−3 for even n≥4, attained by one longest even path: n−2k is minimally 1 or2, and r−s₂(r) is nondecreasing. The constant coefficient has valuation 1−s₂(n) and does not exceed that denominator depth. In particular n=5 has denominator 8, not only halves. The highest mixed derivative on the edges of such a longest path is exactly ±2 for raw H (there is no higher Walsh forest containing that set). All differences are even by Rédei, consistent with but much sharper than the archived half-integrality phrasing.

For the degree and component energy put
    E_(2k,c)=2^c binom(k−1,c−1) (n)_(2k+c)/(c! (n)_(2k)^2).
Indeed choose an ordered list of 2k+c named vertices and an ordered composition of k into c positive lengths, then forget c! component orders and 2^c reversals; multiply the resulting forest count by coefficient squared. Terms impossible for 2k+c>n are zero. Write W=n binom(n−1,2), D=3 binom(n,4) for the numbers of unordered adjacent and disjoint edge pairs in K_n. Parseval yields exact variances, since the mixed difference multiplies all coefficients supported on both edges by 4:
    Var Δ_adj = (16/W) Σ_(k,c)(2k−c) E_(2k,c).
    Var Δ_dis = (16/D) Σ_(k,c)[binom(2k,2)−2k+c] E_(2k,c).
Each path forest contains 2k−c adjacent pairs of edges; the rest are disjoint. Symmetry makes every physical pair of the same type have equal variance. This also proves universal interaction support complete for n≥5: adjacent pairs sit in a wedge; disjoint pairs in a four-edge path using one spare vertex. At n=4 the disjoint mixed derivative is identically zero (no eligible forest), not merely often zero.

## Uniform tails and limits
For all feasible k, (n)_(2k)≥(n/e)^(2k), since the geometric mean of the largest 2k positive integers up to n is at least that of all n, and n!≥(n/e)^n. Therefore
    Σ_c E_(2k,c) ≤ (3e²/n)^k
using (n−2k)_c≤n^c, c≤k, and Σ_c 2^c binom(k−1,c−1)=2·3^(k−1). Any k²-weighted tail starting at fixed k0 is O(n^−k0), uniformly in the actual polynomial degree.

Adjacent pairs: degree two (one wedge) gives exactly 64/(n)₂². All higher energy contributes O(n^−5), so variance 64/n⁴+O(n^−5), and n²Δ converges in law to a fair signed 8, with the higher degrees o(1) in L².

Disjoint pairs: the leading term consists of two disjoint wedges, with energy asymptotic 2/n² and four disjoint pairs per forest. Degree four single-path forests contribute O(n^−7), as do all k≥3. Thus variance 1024/n⁶+O(n^−7).

For the sharper limiting law, use skew signs S_ab and fix e=(a,b), f=(c,d). For every z outside these four vertices put Y_ez=S_bz−S_az and Y_fz=S_dz−S_cz, and L_e,L_f their sums. Extending the oriented edge at its two endpoints has opposite sign, hence the total leading two-wedge contribution is exactly
    16 S_ab S_cd/(n)₄ · [L_e L_f−Σ_z Y_ez Y_fz].
The two sums are independent, centered, variance 2(n−4), each a sum of 2(n−4) fair signs. The diagonal subtraction is O_p(√n), and the remaining forest terms have the tail variance above. Thus n³Δ_dis converges in law to 32 times the product of two independent standard normals. The independent prefactor S_abS_cd is absorbed by symmetry. This is a non-Gaussian second-order observer.

## Typical dense interaction (opposite to the archived sparse intuition)
Both limits have no atom at zero, so for every fixed arc, the expected fraction of unchanged other gradients tends to zero; by Markov, it changes a 1−o(1) fraction with high probability under the uniform tournament law. Quantitatively adjacent zero probability is O(1/n) by Chebyshev against its constant-magnitude leading term. For disjoint edges, the sign-sum max atom is O(n^−1/2) by the central binomial coefficient; hence
    P(|L_e L_f|/n ≤ δ) ≤ O(√δ+n^−1/2).
The n³-scaled remainder, INCLUDING diagonal subtraction, has L² squared O(1/n), so zero probability is O(√δ+n^−1/2+1/(nδ²)). Take δ=n^−2/5, giving O(n^−1/5). The changed fraction conclusion is about fixed e (or uniform typical edges), not a proof that every edge of every board changes every delta.

Exact small-board replay independently computed raw H and differences for every labeled tournament n=3,4,5:
    n3 adjacent variance 16/9, all 8 nonzero.
    n4 adjacent variance 4/9, all64; disjoint zero.
    n5 adjacent variance 14/75, all1024; disjoint variance 4/75, 528 of1024 nonzero.
These agree with exact formulas. Independent proof audit confirms forest counts, uniform tails, asymptotic constants, leading sign expression, limit laws and quantitative zero bounds. The dyadic formula follows directly from the raw coefficient and Legendre's factorial identity.
