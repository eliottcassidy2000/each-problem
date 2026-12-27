# The false birthday correction and the actual cubic scale

Source: [S111d](https://github.com/eliottcassidy2000/math/commit/220176ad6ea0fb170f10f14169c85549363b947a). The proposed factor 1−((s−1)/s)^s is not the correct adjustment. The source's checks through n=9 happen to agree at the first small s; for k=3 the actual ratio is (2s²+1)/(3s²)→2/3, not 1−1/e. At s=2, k=4 (n=10) the actual ratio is 1/2, not 3/4.

There is a genuine different collision scale. Set A(s,k)=[x^k]((1+x)/(1−x))^s and compare with the leading exponential coefficient (2s)^k/k!. Since log((1+x)/(1−x))=2Σ_{d≥1 odd}x^d/d, the exact normalized numerator is
R(s,k)=k! A(s,k)/(2s)^k
= Σ_{j_3,j_5,...≥0; D=Σ d j_d≤k} (k)_D ∏_{d≥3 odd} [1/(d(2s)^(d−1))]^{j_d}/j_d!.
All terms nonnegative. In particular R≥1 and
log R≤ Σ_{d≥3 odd} k^d/[d(2s)^(d−1)]
=k³/(12s²)+O(k⁵/s⁴) when k/s→0.
If k→∞, s→∞, k³/s²→λ finite, retain only d=3 for a lower bound. For each fixed j its term converges to (λ/12)^j/j!, and the above upper bound tends to exp(λ/12). Thus
R(s,k)→exp(λ/12).
If k³/s²→0, R→1 even for bounded k. In particular all of the ordinary birthday-scale k=O(√s) correction cancels in this normalized numerator; the first nontrivial positive correction occurs at k∼s^(2/3), driven by cubic rather than quadratic blocks.

If k/s→0 and μ=k³/(12s²)→∞, the same upper bound gives log R≤μ(1+o(1)). Use the single j_3=floor μ term: μ/k→0, so log[(k)_(3j)/k^(3j)]=−O(j²/k)=o(μ), and Stirling gives log(μ^j/j!)=μ−o(μ). Therefore log R~μ throughout that sparse but supercritical regime. Relative to the old expression 2s^k, the exact ratio equals (2^(k−1)/k!)R, not an asymptotically constant probability.

This is a positive coefficient phenomenon distinct from the [near-top Poisson component-defect law](https://github.com/eliottcassidy2000/each-problem/commit/b700004f85ef32b2dff61753ca9bcba920c50773), where the *number* of missing maximal components has a square-root crossover. Neither solves the deterministic signed high-degree evaluation.