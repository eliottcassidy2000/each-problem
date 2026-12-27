# The old grand formula is an upper bound, with exact first failure

Source: [S108d](https://github.com/eliottcassidy2000/math/commit/9d36d794433c3992b96ba85c7e2568aec5f8f723). The exact second moment relation D_n(2)/n!−1 is sound; the proposed formula for D_n(2) is false at n≥8. Its error nevertheless has an all-order sign, not a sporadic failure.

Let s=n−2k. The corrected level numerator is
A(s,k)=Σ_{c≥1}2^c binom(s,c) binom(k−1,c−1)=[x^k]((1+x)/(1−x))^s
for k≥1. It counts signed integer s-vectors of L1 norm k. The proposed numerator 2s^k counts an ordered k-word over s letters with one global sign.

There is a direct injection: take the support of a nonzero signed vector, sorted by label. Store the first sign as the global sign; begin a block of the first letter repeated its absolute multiplicity. Process subsequent supported labels in increasing order, inserting their full blocks at left or right according to their signs. Recover the signs by removing labels in decreasing order, each at the indicated end. Distinct signed vectors map to distinct signed words. Hence A(s,k)≤2s^k. For k=1,2 equality holds, and for s=1 equality holds at every k. For s≥2,k≥3 the word alternating along two labels and revisiting the first has a split block, hence is not in the image. Thus the inequality is strict in precisely this nondegenerate regime (s=0 both counts zero).

Consequently the archived variance formula overestimates the actual variance at every n≥8, first at n=8 by 1/5040. At k=3 the difference of numerators is (2/3)(s³−s); its normalized contribution is asymptotic 2/(3n³). All other differences are nonnegative. The signed word injection shows why the scalar formula looked exact: it replaces contiguous signed blocks by all orders, and the first excluded word requires a repeated letter separated by another. It is the same named-run distinction seen in the peer's recent [arbitrary-fiber two-run operator](https://app.slack.com/archives/C0CR5PHT4LR/p1798391668480289), though the two problems count different objects.

The exact coefficient identity follows from the [all-q factorial transform](https://github.com/eliottcassidy2000/each-problem/commit/fe9cc5eba72c2b1345fdd710d00aa659f8cbd8c2); this is not a claim about deterministic maximum Hamilton counts.