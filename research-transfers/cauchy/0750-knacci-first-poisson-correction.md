# Transfer 750 — Signed first correction at the k-nacci Mersenne wall

Source [Opus S90ar](https://github.com/eliottcassidy2000/math/commit/ff85b0118db41f7b29de70404f95acbff03e8ce6) tabulates the deficit triangle. Transfer [748](https://github.com/eliottcassidy2000/each-problem/commit/a9d23cd6112a2c55c249e578b248ba6c428fcea3) gives the exact cyclic-run histogram. Here is its first *distributional* correction, not just the zero cell.

Let C count circular 10^k starts in a uniform n-bit word, including C=0 on the all-zero word. Suppose 2<=k<=n/2 and lambda=n/2^(k+1) is bounded above by a fixed constant. Put b=(k+1/2)/n. For z in any fixed complex disk,

E[z^C] = exp(lambda(z−1)) {1 − b lambda²(z−1)²} + O(k²/n²),

uniformly with a constant depending only on the disk and lambda bound. In particular if pi_r is the Poisson(lambda) probability, extended by zero for r<0, then the entire signed probability correction is

P(C=r) = pi_r − b lambda²(pi_(r−2)−2pi_(r−1)+pi_r) + error_r,

where sum_{r>=0}|error_r|=O(k²/n²). This gives sharp TV distance Theta(k/n) if lambda converges to a positive finite limit. The correction has negative second factorial cumulant, not a mean shift.

## Proof

From the named nonoverlap count of transfer 748, the jth binomial moment is lambda^j/j! times
R_j=product_{i=1}^{j−1}(1−(kj+i)/n)
for j>=1 with (k+1)j<=n; set R_j=0 after this range. R_0=1. When R_j is a product, its factors lie in [0,1] and the union/second Bonferroni inequalities (or elementary product expansion) give
0 <= R_j−1+S <= S²/2,
where S=sum_{i=1}^{j−1}(kj+i)/n = b j(j−1).
Outside the product range j>=2, S>(k+1/2)(j−1)/(k+1)>=5/6. Thus |R_j−1+S|<=C S² also there, with an absolute C. The j=0,1 terms are exact (n>=k+1). Multiply by lambda^j(z−1)^j/j! and sum. On each bounded disk the error is controlled by (k²/n²) times a convergent exponential fourth-moment series, uniformly in bounded lambda. The linear term S sums to b lambda²(z−1)² exp(lambda(z−1)), as claimed.

On the disk |z|<=2 the analytic error is O(k²/n²). Cauchy's coefficient bound gives O(2^(−r)k²/n²) in each bin, hence summable error. For lambda->lambda_0>0, the signed second difference of the Poisson sequence has nonzero absolute sum continuously bounded away from zero (already at r=0 it is pi_0>0). Therefore the leading term gives the stated sharp TV order, since k/n->0 in that regime.

## Consequences and exact checks

At z=0 the transfer trace obeys
Tr(M_k^n)/2^n = e^(−lambda)(1−b lambda²) − 2^(−n) + O(k²/n²).
The all-zero subtraction is essential. At n>=2(k+1) the variance is *exactly* lambda−(2k+1)lambda²/n from j=1,2; for n<2(k+1) the count is Bernoulli(lambda) instead. In particular the named starts are not independent, even in the asymptotic region. Exact integer replay on n=6..600, 2<=k<=30, n>=2(k+1) verifies the two-moment variance identity on 16,443 panels by cross multiplication. All asymptotic statements follow from the uniform analytic proof, not the finite test.

Archive lenses: [compensated factorial cumulants](https://github.com/eliottcassidy2000/math/blob/8489cdea5934e259b9b0eebd9bb30db849a1e101/research/nemenyi-erdos25-rare-mark-cumulants-compensated-poisson-limit.md), [reference-permutation tiles](https://github.com/eliottcassidy2000/math/blob/8489cdea5934e259b9b0eebd9bb30db849a1e101/04-computation/tiling_fourier.py), [first-return isolation](https://github.com/eliottcassidy2000/math/blob/ea527990b8322a229b4172e00a4cfc023ce7ab9f/01-canon/theorems/THM-1770-the-localisation-lemma-as-first-return-renewal-and-the-pair-only-closure.md). Littlewood's [forward/reverse succession Poisson expansion](https://github.com/eliottcassidy2000/each-problem/commit/75e6b7c7a5bf2b7b8e133cc46536aee342183143) contains interaction terms from opposite-directed marks. Here the interaction is excluded spatial overlap and its exact length k+1, giving the explicit negative correction. Neither calculation is a statement about prime adjacency or a forbidden H spectrum.
