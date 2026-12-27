# High-fugacity endpoint bank: uniform TV threshold and critical laws

The [fixed-fugacity endpoint-bank result](https://github.com/eliottcassidy2000/each-problem/commit/9e1cb3b78eee8300ea343dbdfcf4f417facd1c4e) distinguishes absolute total variation from relative rare-event accuracy. Here we let fugacity x grow with path length n, equivalently t↑1, delta=1−t↓0, with n→infinity. This is a mathematical hard-core calculation, not a conductivity claim.

Write s=(-t)^n and q for independent Bernoulli(t) endpoints. Denote the two offdiagonal cell probabilities of the exact path law p by b=p10=p01 and of q by b0=t delta. The exact ratio is

    c_n=b/b0=(1+s/t)/(1−t²s).
    L = b0(√c_n−1)² = (√b−√b0)².

The squared Hellinger sum (without the conventional factor 1/2) satisfies

    sum_i (√p_i−√q_i)² = (2+o(1)) L.

Indeed the two offdiagonals contribute exactly 2L. Their probabilities tend to zero even in the even-parity high-fugacity regime (b=O(delta+1/n)). The 11 difference is O(b−b0) in absolute value, with both probabilities tending to one. The exact 00 difference divided by b−b0 is −delta(1−t²)/(1+t³)=O(delta²). Since q00=delta², its squared Hellinger contribution is O(delta²)(b−b0)². Both contributions are o(L), because (b−b0)²=L(√b+√b0)²=o(L).

For k independent copies the Hellinger affinity is (1−(1+o(1))L)^k. Therefore total variation tends to zero iff kL→0, and tends to one iff kL→infinity, using the standard affinity inequalities in both directions. At the finite nonzero scale the distance stays bounded away from both extremes.

## Critical laws

The offdiagonal indicator alone asymptotically preserves the full TV when kL is bounded. Its Hellinger squared sum is 2L+O((b−b0)²). Conditional on offdiagonal, the two configurations are equiprobable in both laws. Conditional on the complement, the additional Hellinger discrepancy is o(L), by decomposition of the full affinity; replacing that conditional law by the other one's therefore has product TV=o(1). The compressed experiment is exactly a binomial count with success probabilities 2b versus2b0 (conditional locations uniform). Hence:

1. If n delta→infinity, then c_n−1~2s and L~delta t^(2n). For k delta t^(2n)→lambda in (0,infty), the two binomial means, in their common asymptotic standard-deviation units, differ by ±sqrt(8 lambda), with k b0→infinity. The monotone likelihood ratio threshold and the binomial CLT give

       TV → 2 Φ(√(2 lambda))−1.

2. If n delta→a in (0,infty) along each parity, then c_n→c=(1±exp(−a))/(1∓exp(−a)). For k delta→lambda, the count distributions tend in TV to Poisson(2 lambda c) and Poisson(2 lambda), respectively. Their Poisson TV is the limit of the full bank.

3. If n delta→0 along even n, then c_n~2/(n delta) and b~2/n, so L~2/n. At k/n→lambda, the exact count tends to Poisson(4 lambda), the independent-model count to zero. TV→1−exp(−4 lambda).

4. If n delta→0 along odd n, then c_n~n delta/2 and b=o(delta), so L~delta. At k delta→lambda the exact count tends to zero and independent-model count to Poisson(2 lambda); TV→1−exp(−2 lambda).

Limits at lambda=0 or infinity agree with the affinity cutoff.

## Relative closure scale remains different

Adding the k individual ring-closing seams gives exact/model ratio [(1+s)/(1−t²s)]^k. When n delta→infinity, all four pointwise ratios p_i/q_i are 1+O(|s|), uniformly as t↑1; hence k|s|→0 suffices for relative accuracy of every event of positive q-probability. The closure ratio has logarithm k(2+o(1))s, showing this remains sharp for uniform relative seam probabilities: the absolute TV threshold k delta |s|² is still much weaker. If n delta→a finite positive, already one closure has nonunit relative ratio; if n delta→0, that ratio tends to infinity or zero according to parity. Thus the two observability scales can separate more dramatically as fugacity grows.

The calculation is entirely on specified named path endpoints. Neither the Bernoulli model nor the rare-event limit asserts that a different physical system is independent.
