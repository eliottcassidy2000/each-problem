# Exact per-cutoff tariff in the skew first-cap equality lane

Use the subgroup decomposition in the [first-cutoff energy-gap proof](https://github.com/eliottcassidy2000/each-problem/commit/328d2e46d38749d11d7d1b5ac2190ac1d5c78e6f). Write h=2l+1 for subgroup size and q for the number of occupied outer cosets. The inner l scores are the interval scores or the Paley triangle scores, which agree at every even cap. Let d_j be the quotient shore indegrees (j=1,...,q).

For an even score cutoff c=2t, let Delta(c) be the actual truncation minus the cyclic interval benchmark. The exact decomposition is

    Delta(c) = T(c) + h^2 [sum_j min((c−2l)/h,d_j) − sum_{j=0}^{q−1} min((c−2l)/h,j)].

Here T(c)=0 off the outer score blocks. Within the j-th block [l+hj,l+hj+h−1] put b=c−l−hj and u=min(b,h−1−b). Then T(c)=u(u+1)/2. The bracket is always nonnegative by the ordinary tournament prefix majorization proof, valid also at real cap. If the quotient shore is transitive, the bracket vanishes at every cap; in particular the tariff is sharp for each h and any cyclic quotient.

Proof: replace the actual outer degrees, h copies of 2l+h d_j per coset, with h copies of the successive means 2l+hj for j=0,...,q−1. This difference is precisely the scaled quotient bracket after pulling the factor h out of each min and multiplying by the block size h. The successive means are the centers of the disjoint outer score blocks of the cyclic interval benchmark. Replacing a consecutive block of scores by its repeated center does not change the mass at a cutoff outside the block. Inside it, for a cutoff at or below center, the excess is the sum of 1 through b; at or above center use the opposite end and the fact that the whole block sum is unchanged. This gives T. The inner cap sums cancel exactly. Direct arithmetic replay matched T at 1,980 even cutoff/width/coset-count combinations.

Thus the two losses have distinct roles: a triangular intra-coset tariff persists even for a transitive quotient, while a separately nonnegative quotient defect uses the actual marked fractional cutoff. This describes all caps in the stated subgroup lane, not arbitrary raw speeds and not the unrestricted Lonely Runner problem.
