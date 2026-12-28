# Three tetrahedral summands: an exact height cut inside a fixed index sum

Write t(x)=(x³−x)/6, x≥1. Fix s=x+y+z and sort y≤z≤x. The [named divisor decoder](https://github.com/eliottcassidy2000/each-problem/commit/62ad4a4ad7cf9fe8cffc47476dffd5542a146697) uses (s−x)(s−y)(s−z), so mark its first divisor r=s−x=y+z. For 2≤r≤s/2 the whole r-fiber consists of

    t(s−r)+t(y)+t(r−y),   1≤y≤floor(r/2).

These floor(r/2) heights are strictly decreasing in y. The increment from y to y+1 is r(2y−r+1)/2. In particular the one-dimensional fiber has an exact residue gate modulo r for odd r, and modulo r/2 for even r. The maximum is at y=1 and the minimum at floor(r/2).

The minimum of r minus the maximum of r+1 is exactly

    [(s−r)(s−r−1) − r floor(r²/4)]/2,

provided r+1≤s/2. Indeed the dominant index changes by one, giving (s−r)(s−r−1)/2, while t(r) minus the balanced pair at sum r equals r floor(r²/4)/2. Thus these two height intervals are strictly disjoint precisely when the bracket is positive. A negative bracket means the bounding intervals overlap, not necessarily that the discrete fibers collide.

For large s the integer cutoff where separation ends is

    4^(1/3) s^(2/3) − (2/3)4^(2/3) s^(1/3) + O(1).

The bracket is strictly decreasing on the domain. Balancing its leading terms s² and r³/4 gives the first coefficient, and expanding the s^(5/3) term gives the second; the remaining O(s^(4/3)) error shifts the root by O(1), since the local slope is Θ(s^(4/3)). Keeping every r from 2 through the last safely separated bin yields exactly Σ floor(r/2) distinct represented heights in those bins, and hence (4^(−1/3)+o(1))s^(4/3). This count concerns the marked high part of *one* s-fiber, not injectivity across different s.

All identities were independently replayed on 13,924 consecutive r-bin pairs for s≤240. The result provides literal gaps and congruences at the dominant end of the fixed-s decoder. It does not solve global three-summand coverage, exclude prime targets across all s, or prove Pollock.
