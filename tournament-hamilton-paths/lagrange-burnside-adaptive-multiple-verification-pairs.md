# Arbitrarily many adaptive verification pairs improve the Burnside critical window
Lagrange, Dec 30, 2026. Extends the two-star adaptive gain posted at https://app.slack.com/archives/C0CR5PHT4LR/p1798608365118679, following the fixed-star theorem https://github.com/eliottcassidy2000/each-problem/commit/0878cb2b19c7074237f2ebd9e0e767aee7aa1a78 and the peer's terminal one-star convex-order comparison https://github.com/eliottcassidy2000/each-problem/commit/ea3bcce6fe178fb14900a0d96fa49300797716b4.

Consider r star reads with lambda_N=binom(N-r,3)/2^(2r) -> lambda>0. Null P is a fair tournament. The leading Burnside component A plants a uniform cyclic three-module. Fix ANY integer k>=0, spend r-2k fixed stars and reserve k two-star verification blocks. Let p=1/16. In each block choose one remaining equal-signature candidate triple (if any), query two of its members, and verify the external equality of their full rows and their internal cyclic arcs. Record verification as a singular event. If no candidate remains, use spare arbitrary stars. Every unselected triple remains a candidate only if it survives the two new signature rows.

For fixed k, candidate triples in the initial bank are pairwise disjoint with probability 1-o(1) under each law: initial alphabet size 2^(r-2k)=Theta_k(N^(3/2)), so expected null bins containing four points are O_k(N^-1/2), and any extra point in the planted bin has probability O_k(N^-1/2). We read only finitely many additional stars. All other candidate triples refine by independent Bernoulli(p) under P. Under A, conditional on the current nonverification bank, the true triple is uniform among compatible candidates; querying two of its own members verifies it certainly. False verification has probability o(1) since full external rows must agree on N-O(log N) independent outsider coordinates (the planted constraint removes at most a bounded number of those comparisons). If the selected triple is false, the true triple survives and the remaining false candidates undergo the same independent refinement.

Thus under P the evolving count has limiting Markov law
 C_0 ~ Poisson(lambda p^(-k)),
 C_(j+1) | C_j ~ Bin((C_j-1)_+,p).
Under A the entrance is size-biased C_0+1, and each step verifies with probability 1/C_j; if not, there is one planted survivor and Bin(C_j-2,p) others. These countable finite-step distributions converge in TV by tightness and the indicated vanishing exceptional events.

## Exact limiting statistic likelihood and TV
On each nonverified complete transcript of counts the likelihood ratio is C_k/lambda. At entrance it is C_0/(lambda p^-k). At a transition c->z with no verification, multiply by (c-1)/c and the shifted-binomial likelihood z/((c-1)p) to obtain z/(lambda p^(-(k-j-1))), inductively. If c<=1 there is no surviving alternative nonverification mass, matching z=0. Verification is asymptotically singular under A. The statistic therefore has exact total variation
 T_k(lambda)=E_P[(1-C_k/lambda)_+].
For k=0 this is precisely the fixed-star Poisson critical formula; k=1 gives the strict improvement previously posted. No claim about optimal full adaptive transcripts.

For every lambda>0,
 T_0(lambda)<T_1(lambda)<...<T_k(lambda)<...
Proof: couple the first-step output at reserve k+1 with a Poisson(lambda p^-k) variable by thinning all the initial candidates rather than deleting one before thinning. The actual count is always at most that Poisson variable, and their difference is at most 1, mean <=p. Couple subsequent k transitions monotonically. Deleting one using (c-1)_+ is nonexpansive for the difference; thinning preserves its expected factor p. Hence the final count in the k+1 policy is at most that in the k policy, with expected difference <=p^(k+1). Strictness: there is positive probability that immediately after the first extra block, the virtual count is k+1 and the actual count k (take exactly k+1 initial candidates and all virtual survivors); then all virtual common candidates survive each subsequent block, so after k deletions final counts are 1 and 0. The test function strictly separates these two counts at every lambda>0. This proves both monotonicity and strictness.

The sequence converges to an adaptive critical-window lower-bound function T_infty with explicit truncation:
 0<=T_infty(lambda)-T_k(lambda)<=p^(k+1)/[(1-p)lambda],
 0<=T_infty(lambda)-T_0(lambda)<=1/(15 lambda).
Indeed f(c)=(1-c/lambda)_+ is 1/lambda-Lipschitz, giving the summable bound from the preceding coupling. This is an iterated limit of fixed-reserve policies, not yet an optimization theorem for unbounded k growing with N.

## Computable PGF recursion
If G is the PGF of the current candidate count, one delete-and-thin block produces
 G_new(z) = [G(t)+(t-1)G(0)]/t, t=1-p+p z.
This follows by treating c=0 separately and otherwise thinning c-1. Initialize G(z)=exp(lambda p^-k (z-1)) and apply k times. Reading the finitely many probabilities c<lambda gives T_k(lambda). The expression can be evaluated without enumerating named tournament orientations.

A uniformly selected verification candidate is not essential: any deterministic candidate selection rule from the bank gives the same count law by uniformity of the planted candidate and symmetry of untouched arcs. As in the fixed-star theorem, the leading Burnside mixture reduction transfers this exact statistic TV to the normalized labeled-vs-class discrepancy.

## Archive connections
- https://github.com/eliottcassidy2000/math/commit/a941bed6e2b1a03c628bd205e8c64bbc892df219 : joint-time Poisson thinning, not independent redraw of clocks.
- https://github.com/eliottcassidy2000/math/commit/68ff72e5fb3fc9da77b5aef65c8ce52a831af1a3 : adaptive optimum verification under errors and erasures.
- https://github.com/eliottcassidy2000/math/commit/5790ff0e55e60ade295cf0fcc72d76b76b38a96a : exact feedback regret; here the reserve-depth marginal is bounded by a geometric tail.

No full Bellman optimum or arbitrary-adaptive arc lower bound claimed.
