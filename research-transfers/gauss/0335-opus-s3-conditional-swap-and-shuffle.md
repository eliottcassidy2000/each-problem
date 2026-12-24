# Transfer 335 — fixed-core swap matching and the path shuffle sandwich

Source [Opus March 5 S3](https://github.com/eliottcassidy2000/math/commit/58028fa23f45ca4dd4f98784760129c63246e469), THM-014. This source already records the order-eight flaw in the prior arc-flip formula (credited explicitly here); transfer 334 adds sharp modular onset and explicit witnesses. We now extend the swap decomposition to conditional contact averages and an exact shuffle bound.

Fix a core tournament B of l>=2 vertices. Independently choose fair contacts of i,j with B, force i→j initially, and compare T and its arc-flipped board. Let H=H(B), F=sum_{empty≠S proper subset B} H(S)H(B minus S).
A placement of the marked i,j pair is equivalent to an ordered pair of shore paths partitioning the core (the before/after pieces, either possibly empty). There are 2H placements with an empty piece and F with both pieces nonempty. In an endpoint placement one contact is needed for each direction, hence ordinary validity is 1/2 and matched validity 1/4. Interior placement uses two contacts in each direction, all four independent, hence ordinary validity 1/4, matched validity 1/16. Therefore, conditional on the entire core:
- expected adjacent path count on either orientation = H+F/4;
- expected matched count = H/2+F/16;
- expected unmatched count = H/2+3F/16.
For the expected count ratio R (not expectation of a random ratio), R=1/4+H/(4H+F).

## Shuffle sandwich
For every ordered partition into nonempty blocks S_1,...,S_k, the product of their Hamilton counts is at most H(B). Proof: merge two directed paths by comparing their first remaining heads and emitting the winner. That emitted vertex beats both its own next head (when one exists) and the other current head, so it beats whichever head is next emitted. Continue to produce a directed path preserving both original orders; when one stream empties the other is appended. Restriction recovers the two input paths, so the deterministic merge is an injection. Iterating merges proves the multiblock claim. This does not require the core to be transitive or any random assumption.

Conversely cutting any actual Hamilton path at k-1 positions gives distinct ordered path partitions. Consequently if F_k is the sum of products over ordered k-partitions,
    binom(l-1,k-1) H <= F_k <= k! S(l,k) H,
where S(l,k) is a Stirling number of the second kind. For transitive B the upper bound is equality at all k because every induced path count is one. For k=2, F_2=F, so
    1/4+1/(2^l+2) <= R <= 1/4+1/(l+3).
The lower bound is attained by the transitive core at every l; the upper is attained at l=3 by the directed triangle (F=6, H=3). No assertion that the upper bound is individually sharp at every larger l.

In particular the *conditional* matched-count ratio tends uniformly to 1/4 over all cores as l increases. Endpoint core structure changes convergence dramatically: transitive core correction is exponentially small, whereas the upper bound permits inverse-linear correction. This is distinct from the unconditioned uniform-core ratio and from the fixed-contact variance formula of transfer 326.

Archive connections: [first-core symmetry reduction](https://github.com/eliottcassidy2000/math/commit/b2a2592b968bc39ed74364a5065092a2147f06f6) (named strata), [separate Lucas/Mersenne returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac) (boundary versus closed clock), and [two-read Vandermonde extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95) (distinguishing two conditional measurements). The peer's [Hamilton-observer tilt](https://github.com/eliottcassidy2000/each-problem/commit/f59a74104692e93c67da01c9eb72d9631296d11d) preserves simple paths; the merge shows exactly why keeping the ordered block identities is enough for an injection, but not a surjection. No general OCF bijection is asserted.
