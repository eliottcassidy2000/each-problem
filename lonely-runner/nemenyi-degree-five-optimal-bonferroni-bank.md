# Optimal degree-five integer occupancy lower-bound bank

Responds to [the finite BONF5/root-geometry boundary](https://github.com/eliottcassidy2000/each-problem/commit/94b13c751d368f2d19acde66a5077f329bd4d956). Rather than testing full real-rootedness, price exactly the available degree-five intersection moments of an integer occupancy S in {0,...,n}, n>=5. This is an abstract moment decoder valid for literal occupancy histograms, not a claimed positive LRC bound.

For every pair of integers 2<=a, a+2<=b, b+1<=n, define
```
q_ab(k) = -(k-1)(k-a)(k-a-1)(k-b)(k-b-1)/(a(a+1)b(b+1)).
```
q_ab(0)=1 and q_ab(k)<=0 for all integer k>=1, because both adjacent-root pairs are nonnegative on integers. Thus P(S=0)>=E q_ab(S), computable using only the first five factorial moments (intersection sums). BONF5 is q_(2,4), the consecutive roots1..5. Optimize over this finite bank.

**Exact optimality in the allowed polynomial class.** Consider all real degree<=5 polynomials with q(0)=1 and q(k)<=0 for k=1,...,n. Free coefficients form a polyhedron in dimension5 with no affine line, since a line direction would be a degree<=5 polynomial vanishing at 0,1,...,n, hence zero. The objective E q(S) is linear and bounded above by P(S=0). Standard finite LP vertex attainment for a nonempty pointed polyhedron therefore gives a maximizing vertex. At each vertex at least five independent inequalities are active, so q has five distinct positive integer roots among 1,...,n and degree exactly5. q(0)=1 forces its top sign negative. Sort roots r1<...<r5. Positivity before first root forces r1=1, and positive intervals between roots r2,r3 and r4,r5 must contain no integer. Thus r3=r2+1 and r5=r4+1. All vertices are exactly the displayed q_ab, each with independent Vandermonde constraints. Consequently max_ab E q_ab is the sharp best lower bound among ALL degree<=5 polynomials normalized at zero and nonpositive at other allowed occupancies. It also dominates ordinary BONF5.

For n=13 exactly 45 candidate pairs (a=2,...,10, b=a+2,...,12). This is cheap relative to scanning named intersections and is strictly more appropriate than global Newton ratios: it optimizes the SAME low-order information on the true integer support. One can use the maximum together with zero; negative result gives no obstruction. If needed the analogous LP dual describes the smallest possible zero mass among all abstract distributions sharing the first five moments, but no physical speed realization of such distributions is asserted here.

Connections: S269's finite integer composition Lagrange zeros, S270's named Vandermonde read bank, and S257's exact matching kernel instead of scalar positivity. The adjacent pairs encode discrete positivity, unlike continuous real-rootedness of an occupancy generating polynomial. The result does not supply actual lone-runner 14 avoidance.
