# Arbitrary fixed blocks of signed Syracuse energy transfers still amplify

This strengthens the [two-step primitive phase-moment obstruction](https://github.com/eliottcassidy2000/each-problem/commit/1387d0cc9c322f59ab8ba2ecc671a2ac8e1cdd3d). The entire statement concerns operator norms on arbitrary incoming functions, not the actual Syracuse Fourier sequence.

Keep normalized unit-counting spaces, shift P_s f(u)=f(2u), phase-lift H_s f(u)=e(−u/3^s)f(u mod3^(s−1)). The physical energy operator is A_s=√3 a(P_s−aI)^−1H_s with a=z/2. In particular

    A_s=√3 Σ_(k≥1) a^k P_s^(−k)H_s.

The expansion converges in operator norm, since each phase-lift is isometric and shift unitary. Set z=1. As in the two-step result, choose a unit eigenmode f_n of J_(n−1)=M_(n−1)P_(n−1)² with eigenvalue λ_n→1 and set w_n=A_n f_n. The first energy gain is ||w_n||²=15/|4λ_n−1|²→5/3. Moreover w_n lies in the span of two multiplicative characters on U_n whose ratio is parity modulo3.

**Multi-step orthogonality lemma.** Fix m≥1 additional transfers and a cutoff L≥1 for each exponent. A word k=(k₁,...,k_m) of outermost-to-innermost exponents gives the phase coefficient

    C_k=Σ_(j=1)^m 3^(j−1)2^(−K_j),   K_j=k₁+...+k_j,

read modulo3^(n+m), and a lifted original multiplicative character evaluated at u2^(−K_m). Thus its output is a scalar phase times that same lifted character at u, times e(−u C_k /3^(n+m)). Each word has scalar magnitude 3^(m/2)2^(−K_m). This follows by expanding the series and successively reducing the unit argument; all powers of 2 are units modulo the conductor.

At fixed length m, the rational dyadic phase coefficients C_k are injective in the exponent word. The lowest-terms denominator 2^(K_m) recovers K_m because the last summand of 2^(K_m)C_k is odd and all earlier summands are even. If m≥2, subtract 3^(m−1) from this numerator. The result has valuation v₂=k_m, since its second-last summand is odd times 2^(k_m) and all earlier terms have strictly larger valuation. Remove the last term and recurse; at m=1 the exponent is already determined by K_m.

For distinct words the nonzero difference C_k−C_l has finite 3-adic valuation. For sufficiently large n (given finite m,L), its additive conductor 3^(n+m−v₃(C_k−C_l)) is at least 9, so summing its additive phase against the trivial or parity character modulo3 on U_(n+m) gives zero. In the same word, different original characters are orthogonal by their parity ratio. Therefore the individual word outputs are pairwise orthogonal and the truncated m-step norm satisfies the **exact** equation

    ||A_(n+m),L ... A_(n+1),L w_n||²
      = (3 Σ_(k=1)^L 4^(−k))^m ||w_n||²
      = (1−4^(−L))^m ||w_n||².

Here each truncation retains only k≤L. The same equation holds for any input in that two-character span, not just the chosen w_n.

The error in operator norm between the full m-step product and truncated product is at most m3^(m/2)2^(−L): telescope the products, using ||A_s||, ||A_s,L||≤√3 and ||A_s−A_s,L||≤√3·2^(−L). For fixed m take n→∞, then L→∞ to prove

    ||A_(n+m)...A_(n+1)w_n|| / ||w_n|| →1.

Hence every fixed block length m+1 of physical energy transfers has squared operator norm liminf at least5/3, not ≤1.

## Uniform growing blocks

In fact let 1≤m≤floor(√n), n≥3, and choose L=floor(n/m). For distinct words with all k_i≤L, take the common denominator 2^max(K_m,K'_m)≤2^(mL). Since 0<C_k<(3/2)^m, the absolute nonzero integer numerator of their difference is <2^(mL)(3/2)^m. Its 3-adic valuation is therefore

    <mL log₃2 + m log₃(3/2) ≤ n log₃2 + m log₃(3/2) < n+m−1.

The last inequality holds for n≥3,m≥1, since the difference is (n log₃(3/2)+m log₃2−1)>0. Thus the exact finite-word orthogonality holds at these cutoffs simultaneously. As L≥√n−1, the truncated energy factor tends to1 uniformly and the error satisfies

    m3^(m/2)2^(−L) ≤ 2√n(√3/2)^√n →0.

Consequently the multi-step energy amplification lower bound5/3−o(1) holds uniformly over all block lengths from 1 to 1+floor√n, with the same first chosen eigenmode at given n. No uniform contractivity over a sub-square-root (or square-root) block length can follow on the arbitrary incoming-function spaces.

The result exploits the **signed** operator, not merely its absolute transport inequality. It does not show growth of the actual Fourier rows starting from G_0=1, nor exclude contractions on a specially prepared subspace or on much longer adaptive blocks. The obstacle is that finite distinct dyadic exponent words furnish physically distinct additive phases; in the selected two-mode bank they preserve energy to leading order instead of dissipating it.
