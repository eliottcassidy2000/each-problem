# The sharp total-variation cost of short signed phase cancellation

Fix distinct positive λ_1,…,λ_k. On [-1,1], minimize the total variation of a real signed measure μ with mass 1 and Fourier moments ∫exp(i h λ_j t)dμ(t)=0 for all j. As h→0 the exact asymptotic minimum is
```
(1+O(h²)) (2k)! · 2^(2k−1) / (h^(2k) ∏_j λ_j²).
```
The infimum is over arbitrary finite signed Borel measures, not just a prescribed finite bank. The upper bound uses only symmetrized atoms at the k+1 nonnegative Chebyshev extrema cos(jπ/(2k)), 0≤j≤k. It is not a support-diameter-only obstruction: there are signed short filters, but their norm must blow up. By symmetrizing we may work with cosine moments at no extra cost.

## Uniformized moment system

Write y_j=λ_j². Let V have columns j=1,…,k and rows l=1,…,k with V_lj=y_j^l, invertible by the Vandermonde determinant. Form
```
f_l(t)=(-1)^l(2l)! h^(-2l) ∑_j (V^(-1))_jl [cos(h λ_j t)−1].
```
Then f_l(t)=t^(2l)+O(h^(2k+2−2l)) uniformly on [-1,1]. If M_l=∫f_l dμ, the constraints give M_l=−(-1)^l(2l)!h^(-2l)∑_j(V^(-1))_jl. For l=k, that sum is (-1)^(k+1)/∏y_j: evaluate ∏(y−y_j) at each y_j and use the last column identities ∑d_j y_j^l=1[l=k]. Thus h^(2k) M_k=(2k)!/∏y_j=:K, while h^(2k) M_l=O(h²) for l<k. The scaled mass is also O(h²).

## Both bounds and the constant

Write the even Chebyshev polynomial T_(2k)(t) as ∑ b_l t^(2l), b_k=2^(2k−1). Substituting f_l for t^(2l) gives a test of uniform norm ≤1+O(h²). Its integral against h^(2k)μ is b_k K+O(h²). This proves the lower bound.

For the upper bound solve the exact equations for a symmetric measure with total node masses at t_j=cos(jπ/(2k)), placing half the mass at each signed nonzero node. Solving in the uniformized basis (1,f_1,…,f_k) is possible for small h because its evaluation matrix tends to a Vandermonde matrix in t_j². The scaled masses tend with error O(h²) to the weights of K times the coefficient-of-y^k functional on polynomials ≤k, obtained by Lagrange interpolation at y=t_j². These weights are K/∏_(i≠j)(t_j²−t_i²), with sign (-1)^j. Since T_(2k)(t_j)=(-1)^j, their total variation is exactly the functional evaluated on T_(2k), namely 2^(2k−1)K. This proves the matching upper bound and explains the alternation.

## Hardy-width reading

For a physical shift support of diameter H, translate and set t=2x/H; the frequency ξ_j=uλ_j then gives h=πHu in the convention exp(2πi ξ_j x). For k distinct harmonics with fixed long-row ratios and ξ_j≍1/U, at Hardy width H≍√U this costs Θ(U^k) in total variation. At k=1 the exact minimum for 0<a=hλ_1<π is 2/(1−cos a)−1, attained by positive equal endpoint atoms and one negative center atom: the pointwise cosine range gives the lower bound. At k=2 the sharp leading constant in angles a,b is 192/(a²b²). These statements sharpen the [nonnegative one-mode obstruction](https://app.slack.com/archives/C0CR5PHT4LR/p1798506426479009) but do not bound cancellation *across* named rows, nor do they rule out shifts chosen adaptively from X or a non-smoothing proof of Hardy.

Archive comparators: [Poisson positivity on the relation lattice](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L21206-L21216) shows why losing positivity costs a genuine norm budget; [median owner/root sidecar](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L45454-L45464) encourages using a small named support rather than a dense bank; [W–F Möbius/perpendicularity mechanism](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L67998-L68008) is a separate example of a basis change revealing the actual surviving coordinate. The exact cosine moment system here specifies that coordinate.
