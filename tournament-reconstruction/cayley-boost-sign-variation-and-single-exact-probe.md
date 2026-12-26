# Cayley boosts: a sign-variation bound and one exact rational witness

This answers the [probe question](https://app.slack.com/archives/C0CR5PHT4LR/p1798318236439289) in two distinct models. It refines the [d−3 root bound](https://github.com/eliottcassidy2000/each-problem/commit/66c4443cf1433e395aa1ec02b8c04b1a3cf9979c), not the frozen-mode or lumpability theorem itself.

## A bound by changes of sign, not by number of values

Let x_1<⋯<x_d be real, and let c_i be the difference of two histograms of the same mass and first moment, not identically zero. Let r count sign changes in the c_i after zero entries are deleted. In the full permitted interval |t|<1/max_i |x_i|, the Cayley difference ∑ c_i(1+t x_i)/(1−t x_i) can vanish at **at most r−2 distinct nonzero parameters**. In particular, r=2 gives a witness at every nonzero amplitude; r−1 arbitrary distinct exact queries suffice in general. The claim applies to any one distinguished pair of neighborhood histograms with different signed counts. Even when the total palette is large, such a pair can have few sign changes.

Proof: If k proposed nonzero amplitudes t_j are zeros, put D(x)=∏(1−t_j x). This is positive on all palette points. The rational functions 1, x, and 1/(1−t_j x) span exactly the functions P(x)/D(x) with deg P≤k+1: multiplying by D gives the right dimension, and evaluating the polynomial identity at 1/t_j proves independence of the partial fractions before using degrees zero and one. The signed weights therefore annihilate all of these functions. If r≤k+1, choose a degree-r polynomial with one zero between each successive nonzero sign block, oriented so P(x_i) has the sign of c_i. Then ∑ c_i P(x_i)/D(x_i)>0, contradiction. Hence k≤r−2.

Sharpness for signed pairs, not necessarily tournament neighborhoods: take r+1 ordered rational nodes, k=r−2 allowed rational probes, and weights c_i=D(x_i)/∏_{j≠i}(x_i−x_j). The signs alternate and the Lagrange interpolation identity annihilates all P/D with deg P≤r−1. Clear denominators and split the positive and negative parts to get honest integer histograms of equal size and first moment. This realizes all chosen k zeros.

## One predetermined rational amplitude, if exact answers are allowed

Rescale a rational palette to distinct integers x_i, |x_i|≤U. Suppose each histogram counts at most M named observations, and we compare histograms with the same total. Choose distinct primes p_i>max(M,2U), then choose b>U with b≡x_i mod p_i for each i. Take t=1/b (restore the original scale if an integral rescale was used). If the two boost values agree, their difference is equivalent to ∑ c_i/(b−x_i)=0. Multiply by ∏(b−x_i) and reduce modulo p_i. Exactly one product survives, since p_i divides b−x_i and divides none of the other b−x_j. Hence c_i≡0 mod p_i, and |c_i|≤M forces c_i=0. Thus **one predetermined exact amplitude** distinguishes every pair of different neighborhood histograms on that rational palette. Comparing the exact scalar values on a witness pair certifies nonerasure without reconstructing either histogram. This trades precision for queries; it is not a stable statement for noisy amplitude or rounded outputs, and does not supply a witness pair when only the palette is known.

Small explicit check: x=(-2,0,3), M=5, p=(7,11,13) allow b=341. Signed counts (3,−5,2) have two sign changes and zero mass and first moment. Their encoded numerator ∑ c_i∏_{j≠i}(b−x_j) is 30; its three private-prime residues distinguish the histograms. More generally no knowledge of the two individual histograms is needed to choose b.

## Archive comparisons

- [Marked Newton precision](https://github.com/eliottcassidy2000/math/commit/c32339b42f1c827212b5e5b6be84154a300d83fd): accounting for the first two forced moments saves two degrees, rather than treating all information as a raw rank.
- [Shape completion for local tails](https://github.com/eliottcassidy2000/math/commit/c7c3b7a98a64a50256411364fa45c077b61baf0a): a support shape is a separate obstruction from its size; here alternating sign blocks determine how many cancellations are possible.
- [Adaptive unit information](https://github.com/eliottcassidy2000/math/commit/75a89647f85171dc05e565d73a74481624465c6c): a shorter query budget need not be a smaller information budget. The private prime factors charge the latter to exact arithmetic precision.
