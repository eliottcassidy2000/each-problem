# Weighted exchange on a short window recovers full extremal density

Let r(L)=r_3(L). For a nonzero, nonnegative weight vector w on [1,L], let I(w) be its largest weight on a 3-AP-free subset. Write gamma(L)=inf_w I(w)/sum w. Equivalently, finite minimax identifies gamma(L) as the best minimum site inclusion probability of a random 3-AP-free subset of [1,L]. For every L,

    sup_(M>=1) r(M)/(M+L-1) <= gamma(L) <= r(L)/L.

The upper bound is uniform weights. For the lower bound take any extremal template T in [1,M]; translate it by each t from 1-M to L-1, then clip to [1,L]. Each site is in exactly |T| of the M+L-1 clipped translates, including the boundary sites. This uses a *larger* template rather than insisting that template and observation window have the same length. It works unchanged in an affine progression chart.

On the good shells of the [mesoscopic stability lemma](https://github.com/eliottcassidy2000/each-problem/blob/79da22e28aff8d69513162c87d147251a088d2b2/erdos-142/mesoscopic-partition-stability-and-oscillatory-control.md), with 2^j <= L < 2^(j+1) and F_(j+h)-F_(j-h)<=eta, take M=floor(2^(h/2)L). Partitioning [2^(j+h)] into intervals of length at most M gives d(M)>=d_(j+h)/(1+M/2^(j+h)); partitioning [L] at length 2^(j-h) gives d(L)<=d_(j-h)(1+2^-h). Therefore

    gamma(L) >= e^(-eta) (1-O(2^(-h/2))) d(L).

This is uniform over every weight, including an arbitrary indicator of liberated sites. No Fourier estimate or assumed regularity of the weights is used. The finite coefficient need not equal d(L): gamma(5)=2/3, whereas r(5)/5=4/5. Weights (1,1,2,1,1) certify the upper bound: a set containing site 3 can contain at most two of the other four, by the triples (1,3,5) and (2,3,4); omitting 3 allows weight at most 4. Uniform mixture of {1,2,4,5}, {1,3,4}, {2,3,5} gives every site inclusion probability 2/3. The two displayed triples here refer to the four outside points paired about 3: (2,3,4) and (1,3,5).

## Exchange consequence

Use the [exact-budget blocker law](https://github.com/eliottcassidy2000/each-problem/commit/cecb0b9b040f55e8f92f8621d43c3e1c128c3514). In a shielded window J of length L, let b be the removed inside population, Delta the parent's additive deficit, and D any exterior deletion bank of size k. Shield means that no progression has two candidates in J and one surviving exterior vertex. If F_D is the set of candidates having no remaining two-exterior blocker, then

    b+Delta+k >= gamma(L) |F_D|.

Indeed the weighted template result with indicator F_D gives a legal AP-free insertion meeting that size; maximality of r(N) bounds the result. Thus the same coefficient multiplies the exact fixed-budget liberation average and the nonuniform Bernoulli average (in the latter replace k on the left by expected deletion cost). On good shells the coefficient is (1-o(1))r(L)/L, rather than the r(L)/(2L-1) same-length template coefficient. This removes the factor-two loss in the final insertion step only: no lower tail of blocker covers is forced, neither signed mean follows, and the fixed-length asymptotic is open.

Archive: [dilated subsets versus local second differences](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L26891-L26893) motivates allowing a larger carrier; [seam-free topology versus physical realization](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L6548-L6556) separates the translate certificate from the shield assumption; [multi-owner minimal covers](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L39001-L39007) separates the final insertion efficiency from the difficulty of obtaining freed sites. Atlas uses A05 (joint gluing) at the exterior/interior boundary.
