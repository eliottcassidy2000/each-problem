# Transfer 617 — reflected-spine Gaussian score and planted-chart information

Source [S79](https://github.com/eliottcassidy2000/math/commit/c6cd7a20784600770d69ceaf1b3b750076ce883f). A finite information fraction near .27 is not asymptotic: H takes at most n! values, so information per tournament arc tends to zero. We instead give a sharp information theorem for the specified-anti-involution ensemble of [transfer 616](https://github.com/eliottcassidy2000/each-problem/commit/7d0617bf67783dca420fb1ea3de8a1abf6d117e8).

Fix m named θ-pairs and e=0 or 1 fixed central name. Write a_ij for orientation sign from +i to +j (skew in i,j), and b_ij for sign from +i to −j (symmetric in i,j by anti-reflection). For each unordered pair these are independent fair signs, as are the central seam signs c_i (+i toward its mate for even order, or toward the central site for odd order). In odd order the unused within-pair signs do not enter F. Let U_ij=a_ij+b_ij and f=F_θ/m!, whose mean is one.

## Exact quadratic sector

Its degree-two Walsh projection is
`Z₂=−[Σ_j Σ_(i<k, i,k≠j) U_ji U_jk + Σ_j c_j Σ_(i≠j) U_ji]/[2(m)_2].`

Average the expansion of a half-spine over its uniform signed permutation of the pair labels. For an internal adjacency i→j with selected sides s_i,s_j=±1, its constraint sign is s_i times a_ij if s_i=s_j and b_ij otherwise. Disjoint selected adjacency constraints cancel by independent side flips. For a consecutive ordered triple i,j,k, the side-averaged product is (a_ij−b_ij)(a_jk+b_jk)/4=−U_ji U_jk/4. The reverse triple has the same product, and either consecutive ordered triple has probability 1/(m)_2 by contraction. For an internal adjacency i→j followed by terminal seam c_j s_j, with j last, the side average is −c_j U_ji/2 and the probability is 1/(m)_2. Remaining degree-two terms cancel. This proves the formula. It is an exact quadratic form in independent Rademacher bits, even though U_ij and U_ji are dependent.

The exact full second moment from transfer 616 gives Var(Z₂)=1/(2m), and higher Walsh-degree variance O(m^−2). One may verify the first directly: each U-product has squared Walsh mass 4, each cU mass 2, and the monomial supports are disjoint.

## Gaussian limit

√(2m)(f−1) converges to a standard normal G. Higher terms vanish in L² at this scale. Write √(2m)Z₂ as a symmetric zero-diagonal quadratic form in independent a,b,c variables. Every row has O(m) nonzero entries of size O(m^−3/2), so absolute row sum is O(m^−1/2) and row squared sum O(m^−2). There are O(m²) variables.

For a smooth bounded test function with bounded third derivative, replace the Rademachers individually by independent standard Gaussians. Conditional on all others the form is affine in the replaced variable; first and second moments agree. Taylor expansion bounds each error by a constant times the third absolute moment of its random linear coefficient, O(m^−3) by the fourth-moment expansion for independent centered Rademacher/Gaussian variables. The total error is O(1/m). For the Gaussian form diagonalize the symmetric matrix. The distribution is a sum of independent λ_i(G_i²−1), with max |λ_i|=O(m^−1/2) by the row sum, and variance 2∑λ_i²=1 (zero diagonal makes the original Rademacher and Gaussian variances equal). Lyapunov applies since ∑|λ_i|³≤max|λ_i|∑λ_i²→0. Smooth tests and the L²-small residual give the CLT.

## Sharp size bias and mutual information

Let U be the uniform θ-compatible board and Q its Fθ-size bias (board marginal of a uniformly planted compatible reflected half-spine). The standardized f−1 has second moment tending to one, so its absolute first moment converges to E|G| and its square is uniformly integrable. Consequently
`TV(Q,U) ~ 1/(2√(πm)),   KL(Q||U) ~ 1/(4m).`

For KL put u=f−1. Since E u=0, KL=E[(1+u)log(1+u)−u]. The remainder is nonnegative and ≤u² for u≥−1; its ratio to u² tends to 1/2 at zero. Uniform integrability of m u² and u→0 in probability prove the relative asymptotic.

There are K=m²+em orbit signs. A specified half-spine fixes exactly m signs, so the board conditional on that path is uniform over 2^(K−m) choices. The planted half-spine P is uniform over its 2^m m! candidates and the board marginal is Q. Thus in nats
`I(T;P)=m log 2−KL(Q||U)=m log 2−1/(4m)+o(1/m).`
This is a physical reflected-path information scale, not a constant fraction of all arcs. It is distinct from uniform self-converse class sampling and [ordinary two-spine sampling](https://github.com/eliottcassidy2000/each-problem/commit/1c4fb61caaa177d43a24cf8d8c284aac12fd25b3).

## Archive lenses

* [Doubling-chain Bonferroni](https://github.com/eliottcassidy2000/math/commit/a29b29be0a3d4e015fe84345e89b4677785c30e6) retains the common chain register before combining contributions.
* [Entropy on the tree](https://github.com/eliottcassidy2000/math/commit/2673e27ec111d2dd5fb42253ddaaa04a2c89eba2) separates an asymptotic order parameter from a one-size empirical fraction.
* [Moment detection depth](https://github.com/eliottcassidy2000/math/commit/9571e215c710284f31a63e6b9270fccf76b8da3b) requires control of omitted moments; here the full exact variance supplies that control.
No unrestricted Chan–Pak or Hamilton extremal claim.