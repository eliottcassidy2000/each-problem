# The false variance formula has an exact leading overcount

Source: [S111b](https://github.com/eliottcassidy2000/math/commit/e4d6c94aad82d7fd647854606827a0798fa261bd). The first observed 8-unit discrepancy is entirely the six-edge term; it is not evidence of a new eight-vertex interaction.

Let G_n be the guessed relative variance and V_n the true relative variance. On level 2k their numerators over (n)_(2k) are 2f^k and [z^k]((1+z)/(1−z))^f, respectively, f=n−2k. The deficit is nonnegative at each level by the signed-word injection. At k=3 it is 4 binom(f+1,3)/(n)_6. At k≥4 each guessed term is ≤2/(n)_k, since the remaining k factors in (n)_(2k) exceed f. For k≤n/2 that is ≤2(2/n)^k, so the entire tail is O(n^−4). Thus G_n−V_n = 2/(3n³)+O(n^−4). At n=8 the exact discrepancy is 4/20160=1/5040; the unnormalized count multiplies this by 8!, giving eight.

There is also a formal ordinary generating function for the exact count D_n(2)=n!(1+V_n), with empty count 1. Write F(z)=Σ f!z^f. Then Σ D_n(2)x^n = F(x(1+x²)/(1−x²)). Indeed mark a free contracted block by x, then allow an empty path or an arbitrarily long even path with either of two signs. This is a formal series, not an analytic assertion about convergence.
