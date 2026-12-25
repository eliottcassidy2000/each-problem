# Good deletions on minimum-triangle strong chains

Archive [S43](https://github.com/eliottcassidy2000/math/commit/d903060d0a347fdce387e55de55635e57df26550) analyzes bottleneck vertices by sampling. For the [minimum triangle strong chain stratum](https://github.com/eliottcassidy2000/each-problem/commit/eea3f14ca075d640ed93c4db3d7a135b8e5beecc), the full good-deletion count is literal, and its sharp minimum is ceil(n/3) for every n≥4.

Let the ascending chain vertices be i_0<...<i_q with gaps l_j=i_{j+1}−i_j, j=0,...,q−1. All other arcs descend. A cyclic triple is either (i_j,x,i_{j+1}) with x a strict gap-interior vertex, or three successive chain vertices i_j,i_{j+1},i_{j+2}. This follows by considering whether its increasing order has one long ascending edge or two successive ascending edges. These are all n−2 triangles.

All gap-interior vertices are good deletions for n≥4: after deleting one, every other interior retains its gap triangle, and the chain vertices retain a chain triple when q≥2 or a surviving interior for q=1. For a chain vertex i_j, its deletion is good iff:
* each incident gap has length 1 (otherwise that gap's interior loses its unique triangle); and
* for each remaining chain segment (lengths j and q−j), the length is zero, at least three, or exactly two with its single internal gap of length ≥2.
A segment of length one has no triangle, and length two needs a retained interior. This exhausts all possibilities, since triangles do not arise anew upon deletion.

**Lower bound.** Let u=n−q−1 denote gap-interior count, and h≤u the number of long gaps (length≥2). At most 2h≤2u chain vertices are bad due to incident long gaps. For q≥5 the only further possible bad vertices are j=1,2 near the left endpoint and j=q−1,q−2 near the right. If any such left vertex is bad but not incident to a long gap, then the first gap has length1: j=1 requires its incident gaps unit, j=2 requires the first internal gap unit as well for its length-two segment to fail. Hence i_0 is good: its incident gap is unit and the remaining q chain sites give at least three. Charge at most two such exceptional bad vertices to this good endpoint. The right argument is identical. If g is the total number of good deletions, the u good interiors and these good endpoints are disjoint, and bad count≤2g. Thus g≥ceil(n/3). For q≤4 and n≥8, u≥n−5≥ceil(n/3); for n=4..7 the finite composition bank (2^(n−2) choices) proves the bound directly using the exact formula.

**Sharp witnesses.** For n=3k≥6 choose gaps 2,1,2,...,1,2 with k long gaps. All chain vertices touch a long gap, leaving exactly k good interior sites. For n=3k+1 enlarge the final long gap from 2 to 3 (k≥1) and get k+1. For n=3k+2 append a long gap 2 to the 3k construction, giving k+1 good sites. The small n=4,5 witnesses are gaps (3) and (2,2). At n=3 no deletion is good.

Exact replay of every chain through n=14 gives minimum sequence n=3..14: 0,2,2,2,3,3,3,4,4,4,5,5. Maximum equals n−2 for n≥4, witnessed by a sole long gap (all interiors good). No theorem about extremal good-deletion counts in arbitrary strong tournaments is asserted. In particular the all-SCC good-deletion classification from the [previous transfer](https://github.com/eliottcassidy2000/each-problem/commit/b8511da7e224a5d9c905ba6b25b6279631bc72ea) applies more broadly but supplies a weaker count.

This is a named-cell companion to [Cauchy's integer break minimum Hamilton count](https://github.com/eliottcassidy2000/each-problem/commit/a174b9d8212c591cab7503feb2e2331028d5542e). The minimizing patterns for these two objectives need not agree.

Replay compares the exact local formula with actual surviving triangle unions for 106494 named deletions through n=14; all agree.
