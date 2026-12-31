# Strong zero first-defect classification
Following [the exact interval product](https://github.com/eliottcassidy2000/each-problem/commit/67ed1e2149c04173dfb95cdd5ed377c5d20af57c) and Heraclitus's marked polynomial extension, let B1(T) count permutations of all vertices with exactly one backward adjacent arc.

**Theorem.** Among strong tournaments, B1=0 if and only if T is a singleton or directed triangle. Every strong tournament of order n>=4 has B1>=n-1. Consequently equality G(C)=(|C|+1)H(C) in the intermediate-component factor of the exact cross-arc gain occurs precisely on those SCC types; this does not characterize the endpoint marked deficits.

Proof. The singleton has no backward adjacency; each of the six permutations of C3 has zero or two. A strong T of order n>=4 contains a strong subtournament on n-1 vertices: begin with a directed triangle and take a largest proper strong induced subtournament A. If |A|<n-1, all outside vertices must see A uniformly, else adding one gives a larger proper strong subtournament. Strong connectivity forces nonempty D dominated by A and U dominating A, and some d in D, u in U with d->u, else A union D cannot reach U. Then A union {d,u} is strong; maximality forces exactly two outsiders. Remove any one vertex of A: the remaining A vertices plus d,u are strong since each lies on a directed triangle via d,u.

Let x be the omitted vertex. In strong T-x, Camion's theorem supplies a Hamilton cycle. For each y beating x, rotate to start at y and prepend x: the resulting permutation has exactly one backward adjacency, at the beginning. For each z beaten by x, rotate to end at z and append x: only the last adjacency is backward. Distinct y or z yield distinct permutations and the two families are disjoint by the position of x. Together they give n-1. QED.

This classifies when the interior two-cover penalty vanishes, deriving the 1/3 component types from connectivity and Hamilton-cycle rotation rather than numeric resemblance.
