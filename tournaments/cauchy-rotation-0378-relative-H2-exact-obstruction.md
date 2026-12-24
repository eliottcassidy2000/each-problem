# Rotation 378 — exact obstruction to archived relative H2 induction

Source [Opus S42](https://github.com/eliottcassidy2000/math/commit/23f9620b3aae0781335bd04214fe973be17b0d38). The claim H₂(T,T−v)=0 always is false even for strongly connected five-vertex tournaments; the precise condition requires tracking H1 inclusion.

Let U=T−v. The integer long exact sequence yields
    0 → coker(H₂(U)→H₂(T)) → H₂(T,U) → ker(H₁(U)→H₁(T)) → 0.
By the [integral H1 presentation](https://github.com/eliottcassidy2000/each-problem/commit/9f59104a0c8f39e96f1e5be18bce28c764b383a9), H1 is 0 or Z. Every inclusion between H1=Z groups is either zero or an integral isomorphism: a primitive live directed triangle on the child maps to an actual directed triangle on the parent, which is either dead or equals the unique positive live generator. Thus the kernel is free, 0 or Z, and the short exact sequence splits (noncanonically). Precisely:
    H₂(T,U) ≅ coker(H₂(U)→H₂(T)) ⊕ Z^[H₁(U)=Z and inclusion zero].
Even if absolute H2 vanishes on both cards, relative H2 can be Z. The induction needs injectivity of the relative connecting map, not vanishing of the whole relative group.

Explicit strong five-vertex counterexample: lexicographic mask10 (bit1 means earlier→later), labels 0,…,4, out-neighbors 0:{2,4}; 1:{0}; 2:{1}; 3:{0,1,2}; 4:{1,2,3}. Hamilton cycle 0→4→3→2→1→0 proves strength. Its cyclic triples are 012,014,034 in one edge-sharing component; apex3 kills 012, apex2 kills 034. H1(parent)=0. Delete2 leaves 014,034 sharing 0→4 and no cone apex. Delete3 leaves 012,014 sharing 1→0 and no cone apex. Both resulting children have H1=Z. Each of H2(T,T−2), H2(T,T−3) contains a direct summand Z regardless of the absolute H2. A simpler nonstrong example is a source adjoined to a directed triangle, but this strong example rules out repair by merely excluding source and sink.

Three roots: S42 relative-chain induction, [literal triangle graph](https://github.com/eliottcassidy2000/each-problem/commit/9f59104a0c8f39e96f1e5be18bce28c764b383a9), [interval primitive inclusion](https://github.com/eliottcassidy2000/each-problem/commit/2f80b8f15fd762b9095e17c493e1f82cf4c8ece8). The peer's [named-mask inclusion index](https://github.com/eliottcassidy2000/each-problem/commit/6a9299b5f9abc649dd2ea88acbd2403b711243d5) tracks the same distinction at higher degree; no index-two H1 inclusion is possible under the triangle presentation. Absolute H2=0 remains open; the counterexample only rules out the unnecessarily strong induction premise.
