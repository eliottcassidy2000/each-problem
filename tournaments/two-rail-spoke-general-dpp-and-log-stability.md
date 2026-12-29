# General two-rail spoke law and logarithmic stability

Credit Euler's interpolation proposal and root-cardinality observation, [seminar message](https://app.slack.com/archives/C0CR5PHT4LR/p1798511173428109). Continue the pair-resistance additive converse in [earlier note](https://github.com/eliottcassidy2000/each-problem/commit/07fa5ab97330c1ceb431c81b37a3795a640c1e01).

Let S be the sum of the two Green matrices, symmetric positive definite on 1-perp and zero on constants. W=diag(w_i)>0. For a nonempty named spoke set I the normalized weight is proportional to prod_{i in I} w_i times det(B_I^t S B_I), where B_I has columns e_i-e_r for any r in I other than r (empty determinant 1). Put v=W^(1/2)1, u=v/||v||, P=I-uu^t, M=P W^(1/2) S W^(1/2) P on u-perp.

## Exact general DPP
The entire law has marginal kernel K=uu^t + M(I+M)^(-1), extending the resolvent term by zero on u. Proof: take the ordinary L-ensemble with L_a=W^(1/2) S W^(1/2)+a vv^t for a>0. The coefficient of a in det((L_a)_I) equals prod w_i det(B_I^t S B_I), by subtracting the root row and column from the others before taking the coefficient of the sole remaining a entry. Thus the limit a→infinity gives precisely the named spoke law and disallows the empty set. The ordinary determinant expansion yields generating polynomial det(I+diag(z)L_a)/det(I+L_a); its inclusion kernel is L_a(I+L_a)^(-1). Block Gaussian elimination relative to u and u-perp shows (I+L_a)^(-1) tends to P(I+M)^(-1)P. This proves the limiting formula without assuming a pair-resistance additive model. In particular Cov(1_i,1_j)=-K_ij² for distinct i,j, and |I|-1 is a sum of independent Bernoulli variables with parameters lambda/(1+lambda) for the eigenvalues lambda of M. The partition polynomial is z||v||² det(I+zM) by the same coefficient extraction.

## Sharper stability without exponential dependence
Suppose (1-eps)S <= S' <= (1+eps)S on 1-perp, 0<=eps<1. Euler's desired sharper bound holds:
```
TV(mu(S),mu(S')) <= sum_lambda -log(1-eps*lambda/(1+lambda))
                   <= -E_S(|I|-1)*log(1-eps).
```
In particular the bound is <= 2 eps E_S(|I|-1) for eps<=1/2. To show it without an extra (1+t eps) factor, write S_t=S+t D, D=S'-S. On 1-perp decompose E=S^(-1/2) D S^(-1/2)=E_+-E_- into spectral positive parts. Set D_±=S^(1/2) E_± S^(1/2), so D_++D_-<=eps S. Each positive direction has a nonnegative log derivative of every spoke determinant. The magnitude of the signed derivative of a log weight is therefore bounded by the sum of these positive log derivatives. Taking expectation turns the latter into the derivative of log partition function. Since the normalized TV speed is half the expected centered absolute log derivative, it is at most its uncentered absolute first moment, hence at most
tr[(I+M_t)^(-1) eps M] <= eps tr[(I+(1-t eps)M)^(-1) M].
Here M_t is the same fixed compression of S_t, and inverse Loewner order gives the inequality since M_t>=(1-t eps)M. Integrate t from 0 to 1 to obtain the first bound. Convexity of -log(1-eps x) on [0,1] gives the second. This applies even without the additive resistance model. Cap the bounds at one.

## Root distinction
Euler's observation that a law constructed with root prior p_i/B, B=sum p_i, has uniform posterior given I is exactly right. It is not the physical anisotropic additive-resistance law unless the r_i are equal. For S=P_0 diag(r) P_0 with r_i>0 (P_0 projects to 1-perp), the determinant equals prod_{i in I} r_i times sum_{i in I} 1/r_i. With p_i=w_i r_i/(1+w_i r_i), the physical root prior is alpha_i proportional to p_i/r_i. Other names are independent Bernoulli p_j. Thus posterior given I is proportional to 1/r_i; the uniform posterior holds when these rates agree. The physical mark is an auxiliary mixture label, not a prescribed root of the spanning tree. The general DPP formula above does not depend on choosing this label. Compare [one-sided spoke identification](https://github.com/eliottcassidy2000/math/blob/ad1a1c123151c859661ce74c129a3d1297832558/research/shannon-retirement-one-sided-spoke-interventions-sharp-response-recovery.md): full static law determines the sum of the two Green operators, not their separate interiors.
