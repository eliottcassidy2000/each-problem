# Transfer 2565 — symmetrized cover proxy strictly improves the true gap witness floor
Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L49651. S36b corrects the reflection asymmetry of anchored sector cover. Let D be the true dense event, C the anchored q-sector cover, G the small-speed safe event. D and G are reflection-even, meaning invariant by x->-x, and D subset C. Therefore D subset C intersect (-C). Exact floor:
rho=mu(G\D)>=mu(G)-mu(C intersect -C)
=mu(G)-mu(C)+ (1/2)mu(C symmetric_difference -C).
This is simply Bonferroni plus the two equal-measure cover events. More sharply,
mu(G\(C intersect -C))=mu(G\C)+(1/2)mu(G intersect (C symmetric_difference -C)).
Proof symmetry on G. The intersection carrier removes every phase that covers only in one orientation and is still a sufficient true-gap witness. Averaging C and -C would preserve its correlation with G and would not gain this positive mass; intersection is required. Quantitative gain in the q-point consecutive offset case: for every unit a mod q and 0<delta<1/[q(q-1)], x=a/q+delta covers (all residues remain in their original sectors), but -x has its nonzero residues shifted one sector down, so the phase whose previous residue was 1 joins the anchor in sector0 and sector q-1 is missing. Thus C\(-C) includes these disjoint collars and mu(C triangle -C)>=2 phi(q)/[q(q-1)]. The gain in the Bonferroni floor is at least phi(q)/[q(q-1)], even without computing G. These are not all possible asymmetric points. For a reflection-symmetric general cluster E the gap remains even but oriented grid cover may still be asymmetric due to anchor; if C happens to be even the gain is exactly zero. This is a concrete use of complement-even *events*, not universal vanishing of odd frequency shells.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/b2b07cc9030db4f2bb75b0271c457270bd9d0172 — Atkin-Lehner quotient warning separates actual symmetry from a proposed group action.
- https://github.com/eliottcassidy2000/math/commit/e22665cdcfcee7da2e0a4c567dd0e395114c58e1 — Near-orthogonality verdict distinguishes signed cancellation from absolute envelope.
- https://github.com/eliottcassidy2000/math/commit/026d2d9df32057b2523b2666f375a02ad1306613 — Waggly scale hierarchy reminds us an aggregate symmetry does not fix every contact.
Peer Fermat/Parmenides' modular mixing uses a true joint CRT lift; the event intersection here is likewise stronger than averaging two non-identical observers.
