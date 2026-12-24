# Transfer 409 — S51o marker: the bad-vertex register consists entirely of intrinsic fixed sites

The pinned [S51o](https://github.com/eliottcassidy2000/math/commit/13840285a6542f8937a3d1f17c6c7c17e093b728) only clears session state; no mathematical finding is attributed to that marker. For substantive reexamination use its adjacent [S51n bad-indicator discussion](https://github.com/eliottcassidy2000/math/commit/fcbab37127c5d3e2469ebd12d5738eca618a7633) and [new all-order matroid result](https://github.com/eliottcassidy2000/each-problem/commit/30d85299eb395a3b45a43aa646f36749db541808). The following exact group-theoretic strengthening is new.

For a tournament T with H1(T;Z)=0, let B be its set of H1-positive children, labeled by the deleted vertices. B is invariant under every tournament automorphism by naturality. It has size≤3, and at size3 induces a transitive tournament by [transfer395](https://github.com/eliottcassidy2000/each-problem/commit/2dc0e142803b69923d706e061bc152960d0e9cd9). At sizes1,2,3 its induced tournament is rigid (the transitive total order has trivial automorphism group). Consequently EVERY bad vertex is a fixed point of the entire automorphism group of T, not merely in a small orbit. Hence
 |B| ≤ min(3, |Fix Aut(T)|).
If H1(T)=Z and n≥4, the lost-child set is the common intersection of live triangles and has size≤2 by [transfer407](https://github.com/eliottcassidy2000/each-problem/commit/1a552c09acb68291b06a6fb1f0544546e84c16d0). This set likewise consists exclusively of intrinsic fixed points.

Consequences: any automorphism with no fixed vertex forces uniform deletion behavior: every child H1 equals the parent's (for n≥4). In particular vertex-transitive tournaments have uniform deletion H1, conditional on parent class. More generally if a nontrivial group orbit contains >1 labels, none can be bad for a zero parent and none can be lost for a positive parent. This is a pointwise constraint stronger than mere permutation-invariant counts.

## Invariant lift register
For H1-zero T, each bad vertex is fixed and its primitive positive child character is fixed by the entire group G=Aut(T), since directed cyclic triangles keep their cyclic orientation and the live component is unique. Its zero-extended harmonic representative is G-invariant (the Euclidean edge metric is permutation invariant and representative in harmonic gauge is unique). By the [independence theorem](https://github.com/eliottcassidy2000/each-problem/commit/dbe3ee7ccbcaf0e049d54bfa0d585db4831c8d43), the b actual lifts give a b-dimensional trivial representation inside the complete graph's cycle space.

Let e_G,v_G be numbers of arc and vertex orbits. Over Q taking invariants of finite-group representations is exact by averaging. No automorphism reverses an unordered edge (it would reverse its tournament arc), so invariant signed-edge space has dimension e_G; invariant vertex space has dimension v_G. The boundary image is the zero-total-sum vertex space, whose invariant dimension is v_G−1. Thus
 dim Z1(T;Q)^G = e_G−v_G+1,
and b≤e_G−v_G+1. This is an exact invariant-representation budget with actual fixed-site information, not a spurious universal three-dimensional space.

This also clarifies why global permutation orbits of bad indicators in S51n span Z^n whereas all bad labels in any fixed T are individually fixed by its automorphism group. Different group actions and different objects are involved.

Three roots: [S51n compatibility indicator](https://github.com/eliottcassidy2000/math/commit/fcbab37127c5d3e2469ebd12d5738eca618a7633), [S51h full symmetric span](https://github.com/eliottcassidy2000/each-problem/commit/d6d207b67bf0ff18d76b81325dea2044a1306249), [root-split path constraints under free rotation](https://github.com/eliottcassidy2000/each-problem/commit/0994a7e2139587e28e7ca69fb02c6e2ab324a6bb). This gives a tournament/aut tower dictionary exploiting symmetry, not a proof of H2 or automorphism-tower halting.
