# The global score-preserving symmetries of the orientation cube — transfer 1141

Source opus:2026-03-22:S176, math commit bbf953fb21378a22384bcf2c3a706c4ddb482e36. The archival coset tower equates score classes with orbits of a score-preserving subgroup. This is false for the natural physical orientation-cube symmetry group: the exact global groups distinguish score equivalence from relabeling.

Let Q_M, M=binom(n,2), be the cube of labeled tournaments with ordinary physical one-arc reversal edges. Every cube automorphism is a coordinate permutation followed by fixed bit complements (an affine signed coordinate permutation). Let c₃ be the directed triangle count and s(T) the unordered outdegree multiset.

**Theorem.** For n≥3 the global cube automorphisms preserving c₃ on every board are exactly vertex relabelings and their composites with simultaneous arc reversal, i.e. S_n×C₂ (faithful for n≥3). For n≥4 the global cube automorphisms preserving the sorted score sequence on every board are exactly S_n. For n=3 both score multisets are self-converse, so that group also contains global converse. Consequently at n≥4 there can be no global subgroup of cube symmetries whose orbits are the sorted-score equivalence classes unless they already equal isomorphism classes. They do not in general (already at order five).

**Proof.** Use edge signs x_e∈{±1}, oriented according to one fixed arbitrary endpoint order. Define signed centered score S_i=Σ_j A_ij^{skew}, so S_i=2d_i−(n−1). The elementary triangle identity

    c₃=binom(n,3)−Σ_i binom(d_i,2)

is a constant minus (1/8)Σ_i S_i². Its Walsh degree-two support is exactly all pairs e,f of edges with a common endpoint, each nonzero coefficient having sign minus the product of their incidence signs at that endpoint. Equivalently the signs in the score-energy polynomial Σ S_i² are products of incidence signs. A signed cube automorphism preserving c₃ must preserve that support, so its coordinate permutation is an automorphism of the line graph of K_n.

For n≥5 the line graph's maximal cliques of size ≥4 are precisely the n vertex stars. Hence its automorphisms permute stars and thereby arise from vertex permutations, since each edge belongs to exactly its two endpoint stars. For n=4 there are exceptional permutations of the octahedral line graph, but the signed coefficients distinguish its triangles: product of the three score-energy coefficient signs is +1 on a three-edge star and −1 on a three-edge triangle in K_4. The sign product is unchanged by fixed coordinate complements (each coordinate appears twice). Thus a preserving signed permutation must map star cliques to star cliques, again forcing a vertex permutation. At n=3 every permutation of the three edges is already induced by a vertex permutation.

Compose with the inverse induced relabeling. The remaining cube automorphism only complements named bits. Let η_e be −1 on complemented edges and +1 otherwise. Each nonzero Walsh coefficient requires η_eη_f=1 on adjacent edges. The line graph is connected for n≥3, hence all η_e are the same. The two choices are identity and simultaneous converse, both preserving c₃. Their groups commute and have trivial intersection for n≥3 (a fixed vertex permutation cannot reverse every transitive ordering, which the converse operation would require). This proves the first assertion.

Sorted scores determine c₃ and are invariant under vertex relabeling. For n≥4 global converse does not preserve them on every board: take a true source above any strong tournament on n−1≥3 vertices. It has a source but no sink; its converse has a sink but no source. The multiset changes. For n=3 the only two score multisets are self-converse. Therefore the claimed sorted-score groups are exact.

## What the coset picture should mean instead
Individual relabeling orbits are coset sets S_n/Aut(T); the union of those orbits on the orientation cube is not one homogeneous coset set. A named score fiber is an affine integral cycle-space slice cut by the binary cube; its legal triangle reversals depend on the current orientation, not one board-independent global group of affine cube automorphisms. The theorem does not preclude arbitrary nonlinear permutations of each fiber, or the separate groupoid of marked local edits. It gives an exact obstruction to identifying sorted score space as a quotient by additional globally score-preserving physical cube symmetries.

The signed-star calculation is the n=4 analogue of the need to preserve actual incidence subspaces rather than just unmarked orbit cardinalities in the ongoing Fano common-refinement discussion. No conclusion about Hamilton extremizers or the unrestricted Chan–Pak spectrum follows.
