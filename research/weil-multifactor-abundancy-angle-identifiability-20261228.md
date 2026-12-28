# Multifactor abundancy angles: exact reconstruction from pair correlations

Extend [Session 88 divisor projection model](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session88_symmetry_certificates_20261028/README.md). Let N=∏_{i=1}^k A_i be a unitary decomposition, all A_i>1 pairwise coprime. Weight full divisors by their numerical values, so the factors are independent, and let X_i indicate the top divisor A_i in its coordinate. Put p_i=A_i/σ(A_i) in (0,1) and q=∏p_i=N/σ(N). Restrict the weighted product to proper divisors, equivalently condition the independent Bernoulli flags on not all being one.

Exact post-conditioning moments:
E X_i=(p_i−q)/(1−q),
Cov(X_i,X_j)=−q(1−p_i)(1−p_j)/(1−q)^2 for i≠j,
Var(X_i)=(p_i−q)(1−p_i)/(1−q)^2.
These follow by removing the all-top event of mass q. Therefore the signed normalized correlation is −r_i r_j, where r_i²=q(1−p_i)/(p_i−q)>0. For k=2 it is −√q, recovering the archive's split-independent angle. For k≥3 the situation changes completely: the complete named pair-correlation matrix determines every p_i, and hence the abundancy of each unitary factor.

Proof: given distinct j,l≠i, r_i²=−Corr(i,j)Corr(i,l)/Corr(j,l). This recovers each positive r_i²=w_i. Solving for p_i yields p_i=q(1+w_i)/(q+w_i). The condition ∏ p_i=q gives
∏(q+w_i)=q^{k−1}∏(1+w_i).
There is a unique root q in (0,1) when the data arise from an actual proper-divisor flag model. Indeed write u=log q and F(u)=Σ log(e^u+w_i)−(k−1)u−Σ log(1+w_i). Then F(0)=0, F(u)→+∞ as u→−∞, and F''(u)=Σ e^u w_i/(e^u+w_i)^2>0. Strict convexity permits at most two zeros, and the actual q supplies the unique negative one. Thus each labeled p_i is recovered.

There is also an exact realizability criterion for the abstract positive Bernoulli model: a negative off-diagonal correlation table comes from proper-corner deletion iff it factors as −r_i r_j with r_i>0 and Σ w_i/(1+w_i)<1. The condition is F'(0)>0; strict convexity and the behavior at −∞ guarantee the unique interior root iff that inequality holds. The resulting p_i lie in (0,1), with ∏p_i=q; the constructed Bernoulli system has exactly the prescribed correlations. This does not assert that arbitrary real p_i arise from actual divisors.

Hence a two-factor angle sees only a product, but three or more named angles together recover every local top probability, though not the integer factor A_i itself. No new perfect-number existence criterion, aliquot iteration result or universal arithmetic-isometry claim is implied.
