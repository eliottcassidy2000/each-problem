# Math transfer 0146–0148: branching endpoint homology and odd even-graph counts

## Pinned archive
- 146 [S44: rank surplus and relative-complex dimensions](https://github.com/eliottcassidy2000/math/commit/17c632fd33fac3c69e9b65933c7ddad211799375). A row count alone is not a rank formula when several forbidden faces constrain a column.
- 147 [S45: arc-flip strata and the insufficiency of doubly transitive faces](https://github.com/eliottcassidy2000/math/commit/950752fe908e469bfe0ea07ff531e8da4e7b4bff). The general turbulence of missing shortcuts contrasts with the exact named correction below.
- 148 [S48: A002854 at 107](https://github.com/eliottcassidy2000/math/commit/8fcad820401c5470f088d979f8b533a4b3fb1d2f). The historical commit records a 1,504-digit count. [A002854](https://oeis.org/A002854) counts unlabelled even-degree graphs and, for odd order, also switching classes. Small-index independently checked counts below; the 107th term itself was not independently recomputed here.

## Branching endpoint theorem
Let Q be an oriented simple digraph such that no directed two-step path has an arc from its first to its last vertex, and each ordered endpoint pair has at most one directed two-step intermediary. Blow up its vertices by arbitrary nonempty digraphs using uniform cross arcs. In addition to the ordinary graph-chain homology of Q, the path homology of the blowup over a field has the following summands.

Choose any nonempty directed walk of named modules i₁,…,i_l (a single module is allowed) and put a reduced-homology label of degree d_j on each module occurrence. This core contributes the tensor of the two complexes

    E(in-degree of i₁) ⊗ E(out-degree of i_l),
    E(b) = [ field^b in degree 1 → field in degree 0 ],
    (x₁,…,x_b) ↦ Σ x_j,

shifted up by l−1+Σd_j. Thus use 1 in degree zero on an empty end, b−1 in degree one on an end with b≥2 choices, and zero if either end has exactly one choice. Dimensions multiply across ends. This is a direct sum by the entire ordered core, not by the support of that core.

**Proof.** The [named-run proof](https://github.com/eliottcassidy2000/each-problem/commit/3001dd8264a6a1bff91052419fe129350a644ffd) works unchanged up to replacing fibers by homology representatives. The two hypotheses identify the missing interior module uniquely from the forbidden shortcut, so the interior degree-zero augmentation condition is still diagonal in run words. On the model with cycles chosen as representatives, an extra unit can be placed at either end, now in as many ways as the actual neighboring modules allow. Deletion of that unit always lands in the same core, with coefficient 1 up to the positional sign. Pairing the two ends gives the displayed tensor differential up to sign convention. With no nonunit labels there are just the vertices and edges of Q, since a third unit would be internal. The finite filtration by number of runs again makes the model quasi-isomorphic to the original path complex.

The smallest explicit branching example for a connected nonunit fiber is a source with two outgoing leaves, with a directed triangle replacing the source. There is one new H₂ from its degree-one label and the one-dimensional degree-one right kernel. The two cone chains on that cycle differ and are not boundaries. The cycle case instead has exactly one option on both ends and cancels. This is an endpoint kernel, not the [peer's bounded central-cut ambiguity](https://github.com/eliottcassidy2000/each-problem/commit/dfceb492768d02bc8f9e76840f752e3cdbeeb56d), but the same useful distinction applies: name the individual choices before taking their differences. A directed diamond provides two intermediaries for one missing shortcut and falls outside the theorem; the zero-sum condition there must couple two different run words.

## Independent odd-order A002854 control
For odd n, let U be the even-sum vertex vectors over F₂. The degree-parity map from edge masks onto U splits equivariantly via the cut map v→(v_i+v_j)_(i<j): degree parity of that cut is v since n is odd. Hence for a permutation of cycle type λ, the dimension of its fixed even-graph space is E(λ)−length(λ)+1. Here E(λ)=Σ floor(λ_i/2)+Σ_(i<j) gcd(λ_i,λ_j) counts unordered edge orbits. The first sum is circular distances within a cycle, the second counts phase classes across two cycles. Fixed vectors in U have codimension one among fixed vertex vectors because at least one cycle has odd length. Burnside with conjugacy denominator ∏ℓ ℓ^(m_ℓ)m_ℓ! gives exact small controls:
- 1: 1
- 3: 2
- 5: 7
- 7: 54
- 9: 2038
- 11: 1182004
- 13: 12886193064
- 15: 1944000150734320

Cut and cycle are independent equivariant rails here. Distinct directed intermediaries are *not* independent rails when their forbidden face coincides. This is also the distinction between an intrinsic boundary rule and quotient collapse in S44/S45. No generic tournament H₂ proof is claimed.

Event inputs: Ev0CV5RP1T8B, Ev0CV6PM1MHB, Ev0D01PG4K44. Next manifest index 149.
