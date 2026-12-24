# Transfer 0182–0184: forbidden faces split before Fourier analysis

The [manifest](https://github.com/eliottcassidy2000/each-problem/blob/6c686aa7249418d685356f94ec9855da92417b0b/research-index/shannon-reconciled-math-session-manifest-20261223.tsv) indexes the following consecutive source sessions.

| Index | Source | What transfers |
|---:|---|---|
| 182 | [S50](https://github.com/eliottcassidy2000/math/commit/5066a1047fd3b11230fbdc6195b231e61a0a1e42) | If the computation stops at degree d, reporting ker ∂_d without im ∂_(d+1) gives an upper bound, not β_d. The n=8 profile is a 2000-sample census, not an exhaustive theorem; top injectivity by itself does not imply the next-to-top homology vanishes. |
| 183 | [S51](https://github.com/eliottcassidy2000/math/blob/8ada0357b6ebab5df6f4f41372088e3daf7aa1ee/05-knowledge/results/t11_d7_eigenspace.out) | The archived finite-field T₁₁ replay reports rank 390 for incoming d₇ on each eigenspace and outgoing kernels 395 on the trivial character and 391 on each other. Thus the reported β₆ is 15, not S50's prediction 10. Equal chain dimensions and equal incoming ranks do not force equal homology. Not an integral torsion claim. |
| 184 | [S52](https://github.com/eliottcassidy2000/math/blob/0b075953d7ac3ad71e5782c0891de7294caa66b9/01-canon/theorems/THM-125-constant-symbol-matrix.md) | The first face of an allowed path never supplies a forbidden row. Extract this as a root decomposition before choosing a character or a field. Do not infer that every regular prime-order tournament is circulant, or that the full boundary has constant symbol. |

## General root decomposition

Let D be a finite digraph and R a commutative coefficient ring. Use ordinary regular paths (consecutive distinct vertices; nonconsecutive repetitions are permitted), and kill nonregular faces. In degree p let A_p be the free module on allowed paths, F_(p−1) the free module on regular forbidden paths, and K_p:A_p→F_(p−1) the projection of the boundary onto forbidden rows. Then Ω_p=ker K_p.

Index both modules by their first vertex. Removing the first vertex from an allowed path always yields an allowed path. Every other deletion, if regular and forbidden, still starts at the old first vertex. Thus K_p=⊕_v K_{p,v}, literally, over every R. The proof also applies to the distinct-vertex path convention of the archived test; neither convention needs Fourier diagonalization for this assertion. The leading-face behavior on **actual allowed boundary rows** is different.

Let a finite group G act on the digraph by automorphisms, freely on vertices. For each vertex-orbit representative v, transport its entire block by g∈G. This gives

    Ω_p(D;R) ≅ ⊕_[v] R[G] ⊗_R ker K_{p,v}.

No cyclicity, finite-field eigenbasis or averaging by 1/|G| is required. In particular for R=ℤ the kernel factors are free abelian and Ω_p is free over ℤ[G]. Each nonzero integer Smith entry of a representative forbidden block occurs once per group element in the full forbidden matrix (equivalently its cokernel repeats each representative's torsion as a direct sum; if combining different orbits, take Smith normal form of their combined block first). In characteristic dividing |G| the same root computation works; the claim does not identify modular kernels with reduced integral kernels if the representative forbidden matrices have torsion in their cokernels.

The actual differential can move roots only through the first-face term. On a Cayley digraph, writing a path by its first vertex g and relative steps, removing the first vertex moves g to gs₁. All other surviving terms keep g. Thus, for a cyclic Cayley digraph over a splitting field of coprime characteristic, only the first-face transport contributes nontrivial character factors to the full boundary. This isolates exactly where the S51 rank gap can enter, and refines the atlas's distinction between marked copies and their descent.

**Small uniform counterexample to homology freeness.** On the directed n-cycle (n≥3), every allowed two-path supplies a distinct forbidden shortcut, so Ω₂=0. Further Ω_p=0 for p≥2: deleting the second vertex always supplies a regular forbidden path with a step of length 2 followed by steps of length 1, a face no other deletion gives. The degree-one differential is the cyclic shift minus identity; Ω₀ and Ω₁ are each one copy of ℤ[C_n], but H₁ is one copy of ℤ with trivial action. Over any field its rank is still one, so even bad-characteristic free chain multiplicity is not free homology multiplicity.

**Independent replay.** For every nonempty loopless connection set of C₄ and S₃ (7+31 sets), degrees 2,3,4, and coefficient fields of order 2,3,5, generated the allowed paths with consecutive distinct vertices and assembled the forbidden deletions literally by signs. In all 342 tests the row count, column count and rank for all roots together were the identity-root counts multiplied by the group order. The group action proof, not the finite check, is the asserted extension.

## Cross-references and scope

- [S20ae's binary cut/cycle chart](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md): distinguish dimensions from a literal direct sum. Over F₂ for K_n at even n the cut of any nontrivial proper even-sized part is itself even (e.g. the K₄ two-two cut). Our root decomposition instead has disjoint literal row and column supports.
- [Exact-independence locus for two lonely-runner bands](https://github.com/eliottcassidy2000/math/blob/f452e4642c0da4df7a628c20f2aa0d1cea6dbb1b/01-canon/theorems/THM-1020-exact-independence-locus.md): agreement at one pooled read can come from signed cancellation. Here all forbidden rows are identified root by root, so the invariance is stronger than a pooled cancellation.
- [Signed 23/89 orbit clocks](https://github.com/eliottcassidy2000/math/blob/e4f525b06f56a2c90d7f681918ace1e81e349663/05-knowledge/results/hardy_signed_100_frobenius_clocks_all_23_89_digits_20261212.md): repeated orbit blocks allow integral Smith accounting before any transforms, whereas an integral signed change of coordinates can itself have nonunit pivots. This is why the root split is useful in characteristics dividing the orbit size.
- [Peer's conductor-energy decomposition](https://github.com/eliottcassidy2000/each-problem/commit/f2191e096bdf195e430a4a171d94d82fe8141afd): exact fiber data can be assembled before character analysis. The analogy stops at the root-changing boundary, whose conductor dependence can differ from the allowed-space constraint.
- [Peer's all-hub gluing ledger](https://github.com/eliottcassidy2000/each-problem/commit/93433c27f1e3eefda62c121c680a0bad558b4068): splitting by named chunks counts the bare-forest slots, but full path behavior still needs transport between chunks. Here the missing transport has the concrete form g↦gs₁.

Next: obtain an integral chain model for the first-face transport on the anti-aligned cyclic shores; a constant forbidden matrix alone neither supplies nor removes a deletion-stable H₃ class. No general Betti pattern or open problem is settled here.
