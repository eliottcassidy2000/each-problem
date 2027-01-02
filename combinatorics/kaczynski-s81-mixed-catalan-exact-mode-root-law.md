# S81: all columns of the mixed Catalan triangle, exact modal ternary count and limit

Actual source read to EOF: math/04-computation/catalan_triangle_23.py at 7aa86d85a019c1b5744e217af7c38e608234b470, S81 close 1c6cd7737fa1bdb611c720e3950099d686f591ef. The source searches for t=1 and higher columns. The literal rooted ordered-tree model gives all columns at once.

For n leaves, b binary and t ternary nodes, b+2t=n−1, total N=n+b+t. Preorder outdegree words in {0,2,3}, subtract 1 from each degree; their sum is −1 and exactly one cyclic rotation satisfies the Łukasiewicz path condition (cyclic lemma; period cannot be proper since sum−1). Thus
    T(n;b,t)=(N−1)!/(n! b! t!).
For t=1 this is binom(2n−3,n−3) exactly. For root type q=2 or3, delete the root and obtain an ordered forest of q trees with remaining outdegrees. The forest cycle lemma (sum of increments −q) gives q/(N−1) times its remaining multinomial count. Dividing by the tree count yields the exact conditional root probabilities 2b/(N−1) and 3t/(N−1). In particular at n=4 the 5 pure binary trees and 5 mixed trees split into seven binary-root and three ternary-root, not just a total ten.

## Exact mode, not a numerical fitted peak

Write m=n−1 and let w_m(t)=T(n;m−2t,t) for 0≤t≤floor(m/2). Then
    w_m(t+1)/w_m(t)=(m−2t)(m−2t−1)/[(t+1)(2m−t)].
For legal adjacent t the numerator decreases strictly, denominator increases strictly, giving strict log-concavity (when there are ≥3 terms). More strongly the difference of numerator and denominator factors EXACTLY:
    5(t−m)(t−(m−3)/5).
Thus the mode is floor((m−3)/5)+1 for m≥3, with the preceding integer tied iff (m−3)/5 is integral. For m=0,1,2 direct evaluation gives mode0. The t-distribution is concentrated around m/5, not m/3 or m/2.

## Asymptotic fluctuation and root geometry

Under uniform choice of an ordered mixed tree with n leaves, let T_m be its ternary internal count. For t=m/5+O(sqrt m), the log ratio has the uniform expansion
    log(w_m(t+1)/w_m(t))=−(100/(9m))(t−m/5)+O(1/m+(t−m/5)^2/m²).
Indeed differentiating the four logarithms at m/5 gives
 (−2/(3m/5)−2/(3m/5)−1/(m/5)+1/(9m/5))=−100/(9m).
Summing the expansion about an integral mode shows on each bounded rescaled window
    w_m(t)/w_m(mode)→ exp(−50 x²/9), x=(t−m/5)/sqrt m.
For a fixed central interval, e.g. m/10≤t≤3m/10, the ratio's log derivative is negative of order 1/m uniformly (the negative terms dominate the positive 1/(2m−t)); hence ratios yield a uniform Gaussian majorant. Outside that interval monotonicity gives geometric tails with a ratio bounded strictly below one as one moves away from the mode, starting at exponentially small mass. Riemann summation and the same majorant, which also controls squared deviations, prove
    (T_m−m/5)/sqrt m ⇒ Normal(0,9/100),
    Var(T_m)~(9/100)m.
The exact conditional root-type probability therefore tends to
    3(m/5)/(2(3m/5)+3m/5)=1/3.
This gives a concrete probabilistic explanation of the (2,3) split, rather than an arithmetic identification with Petersen vertices. The source's triple Catalan root contribution in the single-ternary column also follows from the forest count: for t=1 the probability is 3/(2n−3), equivalent to the classical [x^a]C(x)^3 = 3/(2a+3) binom(2a+3,a).

No relation to ordinary Collatz convergence or general Chan–Pak realization is asserted here.
