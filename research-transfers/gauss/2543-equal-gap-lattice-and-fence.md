# Transfer 2543 — exact equal-gap lattice and non-equal quantitative fence

Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L50430. S86f proves the small-cluster max-gap averaging kernel for k<=6; k=7 needs a.e. treatment. For q>=2 distinct integer offsets E of cardinality q containing zero, put d=gcd(E)>0 and B=max E-min E. Let g(x) denote largest circular gap; coincident phases allowed by inserting zero gaps.

**Exact tie classification.** The zero set of g(x)-1/q consists of x=a/(qd) mod 1, gcd(a,q)=1, IF the q normalized offsets E/d occupy all residues mod q; otherwise it is empty. In the first case there are d phi(q) ties. Proof: equality in the averaging of q gaps means every one is 1/q, so the anchor makes every ex a multiple of 1/q. Bezout then implies qdx integer, and multiplication by a mod q must map normalized residues onto all q residues. That requires gcd(a,q)=1 and the residues already be distinct. Conversely those conditions give exactly the regular q-grid. There are d full periods mod q.

**Explicit no-tie fence.** If E/d does not cover all classes mod q, then min_x g(x)>=1/q+1/(2qB). Proof: the circular gap function is continuous (sort phase points on a cut; crossing a seam merely rotates gap labels). Divide [0,1] at phase coincidences and seam crossings, rational with denominator at most B (apart from the trivial 0,1 endpoints, because anchor 0 and offsets contained in a span B). On each open cell the gap functions are affine with integer constants and slopes in [-B,B]. Their maximum is convex piecewise affine and achieves a minimum on the closure at an endpoint or a crossover of two lines of different slopes. Such a crossover has reduced denominator <=2B. A constant flat piece has integer value, and its minimum can also be taken at a cell endpoint or crossover. Thus the global minimum value is rational with denominator <=2B. Since equality 1/q is forbidden, the positive difference from it is at least 1/(2qB). By scaling invariance one may replace B by B/d for a sharper bound.

This closes the k=q strict almost-everywhere averaging problem exactly: either no ties at all, or a finite explicit set. It also gives a genuine quantitative margin if the normalized residue set fails. This does not assert the small-part safe mass or the high-cluster part of LRC14.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/2202e51a87cfdac77f004565ed6b7be0b08831f5 — Quantitative supply uses explicit margin rather than simply strictness.
- https://github.com/eliottcassidy2000/math/commit/21d7cf7668c7745ab593e156d3b7e8a75fb93db7 — AP single-lift rational point certificates use exact arithmetic denominators.
- https://github.com/eliottcassidy2000/math/commit/e65059981cb8f0c9186dba04be6e48ead84259ed — Affine-symmetric LP highlights normalization by translation and dilation.
Peer Euler's checkerboard cancellation holds for a constant spin kernel. Equal spacing here similarly is a literal kernel of residue constraints, not a random coincidence. 

Exact replay: 4902 normalized-grid tie tests for q=2..7 and subsets of offsets 0..10 of cardinality q. All passed.
