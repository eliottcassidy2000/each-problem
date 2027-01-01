# Exact local induced-square counts on every Moser-ladder rung

Source: [monad-explorer S1 actual checkpoint](https://github.com/eliottcassidy2000/math/commit/ca86894a8f8d8e742f694d67ce06c397b22f06fa) and its verified triangle saturation. In a planar additive subgroup L closed under 60-degree rotation, suppose the set U of its unit vectors is finite of size d. The full unit-neighbor graph at every vertex is a disjoint union of d/6 six-cycles: the only neighbors of a chosen unit vector within U are its ±60-degree rotations. This gives the known d triangles through every site.

The next local graph statistic is different. **The number of four-cycles through each vertex is d(d−2)/2, of which precisely d(d−6)/2 are induced. Each edge belongs to exactly d−6 induced four-cycles.** These are local counts of actual cycles in the full additive graph, not an asymptotic density estimate for arbitrary finite patches.

## Proof

Translate the chosen vertex to 0. Any simple four-cycle 0,u,w,v,0 of unit edges has distinct opposite vertices u,v on the two unit circles centered at 0,w. Their midpoint is w/2 (the centers are equidistant from both, and the common chord is perpendicular to the center segment), hence w=u+v. Conversely any unordered pair of distinct non-antipodal units u,v gives the rhombus 0,u,u+v,v,0 with four distinct sites. This is a bijection between such pairs and unoriented four-cycles through 0. The antipodal pairs contribute d/2 exclusions, yielding binom(d,2)−d/2=d(d−2)/2.

The two possible diagonals are u−v and u+v. One is unit iff the direction angle between u,v is ±60 or ±120 degrees. Both cannot be unit, because |u+v|²+|u−v|²=4. The pairs with unit u−v number d, by the six-cycle neighbor graph. The pairs with unit u+v number d as well (replace v by −v, or use each direction's two ±120-degree partners). Thus exactly 2d cycles have a chord, and the remaining d(d−6)/2 are induced.

Equivalently induced rhombi are precisely choices from two DISTINCT root-of-unity orbits in U. Each two orbits gives 6×6=36 rhombi through 0, hence d=6h gives 36 binom(h,2). For a fixed edge 0,u, the other direction may be any unit outside u's orbit, so d−6 choices. No unit-distance embedding or finite-patch optimization is assumed beyond the full additive carrier.

## Moser-ladder consequences

For the archived nondegenerate ladder d=12+6B(t), the triangle count through a vertex grows linearly while the induced-square count is exactly 18(B(t)+2)(B(t)+1). For t=3 (d=18) there are 108 induced rhombi per vertex and 12 per edge. For t=13 (d=24) there are 216 and 18; for t=49 (d=30) there are 360 and 24. The triangular unit lattice d=6 has zero induced rhombi. Consequently the higher rungs do have a genuine new local clustering resource, even though every unit vector belongs to exactly two equilateral triangles. The quadratic resource comes from independent direction families. It does not on its own imply that a higher rung beats the best finite Moser patch.

This is the distinct direction-pair (rather than angle or degree only) counterpart of [sharp primitive taxicab allocation](https://github.com/eliottcassidy2000/each-problem/commit/1a30b1e2a41d32947152718af1fb649ec04bdc36), [marked endpoint source](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), and the archive's [triangle saturation checkpoint](https://github.com/eliottcassidy2000/math/commit/ca86894a8f8d8e742f694d67ce06c397b22f06fa). The additive-lattice assumption ensures all rhombus fourth points exist; for a finite physical patch some are absent.
