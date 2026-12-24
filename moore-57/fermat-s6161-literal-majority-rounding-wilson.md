# S6161 — A subcritical roundable Wilson chart has a unique literal majority rounding

**Proved**, in the stochastic Wilson model. No degree-57 existence claim.

Source: [November 26 Local Hopf and roundable Wilson](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/local_hopf_roundable_wilson_20261126/README.md). Archive roots: [componentwise harmonic repair quotient](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-3990-componentwise-harmonic-obstruction-and-repair-quotient.md), [primitive Hopf–Lie lift](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/primitive_hopf_lie_bijection_20261020/PRIMITIVE_HOPF_LIE_BIJECTION.md), and the source's October marked-port Hopf/Sierpinski incidence. These distinguish local repair, named transport, and a nonmultiplicative coarse observer.

## The rigidity upgrade

For k≥5 branches, d=k−1 sheets, let P be any admissible stochastic Wilson chart, and W its variance-corrected action from the source. If W(P)<4, then the entry >1/2 in each row of each link exists, is unique, and forms a permutation Q. This *literal majority chart* has E(Q)=0. No successive optimization, branching search, or tie breaking is needed. The fixed supports are preserved.

Proof. Independently draw link permutations by any Birkhoff decompositions with means P_e. Let X be the tuple, E(X)=sum of squared route-sum residuals. The source proves E[E(X)]=W(P) and D=sum_e(d−||P_e||²)≤W/(k−1). Choose Q_e maximizing <P_e,Q_e>. As P_e is the mean of permutations, its maximum is at least ||P_e||². Let q_e=P(X_e≠Q_e). Distinct permutations differ on ≥2 rows, hence
[
 2q_e\le E[d-\langle X_e,Q_e\rangle]=d-\langle P_e,Q_e\rangle\le\delta(P_e).
]
Consequently q=sum q_e ≤D/2<2/(k−1)≤1/2. Every entry selected by Q_e has probability at least 1−q_e>1/2. Thus Q is unique and can actually be found by reading the rows.

Probability of X=Q is ≥1−q. Since W<4, E(Q)<4/(1−q)≤8, so if Q is bad its action is 4 or 6 (the integral action is 6T+4S as in the source).

For a tuple Y differing from Q on exactly one link with m≥2 moved rows, the *difference of concatenated route-sum vectors* has squared norm 2m(2k−3). Indeed exactly one route changes in each of 1+2(k−2) branch pairs; each change is multiplied by unchanged permutations and has squared Frobenius norm 2m. This is true about differences around any integral tuple, not only a zero. Triangle inequality gives
[
 E(Y)\ge(2\sqrt{2k-3}-\sqrt{E(Q)})^2\ge(2\sqrt7-\sqrt6)^2>8.
]
Let P1 be probability of one changed link, P2 probability of two or more. Independence gives P1≥q(1−q) and P2≤q²/2 by summing pair probabilities. If Q is bad,
[
 W\ge4(1-P1-P2)+8P1+0P2=4+4(P1-P2)\ge4.
]
In the last inequality q<1/2. Contradiction. Therefore Q is an actual zero.

For k=57 this is a no-search certificate: W<4 implies total non-majority probability q<1/28, and all majority links form a Moore chart satisfying the specified support constraints. If a valid Q is given, each one-link perturbation costs exactly 2m(2k−3). The proof also gives W≥2(2k−3) sum_e (d−<P_e,Q_e>)∏_{f≠e}(1−q_f), by retaining just one-deviation outcomes. This is stronger close to zero than the direct variance price (k−1)D.

Comparison with [Hadamard's signed terrace cycle code](https://github.com/eliottcassidy2000/each-problem/commit/9e347ed774d340f34f0fa80a872e59ba2deda14f): forest-contracted girth prices named erased edges, while the Moore chart has a local action tariff for a named whole-link error. The exact link-difference norm, not merely a scalar aggregate, is what makes deterministic recovery possible. The result is not an existence theorem and does not claim that generic local descent finds W<4.
