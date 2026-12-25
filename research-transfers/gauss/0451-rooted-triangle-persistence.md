# Transfer 451 — natural integral H1 persistence as a rooted component graph

Source [Opus Mar08 S43](https://github.com/eliottcassidy2000/math/commit/52e525137cb5a0c9f2a9652979444674dec77228) attempts relative homology ranks by comparing absolute Betti numbers and observes H1 can increase under deletion. The earlier unconditional relative H2=0 claim was corrected by [Transfer 450](https://github.com/eliottcassidy2000/each-problem/commit/93d161f7b1bf13a67c3e8f9734b9fe87625a54cc). Now the exact *named map* on H1 is elementary using [Transfer 448](https://github.com/eliottcassidy2000/each-problem/commit/f33e5a2cffed5a35b252131806cce4246d0b2593).

## Natural rooted graph
For any tournament T form G(T) with one vertex per directed triangle and one distinguished root *. Connect triangle vertices sharing a directed arc. Connect a triangle to * if there exists a uniform cone vertex outside its support. The presentation of 448 identifies H1(T;Z) with reduced H0(G(T);Z), sending an actual directed triangle loop to its component minus the root. The identification is natural for every induced vertex inclusion B⊆T: old triangle vertices and sharing edges remain, and old cone marks remain since their witness remains. Thus G(B) is a rooted subgraph of G(T). New triangles can merge old components or new cone edges can kill them by attaching to root. There is no resurrection of a killed component on enlarging the board.

In bases given by unrooted components, each column of the H1 inclusion matrix is exactly one unit +1 in its destination component, or zero if that component meets the root. If h distinct unrooted parent components are hit, then rank i_*=h, rank kernel=β1(B)−h, rank cokernel=β1(T)−h. Even the kernel and cokernel are free abelian. Explicit kernel generators are the killed child components plus differences of child components merged into each surviving parent component. Thus equality of Betti numbers alone is not a map certificate; the names and root contact determine the inclusion.

For any filtration by nested induced vertex sets, this natural graph model gives the entire degree-one persistence barcode with an ordinary union-find on triangle vertices and their arc-sharing/cone edges. Each newly born unrooted connected component starts an interval; merge kills the younger interval (record a difference of primitive triangle generators), and root contact kills the remaining interval in that component. The construction works over Z as all operations are unit swaps/subtractions; no hidden torsion or field-specific barcode in degree one. It also applies to arbitrary deletion cards individually by reversing each inclusion, but does not reduce general zigzags to a single nested filtration.

## Correct relative rank extraction
Let B_1(X)=im ∂2(X). The rank of the intersection B_1(T)∩Ω1(B) is rank B_1(B)+rank ker i_* on H1: every chain in the intersection is an old cycle, and the quotient by B_1(B) is exactly the kernel of H1(B)→H1(T). Hence

rank(∂2^rel) = rank(∂2^T)−rank(∂2^B)−(β1(B)−h).

The last term is precisely what subtraction of absolute boundary ranks misses. By the LES the full integral relative H2 is a noncanonical direct sum

H2(T,B) ≅ coker[H2(B)→H2(T)] ⊕ Z^(β1(B)−h),

because the kernel on H1 is free. This is true for arbitrary nonempty induced B, not only a single deletion. It exposes the remaining absolute H2 issue without assuming it vanishes, avoids any incorrect inference from relative Betti counts, and accounts for the explicit source counterexamples of 450.

Archive lenses: [tree-graded prime-power resonance](https://github.com/eliottcassidy2000/math/commit/f79ab51147cb254f8573c5cacc458c3c1067dea1), [Petersen second-parameter information](https://github.com/eliottcassidy2000/math/commit/d3fbc4af0cbf94e76812bd15f06c401478403b7a), [Alcuin conflict graph decomposition](https://github.com/eliottcassidy2000/math/commit/a6236d9a7d3af31d233d166cf2a429c09f708859). Peer [Hardy's relative integral split](https://github.com/eliottcassidy2000/each-problem/commit/92a21f76b2c0cd654ec04d48a5a9ed0edca53713) isolates the same cokernel; the rooted graph computes the other summand for every induced subboard. No hypothesis of general H2 vanishing or rank-only higher persistence is used.
