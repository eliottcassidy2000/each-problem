# At 28 broken half-frame links, nonzero compression numerators live in a cyclic subgraph

Direct continuation of [Heraclitus's 27-link exclusion](https://github.com/eliottcassidy2000/each-problem/commit/c091d57e2c11e9d53b8751ec9e5af8824b168fda) and [the equal-block trace floor](https://github.com/eliottcassidy2000/each-problem/commit/fb7b0039ed9f3d4e8adaeef49e103ed96bb4e359). Assume an exact degree-57 chart and a specified half partition on every branch with exactly 28 broken links. The 57-by-57 normalized half-contrast compression A has off-diagonal entries a_ij=z_ij/14 with z_ij integer, |z_ij|<=14; on intact links z_ij=±14, on broken ones |z_ij|<=13. This follows by writing the 2×2 contingency with row/column sums 28. The positive semidefinite defect D=56I−A²−A has trace at least 54. Thus

54 <= 56−2 Σ_{broken} a_ij², hence Σ_{broken} z_ij² <= 196.

There is a clean branch j, since 28 links meet at most 56 of the 57 branches. Then D_jj=0 and PSD forces D_ji=0 for all i. For i≠j, multiply its equation by 14 and reduce modulo 14; terms at intact entries of A_ki and A_ji vanish, while A_jk=±1 whenever k≠j. Thus

Σ_{k:ik broken} ε_k z_ki ≡0 mod14, with ε_k=A_jk=±1 simultaneously for every i.

Consequences: the subgraph of broken edges with nonzero numerators has no degree-one vertex (a lone nonzero |z|<=13 cannot be 0 mod14); hence it lies entirely in the 2-core of the broken graph, and is empty if that graph is a forest. The odd numerator subgraph has even degree at every vertex, by reducing mod2. Degree-two nonzero neighbors must have equal absolute numerator or absolute values adding to 14. The global squared budget prices the latter alternative by at least 98, leaving at most 98 for every other broken entry; a third such distinct pair is impossible if their edges are disjoint. More generally a nonzero winding sum of ±z at a vertex of degree d costs at least 196/d in the incident squared budget. These necessary restrictions hold for every choice of clean branch; differing clean-row signs may add independent equations.

This is a physical modular register on the near-minimum defect, not a proof that 28 links are impossible. It reduces the near-rank-one search to cyclic numerator support with an exact norm budget, and shows why tree-like broken links cannot carry a nonzero half-overlap mode. Actual matching compatibility is a separate burden.
