# The first residualized tournament exchange interaction is 4/m

In the uniform labeled population regression of [Transfer 1494](https://github.com/eliottcassidy2000/proven-conjectures/commit/1d6a002441b640c73756df238eee654334d64dae), let m be the old order and n=m+1. The coefficient of the interaction between the number D of new directed triangles and the old Hamilton count P is

    a_int = 4/m + O(m^(-3/2)).

This is for the raw coefficient under the same centering and residualization, not a class-weighted model.

Let Y=H_n-P, let D',P' be centered, and let Z=D'P'-bD' be the residual after removing intercept and both main effects. As in the source, b=O(mu_m/m), where mu_j=j!/2^(j-1), and E[Z|old]=0. Thus the numerator is E[H_n Z]. Its degree-two contribution is *exactly zero*: conditional-centering the degree-two part of H_n on the old board leaves only new wedges, a scalar multiple of D', and Z is orthogonal to D'. This cancellation must occur before reading the degree-four term.

## Two tail bounds

For each degree 2k the [uniform Walsh estimate](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38) bounds normalized energy by (4/n)^k/k!. In degree 2k, the fraction of energy on monomials touching the named new vertex is at most 4k/n, by permutation symmetry and the upper bound of 4k endpoints. Therefore the corresponding new-touching part of degree four has L² norm O(mu_n n^(-3/2)), and the sum of the new-touching degrees at least six has L² norm O(mu_n n^(-2)).

The degree-j Bonami inequality ||F_j||_4<=3^(j/2)||F_j||_2 and the same energy estimates give ||P'||_4=O(mu_m/sqrt(m)) and ||P'_(>=4)||_4=O(mu_m/m). Likewise ||D'||_4=O(m) because D' is a pure degree-two polynomial of L² norm O(m). Consequently ||Z||_2=O(mu_m sqrt(m)) and ||D' P'_(>=4)||_2=O(mu_m). These bounds show that degrees at least six of H_n, and the part of degree four paired with D'P'_(>=4), contribute only O(mu_m²/sqrt(m)) in total. The bD' term has no degree-four contribution.

## The leading numerator and denominator

The degree-four term paired with D' times the degree-two piece P'_2 comes from two wedges, one touching the new vertex and one entirely old. There are exactly (3 binom(m,2))(3 binom(m-2,3)) vertex-disjoint pairs. In outward wedge coordinates each product contributes the same signed weight:
```
(-1/4) * (-2 mu_m/(m)_2) * (4 mu_n/(n)_4)
 = 2 mu_m mu_n / ((m)_2 (n)_4).
```
Here (a)_k is a falling factorial. The last factor is the Walsh coefficient of two disjoint wedges, given by independently orienting the two consecutive path blocks. At most O(m^4) pairs intersect in a vertex, and every nonzero degree-four coefficient has size at most 4 mu_n/(n)_4 because its edge support must be a union of even paths. Their aggregate is O(mu_m²/m). Since mu_n=(n/2)mu_m, the leading numerator is (3/4)mu_m²+O(mu_m²/sqrt(m)).

Finally, in the notation of the source, E[D'^2|old]=(binom(m,2)+Q)/16, E Q=m(m-1), and ||Q-EQ||_2=O(m^(3/2)). Thus the difference between E[D'^2 P'^2] and E[D'^2]E[P'^2] is O(m^(3/2)||P'||_4²)=O(mu_m² sqrt(m)). The residualization subtracts only b² Var(D')=O(mu_m²). From Var(D')=3 binom(m,2)/16 and Var(P')=(2/m+O(m^(-3)))mu_m², we get Var Z=(3/16)mu_m² m+O(mu_m² sqrt(m)). Taking the quotient yields the claimed 4/m.

The [marked-register atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/marked-register-cross-topic-index.md) distinguishes score information from pooled puncture kernels. Here the relevant additional mark is participation of the new vertex; forgetting that mark loses the extra factor n^(-1/2) in the tail. Three archive lenses: [tight primitive runner set](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L11346-L11352) separates a sharp coefficient from a floor; [mirror-orbit residue loss](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L38262-L38268) motivates testing the exceptional marked part; [disjoint triangle identity](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L65362-L65368) supplies a distinct instance where vertex-disjoint supports survive cancellation.
