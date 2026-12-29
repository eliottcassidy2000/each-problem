# S308: self-converse and non-self-converse triangle fluctuation laws

Source: [March 24 S308](https://github.com/eliottcassidy2000/math/commit/37f0caf9fef85d55946c1e3346f972c35ba44c14). The archive observes angular separation of empirical SC/NS strands in a residual plot. A different exact distinction emerges in the natural triangle statistic: the self-converse variance asymptotically doubles, while the normalized means coincide. The leading distributions overlap rather than forming two disjoint strands.

Write n=2m+ε, ε∈{0,1}, and let c₃ denote the directed triangle count. Under the uniform labeled tournament law let μ_n=binom(n,3)/4 and σ_n²=n(n−1)(n−2)/32. Then under the uniform ordinary class law conditioned on non-self-converse (NS), (c₃−μ_n)/σ_n converges in law to N(0,1). Under the uniform self-converse (SC) class law it instead converges to N(0,2). The mean difference is asymptotic to the specified anti-involution model mean shift εm/4, which is o(σ_n). More precisely the exact anti-involution model formulas below transfer to uniform SC classes with exponentially small absolute errors in these polynomially bounded moments.

## Exact anti-involution mean and variance

Fix a vertex involution interchanging m named pairs and fixing one vertex if ε=1. Choose uniformly a tournament sent to its converse by that involution; one free sign per pair orbit. Choose one representative of each pair. Let s_i, i=1,…,m, be its signed row score (out minus in degree). The mate score is −s_i, and the fixed point has score zero. Each representative row has n−1 independent Rademacher signs, so E s_i²=n−1 and Var(s_i²)=2(n−1)(n−2).

For distinct representative pairs i,j, their four cross contacts contain two independent signs x,y. Contributions to the two representative scores are x+y and −x+y after compatible sign choices. The remaining parts A,B of their scores depend on disjoint sign orbits, independent of x,y and one another. Hence Cov(s_i,s_j)=0 and, conditioning on x,y,

Cov(s_i²,s_j²)=Cov((x+y)²,(−x+y)²)=Cov(2+2xy,2−2xy)=−4.

The total squared score of all vertices is 2Σ_i s_i². From c₃=n(n²−1)/24−(total score square)/8 we obtain exactly

E_inv c₃ = μ_n + ε m/4,

Var_inv c₃ = [m(n−1)(n−2)−4 binom(m,2)]/8.

The second formula follows by multiplying Var(Σ_i s_i²) by 1/16. In particular Var_inv c₃ / σ_n² →2. In the odd model the extra mean also follows directly from the m triples consisting of a matched pair and the fixed point: each is cyclic with probability 1/2 instead of 1/4.

## From a fixed anti-involution to uniform SC classes

Every SC class has |Aut(T)| anti-isomorphisms (a torsor under Aut), and therefore at most that many anti-involutions. In the uniform fixed-anti-involution model, the class weights are proportional to w_C = # anti-involutions / |Aut(T)| ∈[0,1]. To see this, simultaneously randomize the named involution over its n!/(2^m m!) conjugates; each has the same enumeration count and gives the same class distribution. Counting labeled tournament-involution pairs then gives w_C after dividing by n!.

The sum of weights w_C is precisely the leading anti-involution term L=2^(m²+εm)/(2^m m!) of the [self-converse Burnside count](https://github.com/eliottcassidy2000/proven-conjectures/commit/184c494eb40f7fbf8d4bee5e6fa5ddf9796d21f7). The total number S of SC classes satisfies S/L=1+O(m³ 2^−4m). Because w_C≤1, the total variation distance of the normalized w_C law from uniform SC classes is at most (S−L)/S (express the latter law as the mixture of normalized w_C and normalized 1−w_C). This exponential bound transfers the polynomially bounded mean/variance formulas and all weak limits. No assumption that each SC class has a unique anti-involution is needed.

## Quadratic form CLT (both models)

In the anti-involution model let ξ be the vector of the independent Rademacher orbit signs and s=Lξ the m representative scores. The score covariances above imply LLᵀ=(n−1)I_m. Every column of L appears in at most two representative scores, with entries ±1, so column norms squared are at most 2. Define B=LᵀL, D=diag(B), A=B−D. The centered sum of squared representative scores is ξᵀAξ, because ξ_j²=1. The symmetric A has zero diagonal, operator norm O(n), and Frobenius norm squared of order n³, since Var(ξᵀAξ)=2||A||_F², given exactly by the prior variance calculation. Moreover each row squared norm is O(n): (B²)_{jj}=(n−1)B_{jj}≤2(n−1). There are O(n²) independent signs.

Compare with gᵀAg for independent standard Gaussians g, after normalization by v=sqrt(2)||A||_F=Θ(n^{3/2}). For any fixed characteristic-function argument t, replace one coordinate ξ_j by a Gaussian, holding the others fixed. Because the diagonal is zero the form is affine in that coordinate; the first two Taylor terms cancel under matching means and variances. The conditional slope is 2Σ_{k≠j} A_{jk}Z_k/v, with all Z_k independent, centered, variance one, and fourth moments at most three. Its third absolute moment is O((Σ_k A_{jk}²)^{3/2}/v³)=O(n^−3). Thus the total replacement error is O_t(n^−1). In the Gaussian model diagonalize A; gᵀAg/v is the sum of independent λ_i(g_i²−1)/v, with variance one and maximal |λ_i|/v=O(n^−1/2). The ordinary Lyapunov criterion gives convergence to a standard normal. Hence the normalized orbit-sign quadratic also converges to a standard normal.

For the uniform labeled tournament model use all independent arc signs and all n scores instead. Here L is the signed incidence matrix of the complete graph, LLᵀ=nI−J, columns have norm²=2, and B²=nB. The same zero-diagonal quadratic argument yields the Gaussian limit with triangle variance σ_n². Equal-class sampling differs by o(1) in total variation by the [ordinary Burnside estimate](https://github.com/eliottcassidy2000/each-problem/commit/29ffa025209dda27fb6e525d635542ab586dbb7f). Removing the SC classes changes it further by a vanishing fraction [S289]. Hence the NS weak limit is N(0,1). In the SC case the exact mean displacement εm/4 divided by σ_n tends to zero, and variance ratio tends to two; using the same normalization gives N(0,2). Both normal laws assign positive mass to the same intervals.

## Scope

This is one rigorous coordinate distinguishing the fluctuation ensembles, not a theorem interpreting all residual twist angles. The previously proved [class-law Hamilton/triangle correlation](https://github.com/eliottcassidy2000/each-problem/commit/c9573085309cbcdc1457722bf1c7ff00802d2411) concerns unconditioned ordinary/merged classes, in which SC classes have tiny mass. Conditioning on SC changes the ensemble; these formulas quantify that distinction rather than treating SC as an equally populated cover sheet. The [positive memory defect](https://github.com/eliottcassidy2000/each-problem/commit/55087c263eae7d34ce5b6ef687d522a51c549f76) and [summary collision bound](https://github.com/eliottcassidy2000/each-problem/commit/c0acc145654d9624c92bc448b81b453499d67123) remain separate structural statements.

Independent proof review confirmed the exact moments, Burnside class-law transfer and Gaussian replacement argument.