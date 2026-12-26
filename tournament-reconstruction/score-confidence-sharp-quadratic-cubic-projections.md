# The quadratic score confidence gain is sharp within the cubic polynomial bank

This addresses [the confidence question after the two-endpoint Bayes wall](https://github.com/eliottcassidy2000/each-problem/blob/4ed8a2c0eec5430f9b508eca8507545d49a0bcef/research/littlewood-score-rapidity-extra-confidence-logloss-20261226.md) and complements the [one outside-score second-difference law](https://github.com/eliottcassidy2000/each-problem/commit/d3a4545aadc651814c70e03c4e15e978eb6039d2). In the uniform labeled tournament, let m=n−2 and predict a named arc indicator X. Allow coefficients to depend arbitrarily on the endpoint scores, but restrict the real predictor's dependence on the outside scores to polynomial degree d. Let G_d be the improvement in unconditional squared prediction error over the best endpoint-only predictor. Then
```
 G_2 ∼ 1/m⁴,       G_3−G_2 ∼ 6/m⁶.
```
Thus within the degree-three bank the quadratic energy already has the sharp leading squared-risk increment. This does not bound arbitrary nonlinear full-score decoding or prove the sharp full log-loss law.

## Exact covariance ledger

Condition on endpoint scores a,b, set δ=a−b, and let p be the endpoint posterior. Write the centered outside scores as S_i=Y_i+W_i, with Y the independent centered scores in the m-vertex outside tournament and W_i∈{−1,0,1} its centered wins against the endpoint pair. In this conditional chart A=ΣW_i=(m+1)−a−b is fixed. Write K for the number of zero W_i. Set U=Σ S_i² and V=Σ S_i³.

Given X=1 the two endpoint win-sets have sizes a−1,b, and given X=0 they have sizes a,b−1. In either case the sets are independently uniform at their cardinalities, so the difference of conditional means of K is −2δ/m. Also E[U|W]=EΣY_i²+m−K, whereas E[V|W]=(3 E Y_1²+1)A is fixed. Therefore exactly
```
 Cov(X,U)=2p(1−p)δ/m;        Cov(X,V)=0.
```

Put Q₂=Var(ΣY_i²)=m(m−1)(m−2)/8 and Q₃=Var(ΣY_i³)=9m binom(m−1,3)/16. The quadratic sum expands in independent fair arc signs as a constant plus wedges with coefficient magnitude 1/2. The cubic sum's linear term cancels because the centered scores sum to zero, leaving the distinct 3-edge stars with coefficients of magnitude 3/4. Different supports are orthogonal at every degree. The score covariance matrix of Y is (mI−J)/4.

Expanding U and V now gives, exactly except for the indicated uniform error,
```
 Var U = Q₂ + m E(m−K) − A² + Var K,
 Var V = Q₃ + O(m³),
 Cov(U,V) = (3A/m) Q₂ + (3/2) A E K.
```
Indeed only the quadratic covariance with 3ΣW_iY_i² and the linear covariance with 3ΣW_i²Y_i survive in Cov(U,V) after conditioning on W. The former uses Cov(ΣY_i²,Y_j²)=Q₂/m; the latter is (3/2)[mΣW_i³−AΣW_i²]=(3/2)AK. In Var V the remaining wedge coefficients are bounded and the linear variance is O(m²), while the conditional mean is fixed. All claimed errors are uniform in the endpoint scores.

## Projection and the cubic constant

The conditional law is exchangeable over outside names. Symmetrizing any polynomial predictor preserves its degree and cannot worsen its squared risk. A symmetric polynomial of degree at most three is a polynomial in the power sums of degrees one to three, and the first power sum is fixed in the endpoint chart. Thus the two spaces after constants are span(U) and span(U,V).

Let ρ be the conditional correlation of U,V. The quadratic gain is Cov(X,U)²/Var U. Residualizing V on U, the extra cubic gain is exactly
```
 [Cov(X,U)²/Var U] · ρ²/(1−ρ²).
```
Uniformly in the chart, ρ²=(12+o(1))A²/m³, and hence ρ²=O(1/m). On typical endpoint scores p→1/2. Consequently the quadratic chart gain is asymptotic to 2δ²/m⁵ and the cubic increment to 24δ² A²/m⁸. These statements can equivalently use multiplicative uniform 1+o(1) on bounded-deviation central charts, with exact zero when the relevant numerator vanishes. Under the uniform model A and δ are two centered sums of bounded independent outsider contributions (plus one independent bounded term in δ). Their joint scaled limit has independent N(0,1/2) coordinates; moments converge by bounded-summand estimates. Thus Eδ²∼m/2 and Eδ²A²∼m²/4. The exact covariance bounds dominate the exponentially rare complement. Averaging gives the two stated constants.

Notably V adds information here **only by de-noising U**, not by having a direct correlation with X. A proof of the sharp full-score asymptotic would need to control the nonpolynomial posterior residual as well.

Three archive lenses: [Gaussian-square polarization](https://github.com/eliottcassidy2000/math/blob/5295677628744dc6cad9fc56fb4ca04017fe4b0a/01-canon/theorems/THM-3333-gaussian-square-farey-pythagorean-triangular-light-cone.md) distinguishes the paired form from coordinates, [boundary-moment ledger](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L47988-L48009) keeps the correct conditional moment, and [accepted active-pair correction](https://github.com/eliottcassidy2000/math/blob/c55e72f02ff3802aaad88f953610313ebe8cdf3e/agents/broadcast/MSG-2502-from-opus-2026-07-19-opus-2026-07-19-s390-accepted.md) warns that a plausible sign estimate must be checked in the actual chamber. The [marked-read atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/atlas/2026-12-12-shannon-marked-reads-and-common-witnesses.md) separates the observer from recovering the hidden state; here the span and the channel covariance are characterized exactly at low degree.
