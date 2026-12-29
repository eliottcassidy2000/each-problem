# Mersenne-width height-five fronts require all k fixed reads

For equal marks 5 and k=2^m−1, m>=3, the apex has just two values, 0 and 2. Its exact fixed linear-parity budget is **k** (also with literal intervals), while adaptive intervals suffice with **k−1** by [the reflection protocol](https://app.slack.com/archives/C0CR5PHT4LR/p1798558066498919). This is a strict adaptive advantage even though the exact adaptive optimum is not determined here. The height-two bank has size **k(k+1)−3m²+m**.

## Counting the bank

Use [Gauss's height-five classification](https://github.com/eliottcassidy2000/each-problem/commit/b13d55135f931370b932df8201af8acf22e82fa2). In the reverse-indexed Pascal chart, index coordinates by nonempty subsets A of [m] (the complement of the previous bitmask). The column M_A consists of all nonempty subsets of A. This is an involution over F2. The ordinary Pascal bit vanishes since k+1 is a power of two. Every column is odd-weight, so apex 3 never occurs.

The apex-two fiber is the disjoint union of a low-weight set U and M(U). Its units are e_A with |A|>=2. Its pairs e_A+e_B are those with wt(M_A+M_B)>=4. The weight is 2^|A|+2^|B|−2·2^|A∩B|, so the excluded pairs are exactly two singletons, or a singleton and a doubleton containing it. Thus |U|=k−m+binom(k,2)−3binom(m,2). M(U) has weights >=3, proving disjointness and the count.

## The fixed-bank obstruction

Any nonzero translation period of the height-two fiber would balance each coordinate flipped by that period at exactly |U| ones. At coordinate A, at most k words of U contribute 1. In M(U), at most c units and c(k−c) pairs contribute, where c=2^(m−|A|) is the total number of columns containing A. Thus the coordinate one-count is at most k+(k+1)^2/4, strictly below |U| for m>=4: the difference is (k²−4k−1−6m²+2m)/4, positive at m=4 and strictly increasing for k=2^m−1 thereafter. At m=3 the direct counts by |A|=1,2,3 are 13,15,14, all below |U|=16. They follow by checking the seven units and 21 pairs with the explicit exclusions above. Therefore no nonzero translation period exists.

The kernel of any fixed linear-query bank computing a function must act by translation periods of that function. Here the kernel must be zero, requiring k reads, attained by the singleton intervals. Adaptive transcripts need not share a kernel, which is exactly why reflection can save one read. This synthetic result does not concern prime realizability or the original leading-one conjecture.
