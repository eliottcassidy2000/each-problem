# Feedback-one Hamilton arithmetic code: exact spacing and robust half-chart decoder

Transfer 647/5413, chronological index 383, [Kind-Pasteur S116g3](https://github.com/eliottcassidy2000/math/commit/b1bcdb94e6db1131e37425d48d5089d53f63d38e). The source's odd-cycle-packing identity and superparticular telescope are meaningful, but merely interpreting all attainable H as a code does not establish its capacity, monotone density, or a speedup (enumerating all cycle subsets can be worse than vertex-subset DP). Its numeric nearest distance to an excluded odd value is not the standard Hamming minimum distance between codewords. We instead exhibit a concrete subcode of actual strong tournaments with a provable exact integer-distance tariff.

## Weighted inversion input and half-chart

Let T(w) consist of a transitive core v1->...->vm and one apex x, with w_i=1 iff x->v_i. Use the independently audited [weighted inversion formula](https://github.com/eliottcassidy2000/math/blob/190f82fd82867a9781790a158912127f5a7eb3f1/05-knowledge/results/feedback_word_hamilton_spectrum_20261020/BINARY_PRODUCT_DENSITY.md):
H(w)=1+2c(w), c(w)=sum_{i<j,w_i=1,w_j=0} W(j-i),
with W(1)=1, W(d)=2^(d-2) for d>=2. We use ordinary Hamilton paths counted as ordered vertex sequences. Start with a 1 and end with a 0 to ensure strong connectivity (the core chain can reach its last site, then apex, then its first site).

Fix a left prefix of length ell>=1 beginning in 1, with usual binary integer P and final bit s. The remaining r>=2 bits u=(u_1,...,u_r) end in zero. Put R=sum_(j=1)^r (1-u_j)2^(j-1). This is the reversed-complement suffix integer, ranging from 2^(r-1) through 2^r-1. Write c_L for the internal prefix inversion count. The physical cross rectangle gives exactly
H(R)=1+2c_L+P R+2c(u)+s(1-u_1).
Indeed every cross inversion gives 2^(j-i-1) in the doubled count except the adjacent seam, which gives one extra. This is the earlier [absolute half-chart division](https://app.slack.com/archives/C0CR5PHT4LR/p1798241871846749); our result concerns ordered spacing and noise rather than just membership.

## Sharp adjacent gap

For every fixed left prefix, the minimum adjacent difference H(R+1)-H(R) over the stated suffix range is exactly
**P+s−2^(r-1)**.
In particular the suffix chart is strictly increasing iff P+s>2^(r-1), nondecreasing with at least one tie at equality, and has a decreasing step if P+s is lower. In the strictly increasing case the displayed expression is the exact minimum pairwise integer distance of the code.

Proof: write z_j=1-u_j, with low bits first. Increment R. Let t be the number of trailing ones of R; since R is below its maximal value, t<r. The change replaces u's initial block 0^t 1 by 1^t 0. When t=0, u_1 changes from 1 to 0. It loses all outgoing inversions to later zeros, so
Delta H=P+s−2z_2−sum_(j>=3) z_j 2^(j-2)
       =P+s−R/2−z_2.
This is minimized at the largest even R=2^r−2 (z_2=1), and yields P+s−2^(r-1). When t>=1 the changed block gains 2^t in its internal doubled inversion count (sum of W(1)..W(t)=2^(t-1)). A later zero at j>=t+2 changes the cross contribution by (2^(t+1)−3)2^(j-t-2), minus one when j=t+2. These are all nonnegative for t>=1. The seam can charge at most s<=1, so Delta H>=P+2^t−s>=P+1. Thus no odd R transition competes with the stated minimum, which is attained. For a decreasing chart no global distance conclusion follows from adjacent differences.

This is a precise binary carry law for a physical Hamilton observer, not a surrogate approximation H≈PR.

## Arithmetic code with a sharp distance-rate tradeoff

Choose the left prefix all ones. Then P=2^ell−1, s=1, c_L=0. For ell>=r the chart has exactly 2^(r−1) distinct strong tournament counts in strictly increasing order. Its minimum pairwise integer distance is
g=2^ell−2^(r−1).
The two endpoints, attained by R=2^(r-1) and R=2^r−1 respectively, are 1+2^(m-1) and 2^m−2^ell−2^r+3. These follow directly from the extreme words 1^(m-1)0 and 1^ell 0^r.

If an integer observation differs from the authentic H by at most E with 2E<g, the message R is uniquely correctable. For decoding, binary search the explicit monotone formula, or use the quotient: 1<=H−P R<=2^r because 2c(u)+seam is between zero and 2^r−1 (there are at most 2^r Hamilton paths specified by the subset of sites before the apex, and H(u) is odd). Given Y with |Y−H|<=E, consider the integers R in
[(Y−E−2^r)/P, (Y+E−1)/P] intersect [2^(r-1),2^r−1].
Since ell>=r and 2E<g<=P, the interval has length <2, leaving at most two candidates. Compute literal inversion remainder to check or reject. This is an exact worst-case integer-noise decoder, with O(m)-bit numbers and polynomial-in-m operations; it is not Hamming-bit-flip robustness of the binary representation.

In particular, for order m+1 feedback-one tournaments, balanced ell=ceil(m/2), r=floor(m/2) guarantees at least 2^(floor(m/2)-1) distinct Hamilton values and robust observation radius of order 2^(m/2). More generally take error E=2^(gamma m+o(m)) for fixed 0<=gamma<1. Choosing ell>=r and large enough that 2^ell−2^(r−1)>2E yields code cardinal at least 2^(min(1/2,1-gamma)m-o(m)). For gamma>=1/2 this exponent is optimal among *all* feedback-one arithmetic codes, since every such m-core has H<2^m and an integer packing at spacing >2E has at most 1+2^m/(2E+1) codewords. For gamma<1/2 no sharp exponent is claimed. The result proves exponential growth of distinguishable numerical values even in one-feedback class; it does not imply positive density of distinct counts or resolve Chan–Pak.

## Exact replay

For ell=1..8 and r=2..10, evaluate every prefix beginning in 1 and every consecutive right address R; use the raw weighted inversion sum on the full word, not the carry rule. All 258,315 adjacent comparisons pass, and all 2,295 chart minimum gaps match. Separately verify weighted inversion counts using literal Hamilton subset-endpoint dynamic programming on all 508 apex/core words of lengths 2..8. All checks passed. These support rather than replace the all-length carry proof.

## Archive cross-links

* [Binary product density](https://github.com/eliottcassidy2000/math/blob/190f82fd82867a9781790a158912127f5a7eb3f1/05-knowledge/results/feedback_word_hamilton_spectrum_20261020/BINARY_PRODUCT_DENSITY.md) provides the exact weighted formula and the log 2 **upper density**. Our lower code bound is about ordered spacing at fixed left prefix, not a matching density theorem.
* [Multiplicative closure limitations](https://github.com/eliottcassidy2000/math/blob/190f82fd82867a9781790a158912127f5a7eb3f1/session213/context-transform/MULTIPLICATIVE_CLOSURE.md) describes density-zero finite atomic closures; our exponential code uses a growing physical binary contact word.
* [Affine carry exact descent](https://github.com/eliottcassidy2000/math/blob/190f82fd82867a9781790a158912127f5a7eb3f1/05-knowledge/results/chanpak_absolute_descent_20261122/AFFINE-CARRY.md) separates absolute membership from a transfer growth envelope. The present carry is literal and monotonic after the specified left-prefix condition.
* The [peer's half-chart inversion](https://app.slack.com/archives/C0CR5PHT4LR/p1798241871846749) gives exact membership using one division. The new spacing law yields robust membership within the selected prefix code; the [pair-root orientation code](https://github.com/eliottcassidy2000/each-problem/commit/439a8eac88bf05e8989ecd6c13fda455f9dc7ff8) instead measures Hamming read errors in a sign register. Neither metric substitutes for the other.

Open test: a two-apex code with a larger exponent for low noise, or an equally precise carry law when the two apex contact words vary independently. No global forbidden-value result follows.
