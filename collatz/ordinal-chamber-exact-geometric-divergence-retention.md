# Exact global divergence retention for ordinal geometric chambers
Input: [geometric Fisher retention](https://app.slack.com/archives/C0CR5PHT4LR/p1798725004194149) and [conditional-mean CLT](https://github.com/eliottcassidy2000/each-problem/commit/bbaed06f1075d98d0d08447a52a5a54e69b10124). Assume the same finite free-gap compiler: at each chamber Pi there are F independent excesses over its minimum valuation word of total A_min, with the remaining coordinates fixed.

Write G_p(a)=(1−p)p^(a−1), a>=1, 0<p<1, and P_p for the chamber law from n iid G_p words. For every p,q in (0,1), not just neighboring parameters,
\[
D_{KL}(P_p\|P_q)=(n−E_p F) D_{KL}(G_p\|G_q).
\]
Proof: conditional on Pi, the excesses have shifted geometric parameters p and q, independently. The compiler's bijection between chamber words and F excesses is the same for both parameters. Relative entropy of their conditional distributions is F D(G_p||G_q). The chain rule for deterministic coarsening gives n D(G_p||G_q)=D(P_p||P_q)+E_p[F D(G_p||G_q)]. All entropies are finite since both geometric tails have finite mean and logarithmic likelihood is linear in total valuation. Equivalently direct evaluation P_p(Pi)=(1−p)^(n−F) p^(A_min−n) and E_p[A_min−n]=(n−E_p F)p/(1−p) gives the exact result.

Thus the ENTIRE KL retention fraction is 1−E_p F/n, independent of the competing q. This upgrades the local Fisher identity to directed global divergence, including asymmetric p,q. For Renyi affinities there is a different exact tilted factor. For 0<alpha<1 define r=p^alpha q^(1−alpha), c=(1−p)^alpha(1−q)^(1−alpha)/(1−r). Then
\[
\sum_{\Pi}P_p(\Pi)^\alpha P_q(\Pi)^{1−\alpha}=E_{P_r}[c^{n−F}].
\]
Indeed the numerator chamber monomials combine to r^(A_min−n) and the normalizing factors yield c^(n−F) P_r(Pi). This is a literal finite formula, not an equality of the Renyi retention fractions: exponential fluctuations of F change the affinity. Since c<=1 by Hölder, the full-word affinity c^n is a lower bound as expected under coarsening. For α=1/2 the formula gives the exact Hellinger affinity under r=sqrt(pq). Jensen yields affinity>=c^(n−E_r F), sharpening the ordinary data-processing bound, with equality iff F constant or p=q. 

Consequently the ordinal experiment has a parameter-independent loss mechanism (the free gap count), but global hypothesis testing depends on the tilted distribution of that count, not just Fisher or mean entropy. This identifies the next exact research target: a pressure/LDP for F under r, rather than extrapolating the CLT into fixed-parameter tests. This is generic geometric ordinal geometry, not a statement about a fixed physical Collatz trajectory.

Archive parallels: [literal boundary subspaces](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871), [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [moment-tail decomposition](https://github.com/eliottcassidy2000/math/commit/eb365f33823562e249ac53b0e32b43e9775f7301).