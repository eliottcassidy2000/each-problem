# All-order rank interpolation for complementary ear-cut asymmetry

**Theorem.** For any weighted directed cut carrier (in particular every literal tournament ear carrier), set d(S)=sum of outgoing cut weights, and
[
A_m(r)=\frac{1}{\binom nr}\sum_{|S|=r}(d(S)^m-d(S^c)^m).
]
For m>=2 there is a polynomial P_m of degree <=m−2 with
[
A_m(r)=r(n-r)(n-2r)P_m(r(n-r)).
]
For m=1, A_1≡0. Thus the full fixed-rank complementary mth moment difference is determined by at most m−1 ranks 1,...,m−1, or every rank strictly below midpoint if fewer. In particular third-moment asymmetry is determined by ranks1,2 and can change sign at most once as r increases strictly below n/2. More generally the mth moment has at most m−2 sign reversals in that half. This extends [S152 first- and second-moment reciprocity](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session152_sequences_20261103/cut_moments/README.md) to all degrees. It is not a complete ear image or a next-parent closure theorem.

## Proof using Boolean degree and reflection
Let x_i=1[i∈S]. The true cut is the multilinear quadratic d(x)=∑ c_ij x_i(1−x_j). Its complementary difference d(x)−d(1−x)=∑(c_ij−c_ji)x_i is linear. Hence d(x)^m−d(1−x)^m, after Boolean reduction, has degree at most min(n,2m−1): factor out the complementary difference and use degree≤2(m−1) for the remaining geometric sum. This degree drop is independent of the chosen integral flow representation.

The rank-r mean of a squarefree monomial of degree j is (r)_j/(n)_j (falling factorial). Therefore A_m(r) extends uniquely to a polynomial R(r) of degree≤min(n,2m−1). Complementation is R(n−r)=−R(r) on all n+1 integer ranks, hence identically as polynomials because their degree≤n. Both R(0),R(n) vanish, so R is divisible by r(n−r)(n−2r), with quotient invariant under r↦n−r. Any invariant polynomial is a polynomial in (r−n/2)², equivalently u=r(n−r). The degree of the quotient is≤2m−4, so P degree≤m−2. For m1, degree≤1 and endpoint zeros force zero. This includes small n, where some moment polynomials degenerate.

Rank representatives 1≤r<n/2 have strictly increasing u and nonzero prefactor. If at least m−1 ranks are available, evaluate P there and interpolate. If fewer, these already comprise every rank modulo complement and the midpoint is zero. A polynomial of degree≤m−2 has no more sign changes than real roots on the ordered u interval unless identically zero, proving the sign statement.

In terms of fixed-rank ear polynomial P_r(q)=sum_|S|=r q^{d(S)}, derivative moments and ordinary moments are triangularly equivalent at q=1. Thus divisibility by (q−1)^(k+1) for *every* rank follows by checking moments up to k only at ranks 1,...,min(k−1, floor((n−1)/2)). This is an exact rank-probe saving when k is small relative to n, not a bound uniform in number of moments needed for full polynomial equality.

## A new literal tournament hostile to second-moment sufficiency
For n6 lexicographic code344 (rows [48,41,3,5,14,28]), strong, H=43. Every rank's second-moment asymmetry is zero, but third-moment differences (unnormalized) at ranks1,2,3,4,5 are −240,36,0,−36,240. This includes a genuine sign reversal from rank1 to rank2. Explicit interpolation yields P_3(5)=−2, P_3(8)=3/20. In particular a second-moment asymmetry statistic D=0 does not imply reciprocity at cubic order, even for a strong actual tournament. Direct ear subset DP on all64 literal children independently confirmed the complete cut vector. The census inspected all 22888 strong labelled tournaments on orders4..6 (including earlier n3 if generated separately; actual checked count 22888 from these three orders). No claim that code344 is the smallest label witness beyond this finite search.

For the general strongly connected nonnegative integral cut-carrier relaxation, not claimed realizable as a tournament, the five-node matrix below has *identical full singleton and complement-singleton multisets*, zero second-moment difference at every rank, but rank2 cubic difference36 (rank1 zero). Thus in that relaxation even the complete rank1 read cannot replace the second rank for the third-order question.
```json
{"n":5,"a":[[0,3,1,0,3],[1,0,3,3,1],[2,2,0,2,0],[2,2,1,0,3],[3,3,1,3,0]],"A":[[0,0,0,0,0,0],[0,0,0,0,0,0],[0,0,0,0,0,0],[0,0,36,-36,0,0]]}
```
The rank1 and rank4 multisets are [6,7,8,8,10]. The rank2 list is [9,10,11,11,11,11,12,13,14,15]; rank3 list is [9,9,11,11,11,12,13,13,14,14]. Their first and second moments agree, cubic differs36. This is a sharp relaxed-model witness; actual-tournament minimality remains open.

## Additional finite controls
720 independent exact rational interpolation comparisons for 160 sampled literal tournament cut vectors, n=7,8,9,10, through moment order4 (when nontrivial ranks allowed). The sample is not an exhaustive classification. The proof above uses the Boolean degree, not inferred sequence patterns.

## Archive and peer inputs
- [July Hamming-one LRC duty quantization](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2529-from-mac-mini-2026-07-19-mac-mini-2026-07-19-s124-duty.md): opposite parity sectors have different local excitation. Here reflection equivalence removes all even-in-r terms but retains a low-degree odd contrast with bounded sign shifts.
- [S40 marked shared-incidence Hessian](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session40_marked_ports_square_sum_20261023/README.md): named shared-incidence data are indispensable for quadratic quantities. Here the full quadratic carrier is retained before the rank averaging, and only the final polynomial degree is compressed.
- [S93 Lucas reflection gap](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session93_reversal_lucas_clocks_20261029/README.md): reflection contributes an exact fixed-point defect rather than a generic group-size rule. Here reflection on rank r has a midpoint fixed stratum and forces the explicit factor n−2r.
- Euclid's one-lie fixed binary bank [peer](https://app.slack.com/archives/C0CR5PHT4LR/p1798049822365999) prices actual cut readouts, not arbitrary real probes. Here the specified low ranks are sufficient because the exact degree lemma forces the higher rank values; no general claim about recovering named carrier weights or robustness.

Next: characterize whether the sharp relaxed rank2 witness occurs for a literal tournament with full rank1 reciprocity, and use the all-order degree restriction to screen possible multi-parent ternary banks without losing third-order incidence.
