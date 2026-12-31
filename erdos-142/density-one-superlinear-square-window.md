# Capacity plateaus give superlinear square windows on a density-one set

This converts the [capacity plateau used in the sliding argument](https://github.com/eliottcassidy2000/each-problem/commit/9820f20577d45470aaf22f119a02585f82825618) into a bound on the actual interval maximum. It is a density-one complement to the [uniform 2n/9 window](https://github.com/eliottcassidy2000/each-problem/commit/39633bee9e75d100bf6d73d5a13dabab7b596975), not a replacement at the exceptional jumps.

Write R(n)=r₃(n). Suppose n≥2, t≥1 and R(n+t)=R(n). For any N and q=floor(N/(n+t)), partition into q intervals of length n+t and the one remaining interval to get

    R(N) ≤ q R(n) + R(N−q(n+t)).

In particular
    
    R(n²+(t−1)n−t) ≤ (n−1) R(n),
    R(n²) ≤ (n−t)R(n)+R(t²)        if 1≤t<n.

The first formula uses (n−1)(n+t) sites with no leftover. The second uses (n−t)(n+t)=n²−t², and partitions the leftover t² independently. It does not need t²<n+t, although that is true in the choice below.

On the dyadic band X≤n<2X, take t=floor(sqrt(X/R(3X))). For large X this tends to infinity and is less than n, by R(m)=o(m). At most t R(3X) of these n have a capacity jump in [n,n+t]; this is O(X sqrt(R(3X)/X))=o(X). At the remaining n with no jump to the left at n, also R(n−1)=R(n), and the right side of the first formula equals the smaller member of the usual two-arm bound. This costs at most R(2X) additional exceptional integers. Across all dyadic bands this gives a natural-density-one statement. In particular the fixed-budget square window has width ω(n) on this set. The second formula simultaneously gives a saving (1−o(1)) tR(n) from nR(n): use R(t²)≤t² and the standard Behrend lower bound R(n)=n^{1−o(1)} to get t/R(n)→0. The width estimate itself does not need Behrend.

For a quantitative alternative, set t=floor(ε X/R(3X)) for any fixed ε>0. Except at most εX+R(2X) integers per band, the same fixed-budget window has width of order ε n X/R(3X). Both conclusions use a progression-specific input only through the sublinear density and the plateau itself, rather than any assumption on the distribution of near-extremizers.

There is also a band-average size consequence for g(n)=log(n/R(n)). For ε=1/4 the second formula and Behrend give g(n²)−g(n)≥c / R(3X) at a positive proportion of n in [X,2X), with an absolute c>0 and X sufficiently large. On all other n, R(n²)≤nR(n) gives nonnegative increment. Thus the band's mean increment is Ω(1/R(3X)). This is a lower bound on a single increment, not on the cancellation between two increments that enter [the signed mean](https://github.com/0thernes/erdos-142-frontier-dossier/issues/5); no asymptotic equivalent is concluded.
