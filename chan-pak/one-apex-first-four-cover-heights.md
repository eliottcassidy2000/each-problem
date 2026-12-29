# The first four distinct one-apex cover heights are exact

Extend the [first/second maximum](https://app.slack.com/archives/C0CR5PHT4LR/p1798503332248499) and [third-height calculation](https://app.slack.com/archives/C0CR5PHT4LR/p1798503360626809) for score
```
L(b)=constant+Σ_(i<j) b_i(1−b_j) W(j−i).
```
Assume W>0, nondecreasing and strictly discretely convex, with W(3)>W(2). This includes q-cover kernels W_q(d)=q^(m−d)[(q−1)^(d−1)+(q+1)^(d−1)] for integer q≥1 (0^0=1), and the physical sevenfold kernel A W₂+D W₁ for the [verified founder](https://github.com/eliottcassidy2000/each-problem/commit/78f28e04d7b892999af2b8a3952340856ac7f17b). For the latter D<0 and A>|D|; the first and second differences of W₂ dominate those of W₁, directly from the two powers (for the second difference the minus in the first-difference formula becomes plus). All claims are at m≥6 spine vertices.

The three strictly positive losses from the maximum, in increasing order, are:
```
m=2a:
 W(a);
 2W(a)−W(1);
 W(a−1)+W(a)+W(a+1)−W(1).

m=2a+1, U=W(a)+W(a+1):
 U−W(1);
 U;
 2U−W(1)−W(2).
```
At even order the fourth-height words have the nearest *unbalanced* weights and exactly one swapped pair at their split; at odd order they have *balanced* weights and exactly two swaps, in the cheaper of the two directions for each weight. Both words and their reversal-complements are understood in the original bit convention, and each fourth height has exactly two words. These words are strong: they start in 1 and end in 0 in the inversion convention, ensuring reachability to and from the apex via the increasing spine. This is a height-gap statement for these physical words, not integer coverage of the points between gaps.

**Calculation.** At fixed weight, removing an inversion defect by 01→10 always strictly increases L, so any contender with at least j defects lies below some word with exactly j defects at that weight. Here a defect counts a pair of bits 0 before 1. Write (a,b) for ones and zeros in the sorted word. Its one-defect boundary swap loses W(a)+W(b)−W(1). From that word the only two possible moves to defect two lose additionally W(a−1)+W(b+1)−W(2) or W(a+1)+W(b−1)−W(2): the affected left and right differences telescope, with one intervening opposite bit. Changing the sorted word toward imbalance loses the sum of weights on the consecutive interval between its old boundary lengths, as follows directly from the distance counts min(d,a,b,m−d).

For even m the nearest unbalanced sorted loss is W(a), and its swap costs W(a−1)+W(a+1)−W(1) more. The next sorted imbalance lies above that candidate by W(a)+W(1). The best defect-two balanced word lies above it by W(a)−W(2). Thus the fourth loss is as displayed. For odd m the next sorted imbalance costs U, and the cheaper two-defect balanced word loses 2U−W(1)−W(2) by strict convexity, which forces W(a−1)+W(a+2)>U. One-defect nearest unbalanced words lose at least 2U−W(1), and every farther sorted word loses more than 2U. A larger defect count at the same weight is strictly worse. These comparisons also give exactly the stated equality words.

Replay: 1,048,320 literal score evaluations on all words of spine lengths 6–17 at q=1,2,3,5 verify the first four distinct losses. The algebraic argument covers the mixed F kernel as well; no numerical assumption on the founder is made beyond A>|D|.

Archive lenses: [two-killer obstruction](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L26639-L26647) shows why a second marked change must retain its location; [sequence-shadow recursion](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L47189-L47197) keeps the operation order; [odd-cycle factor-two formula](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L68408-L68416) contrasts an exact packing count with a nearby extremal gap.
