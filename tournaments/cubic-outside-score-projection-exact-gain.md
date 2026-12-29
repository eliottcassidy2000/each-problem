# The next symmetric outside-score moment: exactly 24/n^6 extra cubic gain

Extend [Euler's polynomial observer reduction](https://app.slack.com/archives/C0CR5PHT4LR/p1798514302013379), [aggregate quadratic projection](https://github.com/eliottcassidy2000/each-problem/commit/3fb55536b5264bd65c1c20f0cb5ad729a6ce801f) and [latent overlap](https://github.com/eliottcassidy2000/each-problem/commit/cb5a9eb1f839dbf8e2b6ad2a6061eed4bc61bc7a). In the uniform random tournament, conditional on endpoint scores, allow polynomial predictors of the signed edge A of total outside-score degree at most D, with arbitrary endpoint-dependent coefficients. Let G_D be the unconditional gain in squared prediction accuracy beyond the endpoint-only posterior. Then
```
G_3-G_2 ~ 24/n^6.
```
This prices the entire degree-three addition, not just a single cubic score, and is not an upper bound for nonlinear full-score prediction.

Write m=n-2, d=s_i-s_j, T=n-1-s_i-s_j, and mu2=E[A|endpoints]. For each outside k, centered score is W_k+R_k, where W is the internal centered outside-tournament score and R_k∈{-1,0,1} counts wins against the two endpoints minus one. W is independent of R even conditional on endpoint scores. Sum R=T is fixed, Q_R=sum R². Define Q=sum(W+R)² and C=sum(W+R)³. Permutation symmetrization shows every polynomial predictor of outside degree <=3 can be replaced by a linear combination of 1,Q,C, since outside score sum is fixed (the symmetric cubic basis reduces to the power sums of orders 2 and 3). Degree two uses only 1,Q.

Using Euler's exact covariance and expanding C:
 Cov(A,Q|endpoints)=(1-mu2²)d/m,
 E(C|R,endpoints)= [3(m-1)/4+1]T,
 Cov(A,C|endpoints)=0.

Here sum W³ has only degree-three edge-sign monomials: the linear term in each W_k³ has equal coefficient for all signed incident edges and cancels when summed over k. Each triple-star product has coefficient 3/4. Likewise W_k²=(m-1)/4 + (1/2)sum incident wedge products. On independent Rademacher edges, distinct monomials are orthogonal. Conditional covariance of degree 2 parts of Q,C is (3/4) binom(m-1,2) T, and of their degree 1 parts is 6 R^t Cov(W) R²=(3/2)T(m-Q_R), since Cov(W)=(mI-J)/4 and R³=R. Terms of different degrees are orthogonal, and the conditional C mean is fixed. Thus, writing conditional variances V_Q,V_C and covariance B,
```
B=T[(3/4) binom(m-1,2)+(3/2)(m-E Q_R)],
V_C=(9/16)m binom(m-1,3)
    +(9/4)binom(m-1,2) E Q_R
    +(9/4)E[m Q_R-Q_R²].
```
Euler's V_Q=m(m-1)(m-2)/8 + m E Q_R -T² +4 Var(J) is of order m³/8 uniformly. V_C~3m⁴/32 uniformly. Write rho²=B²/(V_Q V_C). It is (12+o(1))T²/m³ uniformly, since Q_R<=m. For large m both variances positive and rho²<1.

The optimum linear regression onto (1,Q,C) gains the covariance quotient for Q after regressing it on C: since Cov(A,C)=0, its gain is c²/[V_Q(1-rho²)], where c=(1-mu2²)d/m. Subtract c²/V_Q to get the conditional cubic increment
 c²/V_Q * rho²/(1-rho²) = (96+o(1))(1-mu2²)² d² T²/m⁸.
The two endpoint exterior wins are independent Bin(m,1/2), and the internal arc supplies only a bounded shift to their difference. Thus (d/sqrt m,T/sqrt m) converges to independent N(0,1/2), all fixed moments bounded; in particular E d²T²/m²→1/4. mu2→0 in probability. Averaging the uniform expansion gives 24/n^6 as stated. The unusual feature is that C itself is exactly uncorrelated with the hidden arc, but helps by removing correlated noise from Q. Higher symmetric moments or nonlinear functions may still give larger gains.
