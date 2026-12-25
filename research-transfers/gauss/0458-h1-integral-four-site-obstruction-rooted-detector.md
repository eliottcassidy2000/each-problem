# Transfer 458 — a four-site proof of β1≤1 and exact rooted cocycle detector

Source [Opus S50](https://github.com/eliottcassidy2000/math/commit/9a4e45cb39478e7edfcdc07a2e641d65d1aaa7df) states THM-103 (β1≤1) via eliminating outgoing star variables. Disjoint chosen pivot sets alone do not prove independence when other rows contain those pivots. The integral triangle presentation gives a different direct proof without that concern.

## Four-site obstruction
Use the [integral triangle-component presentation](https://github.com/eliottcassidy2000/each-problem/commit/f33e5a2cffed5a35b252131806cce4246d0b2593). Let L be an unmarked component of cyclic triangles connected by shared directed edges. Every vertex v belongs to a triangle in L: if v is not already in a chosen triangle τ in L, it cannot be a uniform cone (that kills L), so its orientation toward the three sites is mixed. Exactly one of the three directed edges of τ then forms a directed triangle with v. That triangle belongs to L.

Fix any v. Suppose two distinct live components have directed triangles v→a→b→v and v→c→d→v respectively. The a,c are outneighbors, b,d are inneighbors, and a≠c,b≠d (otherwise they share an edge). If a→d or c→b, the corresponding rooted triangle joins the components, contradiction. Therefore d→a and b→c. If a→c then c is dominated by v,a,b, a cone killing the first triangle. If c→a then a is dominated by v,c,d, a cone killing the second triangle. Both impossible.

This proves **integrally** H1(T) is either 0 or Z for every tournament; no field exception (the presentation already proves torsion-free). The same argument proves a stronger algorithmic statement: even among the components of the *rooted* triangle bank, before adding unrooted triangles or their shared edges, at most one component contains no directly cone-killed rooted triangle.

## Exact rooted detector
Fix v and form a bipartite graph on out(v) and in(v), with edge a-b iff a→b. An edge represents directed triangle v→a→b→v. Ignore isolated vertices. Its components correspond exactly to connected components of rooted triangles via shared root edges. Mark a component if any rooted triangle in it has a uniform cone vertex. By the preceding argument there is at most one unmarked component.

If none exists H1=0. Otherwise define a normalized arc cochain w: set w(a→b)=1 on the crossing edges of that component, and w=0 everywhere else (including root edges). Then H1=Z iff
w(x→y)+w(y→z)=w(x→z)
on every transitive triple x→y→z with x→z.

Necessity: gauge any nonzero integral cocycle to vanish on the star at v. A transitive triple through v forces zero on its remaining edge. Rooted cyclic triangles in the unique live component equal the common evaluation, while all others evaluate zero. Scaling the generator to 1 gives exactly the stated w (and the live component must contain every rooted triangle in its rooted component). Sufficiency: these TT equations make w vanish on each TT face; the other generators of Ω2 are differences of two directed paths with the same forbidden shortcut. Their boundaries are differences of the two cyclic triangle loops sharing an edge; the oriented tetrahedral relation gives this difference as a combination of its two TT faces. Thus w annihilates ∂Ω2, and it is nontrivial because it evaluates 1 on a rooted directed triangle. This proves the detector and a primitive 0/1 cocycle construction.

Cost O(n³) integer edge and triple checks, O(n²) state, no full triangle graph or matrix rank needed. In 6,880 eight-site isomorphism classes, all 55,040 choices of root agree with the full triangle-component calculation. Replay pseudocode: union each edge of the rooted bipartite graph, mark any component containing a cyclic triple with a uniform outside vertex, construct w from the sole unmarked component, and test every TT triple.

This is a proof of THM-103 by a new marked route, not a proof of the stronger three-bad-vertex conjecture. It may help exploit multiple deletion roots: compare their 0/1 star candidates on common edges, rather than floating cocycle restrictions.

Archive links: [grid attainment / zero slack](https://github.com/eliottcassidy2000/math/commit/4239e05a930f00e3583926bfd3df67283172e618) keeps a literal active witness; [six verified algorithms](https://github.com/eliottcassidy2000/math/commit/d674becc8282ccae4ac5691794c49a1f30360f63) distinguishes actual speed from compression claims; [Cayley portraits of 3,4,7](https://github.com/eliottcassidy2000/math/commit/015a11d7243863eb482628c21c15136a00dc56c6) motivates the 3-cycle versus four-site obstruction. The [Hardy normalized harmonic formula](https://github.com/eliottcassidy2000/each-problem/commit/60e6fa559c82a6a97990b074f46dd3ba2c3282fd) is the orthogonal real representative; the rooted candidate is a different integral gauge with coefficients 0/1.
