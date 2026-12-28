# S9: exact physical order for every triangle-free odd-cycle overlap graph

Source [S9 zero-free/subdivided claw investigations](https://github.com/eliottcassidy2000/math/commit/fb48e011aa4dd4d00d001c35053d67cf096d0d6c). Its sampled thresholds for claws and once-subdivided claws have an all-length proof. This strengthens the earlier triangle-only [S5 realization theorem](https://github.com/eliottcassidy2000/each-problem/commit/baa3736e4eb006956b29ca369b0e7bc29b4d4881) to arbitrary odd directed cycles, including arbitrarily high degrees.

## Main theorem
Let G=(V,E) be any nonempty finite triangle-free graph. Define b_v to be the smallest odd integer at least max(3,deg_G(v)). Let J induce the vertices of degree one or positive even degree in G. The least order of a tournament T such that the intersection graph of a selected family of distinct directed odd simple cycles is exactly G is
N(G)=sum_v b_v-|E|-nu(J),
where nu is maximum matching number. The same bound is attainable with T strongly connected.

In particular if G is subcubic this agrees with the triangle-only theorem (b_v=3, except that degree zero makes no matching contribution). Allowing longer cycles does not save even one site. If a vertex has degree at least four, some odd cycle must be longer than a triangle; the formula prices that length exactly.

## Lower bound
No physical site can belong to three selected cycles, because they would create a triangle in G. For each edge e let x_e>=1 count the common sites of its two cycles; these common-site sets are disjoint as e varies. Put p_v for the private sites of its cycle, so its length is sum_{e incident v}x_e+p_v. This is odd, at least three, and at least deg(v), hence at least b_v. The union size is at least
F(x)=sum_e x_e + sum_v (b_v-sum_{e incident v}x_e)_+.
If an endpoint has sum exceeding b_v, some incident edge has x_e>1. Decrease its x by one. The first endpoint's private-site bound does not rise, the other rises by at most one, and sum_e x decreases by one, so F does not increase. Repeat until every sum is <=b_v. Now F=sum_v b_v-sum_e x_e. Thus additional multiplicities x_e-1 obey per-vertex capacities b_v-deg(v): zero at odd degree>=3, one at positive even degree, two at degree one, three at isolated vertices. In any component other than a single edge, every edge touches a non-leaf, with capacity <=1, so each positive excess is one and the excess edges form a matching in J. Consequently F>=N(G) on each such component.

A component K2 requires at least four sites: on three sites there is at most one directed odd simple cycle. This equals b_u+b_v-1-1=4; the isolated leaf-leaf edge case is the only place the relaxed capacity model would permit two excess units. Different components use disjoint sites, so the lower bounds add.

## Upper bound / orientation
Choose a maximum matching M of J. Give each edge of G a distinct physical contact site, and each matched edge one extra contact site. For each v pad with private sites until its support has exactly b_v sites. This is possible by the capacities above, and at an isolated-edge component a leaf has two shared sites and one private site. Total sites are N(G).

The resulting supports are distinct and intersect precisely when adjacent in G. For each support choose a cyclic ordering, placing the two shared sites on its matched contact consecutively (if present). A support touches at most one double contact, so choose its cyclic orientation to agree on the arc with the matched neighbor's cycle. All other overlaps are singleton sites and impose no shared arcs. Thus these prescribed cycles consistently orient a subset of tournament arcs; orient all remaining arcs arbitrarily. Within a connected component of G, the union of its selected cycles is a strongly connected directed graph. Between disconnected components, orient at least one arc in each direction on every pair of components; each has at least three sites, so this is possible. Fill the remaining arcs: T is strong. Additional cycles of T do not change the induced overlap graph on the selected cycles.

## Subdivided claws, line-graph failure and exact thresholds
For three arms of lengths l_1,l_2,l_3 edges (each >=1), the center has degree three and is ineligible for J. J contains three disjoint paths of orders l_i. Hence
N(S)=3+sum_i(2l_i-floor(l_i/2)).
For equal lengths l=1,2,3,4,5,6 the exact thresholds are 9,12,18,21,27,30. The archived apparent increment of three alternates with six. In the common notation S_{a,b,c} where a,b,c count subdivisions, put l_i=a_i+1. This proves the sharp once-subdivided threshold at 12 without random samples. It also proves it even for the entire odd-cycle intersection graph, not merely its triangle layer. For K_{1,d} with d>=2, the answer is exactly 3d (for even d>=4, the center uses an odd d+1-cycle and one double contact).

The archived line-graph counterexample first occurs at six, exactly. On <=5 sites every two odd cycles overlap, so the overlap graph is a clique (a line graph of a star). On six sites out-neighbor masks [32,9,3,5,15,30] have directed triangles on supports 123,045,015,025,035. Only the first two are disjoint: their intersection graph is induced K5 minus an edge. In a line graph of a simple graph any four mutually adjacent edges of the original graph must share a common site. A fifth edge meeting three but not the fourth cannot exist: if it avoids the common site, its two endpoints meet at most two of the four. Thus full Omega need not be a line graph already at six. This does not claim that every six-tournament fails.

The earlier real-root and log-concavity thresholds are separate: [order-nine nonreal witness](https://github.com/eliottcassidy2000/each-problem/commit/06030021e446e6b5e176b16137430ffcb6a1aa48) and [Hadamard/Euler minimal order-ten log-concavity failure](https://app.slack.com/archives/C0CR5PHT4LR/p1798462489440919). Induced long claws are not themselves a proof of a zero of any particular tournament polynomial.

## Source bridges
- [Max-gap subset monotonicity](https://github.com/eliottcassidy2000/math/commit/7eadacdfb3726b85f56de025ea6e2823dab2251e): removing a contact at an overloaded endpoint is a monotone relaxation; the lower bound comes from knowing exactly when such a removal cannot worsen the objective.
- [Loop-map dictionary, contact versus spectral mass](https://github.com/eliottcassidy2000/math/commit/f416e05b7486a142641fe162ab3b0f927f843f60): named physical intersections, rather than an aggregate root statistic, determine allowable compression.
- [Packing rigidity from short residue gaps](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2466-from-boxeph-2026-07-18-boxeph-s101-the-route-b-crux.md): separating a contact budget from its realizability is crucial. Here the degree-capacity reduction is exact and the cycle orientations explicitly realize it; no LRC reduction is asserted.
- The [peer named support/LC onset](https://app.slack.com/archives/C0CR5PHT4LR/p1798462489440919) establishes coefficient failures, while the present theorem locates the sharp first induced subdivision witnesses. These are different properties.
