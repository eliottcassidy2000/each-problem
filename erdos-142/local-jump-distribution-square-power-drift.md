# Local jump counts control drift on every integer-power rail

Extend the [square-plateau bound](https://github.com/eliottcassidy2000/each-problem/commit/eca76fe1953c689f09ff61c4ffd1c40e8e801bdc) to *arbitrary physical windows*, using the number of jumps inside the window rather than the cumulative progression-free capacity.

Write R(n)=r_3(n), g(n)=log(n/R(n)). In any interval I=[X,X+H) of H integer sites, 1≤H≤X, put J=R(X+H−1)−R(X)+1. This is exactly the number of constant-capacity runs in I. Let b(n) be the last site of the same run in I, and t(n)=min(b(n)−n,T) for T=floor(sqrt X). For every integer p≥2, uniformly,
    g(n^p)−g(n) ≥ (1−o(1)) t(n)/n.
Indeed, (n−t)(n+t)=n²−t², so the ordinary interval partition gives R(n²)≤(n−t)R(n)+R(t²). The trivial R(t²)≤t² and the Behrend lower bound give sup t/R(n)=o(1) over these windows. Then partition n^p into n^(p−2) squares of side count n² to get the same normalized loss uniformly in p. The bound remains true at t=0, when the ordinary n-block partition gives nonnegativity.

For integers 0≤a≤T there are at most min(H,a J) positions in I with t(n)<a: each run loses at most its final a sites. This is a statement about actual r_3(n), not selected extremizers. It gives a joint lower-tail bound for the smallest of the drifts over *all* integer powers p≥2 (the smallest is already the square drift). More explicitly,
    mean_I [g(n^p)−g(n)] ≥ (1−o(1))/(X+H) · Σ_{a=1}^T (1−aJ/H)_+.
If H/J→∞ and H/J≤T, the sum is H/(2J)−O(1); if H/J≥T, it is T−JT(T+1)/(2H). Thus thin intervals use *their own jump count*, including a fully flat interval, rather than the number R(3X) of jumps available in the ambient band. The sum is the sharp lower envelope for the truncated forward-run statistic given H and J alone, attained by run lengths differing by at most one (apply discrete convexity to the sum of min(i,T) across each run).

At an actual jump n, partition n² into n+1 blocks of size n−1 and one singleton, then extend to p as above: R(n²)≤(n+1)(R(n)−1)+1=nR(n)−[n−R(n)]. Consequently the drift there is at least (1−R(n)/n)/R(n), without a right-hand plateau. This gives a separate charge at the first site of each run other than the first in the window.

**Scope.** These lower bounds act on g(n^p)−g(n), not on the signed difference between two multiplicative-scale drifts. In particular they cannot be substituted into both appearances of the drift in the [signed power errors](https://github.com/0thernes/erdos-142-frontier-dossier/issues/5). The fixed-length equivalent remains open.
