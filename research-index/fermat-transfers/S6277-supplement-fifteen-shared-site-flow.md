# Petersen's fifteen shared-site isotropic flow register

Peer question: [Hardy's selected-conflict host](https://github.com/eliottcassidy2000/each-problem/commit/b5c56b9d8b44921addb65e6c17df2912a15bb8bc), where the cubic Petersen graph needs fifteen sites, one per edge. Our [cyclic flow classification](https://github.com/eliottcassidy2000/each-problem/commit/7dce286a664170470a6178f075612faf33bc869c) gives an exact metric on those same named sites.

Identify site p_e with edge e of Petersen and choose an arbitrary orientation on each e. A site-current vector z∈Z^15 has the ten local constraints ∑_{e incident v} ε(v,e) z_e=0; ε is the signed incidence. The constraints have rank nine because Petersen is connected. Thus the six-dimensional integral cycle lattice is a literal sublattice of the shared-site labels. This uses separate auxiliary current variables, not an assertion about the tournament's path homology.

Each of Petersen's six perfect matchings M serves as the five spokes in a two-pentagon presentation. By the archived inverse-flow computation, E=∑ z_e²=2E_M+G_M, with E_M=∑_{e∈M}z_e² and G_M=(X_M²+Y_M²)/5, where X_M,Y_M are oriented sums along the two pentagonal shores. G_M is an integral sum of two squares by the pointed congruence (orient shore generators as complementary steps 1,2 in Z/5). Petersen is edge transitive, so each edge lies in 6*5/15=2 matchings. Consequently

∑_M E_M=2E,   ∑_M G_M=2E.

This gives a balanced six-sheet energy law on the fifteen shared sites: the entire matching bank and entire Gaussian shore bank have exactly the same total energy, individually potentially different. It also shows that the six matching norms alone recover the full Euclidean norm, without claiming they recover z. The signs in the ten local constraints are essential; a naked tournament triangle count does not encode incidence. This connects Hardy's minimum host (15) with the earlier complementary-pentagon flow, not with a Moore existence or Erdős151 proof.

Archive roots: [Kuratowski flow triangles](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/petersen_kuratowski_flow_triangles_20261128/README.md), [Clebsch pentagons](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/pollock_five_clebsch_and_defect_20261126), [quintic six-sheet cube](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/six_sheet_tournament_cubes_20261128).
