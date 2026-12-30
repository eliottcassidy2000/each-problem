# An adaptive terminal-mark variance bound with depth-local crowding
2026-12-30. Follow-up to the [population mark selection theorem](https://github.com/eliottcassidy2000/each-problem/commit/ab5846f46591d8676a901cd3a4af87a8b8ffc22b).

Use the theorem's selected bank of exactly N words, terminal first trit fixed, roots Haar on the units, and p0=|S0|/3^(b−1). Let F_j be the first j root digits, N_k selected words of odd depth k, Z_k the number of those marked in S0. By selection chronology N_k is F_(k+1) measurable, while Z_k is F_(k+b) measurable and E[Z_k|F_(k+1)]=p0 N_k, exactly. Let D_k=Z_k-p0 N_k. These satisfy conditional variance
 E[D_k² | F_(k+1)] <= p0(1-p0) N_k²,
since 0<=Z_k<=N_k implies Z_k²<=N_k Z_k. No assertion of independence of distinct words at the same depth is made.

If l>=k+b−1 then D_k is F_(l+1) measurable; hence E[D_k D_l]=0 by conditional expectation. For b>=2, split k into b−1 residue classes. The differences in each class are orthogonal martingale increments under the respective increasing filtrations. Cauchy-Schwarz across classes now gives
 Var(Z) = E[(sum D_k)^2] <= (b−1) p0(1-p0) Σ_k E[N_k²].
Here sum N_k=N is deterministic. For b=1 the mark is automatic and variance zero. If max N_k<=M almost surely, we obtain
 P(|Z−p0N|>=δ p0N) <= (b−1)(1-p0) M/(δ² p0 N).
More generally replace M/N by the expected depth concentration Σ E[N_k²]/N², an exact measurable statistic of the adaptive tree.

This isolates the missing effective concentration input: a sufficiently dispersed selected bank in depth, not merely many words or a single fresh trit. It also gives a clean way to deliberately cap individual depths if one can prove enough occupied depth capacity. The available O(log R) total depth alone does not supply that cap; it permits all selected paths to occur at one depth. Indeed same-depth marks can be perfectly correlated in the abstract filtration model, so the exact first-moment theorem by itself cannot imply a concentration guarantee. The new variance estimate does not assert that Paley, GLn, or Collatz actual selected banks attain any particular variance or solve convergence.
