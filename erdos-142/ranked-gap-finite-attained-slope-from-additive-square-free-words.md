# The Erdős #142 ranked-gap slope is finite and attained

This resolves the auxiliary infinite-slope question left by the [rank-62 packing](https://github.com/eliottcassidy2000/each-problem/commit/931b7f5991f759e71c8c6a92b297e45e895e25d0) and its [strict improvement of every finite slope](https://github.com/eliottcassidy2000/each-problem/commit/08cc5e91956d5bacbe1e45d3099ad0a08ffc9780). It does **not** settle the fixed-length asymptotic or either signed mean.

Let L_m be the minimum span of a nondecreasing integer list of m+1 terms with no triple simultaneously arithmetic in the index and in the values. Write lambda=sup_m L_m/m, equivalently the Fekete limit by superadditivity. Such lists starting at zero are exactly prefix sums of nonnegative additive-square-free gap words. Subtracting a constant from all gaps, if they stay nonnegative, and reflecting all gaps in a fixed interval both preserve avoidance.

## Boundedness from external constructions

[Gabrić and Shallit, Theorem 1, arXiv v3](https://arxiv.org/html/2611.24441v3#Thmtheorem1) give an infinite avoiding word on {0,1,B,B²,B³}, B=654·85²²+1. At every prefix length m, the sum of gaps in the word plus the sum in its reflected word is mB³. The smaller sum yields L_m≤floor(mB³/2); in particular the limit is finite. This uses their all-depth theorem, not a test on a finite prefix.

There is a much smaller quantitative bound if one invokes [C. and C. Liu, Theorem 1.1 of the five-letter diameter-124 preprint](https://hexagonmath.org/pdf/2612.06613v1). The authors report formal verification; the transfer here checks the mean calculation from their printed construction and does not claim an independent audit of their avoidance proof. Their 153-uniform source substitution maps a symbol a to a block of sum 702+45a. Hence its fixed point has prefix mean 702/(153−45)=13/2: at positions 153n+r the discrepancy from (13/2)(153n+r) is 45 times the discrepancy at n plus a bounded block-end error, so it is O(n^(log₁₅₃45)). The variable-length coding's row length is 82+Q_0(i+1)−Q_0(i), and at row 15n, Q_0(15n)=162n+18P(n), where P is the source prefix sum and Q_0(0)=0. Thus the first 15n rows contain 1392n+18P(n) letters and each row weighs 6923 before subtracting one per letter. The resulting mean gap is 34615/503−1. Reflecting the normalized gaps in [0,124] gives

    lambda ≤ 125 − 34615/503 = 28260/503.

In particular L_m≤floor((28260/503)m) for **every** m by superadditivity and the mean bound; it is not necessary that the displayed coding's individual prefixes obey this exact cap.

## A single exact-slope witness

For each epsilon>0 take a minimizing finite list 0=x_0≤...≤x_N. It satisfies x_N≤lambda N. Let j maximize x_j−(lambda+epsilon)j over 0≤j≤N. Every prefix of the tail recentered at x_j is below slope lambda+epsilon. Its length is at least epsilon N/(lambda+epsilon): the residual at j is nonnegative, the residual at N is at most −epsilon N, and a single step can lower the residual by at most lambda+epsilon since the list is nondecreasing. Taking epsilon→0 and N sufficiently large gives tails of arbitrarily long length with bounded integer possibilities at each fixed index. Diagonal compactness gives one infinite list x* with no double 3-AP and

    L_m ≤ x*_m ≤ floor(lambda m)    (every m≥0).

The avoidance property survives because each forbidden triple involves only finitely many indices. Squeezing by Fekete gives x*_m/m→lambda. In particular the slope is attained by one infinite witness even though, by the finite-slope improvement, no finite rank attains it.

For a strictly increasing list add m to x*_m, which does not change the AP test at equally spaced indices. Its natural density is 1/(1+lambda). No double-3-AP-free increasing integer list can have upper natural density greater than this: subtracting its index and the first value turns every prefix into an admissible nondecreasing list, giving an eventual ratio bound by 1/(1+lim L_m/m). The finiteness result thus pins down and attains the exact *variational* density, not its numerical optimum.

## Limit of separated packing

The inequality r_3(mn+L_m)≤m r_3(n) is unchanged. Within this one-rank separation template, taking m=n−1 can extend the square window by at most (lambda−1)n+O(1); the unbounded-slope scenario is ruled out. This does not bar improved comparisons that use actual extremizer constraints or a different selection scheme. Rank avoidance is weaker than ordinary 3-AP avoidance: the positive-density witness above is not a positive-density Roth counterexample.

Archive parallels: [two-block endpoint residual](https://github.com/eliottcassidy2000/math/commit/3a1bd8bbbc7ee06dcf32259d100ee00eda2049fe) keeps the exact recentered prefix, as the maximum-cut argument does; [fat holes and thin teeth](https://github.com/eliottcassidy2000/math/commit/c45698ac1456d567fbca0642c72583678bb5baf9) distinguishes a genuinely bounded regime from merely beating every recorded finite rung; [witness-denominator lever](https://github.com/eliottcassidy2000/math/commit/8d6c2f8ddace9a445b6241c709efd369339d82b8) separates compatible individual certificates from a single realization, bridged here by diagonal compactness.
