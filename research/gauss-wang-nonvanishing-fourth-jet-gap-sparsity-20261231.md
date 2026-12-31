# Nonvanishing curvature improves the quadratic jet horizon by a factor D

31 December 2026. The general centered-slab bound B=O(M+J^2) of [the third-jet proof](gauss-wang-third-jet-log-free-quadratic-horizon-20261231.md) is sharp across a zero of f^(d), as the peer's [pure-power example](https://github.com/eliottcassidy2000/each-problem/commit/4f21e3b9b402a82155d016b18842fa2baa208467) demonstrates. However, under Wang's *original two-derivative hypotheses*, a positive lower bound on |f^(d)| gives additional gap-level sparsity. We can save the entire factor D=N^(t-d).

## Theorem

Under the compact-range hypotheses in [localized wrapped-jet decoupling](gauss-wang-small-cap-localized-wrapped-jet-horizon-20261231.md), including d>=4, let M be the physical interval length (at least one). Then the close-pair count in Wang Lemma 2.2 satisfies
```
B << M + D J^2.
```
Use Q=M+D J^2 in the sum estimate of that note. In particular, when M>=D J^2 the relative interval-length estimate holds without a logarithm, even though D can be a negative power of N. As before the Taylor remainder shift has additive cost J. This result is a deduction from the stated derivative assumptions for the incidence count, and from Wang's cited theorem for the exponential sum estimate.

## Proof

Use the third-jet notation g_h(x)=A_(d-1)(x+h)-A_(d-1)(x) and u_h(x)=A_(d-2)(x+h)-A_(d-2)(x). We already know that the top read forces 1<=h<=C_0 J, and that a hit in the second read |g_h(x)-k|<=delta=J^(-(d-1)) has nonzero integer k with |k| comparable to hD (since delta=o(D)). In particular h>=c/D; if DJ is too small there are no off-diagonal hits at all.

Partition the starting positions into intervals of length at most N/J, and assign each positive-gap pair to the interval containing its first endpoint. On such a block with left endpoint x_0 chosen in I, the fixed-gap derivative |g'_h| is O(hD/N). Therefore for any hit in this block,
```
|g_h(x_0)-k| <= delta + O((N/J)*hD/N) = O(D).
```
All evaluated x_0+h belong to I whenever x+h does, because x_0<=x. Now vary h, with x_0 fixed: g_h(x_0) is monotone in h and its derivative in h has magnitude comparable to D. Thus for each integer k there are only O(1) possible *integer gaps h*, not O(1) for each starting point. The relevant labels satisfy 1<=|k|<=C_1 D J, and h comparable to |k|/D.

For each such gap and label k, the third-jet argument gives O(1+J^(3/2)/sqrt(h)) starts on the full W_k interval. Summing over named gap labels on this block gives
```
sum_(1<=k<=C_1 DJ) O(1+J^(3/2) sqrt(D/k))
  << DJ + J^(3/2) sqrt(D) sqrt(DJ)
  << D J^2.
```
If C_1 DJ<1, the sum is zero. For other values the estimate holds with absolute multiplicative constants depending on the derivative comparison constants. There are O(1+MJ/N) blocks. Hence the total off-diagonal count is O(DJ^2 + MDJ^3/N), and D J^(d+1) is comparable to N, so the latter term is O(M J^(2-d)) and can be absorbed into the diagonal scale. Negative gaps double the count. This proves the theorem.

The new step is the *orthogonal slicing*: after using variation in starting position to count returns to k, use variation in the gap h itself to restrict which gaps can ever hit the same named k. This is why the pure-power example across f^(d)=0 does not contradict this result. A naive independence argument would not justify either bound.

## A thinner reciprocal-band certificate

For X=N^(49/10), take M=N^(6/17), and use the Erdős–Turán cutoff R=floor(N^(11/510)). For frequency r<=R the fourth-degree parameters have t in [39/10,200/51] (the latter is 39/10+11/510=200/51), and
D J^2 comparable to N^(3t/5-2) <= N^(6/17)=M,
D<=N^(-4/51).
The local two terms are bounded using M^(19/20) D^(1/20) and M^(13/14), respectively, and the Taylor shift is smaller. The main saving balances precisely:
```
(6/17+4/51)/20 = 11/510,
6/17-11/510 = 169/510.
```
Thus uniformly over arcs U,
```
|#{n in I intersect Z : {X/n} in U} - |U| #{n in I intersect Z}|
 << N^(169/510+epsilon).
```
The original local note needed length N^(9/20); the new band is thinner. This is only a local certificate, not the global divisor or circle conjecture.

## Structural ancestry

The underlying two-way slicing is the geometric counterpart of [dual-conic packing incidence](https://github.com/eliottcassidy2000/math/commit/ac5fb9058c246c869232e6a3c44914d52a32c4a4): fix a physical label before counting intersections. The [axis-gcd reciprocal collision sieve](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/axis-gcd-gap-and-reciprocal-collision-sieve.md) likewise separates the structural scale from the residual collisions. The [powerful outlier aspect-window analysis](https://github.com/eliottcassidy2000/math/commit/ad43f1df4ad0e5b2bb9603d1a8c4bff620a65d5b) uses a dual traversal in its actual number-theoretic application. Ramanujan supplies the gap-fixed bound, Euler and Hadamard the integer-slope repair; the additional small D comes from traversing the other axis before summing the square-root window lengths.
