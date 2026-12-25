# Transfer 512–514: the first two forbidden cyclic runs in the k-nacci trace

2026-12-25. Pinned manifest indices 512–514: [S90an, tanh coordinates](https://github.com/eliottcassidy2000/math/commit/87c9147fc8dbd4e6d70ca1796aa8c9d3ca9e8faa), [S90ap, Mersenne trace identity](https://github.com/eliottcassidy2000/math/commit/112f4611f5826e0e5b14c8f00f1243926e087426), and [S90aq, trace triangle](https://github.com/eliottcassidy2000/math/commit/1efff7e7572b90573a3471f19840f9c61a608f5a). Next manifest index: 515.

Let M_k have row i pointing to 0 and, if i<k-1, to i+1, for i=0,...,k-1. This is the k-nacci companion presentation. Write T_k(n)=tr(M_k^n). For k>=2 and n>=1:
```
T_k(n) = 2^n-1 + sum_{1<=j<=n/(k+1)} (-1)^j (n/j) binom(n-kj-1,j-1) 2^(n-(k+1)j).
```
In particular the first correction is -n*2^(n-k-1) for k+1<=n<=2k+1, and **the very next diagonal n=2k+2 has an additive return of k+1** beyond that first correction. The critical transition is Poisson: if n/2^(k+1) tends to lambda in [0,infinity), then T_k(n)/2^n tends to exp(-lambda) as n tends to infinity. The same limiting proportion holds among primitive necklaces, not just rooted words.

## Proof and error bars

Read an arrow to 0 as the bit 1 and an increment as bit 0. A labeled circular bit word with at least one 1 has a unique compatible state at every position (the previous trailing-zero count); it closes exactly when there is no cyclic run of k zeros. The constant zero word never closes. Mark the anchored event 10^k. Distinct starts cannot be within k sites in either cyclic direction, and when they are farther apart the marked windows are disjoint. For j starts, distinguish one start in n ways and count the j positive cyclic gaps, each at least k+1 and summing to n. Stars and bars gives binom(n-kj-1,j-1) compositions. Divide by j to unmark the start. The windows force j(k+1) bits; the other bits are independent choices. Inclusion-exclusion gives the formula for n>=k+1. For n<=k any word except the all-zero word closes, and the sum is empty.

Put p=2^(-(k+1)), lambda=np. For n>=k+1 use the [Arratia–Goldstein–Gordon void-probability bound](https://dornsife.usc.edu/larry-goldstein/wp-content/uploads/sites/221/2023/06/AGG-1.pdf). In the overlap neighborhoods, distinct marks are incompatible, so b2=0. Each flag is independent of the joint bank of disjoint windows, so b3=0. Also b1<=n(2k+1)p². Thus
```
abs(T_k(n)/2^n - exp(-lambda)) <= min(1,1/lambda)*n(2k+1)*p² + 2^(-n).
```
At finite limiting lambda this goes to zero (if k>=n instead, use the exact short diagonal and lambda->0). Primitive binary strings missing from the full sample are at most the sum of 2^d for 1<=d<=n/2, so conditioning on primitive words costs O(2^(-n/2)) in the probability. Every primitive class has exactly n rotations, hence the same probability holds under uniform primitive necklaces. This orbit removal is distinct from the hard-core exclusion of overlapping marks.

For the archived Cayley coordinate w_n=(2^n-1)/(2^n+1)=tanh(n ln(2)/2), substitute 2^n=(1+w_n)/(1-w_n) to distinguish trace depletion from coordinate compression. The first correction is a named circle-run event, not an obstruction inferred from an approximately constant Cayley value. The archived [ternary tournament run register](https://github.com/eliottcassidy2000/each-problem/commit/d1dcea0cb630a79b28e3be8228f41d09e473226a) also starts from literal composable words before quotienting rotations; its group action and Hamilton observable are different and no Poisson law transfers without proving its marked overlap counts.

Replay: 1,300 exact comparisons of the formula with BigInt companion traces (k=2,...,14 and n=1,...,100). This computes a companion trace and a circular-word statistic, not the Hamilton spectrum of all tournaments or a Collatz stopping-time law.
