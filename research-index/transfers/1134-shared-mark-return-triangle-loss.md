# Transfer 1134 — exact positive score-preserving return-triangle loss
Source [Kind-Pasteur S20n](https://github.com/eliottcassidy2000/math/commit/121613de1f4f864b4d726973edb47cd23fd8fe4e) describes the almost-source/sink six-site score class but mixes representatives with a score-preserving transition: flipping the source/sink edge alone changes their scores. Here is an all-order law for the shared-mark subfamily. It keeps the named core, not merely its Hamilton count.

Let V be any core tournament of order m≥2. Form the feedback wrapper R by adding s→V→t and t→s. Fix r∈V and reverse the directed triangle t→s→r→t to obtain F. Thus s→t, r→s, t→r; all other cross arcs are unchanged. This reverses exactly three arcs and preserves every named score. It is the shared-exception case of forward versus return in the almost-source/sink score class, not the distinct-exception case.

Write W=V\{r}, H(empty)=1, and Z(U)=Σ_{A⊆U}H(A)H(U\A). All subboards are induced. Let L_r(B), R_r(B) count Hamilton paths in B ending or starting at r, and I_r(B) count those with r strictly interior. For |B|≥2, H(B)=L_r(B)+R_r(B)+I_r(B). Then the exact loss is
`
H(R)−H(F)=2[H(V)−H(W)]
 + Σ_(empty⊊A⊊W) [H(A+r)−H(A)+I_r(A+r)] H(W\A).
`
Every term is nonnegative. This proves the feedback orientation never loses to the shared-mark forward orientation on the same core.

Let p=outdegree_V(r), q=indegree_V(r), p+q=m−1. A sharp lower bound valid for every core is
`
H(R)−H(F) ≥ max(0,(2^p−1)(2^q−1)−1).
`
It is attained for every p,q by a transitive core with r at the prescribed position. For m≥4 equality of H(R) and H(F) occurs iff r is a source or sink of V. Otherwise the loss grows at least exponentially in the two shore sizes as displayed. At m=3 the loss is zero exactly for transitive cores (any mark); for m=2 every loss is zero. This addresses a specific score-preserving move, not the full optimization over all near-source/sink score fibers.

## Proof
The [feedback wrapper identity](https://github.com/eliottcassidy2000/each-problem/commit/894b93a9b9c5f40c8e27b1fc4a9d28f88e357f4d) gives H(R)=H(V)+Z(V). In F consider the locations of s and t. If t comes before s, the intervening path must be the singleton r (t has only outgoing neighbor r; s has only incoming neighbor r). Thus paths of form P→t→r→s→Q contribute exactly Z(W). If s comes before t, the core fragments before s and after t cannot both be nonempty, because either would use r. If neither is nonempty, the intervening core path cannot start or end at r, giving H(V)−L_r(V)−R_r(V) (m≥2). If a prefix before s is nonempty, it ends at r; if a suffix after t is nonempty, it starts at r. Everything else is an unrestricted core path on the complement of this fragment, including the empty complement. This yields
`
H(F)=H(V)+Z(W)+Σ_(A⊊W)(L_r(A+r)+R_r(A+r))H(W\A),
`
where the full W term canceled the subtracted endpoints. Meanwhile Z(V)=2Σ_(A⊆W)H(A+r)H(W\A), by placing r in either ordered slot. Separate A=empty and A=W, use L_r({r})=R_r({r})=1, and group the remaining terms using I_r. The displayed loss follows.

Any Hamilton path on A extends to one on A+r by insertion: put r at an endpoint if possible, otherwise some consecutive pair straddles an insertion point. Deleting r recovers the original path, so selecting one insertion per path gives H(A+r)≥H(A). If A meets both the in- and out-neighborhood of r, take u→r→v with u,v∈A, then insert the other vertices of A one at a time. Relative order of u,r,v survives, guaranteeing at least one path counted by I_r(A+r). There are (2^p−1)(2^q−1) such subsets A, minus one when W itself is mixed. Since H(W\A)≥1, the bound follows. For a transitive core every induced path count equals one, and I_r(A+r) is exactly the indicator of that mixed condition. The equality-at-zero characterization follows from this bound for m≥4 and the fact that if r is a source or sink, all differences and interior counts vanish. The order-three and order-two cases follow directly from the exact loss.

Replay: all 5,404 pairs of a labeled core on 2..5 vertices and a named r, using three separately computed subset-endpoint DP banks (forward, converse and wrapper). Every direct loss equals the nonnegative expansion, all satisfy the sharp bound, and the m≥4 zero test has no exceptions. Observed loss maxima at core orders2,3,4,5 are 0,4,14,60. Minimum always zero. The peer's [odd score-fiber branch law](https://github.com/eliottcassidy2000/each-problem/commit/1a0821f9ecda0d0ec8fd3d86ea3ff06509fb06ee) correctly distinguishes the shared mark from two distinct marks; this exact positive loss handles only the first. It also refines the [two-path cover lower envelope](https://github.com/eliottcassidy2000/each-problem/commit/9b774b68f69943a3d4a50e16d6dae59a099f53a5) by a marked endpoint count.

Three archive lenses: [source/sink neutral mutation](https://github.com/eliottcassidy2000/math/commit/9c44ac4b3bbbb23aaacfc3ef2a91c942db851e51) identifies forced endpoints; [transitive triple homology flip](https://github.com/eliottcassidy2000/math/commit/75682717d73f0f059e533ce925fd32b62e59b3c5) separates a local flip from its global certificate (different invariant); [source/sink feedback and Fano divisor](https://github.com/eliottcassidy2000/math/commit/b11836a24cc783e983d70837a890483706d982df) retains physical path-cover slots. The point here is a sharp scalar inequality for a named score-preserving triangle transport, not general monotonicity in any triangle reversal.
