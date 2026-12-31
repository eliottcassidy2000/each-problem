# A two-long-cycle triangle and the proportional cutoff for permutation parity

Use the [exact short-cycle parity TV formula](https://github.com/eliottcassidy2000/each-problem/commit/7f374a1f0084fe2c5a1bdf8c2d862bc6ace0cbc9) for the even versus odd laws of (C_1,...,C_b) in S_n. Let a_m=[z^m] exp(sum_(j<=b) z^j/j), with a_m=0 for negative indices. The exact first ambiguity at n=2b+2 extends across the whole window n<=3b+2:

    1 − TV_(n,b) = sum_{i,j>=b+1, i+j<=n} 1/(ij).

Below 2b+2 the sum is empty. The loss in classification success probability is half this triangle sum. If l=n−2(b+1)>=0 with l=o(b), it is

    1 − TV_(n,b) = (l+1)(l+2)/(2(b+1)^2) · [1+O(l/b)],

so a growing excess over the deterministic threshold incurs a quadratic normalized loss, not a discontinuity.

## Exact finite proof

Fix the observed short vector, leaving m sites unobserved. When m>2b+1 and m<=3b+2, the residual can have one or two long cycles, always of opposite signs. The one-cycle weight is 1/m, and the two-cycle weight is (1/2) sum_{i+j=m, i,j>b}(ij)^−1. The latter equals (1/m) sum_{i=b+1}^{m-b-1} 1/i, and this is <=1/m since the interval has at most b+1 sites. Thus the Bayes error on that short vector uses exactly the two-cycle side. After summing the short vectors of a given m, the additional factor is a_(n-m)=1, since n−m<=b. TV loses twice the Bayes error; this cancels the 1/2. For n=2b+2 the formula gives exactly 1/(b+1)^2. When l grows slowly, all factors in the lattice triangle are (b+1)^−2 times 1+O(l/b), and there are (l+1)(l+2)/2 lattice points. An exact integer replay compared the triangle identity with the coefficient recurrence on all 1,890 instances through b=60.

## All fixed proportional cutoffs

Let rho(u)=1 for 0<=u<=1 and solve u rho'(u)=−rho(u−1) for u>1 (the Dickman function), with rho(u)=0 at negative u. If n/b->u in (0,infinity) and b->infinity, then

    TV_(n,b) -> rho(u) + integral_1^u rho(u−v)rho(v−1)/v dv,

where the integral is zero when u<=1. This follows directly from the exact recurrence: b-grid samples a_m converge uniformly on bounded nonnegative m/b to rho(m/b), since the recurrence a_m−a_(m−1)=−a_(m-b-1)/m is an Euler step on each interval of length 1. More explicitly induction on successive unit intervals bounds the error by the previous interval's uniform error times a bounded harmonic sum plus the Riemann-sum error and the O(1/b) displacement of the delayed argument. Initial error on [0,1] is zero. Now TV=a_n+sum_{m=b+1}^n a_(n-m) a_(m-b-1)/m by the exact signed coefficient identity. This is the stated integral. In the first nontrivial continuous window 2<=u<=3, a direct Riemann sum of the finite triangle gives the simplified expression

    1 − integral_1^(u−1) log(u−v)/v dv

for the limiting TV. In particular at u=2+epsilon the loss is epsilon²/2+O(epsilon³). This concerns ordinary permutations; it does not approximate parity in a proper subgroup, arithmetic prime counting, or a determinant-sign inference task.

Archive parallels: [two-touch cycle anchors](https://github.com/eliottcassidy2000/math/commit/54cf7dde3a0251f973b2dd770930cc764d4c7cf1) locate the first ambiguous observation in a different deletion model; [two translated four-cycles](https://github.com/eliottcassidy2000/math/commit/07d796a4626b8d7e4647f0676626c9fc030b703c) give an unrelated first two-component obstruction; [relative moment scaling](https://github.com/eliottcassidy2000/math/commit/c99e4a548b1f46eee96db35d675a68862ee53b1d) distinguishes a scaled loss from mere decay of an unnormalized quantity.
