# The long-ascent input exponent also prices distinct physical images

Extend [the exact ordinary accelerated image-density rate](https://github.com/eliottcassidy2000/each-problem/commit/c0c9953f64b922c30b146b4bbdc05ff290037046), Gauss's [27-type shortcut survival exponent](https://github.com/eliottcassidy2000/each-problem/commit/b4ebd8693194a9b4b9722c31921d06747aa6a9ab), and Euler's uniform finite-height counting correction (Slack 1798521368.489429). The key extra transfer is a polynomial, not exponential, bound on the multiplicity of a surviving *physical endpoint*.

## 1. Surviving input versus surviving image

For positive odd 3-units n, write U(n)=(3n+1)/2^k with k=v2(3n+1), and let K_j=sum_{i=1}^j k_i. Put a=log_2 3. For fixed r, as n→∞ the words for which every first r odd-head iterate stays above its start are exactly those satisfying K_j<a j for j=1,...,r. Indeed the forward affine slopes are 3^j/2^K_j and additive corrections are positive; also for any physical surviving segment K_j<=j log_2(3+1/n). For sufficiently large n at fixed r this forces K_j<a j, since a j is never an integer. There are finitely many such words.

For a given positive gap word of total K, its exact dyadic cylinder among odd integers has relative density 2^-K; restricting to 3-units is independent by CRT and gives absolute density (1/3)2^-K. (The repeated forward odd/halving instructions fix the parity of the next position, so the precise valuation word fixes one odd residue modulo 2^(K+1).) Let S_r(X) count the surviving inputs through X, and J_r(X) count their distinct odd-head endpoints U^r(n). Both have densities at fixed r: for the first, a finite union of cylinders; for the second, a finite union of target arithmetic progressions truncated at affine heights proportional to X. Equivalently use the minimum-cost residue formula of the earlier note restricted to these finitely many surviving words. Denote the two densities s_r and j_r.

**Polynomial collision bound.** At a fixed endpoint y and total K, the actual starting integer satisfies
    n=(2^K/3^r)y − (1/3)Σ_{i=0}^{r−1} 2^K_i/3^i.
Every homogeneous surviving word has each summand <=1. Thus all starts in that total-cost fiber lie in an interval of length r/3 and at most 1+r/3 are possible. Distinct words describing the same start are impossible because the actual forward dynamics is deterministic. The number of distinct K values is <=a r. Discarding the finitely many low starts that fail the homogeneous criterion, we obtain
    s_r/[a r(1+r/3)] <= j_r <= s_r.
Moreover, without a fixed-depth height threshold, a genuinely surviving segment from n>=r has 2^K_i/3^i <= exp(1/3) by the same physical product bound. Its intercept range is <=exp(1/3)r/3 and its total cost <=a r+1. At most r starts below r must be treated separately. Therefore the analogous count inequality holds uniformly in X,r, with an absolute O(r²) collision bound and an additive r discarded starts. This version does not claim that the input-density asymptotic is uniform for growing r.

## 2. Exact exponential rate

Fix K=floor(a r). Since K<a r, every composition of K into r positive gaps has a cyclic rotation with all prefix K_j<a j: rotate just after the largest partial sum of k_i−a, including the initial zero. The total is strictly negative; irrationality of a makes the partial sums distinct. Thus at least binom(K−1,r−1)/r words of this total survive. Conversely count all compositions of total K'<=K. For large r the weight 2^-K' binom(K'−1,r−1) is increasing up to K, since its consecutive ratio is K'/[2(K'−r+1)] and a<2. Therefore
    (1/(3r)) 2^-K binom(K−1,r−1) <= s_r
       <= (K/3) 2^-K binom(K−1,r−1).
Stirling's formula gives
    lim s_r^(1/r) = lim j_r^(1/r)
       = σ = a^a / [3 (a−1)^(a−1)] = 0.946504576832584...
with sequential limits X→∞ before r→∞ for the densities. Since the unfiltered physical image contains the surviving one, the rate λ of its density satisfies **λ>=σ**, improving the earlier ten-block lower bound .8795 all the way to .94650 (with the established upper bound .96138).

For the ordinary shortcut T(x)=x/2 or (3x+1)/2, the exact same intercept argument applies at fixed time r and odd count k: inverse normalized intercept is a sum over odd positions of 2^i/3^(s_i+1), with s_i the prior odd count, each at most 1/3 on a homogeneous surviving tape. Thus the physical images of shortcut survivors have the same exponential density rate as Gauss's input-survival bank exp(-D(log_3 2 || 1/2))≈.96590655. The accelerated and shortcut clocks are distinct; do not compare these constants as though they referred to the same step.

## 3. Independent deeper finite weighted bank

For reference the full unfiltered minimum-cost recursion also has a sharper exact block check at depth 15: the two-state matrix eigenvalue l_15=1573905257/8589934592, giving l_15^(1/15)=.8930297258..., superseded by the analytic survival lower bound but useful for checking the clock itself.

The linear-time recursion stores an integer 2d+(2−j), j final unit residue 1 or 2. At residue y mod3^(r+1), the cost of taking an immediate inverse odd strip after one doubling is the predecessor code plus 2 (if eligible), otherwise infinity. The cost of deferring is the code at 2y plus 2. A site of minimum immediate offer has exactly that optimal code; traversing the full inverse doubling cycle obtains every other code by the minimum of the immediate offer and the prior code plus 2. Doubling is one cycle on units. This preserves the tie rule preferring final residue 2. The certified sums for target residue 1 at r=15, scaled by 2^60, are A=78161205616705536 and B=66542391032545280; target residue 2 doubles both. Reducing (A+2B)/2^60 gives l_15 above. This is a finite check, not an extrapolation.

## Provenance and limits

[27 record cylinder](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/micro_macro_descent_atlas_20261205/COLLATZ-27-RECORD-BASIS-AND-OFF-DIAGONAL-POWERS.md) retains the actual descent time rather than a projected meeting. [Ternary unit horizon](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/05-knowledge/results/collatz_ternary_unit_horizon_20261210.md) supplies the cyclic minimum-offer scan. [Inverse first-shrink target](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/research/ramanujan-collatz-inverse-quadratic-first-shrink-target-law.md) uses the analogous bounded normalized intercept on a stopping antichain; here it bounds the literal endpoint collision count for the entire surviving forward bank. The image-density law and uniform error remain separate from finding a shrinking path for each individual seed. No ordinary Collatz convergence proof follows.
