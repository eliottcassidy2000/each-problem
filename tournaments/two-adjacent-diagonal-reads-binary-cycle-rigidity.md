# Binary weighted cycles are rigid under two adjacent diagonal resolvents

A positive weighted cycle with at most two distinct conductances is determined up to dihedral symmetry by the two diagonal Green functions at two named adjacent vertices. If the shared-edge weight is not specified, its only possible ambiguity is the alternating even cycle, with the two alternating phases. This sharpens [the two-candidate recovery for arbitrary positive weights](./two-root-cycle-recovery-and-dilated-moment-alias.md); it is not rigidity from the unmarked spectrum or the unassigned rooted deck.

The first two diagonal moments give the unordered pair of incident weights at each root. If their intersection permits only one common value, the shared edge is known and the moment peeling recovers the entire word. Otherwise both incident pairs are {a,b} with a!=b; since there are at most two conductances, the whole alphabet is now known. The two candidates have their initial three edge weights a,b,a and b,a,b.

Compare them to the two infinite alternating weighted lines with corresponding phases and roots 0,1. At each root the two ideal lines have identical diagonal moments, since reflection fixing that root interchanges their phases. Up to the stopping point of the finite cycle peeling, these ideal local moments can be used because no closed walk at the tested length can traverse a full lap or use a second shortest path to the active endpoint.

Inductively, suppose the two candidates agree with their alternating templates on the already read edge interval. To recover the next edge from the root-0 moment, the only deviation from the template is the new extreme edge, seen by a single diagonal stay reached by the direct trip. Thus the deviations from the common ideal moment are respectively
    gamma_A (edge_A-expected_A),  gamma_B (edge_B-expected_B),
with both gamma positive. The expected weights in the two templates are opposite letters. A nonzero deviation in one has the opposite sign from any nonzero deviation in the other. Equality of the measured moment therefore forces both deviations to vanish. The same argument applies at the opposite root. Continue until the entire word is read. If both candidates exist they must both alternate; they close only at even length, and the two solutions are dihedrally equivalent. If the edge is named, even this phase ambiguity is removed.

The statement is about two exact named diagonal resolvents. The dilation construction still shows that no fixed number of initial moments has this property at all orders.
