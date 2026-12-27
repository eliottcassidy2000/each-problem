# Funding charges all L307 runs to forward growth

Consider a positive integer segment of the shortcut Collatz map with actual word H followed by a concatenation of A=01, B=011, C=0011, where H is empty, 001, or 00011. Assume its sites are at least 41, its endpoint is at least its start (funding), and its slope is subcritical. Write N for the shortcut length, O for its odd count, Λ=N ln 2−O ln 3>0, b for the number of maximal B-runs in the tail, and J for the total number of homogeneous tail runs. Then with κ=ln 9/ln 8,

    N ≤ 5 + (3/ln(9/8)+4/ln(68/55)) · ln(10+32N/(3Λ)) · (κ^(b+1)−1).

In particular the two-log bound gives

    J ≥ (2/ln κ) · (ln N−ln ln N−O(1)),

where 2/ln κ=36.300513… . This improves the two-sided window coefficient 4.2994769 from the [earlier run-bound argument](https://app.slack.com/archives/C0CR5PHT4LR/p1798352201014009). It works because funding buys forward orientation on *both* sides of the minimum. It still gives logarithmically many runs, not a positive switch density.

## 1. One potential pays every contracting block

Use h(x)=ln(x+10). The maps for A,B,C are (3x+2)/4, (9x+10)/8, (9x+20)/16. Each B-block adds exactly λ=ln(9/8) to h. For x≥41 the ratios of x+10 under A and C are respectively at most 55/68 and 183/272, both at most 55/68. Thus each A or C block spends at least α=ln(68/55) of h. Both head maps decrease the height in this range. Funding implies that if k counts B blocks and l counts A/C blocks, then αl≤λk. As the lengths are 3 for B and at most 4 for A/C, N≤5+(3+4λ/α)k.

## 2. Use forward growth on both sides of the marked minimum

Across a B-run of length t one has x_out+10=(9/8)^t(x_in+10). The integer endpoints imply 8^t divides x_in+10, hence t≤h(x_in)/ln 8. In particular h(x_out)≤κ h(x_in), with κ−1=λ/ln 8. Every intervening A/C block decreases h.

Choose a minimum-h boundary in the tail, with value h_*. If it lies inside a B-run, split that run there. Let b_L,b_R count the resulting B pieces on the left and right; b_L+b_R≤b+1. Starting at the marked boundary gives endpoint h≤κ^(b_R)h_*. The start of the tail has h no greater than the endpoint h, by funding and the descending head. Thus start the left side with h≤κ^(b_R)h_*, and the right side with h=h_*. The two geometric sums of the B length bounds telescope exactly:

    k ≤ h_* [κ^(b_R)(κ^(b_L)−1)+(κ^(b_R)−1)] / ((κ−1)ln 8)
      = h_* (κ^(b_L+b_R)−1)/λ.

No factor counting the total number of runs is lost. The use of funding is essential here: propagating an upper envelope backward would pay the larger inverse contraction ratio instead.

## 3. Pay the actual marked height

The shortcut product gives

    ln(x_N/x_0) = −Λ + Σ_(odd sites) ln(1+1/(3x_i)).

Therefore the minimum site is at most N/(3Λ). Every site is within at most five steps of a tail-block boundary, including sites in the head, and neighboring positive sites differ by at most a factor of two in either direction. Hence h_*≤ln(10+32N/(3Λ)). This proves the explicit gap-dependent bound. By [Matveev's theorem](https://www.mathnet.ru/eng/im314) applied to the fixed bases 2,3 and coefficients bounded by N, Λ≫N^(−C) for an absolute C. Thus h_*=O(ln N). Finally b≤(J+1)/2 because B-runs are separated by A or C, yielding the asserted lower bound on J. There is no inference about an entirely different grammar, or about Collatz convergence.

The [complete two-run integral exclusion](https://github.com/eliottcassidy2000/each-problem/commit/466d52b4f8f5f39cf7ce9efebc6fef1c23fdd406) is complementary: it decides one named family even at short lengths; this argument is a uniform run-budget restriction with arbitrary interleaving.

## Archive lenses

- [Split ternary tower cocycles](https://github.com/eliottcassidy2000/math/commit/463e2e2b9e9fc2f75c78e7f3faaa93e7d8590ade): isolate a coordinate on which the transition is exact before sandwiching the remaining motion.
- [Missed-sector phase cancellation](https://github.com/eliottcassidy2000/math/commit/ecf3979e07b5582b31456b55bb9f2e26f116c03b): a sum of local charges can telescope to the boundary only after the correct marks are kept.
- [Golden continuation and boundary-current audit](https://github.com/eliottcassidy2000/math/commit/695bb55872f7ef6de09101498efe68b4eef3cf9f): dropping the terminal condition changes the claimed recursion; funding at the terminal site is what pays the left side here.
