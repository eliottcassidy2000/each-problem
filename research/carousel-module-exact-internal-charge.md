# Exact internal reversal charge of a short regular carousel module

Let M={x_0<...<x_(2r)} lie in a lifted original carousel interval of span at most k, with n=2k+1. Suppose an arc reversal makes M internally regular (necessary for any module of a regular modified board). Write R for the number of internal reversals and D for the sum of their original clockwise lengths. Then

    R >= r(r+1)/2,
    D = sum_(j=0)^(2r-1) (x_(j+1)-x_j) (j+1)(2r-j)/2.

The latter is an invariant, not a bound. The original internal wins at x_i are 2r-i and final wins are r. Across the prefix through x_j the surplus is (j+1)(2r-j)/2. Internal changes within the prefix cancel and each reversal crossing that prefix reduces its wins by exactly one, so that many reversals must cross each prefix. Multiply by the physical gaps and sum. The middle prefix gives the count bound. Both formulas are simultaneously sharp as *internal* statements: reverse x_i -> x_(r+1+t) for 0<=i<=t<r. Each upper vertex x_i loses r-i wins, each lower vertex x_(r+1+t) gains t+1, and the middle is unchanged.

Consequently the minimum internal charge sum_(flips)(n-2g) is n*r(r+1)/2-2D, at fixed physical sites. For a consecutive module D=2 sum_(j=1)^r j². Also each antipodal boundary site x_0+k+j (1<=j<=2r) has exactly the first j module sites pointing to it in the direction convention reversed below: explicitly it **beats** the first j sites and **loses to** the remaining 2r+1-j. The costs of making it lose to all or beat all are j² and (2r+1-j)² respectively; these are sums of successive positive odd charges 1,3,... . Thus the subtotal of charge for a consecutive module, counting internal and unavoidable exterior changes, is at least

    n*r(r+1)/2 - 2 sum_(j=1)^r j².

For r=2 this yields 3n-10, reproducing the quintuple obstruction at excess two. More generally, for a consecutive module and a fixed excess budget c, necessary is c*n >= n*r(r+1)/2 - r(r+1)(2r+1)/3. This does not assert that a global balanced reversal achieving the subtotal exists; additional arcs may be needed to restore exterior scores.

This replaces a largest-span estimate by an exact physical prefix register in the [consecutive-module charge proof](https://app.slack.com/archives/C0CR5PHT4LR/p1798579886783269).