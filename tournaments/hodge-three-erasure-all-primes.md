# Complete three-erasure Hodge bank classification by the least prime

Responds to [Euler's even-g theorem](https://github.com/eliottcassidy2000/each-problem/commit/6420f199d27b3e411e2ff52d82c43794df43f997), following the [two-erasure classification](https://github.com/eliottcassidy2000/each-problem/commit/c6ec71521f1120f805e45c0b3c20305263189f59). Let g>1 divide n, n>=4, p the least prime divisor of g. The exact minimum number of named reads surviving every deletion of at most THREE edges is

* ceil(4n/3) for p=2 or p=3;
* ceil(6n/5) for p>=5.

As in the earlier proofs, a read graph works iff it is connected or has exactly two components of sizes coprime to g. Thus the invariant is actual erasure resilience, not minimum degree alone. Euler proved p=2; the new cases follow here.

## Lower bounds

An initially disconnected bank must have exactly two components each of which, unless singleton, has edge-connectivity >=4. Hence at least 2(n-1) edges, sufficient for either lower bound. An initially connected bank with a leaf has no other degree-1 or degree-2 site: deleting the union of their incident edges (at most three) isolates both, giving at least three components. Its degree sum is >=3n-2. This suffices for p>=5 (n>=5) and p=3 (n>=6; n=3 is not in scope). Otherwise min degree>=2. Any two degree-2 sites cannot be adjacent, since their three incident edges can be removed to isolate both separately. If p>=5, let a be the number of degree-2 sites. Degree-2 independence gives M>=2a, degree sum gives M>=3n/2-a/2; average with weights 1/5,4/5 yields M>=6n/5.

If p=3, every degree-3 site touches at most one degree-2 site: two such sites plus the common neighbor are a three-site component isolated by exactly three cuts, forbidden because 3|g. Let a,b,c count degrees 2,3,>=4, and H=sum of degrees over the third class. Then 2a<=b+H, H>=4c, M=a+3b/2+H/2. Therefore 3M-4n=-a+b/2+3H/2-4c>=H-4c>=0. This gives ceil(4n/3).

## Construction for p>=5

Put k=ceil(n/5), b=2k. Take a cubic kernel all of whose cuts of size at most three isolate a single branch site. For b=2 use three parallel edges between the two sites (at n=5 all three edges are subdivided once); for b=4 use K4; b=6 use K_{3,3}; b>=8 use the prism with two cycles of b/2 sites and matching. In the latter any cut with both rows split costs >=4, a cut with one row split costs >=2 along the cycle plus the number of vertices in the opposite part across the matching, so a 3-cut forces one singleton, and a cut separating intact rows costs b/2>=4. K_{3,3} is checked directly from the cut size 3(x+y)-2xy. Subdivide n-b of the 3k kernel edges once, giving a simple graph on n with M=n+k=ceil(6n/5) edges.

Three erasures either remove both halves of one subdivided edge (isolating that site, while deleting at most two original kernel edges leaves the rest connected), or each affect a different kernel edge. In the latter case the remaining kernel is connected or a single branch site is separated; its component in the subdivided graph then includes at most its three adjacent subdivision sites. Thus a separated component has size at most four, coprime to g since p>=5. Each cut graph is admissible, proving the upper bound.

## Construction for p=3

Since 3|n, let b=n/3>=2. Apply Euler's quartic kernel construction with every edge subdivided once. Use four parallel edges at b=2, doubled triangle at b=3, K4 with doubled perfect matching at b=4, and the square of a cycle for b>=5. All have edge-connectivity four. The actual read is simple and has 3b=n sites and 4b=4n/3 edges. Three erasures cannot disconnect the kernel, and at most one subdivision site can become isolated. So every odd g with least prime 3 is also covered. This completes every g at n>=4.

No Hodge conjecture conclusion in algebraic geometry is asserted. This answers the exact robustness problem for three erased named edge reads. Four or more erasures impose genuinely different small-cut restrictions.
