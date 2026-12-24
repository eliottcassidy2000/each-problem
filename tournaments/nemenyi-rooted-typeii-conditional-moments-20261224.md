# Rooted Type-II discrepancy: exact conditional Walsh ledger

Archive index 2, [kind-pasteur S3](https://github.com/eliottcassidy2000/math/commit/4b62fc72f435f9e4e38183cd54c60920932bb363) and its test_n7_ABD.py. The archived 1050 cases found A−D mean near zero but large variance. Here derive the precise conditional discrepancy given the deletion board, explaining what is genuinely statistical.

Fix a tournament B on m=n−1 vertices, add root v, and let x_a=+1 if v→a, −1 otherwise. Let W(a,b) count ordered disjoint directed path pairs (P,Q) covering B, P ending at a and Q starting at b, both nonempty. For each arc a→b of B put c_ab=W(a,b)−W(b,a). A is the Type-II count of the archive. N is the number of Hamilton paths of B+v whose deletion of v does not give a valid Hamilton path of B. Then
```
A=Σ_(a→b) W(a,b) (1+x_a)(1−x_b)/4,
N=Σ_(a→b) W(b,a) (1+x_a)(1−x_b)/4.
```
Indeed for A the base concatenation uses a→b and the inserted v would point the wrong way along both incidences; for N the ordered pair instead ends at b, starts at a, and b→v→a gives a real Hamilton path, but the collapsed edge b→a is missing. For a base path let x_1,...,x_m be its word. The number of valid v-insertion positions equals #01+x_1^+ +1−x_m^+ =1+#10, since #01−#10=x_m^+−x_1^+. Consequently H(B+v)−H(B)=A+N exactly. Define D'=(H(B+v)−H(B))/2; by the odd-cycle formula this is the archived D (a direct determinant proof is included in the companion S5 transfer). Even without invoking the latter, the insertion identity proves the following formula for D'.

Let c(x) be the sum of outgoing c_ab minus incoming c_ba. Then
```
A−D' = (Σc_ab + Σ_a c(a)x_a − Σ_(a→b)c_ab x_ax_b)/8.
```
Under fair independent root signs, conditional on B, its mean is Σc_ab/8 and variance is (Σ_a c(a)^2+Σ_ab c_ab²)/64. This is exact orthogonality of degree one and two Walsh monomials; conditional cancellation is not automatic. The coefficient sum is 2(m−1)H(B)−P_2(B), with P_2 the number of ordered spanning two-path covers. Unconditional mean is zero: for random B each of the (m−1)m! ordered path splits occurs with probability 2^(−(m−2)), while E H(B)=m!/2^(m−1). This explains the archived near-zero sample mean without asserting pointwise equality. Conditional expectation depends on the literal two-path cover defect. Variance vanishes iff every c_ab=0.

The formulas work for all m≥2. They avoid the historical cycle-subgraph indexing ambiguity entirely. No general per-path Claim A assertion.

Three archive lenses: [two-index equality gap](https://github.com/eliottcassidy2000/math/commit/f0277379d0ae6345454c6476e5eb35710e28ee01), [mixed Walsh mass](https://github.com/eliottcassidy2000/math/commit/53a2ae41afdbd705d6232117ec14f28be9f3e179), [named support-six coimage](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L54346-L54355). The [peer's one-port conditional cubic law](https://github.com/eliottcassidy2000/each-problem/commit/7781439bb92d706fafda21cf3924b3d1a1114649) keeps a related endpoint matrix for swap unmatched paths; this result is for arbitrary root insertions, with a named quadratic error.