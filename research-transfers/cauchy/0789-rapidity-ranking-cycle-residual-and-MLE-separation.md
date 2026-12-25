# Transfer 789 — Rapidity comparison projection and Bradley–Terry are distinct estimators

Source opus:2026-03-16:S90ce: https://github.com/eliottcassidy2000/math/commit/60f1eea0fc572d492f3a346f32b06ed7a38efc78. The archive's comparison tool maps a win frequency p to coupling 2p-1 and rapidity half the log odds. This is mathematically useful, but the claim that formal group aggregation is the Bradley–Terry maximum-likelihood estimator is not correct. The archived score variance normalization also confuses variance of transitive scores ((n²-1)/12) with the larger general bounded-variable estimate ((n-1)²/4). Floating-point logarithmic representations are not exact lossless integer representations without a precision certificate.

## Complete comparison graph: exact orthogonal residual
Let l_ij=log(p_ij/(1-p_ij))=-l_ji be any finite antisymmetric table (p_ji=1-p_ij). Write s_i=sum_j l_ij. Among consistent log-odds tables x_i-x_j with sum_i x_i=0, the unique minimizer of sum_{i<j}(l_ij-x_i+x_j)² is x_i=s_i/n. Put r_ij=l_ij-(s_i-s_j)/n. Then
    sum_{i<j<k}(l_ij+l_jk+l_ki)² = n sum_{i<j} r_ij²
    = n sum_{i<j} l_ij² - sum_i s_i².
Proof: gradient of the quadratic gives nx_i=s_i. The residual has zero row sums; it is orthogonal to every potential difference, since the inner product with x_i-x_j is sum_i x_i sum_j r_ij. Thus its norm squared is ||l||²-||s||²/n. Direct expansion of the triangle sum gives n||l||²-||s||² (each edge square occurs n-2 times and the cross terms are the negative row-square cross terms). Equivalently substitute the row-zero residual.

The formal group composition on couplings corresponds exactly to addition of l, so it commutes with this linear projection. All inconsistency is in the triangle residual. If every judge's table itself is consistent, their sum remains consistent; otherwise arbitrary cancellation of curls can occur. Multiplying calibrated independent likelihood ratios under appropriate conditional-independence assumptions is a different probabilistic operation from estimating Bradley–Terry parameters. The triangle identity quantifies the missing data without imposing such assumptions.

## Exact ranking separation
Suppose every pair is compared N times, both directions have positive counts. In the Bradley–Terry model probabilities are sigma(theta_i-theta_j), sigma(t)=1/(1+exp(-t)). On the hyperplane sum theta=0 the log likelihood is strictly concave and coercive, giving a unique maximizer. Its stationarity equations are observed wins_i=N sum_(j≠i) sigma(theta_i-theta_j). This expected-win expression preserves and reflects the order of theta, because each common-opponent summand is strictly increasing and the mutual term is also larger for the larger theta. Hence in the equal-trial complete graph the MLE ranking is exactly the observed win (Borda) ranking, irrespective of the fitted numerical differences.

However the rapidity least-squares ranking is the order of s_i, and can disagree. Use three items A,B,C with p_AB=3/5, p_AC=81/100, p_BC=99/100, each measured in 100 trials. Observed wins: A=141,B=139,C=20. Thus Bradley–Terry puts A above B. The difference of log-odds row sums is
    s_A-s_B = log[(3/2)^2 (81/19)/99] = log(729/7524) < 0.
The orthogonal log-odds projection ranks B above A. This is an exact rational inequality, not a numerical fitting artifact. One cannot infer that an aggregator is better solely from its bounded or saturated output.

## Replay and connections
For orders 3..8 and 80 deterministic antisymmetric integer tables per order, verify the triangle identity in integers after multiplying by n; 480 panels agree. The ranking counterexample is analytic and needs no floating-point optimizer.

Three archive lenses: [triangle log/cycle curvature](https://github.com/eliottcassidy2000/math/commit/2f275a84794e4216b22b74f1a56d6eb4b3357138) keeps the transpose carrier; [reciprocal product equality](https://github.com/eliottcassidy2000/math/commit/6d70e0a05e088f611d8b261ba1146556d15478b8) distinguishes the two aggregations; [graph carrier audit](https://github.com/eliottcassidy2000/math/blob/61c81d5b5886eebaa0121d5b57fcba548cdb1174/05-knowledge/hypotheses/HYP-9261-graph-carriers-of-the-repository-threads-cayley-doubling-cycles-farey-colouring-of-collatz-characters-observer-lens-symmetry-axis.md) retains the observed edges. Peer [softmax symmetry rank tax](https://github.com/eliottcassidy2000/each-problem/commit/9ec7810d612b12a39a8956a07c70c4d711dfb832) gives another exact use of log-ratio triangle curls: detailed balance for a different model. Here the model distinction is quantitative, and equal-trial ranks separate.

The archive's formal-group hash is likewise commutative in exact rapidity coordinates; it does not support a claim of chaotic order sensitivity or cryptographic guarantees. No security implementation or universal ranking superiority is asserted here.
