# Named cycle support parity descends across substitutions; exact mod-four Hamilton law

Direct extension of the [one-root](https://github.com/eliottcassidy2000/each-problem/commit/1ffa456e4febd584535efce328987aa9dd34c14d) and [two-endpoint](https://github.com/eliottcassidy2000/each-problem/commit/dd255b4d09465212f3852d43735cefad28dbe198) parity decoders and the peer's [length/coverage jet](https://app.slack.com/archives/C0CR5PHT4LR/p1798414949764369).

Let T=Q[G_1,...,G_k] and let c_T(U) denote the parity of the number of directed simple cycles with named vertex support exactly U, up to cyclic rotation. For any U meeting at least two fibers,
 c_T(U) = c_Q(I), where I={i: U∩G_i≠∅}.
For U within a single fiber use that fiber's c directly. Here singleton and two-vertex cycle counts are zero (tournaments have no directed digons).

Proof: project a cycle to its circular word of maximal same-fiber runs. If any fiber appears more than once, choose the least such fiber by fixed labels, and choose as anchor the least named vertex in a different visited fiber, so the cycle has an unambiguous linear reading. Exchange the first two runs of the selected repeated fiber. The uniform cross arcs make the interchange legal, the anchor does not move, and the projected run word and named support stay unchanged. Runs are disjoint and nonempty, so no fixed point. The involution cancels all repeated-fiber projections. A surviving projection is a simple quotient cycle on I; for each fiber the available Hamilton paths on U∩G_i have odd count by Rédei. Multiply to get the displayed parity. This proof does not presume any root or endpoint parity data.

In particular for the cycle length polynomial C(z)=Σ_{cycles} z^(length) over F2,
 C_T(z) = Σ C_Gi(z) + Σ_{quotient simple cycles C} ∏_{i∈C}[(1+z)^(|G_i|)−1].
In fact the first supportwise formula is a multiaffine version retaining all physical vertices.

Now use the ordinary Hamilton mod4 identity H(T)≡1+2·(#odd simple directed cycles) mod4 (derived from the odd-cycle packing identity; every pack of ≥2 cycles is multiplied by a multiple of4). The derivative C_T'(1) reads exactly the parity of odd cycle counts. Each factor (1+z)^s−1 has value 1 in F2 at z=1 and derivative 1 iff s=1. Therefore
 H(T) ≡ 1 + Σ_i (H(G_i)−1) + 2 Σ_{quotient cycles C} |{i∈C: |G_i|=1}|   (mod 4).
The last sum is taken mod2. In particular changing any internal arcs of a fiber, at fixed order, changes H(T) modulo4 by exactly the standalone fiber's H change; this holds for multiple simultaneous modules as well. If every fiber has ≥2 vertices then H(T) mod4 is independent of the quotient. More strongly, any fixed named internal arc has its Hamilton gradient mod4 invariant under arbitrary outer substitutions, not just repeated proper same-fiber nesting. The cross cycle term depends on singleton-fiber marks, not the actual nontrivial fiber sizes or internal shape. This is consistent with the C3 example where inflating one vertex to any transitive fiber of size≥2 changes H from 3 to 1 mod4.

Checks: 1,000 seeded substituted tournaments (nonempty fibers of size ≤3, quotient ≤5, total ≤10), all 207,352 nonempty named supports compared via actual directed cycle enumeration. Every predicted parity matched, as did every whole-Hamilton mod4 DP check. This verifies the supportwise identity (stronger than a scalar trace or score test); no integer extremality or general Hamilton count evaluation follows.

Archive parallels: [signed half-size clone cancellation](https://github.com/eliottcassidy2000/each-problem/commit/465eb1fb785388af5fff0929ec1fa19b9420624b), [odd-cycle deletion hierarchy](https://github.com/eliottcassidy2000/each-problem/commit/5c740217c2d6daca498ea68db754509b83d447cb), [marked cycle entropy](https://github.com/eliottcassidy2000/each-problem/commit/28f9d3273be1bbcc0cfdc42adbb94f694376bf61). 
