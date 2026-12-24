# S6078 — second-order fluctuation of reversal-fixed paths, uniform in the owner tournament

Source: [FOLD-LIMIT](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_matching_folds_branching_20261122/FOLD-LIMIT.md) and [SIGNED-FOLD](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_matching_folds_branching_20261122/SIGNED-FOLD.md). For any fixed owner tournament D on m antipodal pairs, sign variables x_ij and terminal b_i are independent fair signs. F counts reversal-fixed Hamilton paths, not total H. The archive proves mean m!, leading Gaussian fluctuations via its alternating-linear-forest Walsh coefficients, and a uniform L2 remainder. We recover the **second fluctuation term** from the *same* Gaussian, with a quantitative first-order rate.

Write (m)_j=m(m−1)…(m−j+1), S_i=Σ_(i→j)x_ij, d_i=outdegree(i), and
Q=Σ_i(S_i²−d_i+b_i S_i), V=Var Q=Σ_i(2d_i²−d_i).
The archive gives V=Θ(m³) uniformly and Q/√V⇒Z∼N(0,1) along every sequence of owner tournaments. We show for m≥4, uniformly over D,
**F/m! = 1 − Q/(m)_2 + (Q²−V)/(2(m)_4) + R,  E R²=O(m^-3).**
In particular
((F/m!−1)(m)_2/√V, (F/m!−1+Q/(m)_2)(m)_4/V) ⇒ (−Z,(Z²−1)/2).
The second-scale limit is centered chi-square with one degree of freedom divided by two, entirely coupled to the leading Gaussian rather than a new independent error. For fully uniform random owner D, the archive has V/m³→1/2 in probability, giving m(F/m!−1+Q/(m)_2)⇒(Z²−1)/4.

## Proof by dominant disjoint turns

Expand Q as a sum of distinct squarefree monomials: an ordinary turn x_ij x_ik of weight2 or terminal turn x_ij b_i of weight1. Each term uses one owner, two signs, at most three named vertices. Its coefficient squared contributes to V, and there are O(m³) such terms. Let Q=Σ_j c_j M_j. Since signs square to one,
(Q²−V)/2 = Σ_(j<k)c_j c_k M_j M_k.
Call a product clean if the two turns have disjoint named vertices and there is at most one terminal turn. Every clean product is exactly a two-component alternating forest with at most one terminal; the source Walsh coefficient is +(m−4)! times the product of the two turn weights. Conversely every degree-four term in the source supported on two disjoint nontrivial path components arises from exactly this clean product. This matches the leading part of the second layer coefficient-for-coefficient.

There are O(m^5) pairs of turns sharing at least one name (choose at most five names), and O(m^4) pairs with two terminal turns. If their sign supports are disjoint, the resulting four-sign monomial has at most three pair decompositions (bounded coefficients), so the squared Walsh norm of their contribution is O(m^5). If distinct turns share a sign, they have the same owner; one sign cancels, leaving two signs at that owner. There are O(m³) residual monomials and at most O(m) choices of the cancelled sign for each, giving total squared norm O(m^5). Identical terms contributed only the constant V, already removed. Thus the dirty pair discrepancy after division by (m)_4 has squared norm O(m^5/(m)_4²)=O(m^-3).

Any still-unmatched actual degree-four term from the source has one connected alternating path of four edges (five vertices), or a terminal path of three edges (four vertices). There are O(m^5) such monomials, coefficient at most 4(m−4)! in magnitude, yielding the same normalized squared norm O(m^-3). All layers with at least three marked owners together have normalized squared weight O(m^-3) by the source bound (4/m)^r/r!, summed over r≥3. Parseval and the triangle inequality establish the stated R estimate. Since V=Θ(m³), (m)_4/V=Θ(m), so the normalized error tends to zero in L2 at the second scale. The joint limit follows from the archive CLT and continuous mapping. At the first scale the second term is negligible, also by the source's first remainder bound.

## Quantitative first-order CLT

The independent centered summands Q_i=S_i²−d_i+b_i S_i have E|Q_i|³=O(d_i³) by the Rademacher moment bound, sum O(m⁴), and V^(3/2)=Ω(m^(9/2)). Berry–Esseen therefore gives uniform Kolmogorov error O(m^-1/2) for Q/√V. The difference between the normalized F and −Q/√V has squared mean O(1/m), from the archive remainder. For any threshold choose a deterministic buffer δ: Chebyshev outside it costs O(1/(m δ²)), the normal mass of the buffer is O(δ), and Berry–Esseen adds O(m^-1/2). Choosing δ=m^-1/3 proves uniform Kolmogorov error O(m^-1/3) for the leading F normalization. This conservative error bound does not claim an Edgeworth expansion.

## Independent exact controls

For each m=4,...,8 and three deterministic owner patterns (transitive, near-carousel, mixed), enumerate all permutations of paired sites, identify actual backward-run endings and expand the product of their sign constraints. Total 138,672 permutation checks. Form Q and pair products independently; verify every second-degree coefficient and exact remainder Parseval sum. Across these 15 graphs m³ E R² is at most 29.34 (largest at m=4), consistent with the all-order uniform estimate; at m=8 the three values are approximately 7.168, 2.173, 4.663. This control is finite; the structural counting argument supplies the asymptotic.

Three archive roots: odd alternating-terminal mod-four Walsh response, the even binary total-cover operator q²P+qΔP, and the signed half-path 7/21 fixed-count universality. Kaczynski's near-transitive two-end real limits are independent although a shared arithmetic mark stays; here the first and second real fluctuations are *not* independent because the dominant second forest is a product of the same first turns. Weil's moment-blindness radius is a complementary warning about interpreting separate moments. No inference about arbitrary total H, actual prime adjacency or Chan–Pak.
