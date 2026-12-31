# Pfaffian-square tilt: all named score Laplace transforms are dominated

2026-12-31. Extension of [the named two-score formula](https://app.slack.com/archives/C0CR5PHT4LR/p1798721475540359) and [Hamilton fluctuation under determinant tilt](https://github.com/eliottcassidy2000/each-problem/commit/550fe2921d280412a1b3c7eb6ccb1fcbc10134f3).

**Theorem.** Let n be even, S the uniform skew-sign tournament matrix, s=S1, and D=Pf(S)^2/(n-1)!!. For every real named vector t,
[
\mathbb E[D e^{t\cdot s}]\le \mathbb E[e^{t\cdot s}]=\prod_{i<j}\cosh(t_i-t_j).
]
Equality holds exactly when the graph of unequal t-coordinates has matching number at most one (for n>=4, all coordinates equal except at most one). Consequently for every real positive semidefinite matrix B,
[
\mathbb E[D e^{s^T B s}]\le \mathbb E[e^{s^T B s}].
]
No analogous lower-tail comparison is asserted.

Proof. Exponential reweighting by e^{t.s} makes the independent upper entries have means m_ij=tanh(t_i-t_j) and variances v_ij=1-m_ij^2. Expand Pf(S) in the independent centered edge variables. Orthogonality between distinct centered matchings gives exactly
[
 E_t Pf(S)^2=\sum_{U\subset[n],\ |U|\ even}Pf(m_U)^2 \sum_{M\text{ perfect matching of }U^c}\prod_{ij\in M}v_{ij}.
]
Here Pf of the empty matrix is one. Indeed the coefficient of each centered matching is, up to sign, the Pfaffian on the uncovered sites. The Schur identity gives Pf(m_U)=product_{i<j in U} m_ij: write z_i=e^{2t_i} and m_ij=(z_i-z_j)/(z_i+z_j). To prove it, multiply the Pfaffian by the product of all z_i+z_j; the resulting alternating polynomial has exactly Vandermonde degree, hence is a scalar multiple of the Vandermonde. Send z_1>>z_2>>...>>z_k; the limiting Pfaffian of the all-positive upper triangular sign matrix is 1 by its recursive expansion. The scalar is one.

For any perfect matching L of U the product of all m_ij² on U is at most the product on L, since |m_ij|<1. Thus Pf(m_U)^2 <= sum_L product_{ij in L} m_ij² (including U empty). Summing over centered matchings on the complement and regrouping as one full matching marked by the subset using means gives exactly sum_{M full} product_{ij in M}(v_ij+m_ij²)=(n-1)!!. Strictness occurs whenever two disjoint pairs have nonzero mean: take their four endpoints U; the corresponding nonzero mean matching has strictly larger weight than the product of all six squared means, and the complementary variance matching weight is positive. If no such pair exists, all mean matching weights on |U|>=4 vanish, so equality holds. The graph of unequal coordinates is complete multipartite; for n>=4 it has two disjoint edges unless at most one vertex differs from all others.

For B positive semidefinite use the Gaussian identity e^{s^T B s}=E_g exp(s^T sqrt(2B)g) for standard real g; Tonelli and the first inequality prove the claim. For B=lambda I and lambda>=0, cosh x<=exp(x²/2) yields the further explicit bound (1-2lambda n)^(-(n-1)/2) for lambda<1/(2n), since sum_{i<j}(t_i-t_j)^2=n||t||²-(sum t)^2.

This is a global Laplace-transform comparison for the whole score vector, not independence, stochastic order of scores or a small-ball bound for Hamilton counts. In particular it can bound upper energy tails, but does not itself settle deterministic Hamilton extrema, Chan-Pak or Gilbreath. The transferable mechanism is orthogonal centered matching expansion followed by a product domination that preserves the literal pair labels.

Archive parallels: [named endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [signed overlap weight](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0), [two root-system registers](https://github.com/eliottcassidy2000/math/commit/045b0b21798078fce55bd453b35ec412721545aa).