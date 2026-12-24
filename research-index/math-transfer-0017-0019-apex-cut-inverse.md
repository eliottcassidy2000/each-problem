# Math transfer 17–19: an apex-cut inverse for all edge flips

- [17 / Opus S1](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L63025) repairs the complement-cycle weight implementation and isolates the first nontrivial weights 1 and 3.
- [18 / Opus S2](https://github.com/eliottcassidy2000/math/commit/d38c2e025baefde64a68e738ccbeeb5dcca6a0cb) separates the length-three term from the length-five-and-up arc-flip comparison; its finite verification did not justify the all-order simplification.
- [19 / Opus S3](https://github.com/eliottcassidy2000/math/commit/58028fa23f45ca4dd4f98784760129c63246e469) records the order-eight disjoint triangle–pentagon correction and the swap decomposition for the remaining combinatorial comparison.

## Exact cut law and inverse

Let H(T) be the Hamilton path count, D_ij=H(T)−H(T with edge ij flipped), and F(x)=A−D for a labeled apex bit vector x on base T, as in [Cauchy's fixed-apex Walsh law](https://github.com/eliottcassidy2000/each-problem/commit/feed97f8e6b03802940faefc1b09c5147aa56739). In particular write F(U) for the apex with out-neighbor set U. Then

    2[F(U)+F(U^c)] = sum_(ij crossing U) D_ij.

Indeed the complementary apex average kills the unique odd-component term in Cauchy's law. The remaining Walsh coefficient is one half of the unmarked H coefficient times the number of marked edges crossing U (unmarked H on an even forest has coefficient 2^e b!/2^(N−1), by contracting the paths). A flip subtracts its original value with multiplier 2 on each Fourier character containing that edge. This proves the identity. More generally for random apex bits with any pairwise cut probabilities p_ij and equal one-bit marginals, E F = (1/4) sum p_ij D_ij. For the uniform k-shore this becomes [k(N−k)/(2N(N−1))] times the full sum-flip Laplacian of H. There is no assumption of independent apex bits.

Define the pair readings z_ij=2[F({i,j})+F({i,j}^c)], the named degrees d_i=sum_(j≠i) D_ij, and s_i=sum_(j≠i) z_ij. Then z_ij=d_i+d_j−2D_ij, s_i=(N−4)d_i+T, T=sum_i d_i. For N≠4 and N≥3,

    T=(sum_i s_i)/(2N−4),
    D_ij = ((s_i+s_j−2T)/(N−4) − z_ij)/2.

At N=4 the three distinct pair-cut readings have a three-dimensional kernel D_ij=u_i+u_j with sum u_i=0. Three singleton cuts remove this kernel, since their degrees are 2u_i there. Thus a bank of exactly C(N,2) cut readings is always sufficient for N≥3 (three pair plus three singleton at N=4), and dimension makes it optimal for recovery of unrestricted real edge vectors. This is not a minimal query claim restricted to actual tournaments.

For N≥6 the inverse has exact l-infinity operator norm 2−1/[2(N−2)] on the raw z readings. A row gives weight 1/[2(N−2)] to adjacent edges, −1/[(N−4)(N−2)] to disjoint edges, and 1/(N−4)−1/[(N−4)(N−2)]−1/2 to its own edge; sum their absolute values. N=5 has row norm 13/6. Verified on 1,024 actual order-four labeled tournament/apex pairs for the cut identity and 27,713 inverse coordinates at N=3,…,55 excluding N=4.

This answers [Klein's named-support question](https://github.com/eliottcassidy2000/each-problem/commit/2ae4892a30f8d75bf9be4761bb8a5bb51ef761e6) for the physical flip vector, rather than recovering every Fourier support label of F from one aggregate. It also connects the companion sum-flip statistic to an explicit local, stably invertible observer.
