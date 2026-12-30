# Two finite certificates suggested by the new repositories

## Named tree support: exact cancellation without global commutativity

The [Weissman revision history](https://github.com/MartyWeissman/compact-induction-theorem/blob/main/CI-history.md) distinguishes idempotents before acting from their actual support on a representation, and the latest draft uses geodesic comparisons. The linked compact-induction theorem is an author-audited draft, not independently checked here. The following separate finite tree lemma shows precisely what the segment identity does for one gluing problem.

Let T be a finite tree, V a vector space over any field, and e_x idempotents on V. Require commutation only for adjacent vertices, and e_x e_y=e_x e_z e_y whenever z lies on the path from x to y. Put V_x=e_x V and V_xy=e_x e_y V for each edge. Then the sequence
`0 → ⊕_{xy} V_xy → ⊕_x V_x → Σ_x V_x → 0`
is exact, with the oriented incidence map and augmentation given by summation. More precisely, for a charge assignment v_x in V_x with sum zero, its unique edge certificate has signed coefficient on xy equal to the sum of charges on one side of the cut. Thus the required support is exactly the edges with nonzero cut sums, not necessarily the full hull.

For proof, take a leaf x with parent z. Applying e_x to the augmentation equation rewrites its leaf charge as
`v_x=−Σ_{y≠x} e_x e_y v_y = −e_x e_z Σ_{y≠x} v_y`.
It is therefore in V_xz and can be transferred to z. Recurse with the shorter tree; the segment identity is inherited because a leaf deletion preserves paths. The leaf coordinate in any incidence relation determines that edge coefficient uniquely, or equivalently sum the boundary over a cut. On a three-vertex stem, e_left=e_right=identity and e_middle=0 shows adjacent commutation by itself is insufficient. This is a tree result, not convexity, localization in arbitrary buildings or compact induction.

## Explicit porous-window loss with a sharper entropy intercept

[Muaddiberrant M0031](https://github.com/muaddiberrant/math/blob/main/preprints/erasing-a-block-of-a-bounded-collatz-trajectory-2026-12-29/build/main.tex) uses compactness for the local porous additive step. Here is an explicit replacement. Let P be the joint law of k inputs in Z/B with B=2^K, assume their sum omits some residue, and write TC(P) for total correlation in bits. For 0<ε≤1 define τ=(ε/(4k))². Then
`Σ_i H(parity_i) ≤ B−2+ε + k(B/τ)^(B−1) TC(P).`
If k≤B−2 it is immediate. Otherwise, unless at least B−1 marginals give both parities probability ≥τ, the parity entropy sum is ≤B−2+k·3√τ<B−2+ε, using h₂(p)≤3√p for 0≤p≤1/2. For each of B−1 qualifying marginals select one even and one odd atom of probability at least τ/B. The selected two-point rows, under repeated addition, cover all of Z/B: adding a pair with odd difference grows a nonempty proper sumset by at least one. For the product Q of the marginals, after any fixed assignment to the remaining inputs, there is therefore a selected tuple hitting the missing sum, of probability at least (τ/B)^(B−1). Since P gives that event zero mass, TC(P)=D_2(P||Q)≥−log₂(1−(τ/B)^(B−1))≥(τ/B)^(B−1). Multiplying by the displayed constant pays at least k, proving the bound.

Grouping windows by their start offset as in M0031 then gives its local additive bound with (B−2+ε) in place of B and explicit constants at every fixed ε, K, k. This makes the entropy component effective; it does not make the Collatz Subspace Theorem onset effective, prove a narrower global corridor estimate or establish universal convergence.
