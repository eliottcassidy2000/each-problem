# Multi-bank collision deficit reads the largest prognostic mixture atom

31 December 2026. Extension of [the weighted collision component counter](https://github.com/eliottcassidy2000/each-problem/commit/81ada8b3f43246c5a9aa7c6959a8d64ee91502ff) and [Littlewood's exact induced-only numerical P6 defect](https://github.com/eliottcassidy2000/proven-conjectures/commit/d49174aff749927dc77915a4c418a132ad3de2e8). We assume a numerical exchangeable law; no affine/qualitative representation is claimed. The following answers the question of bounding the largest mixture atom without recovering the whole mixing distribution.

Let Z be the Borel vector of all invariant card frequencies, with distribution lambda. Its atom masses are p_i (possibly no atoms, or with additional diffuse mass); set p_* = sup_i p_i, or 0 if there are none. Fix r>=2 disjoint outside banks, with any given set of shared named roots and their mutual root edges omitted. Let X_k^1,...,X_k^r be the rooted k-outside-vertex cards. Write Q_(r,k) for their genuine joint distribution and P_k for the common marginal. Define

    D_(r,k) = TV(Q_(r,k), P_k^tensor r).

Then for fixed r this number is nondecreasing in k and

    D_r := lim_k D_(r,k) = 1 - sum_i p_i^r.
    Let S_r=1-D_r. Then S_r^(1/(r-1)) <= p_* <= S_r^(1/r).

Both odd and even subsequences give the same limit. The width of this interval is at most 1/r, uniformly over all directing distributions. Thus the two iterated limits read the largest mixture atom by one number per size and bank count, without identifying the atoms or estimating their entire weight list.

Proof: exchangeable deletion from a larger card to a smaller is a stochastic kernel independent of the component. Taking independent deletions in the r banks transforms both joint laws exactly into the smaller versions, so TV is nondecreasing. The complete infinite observed banks each determine Z almost surely, by conditional disjoint-block laws of large numbers. Under the joint law the r labels are identical, with common distribution lambda; under the product law they are independent with law lambda. Given the labels the observations are independent and have the same conditional law under either model. Thus TV is exactly the TV of the label distributions, not just bounded below by it. The diagonal law dominates the restriction of the product law to the diagonal: a diagonal atom of weight p_i is assigned p_i^r by the latter, and its diffuse part has zero product diagonal mass. Therefore the common mass is exactly sum_i p_i^r and TV is one minus that sum. Increasing labeled finite prefix fields in all banks generate the observation sigma-field, so their TV tends to the full TV by the martingale convergence of the two Radon-Nikodym derivatives relative to their sum. Both finite laws are invariant under separate relabelings of the outside sites in each bank, hence passing from labeled cards to rooted isomorphism types leaves TV unchanged. This proves the limit for D_(r,k).

Since p_*^r <= S_r <= p_*^(r-1) sum_i p_i <= p_*^(r-1), the stated bounds follow, including p_*=0. Their width with x=S_r^(1/r) is x-x^(r/(r-1)), whose maximum is (1-1/r)^(r-1)/r <= 1/r. This also yields the finite certificate p_* <= (1-D_(r,k))^(1/r), hence the induced-only P6 discrepancy delta of the cited exact theorem satisfies

    delta = min(1, 2(1-p_*))
          >= min(1, 2[1-(1-D_(r,k))^(1/r)]).

For the two-bank limit we have the particularly transparent sharp comparison bounds

    1-sqrt(1-D_2) <= 1-p_* <= D_2.

Consequently the ordinary total variation collision deficit quantifies the worst induced-section defect even for G_k's component count being infinite. With r banks the limit interval has width <=1/r (the corresponding P6 defect interval width <=2/r). Without a convergence rate in k, the finite-card upper bound on p_* is one-sided; a fixed k cannot in general give a matching lower bound.

## Relation to the earlier inverse-marginal collision observer

For r=2 write C_(F,H)=(Q_(2,k)(F,H)-p_F p_H)/sqrt(p_F p_H) on positive marginal types. It is the covariance matrix of the vector Z_k(F)/sqrt(p_F), hence positive semidefinite. Its trace is precisely the earlier G_k. Cauchy-Schwarz gives

    D_(2,k) <= (1/2)||C||_F <= (1/2)tr(C) = G_k/2.

The two observers serve genuinely different jobs: the G_k limit is R-1 for every finite R-component distribution, regardless of the weights. Two unequal two-component mixtures can have the same G limit with p_* varying arbitrarily close to one, whereas D_2=2p_*(1-p_*) in the two-component case. In general D_2 determines only the second power sum and cannot recover p_* exactly; increasing the number of banks removes that obstruction. For example the mixtures (1/2,1/2) and (2/3,1/6,1/6) both have S_2=1/2, but different p_* and different R. All these weight lists are physically realizable with distinct dissociated numerical tournament laws (e.g. ordered-rank, fair iid, and circular kernels). This is a numerical statistic of actual laws, not just an arbitrary vector of formal weights.

Archive parallels: the factorization through a hidden mark versus its marginal count occurs in [latent pentagon correlation](https://github.com/eliottcassidy2000/math/commit/1b34a90cc89357fb0dc7980aa2e3598b01144aff), [finite-pulse projection](https://github.com/eliottcassidy2000/math/commit/fcbab37127c5d3e2469ebd12d5738eca618a7633), and [multi-scale source observer](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151). These are contrasts, not proof premises.
