# Ordered egg drop: an exact geometric-prior comb threshold, but no universal convex optimizer

The [uniform-prior staircase](https://github.com/eliottcassidy2000/each-problem/commit/f9d382c017148c00b3c646940c127be50659dd2a) selects the shallowest allowable prefixes and optimizes all nondecreasing convex depth losses. Under a nonuniform log-concave prior, even the existence of such a common optimizer fails. There is nevertheless an exact, checkable sufficiency-and-necessity law for when the sequential policy minimizes the mean.

## Exact criterion (arbitrary nonincreasing weights)

Let N ordered threshold states have weights w_0 ≥ ... ≥ w_(N−1)>0. A break goes left and costs one egg, while survival goes right and preserves the egg budget. The sequential policy tests the smallest remaining cutoff at every node, so its leaf depths are 1,2,...,N−1,N−1. For every k≥2 it minimizes the weighted mean number of tests if and only if

    sum_{j≥i+2} w_j ≤ w_i     for every 0≤i≤N−3.

For sufficiency, temporarily forget both order and budget. The two smallest weights can be placed at deepest sibling leaves of an optimal binary tree: exchange them with the weights currently there, without increasing the weighted sum of depths. Merging those siblings into a leaf of their combined weight subtracts their sum from the objective. Induction thus proves the smallest-pair merging rule. In the present case, after forming a suffix weight W_i=sum_{j≥i} w_j, the next pair can always be W_i and w_(i−1), since W_i≤w_(i−2) and all preceding individual weights are at least w_(i−2). This gives the sequential tree, realizable in the required order with even one egg. It has already attained the unrestricted lower bound.

For necessity, when a suffix inequality fails, the sequential subtree on the states i through N−1 has shape (i,(i+1,C)), with C the suffix starting at i+2. Replace just this subtree by ((i,i+1),C). State i is one test deeper, state i+1 has the same depth, and every leaf of C is one test shallower. This costs two eggs on the lower branch and at most one inside C. The original route to this subtree had only survivals. The net weighted change is w_i−W_(i+2)<0, giving an allowed strict improvement.

For w_i=q^i, 0<q<1, the longest inequality is strongest: the criterion is q²(1−q^(N−2))/(1−q)≤1. Thus the all-length threshold is exactly (sqrt(5)−1)/2. Below it no extra eggs beat the sequential mean. Above it, the two-egg rotation beats the comb at sufficiently large finite N. Log-concavity alone does not fix the side of the threshold.

Exact integer replay: all nonincreasing weights in {1,...,7} and N=2,...,11, for k=2,3, compared to interval DP: 63,632 cases, no discrepancies. At each state (k,[a,b)), the DP charges sum w_i on that interval and minimizes the sum of both child costs over each interior cutoff; singletons cost zero and a nonsingleton with zero eggs costs infinity.

## The failed simultaneous optimum

With k=2 and weights (8,4,2,1), the depth vectors are (1,2,3,3), (1,3,3,2), (2,2,2,2), and (2,3,3,1). The sequential one uniquely minimizes the mean, with 25/15 drops compared to 30/15 for the balanced tree. For the convex loss 3^d its expectation is 141/15, strictly larger than the balanced expectation 9. This is an exactly log-concave geometric prior and is the smallest number of states where the contrast can occur: for N=3 the only feasible depth profiles are (1,2,2) and (2,2,1) when k≥2 and their preference depends solely on which end has greater mass.

This remains a genuine conflict at arbitrary problem size. For fixed k≥2, set N=B(d,k)=sum_{j≤k} binom(d,j), with d≥2. The worst-optimal tree is the unique full depth-d capacity tree: omitting any allowable internal node would reduce the number of leaves. Both its root branches have at least two leaves. At q≤1/2 the optimum mean from the comb is strictly less than 2 but every worst-optimal leaf has depth at least 2, so an increasing exponential loss with sufficiently large base conflicts with the mean objective.

More precisely, with fixed k and q below or at the golden threshold, the full capacity minimax tree has mean tending to k+q/(1−q) as d increases. Its first d−k+1 states have depths k+j (j=0,...,d−k), from the one remaining egg after k−1 consecutive breaks. The other states have total mass O_q(q^(d−k+1)), and depth at most d. The unrestricted optimal mean tends to 1+q/(1−q), so the minimax constraint charges an asymptotic k−1 tests on this subsequence.

## Historical comparisons

- [Frozen 136,288-prefix bank](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L9293-L9304): feasibility resides in the allowed prefix bank; the coefficient deciding which prefix to take first is a separate question.
- [Signed adjacent overlap in the Hamilton second moment](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L36410-L36418): adjacency, rather than just masses, sets the correction. Here a legal rotation preserves one depth and makes the comparison a signed two-block charge.
- [A/B disjoint-cycle budget](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L61317-L61328): charging one distinguished object against a remainder suggests comparing w_i against all of C, not just against its heaviest individual state. No transfer of the archive's open cycle inequality is asserted.
