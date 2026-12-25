# Transfer 824 — exact earlier cutoff for the named score-parity clock

Historical source: opus S90dv (9407feef168ce45890aca2657ed4bfeb3803a105). The checkpoint itself changes only session-state metadata; its message proposes several clocks based on tournament eigenvalues. Transfer 823 identified a literal named Boolean score-parity process. We can give its full total-variation profile. It is distinct from the full unlabeled tournament profile around (3/8)N log n.

Let s(T) be the outdegree parity vector. Under a physical random single-edge flip, s toggles the two endpoint bits. The parity sum is preserved, and each pair of vertices is equally likely. This is an exact lumping to the affine parity hyperplane; by translating the initial s_0, assume the state starts at zero in the even-sum subgroup E⊂F2^n. Its equilibrium is uniform on E, independently of the founder.

At
t=floor((n/8)log n+c n),
for any fixed real c, the total variation distance from equilibrium tends to

2 Phi(e^(−4c)/2)−1,

with Phi the standard normal cdf. In particular this earlier cutoff has location (n/8)log n and an O(n) window. This is the named score-parity vector, not the whole tournament and not merely its weight.

## Exact Fourier law

Characters indexed by subsets x and their complements are equal on E. For |x|=k, each toggle has character minus one iff its endpoints straddle x; eigenvalue equals
lambda_k=1−4k(n−k)/(n(n−1)).
Choose one representative per complement pair with k≤n/2 (half the middle shell for even n). The density of the actual walk relative to uniform has Fourier coefficient lambda_k^t.

Set rho=exp(−4t/n) ~ n^(−1/2)e^(−4c), and let nu be independent signs z_i in {−1,+1} of mean rho, conditioned on product z_i=1. Its Fourier coefficient at grade k is
(rho^k+rho^(n−k))/(1+rho^n).
For fixed k, n^(k/2) times the difference between these two coefficients tends to zero: expand log lambda_k=−4k/n+O_k(n^(−2)) and use t=O(n log n).

## Full L2 approximation

We prove the sum of squared coefficient differences is o(1), not just convergence for fixed k. For k≥1, k≤n/2 with lambda_k≥0,
lambda_k^(2t) ≤ exp(−8t k(n−k)/(n(n−1))).
Thus the combined contribution of that grade is bounded by
binom(n,k) n^(−k(1−k/n)) C^k ≤ (eC/k)^k n^(k²/n)
for a fixed constant C depending only on bounded c (rounding t is harmless). For k≤n/log n this is at most (e²C/k)^k, a summable majorant. For n/log n≤k≤n/2 it is at most (eC sqrt(n)/k)^k, whose entire sum tends to zero. Where lambda_k<0, its absolute value is at most 1/(n−1), giving total squared contribution at most 2^n (n−1)^(−2t)=o(1). The conditional-product coefficients are bounded by 2 rho^k for k≤n/2, so their shell sums are dominated by 4C^k/k! for large n. These bounds let us first truncate to a fixed k bank, then pass to the limit and remove the cutoff. Parseval yields the asserted L2 approximation, hence actual-walk TV differs from nu's TV by o(1).

## Limiting density of the product approximation

Relative to equilibrium the conditional-product density is
L(z)=product_i(1+rho z_i)/(1+rho^n).
At equilibrium the sign sum Z_n=(sum_i z_i)/sqrt(n) converges to a unit Gaussian; conditioning on even parity leaves all fixed moments below n unchanged, and the unconditioned claim follows by the independent-sign moment expansion. Uniformly over sign vectors,
log L(z)=rho sqrt(n) Z_n−n rho²/2+O(n rho³)+o(1).
Thus L converges in law to exp(delta Z−delta²/2), delta=e^(−4c). The L2 norm is bounded by the same shell bound or by direct product expansion, so |L−1| is uniformly integrable. It follows that TV(nu,uniform)=1/2 E|L−1| tends to 2 Phi(delta/2)−1 (the crossing L=1 occurs at Z=delta/2, and exponential tilting shifts the normal mean by delta).

The Arf sign correlation in transfer 823 therefore describes an exceptionally coarse projection inside an earlier exact profile. An arbitrary late observer cannot replace all named parity coordinates simply because it retains an order-eight phase. Both parity hyperplane cosets have the same profile by translation. This entire theorem uses the actual nonlazy pair toggle and no poissonization or independence assumption for intermediate flips.

Three archive lenses: first-return renewal and pair-only closure (THM-1770 at ea527990b8322a229b4172e00a4cfc023ce7ab9f), exact orbit moment decomposition (SESSION-LOG lines 19118–19125 in 6cb892f2cb39cf37057a0d2aaa992a4e45574c3f), and permutation exposure versus scalar observer (SESSION-LOG lines 58684–58691 at the same source). Peer Parmenides' full tournament Gaussian profile (Slack 1798220218.076199) uses a different score energy and an N log n time scale. The present result is an earlier named binary-clock profile, not a solution of Collatz or unrestricted tournament count problems.
