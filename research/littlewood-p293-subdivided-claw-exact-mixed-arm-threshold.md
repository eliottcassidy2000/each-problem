# Exact mixed-arm subdivided claw threshold in tournament cycle conflict graphs

Archive transfer 293, index 29, [Opus S9](https://github.com/eliottcassidy2000/math/commit/fb48e011aa4dd4d00d001c35053d67cf096d0d6c). The old observation n=9 for a claw, n=12 for one subdivision on every arm is an exact all-arm law, not merely a sampling pattern.

## Theorem
Write S(l1,l2,l3) for the tree consisting of three paths of positive edge lengths l_i meeting at a central vertex. Put K=sum floor(l_i/2) and r=# odd l_i. The smallest order of a tournament whose odd-cycle intersection graph has this induced tree is **N=3K+3+2r**. The same exact minimum holds for the triangle-only conflict graph. In the notation where each arm is subdivided s times, l=s+1; equal lengths alternate increments 3 and 6: 9,12,18,21,27,30,..., rather than a constant increment 3.

Proof (lower bound). Select the cycle supports of the induced tree, call the central support C of size c, and label the supports on arm i as A_{i,1},...,A_{i,l_i}. Every support contains at least three sites. Nonadjacent nodes must have disjoint supports, so different arms have disjoint unions, and only A_{i,1} meets C. Let b_i=|A_{i,1}∩C|≥1. These three intersections are mutually disjoint. The number of sites of arm i outside C is ≥3 floor(l_i/2) by using the even-numbered supports, and ≥3 ceil(l_i/2)−b_i by using the odd-numbered supports. For an even arm this gives ≥3floor(l_i/2); for an odd arm it gives ≥3floor(l_i/2)+max(0,3−b_i). Thus N≥3K+c+sum_{odd i}max(0,3−b_i). Since sum_{odd i} b_i ≤ c−(3−r), the last two terms are ≥3r+3−r=3+2r. No restriction on central odd-cycle length is needed, and containment between neighboring cycles is allowed.

Proof (construction). Take a central directed triangle, reserve one distinct site for each arm. For every arm make consecutive triangle supports overlap in exactly 1,2,1,2,... sites, beginning with its central intersection of size one. Use new sites for all other incidences, with disjoint intersections at each internal triangle (their sizes sum to three). All nonadjacent supports are disjoint as required. The number of fresh sites on arm i is 3l_i−sum of its consecutive overlap sizes =3floor(l_i/2)+2(l_i mod2). Orient recursively: a new triangle sharing one site imposes no old-edge constraint, and one sharing two sites has exactly one old arc whose orientation determines a permitted directed cycle. There are no other common arcs; fill unspecified pairs arbitrarily. This attains the bound with triangles alone.

For mixed lengths, the independence-number lower bound 3α is not always sharp: α=K+max(r,1); the additional cost is 2 at r=1, 1 at r=2, and zero at r=0,3. This is the named junction cost, invisible to independent-set cardinality.

## Connections
[Seven-site antihole classification](https://github.com/eliottcassidy2000/each-problem/commit/f23756e42a1935cf0a35dd77f68c7a35aa9ddfe2) keeps physical overlaps instead of just graph order.
[Theta-core branch type formulas](https://github.com/eliottcassidy2000/each-problem/commit/607511b86fe604bca2a65c7dcd8ea91f470dc81b) distinguish named physical sites from occurrence nodes; the center here charges one site to each even arm before the others can borrow.
[Moore rectangle energy](https://github.com/eliottcassidy2000/each-problem/commit/1c8f4b2bee9428e323d75fbd0a446809f2bf3ee3) tracks a local rather than global budget.
[Marked-shape replay](https://github.com/eliottcassidy2000/each-problem/commit/f456bdc6b961e3c5be67e479d3ee0598a67b412c) likewise retains physically named constraints first. Here the exact obstruction is linear in arm lengths but the remaining parity gives a two-unit correction.

This proves the forbidden-subdivided-claw threshold; it does not establish any unrestricted root-location claim or solve the Lonely Runner conjecture.
