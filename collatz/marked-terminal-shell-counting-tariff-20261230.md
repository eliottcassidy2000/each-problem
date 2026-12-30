# Counting obstruction to narrow-shell terminal mark steering

2026-12-30. Complements the [two-leg exact dyadic shell theorem](https://github.com/eliottcassidy2000/each-problem/commit/4113fa297219fd4872c74a46bafff23e1d0ef9df). The exponential mark budget is unavoidable for a bounded number of terminal legs if every unit mark must be available in ONE fixed-width shell from the SAME source.

Fix a positive odd unit w. A legal inverse word with k odd legs and total shortcut delay A has nominal endpoint (2^A/3^k)w. Each actual leg v→(2^a v−1)/3 is between (2^a/3)v/2 and (2^a/3)v, since 2^a v>=2. Consequently actual endpoint y satisfies
   2^(A-k) w/3^k <= y < 2^A w/3^k.
If y is in fixed shell [Y/q,Y) with q>1 and Y>w, then
   log2(Y/w)+k log2 3−log2 q < A < log2(Y/w)+k log2 3+k
(with nonstrict endpoints acceptable). Thus for fixed k, there are at most k+ceil(log2 q)+2 possible integer values of A, independent of Y,w or mark precision. For each A there are exactly binom(A−1,k−1) positive compositions into k delays, even before imposing integer legality, target residue, or unit intermediates.

Suppose every one of the 2·3^(b−1) unit marks mod3^b can be reached in this shell by at most r odd legs, total delay at most M. Then
   2·3^(b−1) <= Σ_(k=1)^r (k+ceil(log2 q)+2) binom(M−1,k−1).
For fixed r>=2 and q this forces M=Omega_(r,q)(3^(b/(r−1))). In particular for two legs the direct period-scale M=O(3^b) of the peer is order-optimal as a universal ALL-mark terminal budget for a fixed dyadic shell and a single source. Even allowing arbitrary total height rather than a fixed shell would only improve the counting exponent to b/r. The paper's one optional prep leg matters: if three total legs allowed, the necessary bound drops to square-root order. A genuinely linear budget in b requires the number of terminal legs to grow, rather than simply tightening the two-leg discrete log.

A variable-depth form follows from the elementary binomial bound: for M>=r, r>=2,
   Σ_(k=1)^r (k+ceil(log2 q)+2) binom(M−1,k−1)
   <= r(r+ceil(log2 q)+2) (e M/(r−1))^(r−1)
provided r−1<= (M−1)/2 (otherwise use 2^(M−1)). Therefore a polynomial-in-b delay budget M=b^C, fixed q and C>1, forces r=Omega(b/log b). For M=O(b), the binomial entropy bound forces r=Omega(b). This is a worst-case information requirement only, not a sufficiency theorem. It does not bound reaching one predetermined mark, a family of many different starting leaves, or Collatz convergence.
