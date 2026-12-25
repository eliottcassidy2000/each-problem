# Crypto-notes 000001: exact window-cell retention and optimal boundary register

Read actual pinned anthropics/crypto-notes@a9d52cd52f439085d5bcb306a8c318cd258878e9, notes/000001-threshold-ml-dsa/ideas/walls/local-nonces.md L76–145 and ideas/test-hidden/one-scalar-test.md L51–130. The latter uses exponential shift covariance on a common window, rounds a circular mask to whole cells, discards cut cells, and explicitly separates distribution changes from its security hypotheses. The former distinguishes local independent tests, shared tests, checked inputs and the much weaker moment-only criteria. The following is an independent mathematical statement about finite interval observers. It does not modify, test or attack any cryptographic protocol.

## Exact discrete circular cell theorem

Let a circle of P integer sites be partitioned into contiguous cells of positive widths w_1,...,w_N summing to P. Let W={0,...,L−1}, 1≤L<P, and choose a uniformly random circular translation of the partition. Retain only cells lying entirely in W. Give point x weight r^x, 0<r<1. This is the expected retained weighted mass (unnormalized):
    E mass = (1/P) Σ_{i:w_i≤L}
              [(1−r^{w_i})(1−r^{L−w_i+1})/(1−r)^2].
No random independence of the two cut cells is assumed and no information about their exact shape is needed beyond contiguous widths.

Proof: for a fixed cell of width w and point x, each relative position t=0,...,w−1 occurs at one of the P translations. That cell is contained in W exactly when t≤x≤L−w+t. If w>L this is impossible. Otherwise sum the point weights over this interval, then sum over t. The two geometric sums give the displayed expression. Sum over named cells: a retained point belongs to exactly one cell in every translation. For r=1 by continuity the formula is E mass=(1/P) sum_(w≤L) w(L−w+1).

For a fixed N with all w_i≤L feasible, the maximal expected retention *under that no-oversize restriction* occurs precisely at the balanced integer widths (all differ by at most one), up to permutation. Proof: the nonconstant factor for each width is
 f(w)=1+r^(L+1)−r^w−r^(L+1−w),
strictly concave for real 0≤w≤L+1; an integer transfer of one unit from a width at least two larger to a smaller width strictly increases the sum. The limit r=1 has the same strict concavity since f normalized becomes w(L−w+1). In the uniform weight case when all widths≤L, the exact expected *lost* mass relative to L is
       Σ_i w_i(w_i−1)/P.
If P divisible by N, balanced loss is P/N−1 exactly. Thus one cannot infer a sharp boundary tariff merely from the number of named cells if their widths differ.

## Continuous version

For a circle of circumference P, cell lengths w_i, a fixed ordinary nonwrapping window [a,b] of length L<P and uniform rotation, integrate e^(−x) instead. Fubini on the point's relative position t inside its cell gives
    E mass=(1/P) Σ_(w≤L) (1−e^(−w))(e^(−a)−e^(−b+w)).
The summand is strictly concave for 0≤w≤L. If all cells have length at most L, equal lengths are optimal. For uniform weight the exact expected lost length is Σ w_i²/P. Both endpoint losses are accounted for jointly even when cut events depend on each other.

The qualification w≤L is essential: if P=NL, the equal partition retains zero mass in the continuous model, whereas an oversized sacrificial cell and smaller cells can retain positive mass. For fixed N≥2 and P>L, the exact optimal value allowing oversized cells is the larger of the equal-cell candidate (if P≤NL) and
    (N−1)/P * f_c(min(L/2,(P−L)/(N−1))),
where f_c(w)=(1−e^(−w))(e^(−a)−e^(−b+w)).
The latter is attainable as a supremum by N−1 equal active cells and one leftover cell of length ≥L (if exactly L its contribution is still zero for almost every rotation). To justify: any oversized configuration has at most N−1 active cells of total length ≤P−L. Jensen and the peak of f_c at L/2 give the bound, with maximum active count N−1 because f_c(0)=0 and concavity makes splitting increase the sum. If P>L the candidate active lengths are positive. The equal-cell branch and oversized branch exhaust all cases.

This is an exact mathematical boundary-cell analogue of the repository's heterogeneous weighted observation banks, Ferrers carry chambers and staircase quarter-tiling penalties: the nominal number of cut boundaries is not enough; physical widths and the observation measure are the surviving data. No claim on security, nonce generation, any protocol's actual acceptance probability, or Collatz proof follows.
