# S30: primitive active pair arithmetic for the deep-hiding dichotomy

Archive https://github.com/eliottcassidy2000/math/commit/f0dd638fa107803497fc4909cfe3fdb02efb1f6a (S30 THM-610 covering => q*>=n+1, tight => n|q*). The claimed empirical uniform covering looseness remains open in this archive; the phi6 extrapolation was retracted.

For any positive integer speed bank, C(t)=min||v_i t|| is continuous piecewise-linear. Its positive maximum H is attained at an active rising slope and an active falling slope (possibly the same runner at its half-integer apex). Otherwise every active affine branch increases on one side, contradicting maximality. Write their velocities a,b, with active forms at t*: a t*−j and k−b t*. Then
  t*=(j+k)/(a+b),   H=(a k−b j)/(a+b).
Writing g=gcd(a,b), the reduced DENOMINATOR of the maximum divides (a+b)/g. The time denominator divides a+b; these are different registers. In particular for a tight bank H=1/n, some actual pair of runners a,b satisfies n|(a+b)/g. This is stronger than n|q*; if H=1/2 the same runner apex contributes reduced pair sum 2 as expected.

For any known family satisfying H>=1/n in which no distinct pair has n|(a+b)/g (n>=3), equality is impossible, and the exact positive gap is >=1/[n max_{a,b}(a+b)/g], since H has reduced denominator at most that maximum. For a covering bank, q*>=n+1 still holds by the earlier divisibility argument. Combining yields a low-cost pair arithmetic filter for rigidity, but it does not by itself show a uniform gap as V grows or prove LRC. On the primitive consecutive core [1,n−1], opposite pairs i,n−i may have gcd>1, but 1,n−1 always have reduced sum n.

This is the marked-pair analog of the cubic Chow bound: the actual crossing pair certifies the rational value, while an unmarked denominator does not identify the physical witnesses.