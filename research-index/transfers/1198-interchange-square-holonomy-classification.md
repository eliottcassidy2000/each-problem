# Transfer 1198 — square holonomy is a finite local defect bank

Source [Opus March 22 S204, Platonic solids and creative interchange](https://github.com/eliottcassidy2000/math/commit/8f310e67456c0860da4036365dd0eb04fa032c12). The cube at order three is a literal cube on orientation words. The claimed order-five spherical dual is invalid by the [explicit K3,3 certificate](https://github.com/eliottcassidy2000/each-problem/commit/1cf6c1aa730132fcec29111da6225a0355bfbd12). Also a directed 5-cycle flip reverses exactly 5 of 10 arcs, not all arcs; a full converse is not generally that move. In a regular interval tournament of order five, the two step cycles of increments 1 and 2 partition all ten arcs, so in that special case two directed 5-cycle reversals perform the full converse. The distinction motivates the following exact transport rather than a polyhedral metaphor.

## The local connection

Use the [named interchange rectagraph theorem](https://github.com/eliottcassidy2000/each-problem/commit/d4bb85334f9f63c03fa17d0e3223ccfded235539). For adjacent T,U, transport a neighboring direction V at T to a direction at U. If V=U, send it to T. Otherwise send it to the unique W≠T adjacent to both U,V. This is an invertible map between the incident direction sets. Around the square rooted at T with generating directions A,B (their physical triangles), compose the four such maps. The return is a permutation of the directed triangle labels at T, called the square holonomy here. It fixes the two generating directions; reversing the order inverts the permutation.

**Classification at all orders.**

1. If A and B have disjoint vertices (six-site core), the holonomy is identity.
2. If they share one vertex but no arc (five-site core), holonomy fixes every direction outside that core. Within it there are precisely two flat, twelve transposition, and two 3-cycle cases among the 16 possible crossing-contact patterns.
3. If they share one arc (four-site tetrahedron core), holonomy factors into disjoint permutations indexed by each *external vertex*. On the four-site core it is identity. For each external vertex, among the 16 contact patterns to the core exactly seven are flat, eight are a transposition, and one is a 3-cycle. Directions with fewer than two core sites are fixed.

Consequently every square return has order dividing 6, not necessarily one or two. The first nonflat squares occur already on five vertices. A tetrahedron with both kinds of external defects has return of exact order six.

## Proof of locality and exact banks

Transport across a triangle reversal leaves all directions whose arc set is disjoint from the reversed triangle unchanged (commuting square). For an overlapping direction, the next direction is one of the other two faces of the four-site union, using the other diagonal; it **retains the third vertex outside the reversed triangle**, by the construction of the alternate-diagonal square. In particular transport cannot introduce any labels outside the union of the two physical triangles involved.

For vertex-disjoint A,B a third direction can overlap at most one of them in an arc; transport by that triangle retains its third vertex and two sites of that same triangle. It cannot start overlapping the other triangle, so the two transports commute around the square and return. The two generating directions themselves return by the square rule.

For the five-site case a direction involving an external vertex can overlap at most one generating triangle in an arc; after the local face replacement its external vertex remains and its two core sites are still in that same generating triangle. The two generating moves commute (their edge supports are disjoint), so the direction returns unchanged. Any direction entirely inside the five-site core remains there. Normalize the two triangles to 0→1→2→0 and 0→3→4→0. The only free arcs in the core are 13,14,23,24. Encode the reversal bits of those pairs in that order (bit 0 smaller-to-larger, bit 1 the reverse). The finite return table is:
    flat: 0,15
    transposition: 1,2,3,4,5,7,8,10,11,12,13,14
    3-cycle: 6,9.

For a tetrahedral square normalize to triangles 0→1→2→0 and 0→1→3→0, with 2→3 (interchange the generating directions if needed). In the core exactly two cyclic triangles exist at every stage, and both directions return. A direction with at least two core sites and outside site w can only move among triangles on that four-site core enlarged by the **same w**, as shown by the alternate-diagonal rule. Any direction with two or more outside sites has no core edge, so is fixed at every stage. Thus there is a disjoint return permutation on every one of these local banks regardless of the other outside arcs. Let the outer rank label be 4; encode the four contacts 04,14,24,34 (bit 1 means the external site beats the core site). Then:
    flat: 0,1,8,9,11,13,15
    transposition: 2,3,4,5,7,10,12,14
    3-cycle: 6.

For an explicit 3-cycle, external mask 6 in the tetrahedron case sends 024→134→234→024. In the five-site case crossing mask 6 sends 023→134→124→023. A transposition example in the tetrahedron case, mask 2, swaps 124 and 134. These tables come from the exact four-step finite operation; they are invariant in cycle type under all normalizing relabelings.

Reproducible pseudocode for the entire 32-case proof:
    neighbors(t) = [t xor E(triple) for triple if cyclic(t,triple)]
    move(t,u,v) = t if v==u else unique(w in neighbors(u) intersect neighbors(v) with w!=t)
    u=t xor E(A); v=t xor E(B); w=move(t,u,v)
    for z in neighbors(t):
        image[z] = move(v,t,move(w,v,move(u,w,move(t,u,z))))
    read cycle lengths of image, dropping fixed points.
The cyclic test for i<j<k is bit_ij=bit_jk and bit_ik is opposite. E(triple) consists of its three arc bits. The unique-square theorem ensures each table entry is well-defined. Note the formula with the equivalently stated cyclic test is implemented as equality of the two outer bits and inequality with the middle.

## Uniform conditioned distribution

In an independent fair tournament, condition on the two directed generating triangles at a fixed root square (and on the four-site core's outside edge in the tetrahedron case). In the tetrahedral case the remaining 4-bit contacts are independent across external vertices. Thus the numbers of transpositions and 3-cycles in the return have exactly the multinomial law with n-4 trials and cell probabilities 8/16,1/16,7/16. The exact flat probability is (7/16)^(n-4). In the five-site case the probabilities are (flat, transposition, 3-cycle)=(1/8,3/4,1/8), independent of n. In the six-site case the result is always flat. The return sign in the tetrahedral case has zero expectation whenever n>4, since the transposition probability is 1/2 for each external bank.

Full finite check through n=6, using all masks and pairs of directions (392024 rooted squares). At n=5 the tetrahedral hist (flat,2,3) is (840,960,120); the five-site hist is (120,720,120). At n=6 tetrahedral hist (flat,2,3,2+2,2+3,3+3) is (35280,80640,10080,46080,11520,720), exactly two independent contact banks. Five-site hist is (23040,138240,23040); all 20480 six-site squares are flat. This independently confirms the all-order reduction. The five-site regular fiber's failure to complete cubes established in [Lagrange's two certificates and spectrum](https://github.com/eliottcassidy2000/math/commit/7815f6d292c9be6afb6ca59ab9f42812647a89aa) is a complementary global-local witness; the present theorem classifies the possible return permutations through every individual square, not all higher loops.

## Three archive lenses

- [Permutation CSP holonomy normalization](https://github.com/eliottcassidy2000/math/commit/6450d0edd48357e4548783e6480cc938f19cf54f): for a closed path of bijections, the actual orbit partition matters, not just the number of symbols. Here the disjoint outer banks give an exact first return.
- [3–4–5 square-sum node-to-edge transport](https://github.com/eliottcassidy2000/math/commit/d2a725fe56c7c15f6e850e557d8d97953a4ed390): a change of ownership can be realized by a concrete marked two-edge repair. Here the alternate diagonal is the literal change of ownership in the four-site repair.
- [Affine residue holonomy in square-sum subdivisions](https://github.com/eliottcassidy2000/math/commit/c0627b5eb23fa87bf3768403f62f4e551a2bd9a1): local path data only become a global chart after the actual closed-route constraint is satisfied. Our finite permutation banks show exactly why the unique-square theorem alone does not supply such a chart.

Status: rigorous local graph holonomy classification on labeled score fibers. It is not a proof of any unrestricted Moore graph existence, Chan–Pak, Collatz, Gilbreath or absolute shtuka conjecture.
