# Half plus one over n: closure in the regular fixed-spine ensemble

Fix the forward Hamilton spine 0→1→…→n−1 on odd n, and take a uniform regular labeled extension. The probability that the endpoint chord closes the spine is
```
1/2 + 1/n + O_epsilon(n^(-2+epsilon)).
```
This answers the constant-fraction question from [the two-chord repair](https://github.com/eliottcassidy2000/each-problem/commit/fe53f810662ab63d98349dbc58e4e51bae640d0f) asymptotically, with the first bias. It concerns the fixed-spine ensemble, not every regular tournament individually.

## Same graph, two imbalance vectors

Delete the undirected spine edges and the endpoint chord. The residual graph G=K_n minus a cycle is the same for either chord orientation. A closed chart requires imbalance zero; an open one requires b=2(e_t−e_s), where s and t are spine start and end. Let L0 be the unweighted Laplacian of G. On the zero-sum space L0=nI−L(C_n), hence L0^+=n^(-1)I+O(n^(-2)) there. The even-degree connected graph G has a strongly connected Eulerian orientation, and reversing a directed path from s to t yields a realization of b.

Apply [Isaev–Iyer–McKay](https://arxiv.org/pdf/1908.01309), Theorems 1 and 4 and Lemma 2, to the two counts. The maximum degree is n−3 and the edge expansion is at least n/2−2. Their ratio parameter R is O(n^(-1)) for bounded b in this dense regime; their exponent remainder is O_epsilon(n^(-2+epsilon)). Since nonadjacent pairs also have common neighbors for large n, the mean-zero logs u_i=log r_i satisfy max |u_i|=O(n^(-1)).

The Bradley–Terry equations read b_i=sum_j tanh((u_i−u_j)/2) over neighbors, hence b=L0 u/2+e with ||e||_infty=O(n^(-2)). Inverting on the zero-sum space gives u=2L0^+b+O(n^(-5/2)) in Euclidean norm. Their probability factor P satisfies
```
log(P(G,b)/P(G,0))
 = b·u/2 − sum_edges log cosh((u_i−u_j)/2)
 = (1/2)b^T L0^+ b + O(n^(-2)) = 4/n + O(n^(-2)).
```
The second equality follows by the quadratic log-cosh expansion (total fourth-order error O(n^(-2))) and completing the square.

## The other factors do not change at order 1/n

The tilted edge weights 2 lambda_ij lambda_ji change from 1/2 by O((u_i−u_j)^2), and the sum of squared differences is u^T L0 u=O(n^(-1)). The zero-sum inverse norm is O(n^(-1)); bounding the trace of the relative positive semidefinite weight loss shows the change in log det A is O(n^(-2)). The all-ones eigenvalue is unchanged.

In the Gaussian correction of their (4), each covariance entry for edge differences is O(n^(-1)), and its change is O(n^(-3)), by multiplicative comparison of tilted and untilted precision matrices (relative norm O(n^(-2))). Coefficients of their f4 and f6 are smooth polynomials in lambda_ij lambda_ji and change by O(n^(-2)) per edge. Wick expansion therefore bounds changes in E f4 and E f6 by O(n^(-2)) and O(n^(-3)), respectively. In Var f4, each ordered pair of edges has covariance consisting of products of four covariance entries; each product changes by O(n^(-6)), and there are O(n^4) pairs. The cubic variance is zero when untilted and O(n^(-2)) when tilted, by their Lemma 2. So the entire change in their psi is O(n^(-2)).

The count formula uses P^(-1). The log of open/closed is consequently −4/n+O_epsilon(n^(-2+epsilon)), yielding the claimed closure fraction. The proof uses the orientation-count theorem, not an assumed independence of the chords.