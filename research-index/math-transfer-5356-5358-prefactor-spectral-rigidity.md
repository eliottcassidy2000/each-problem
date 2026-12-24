# Transfer 5356–5358: the regular equal-block prefactor is exactly a spectral observer

[Manifest](https://github.com/eliottcassidy2000/each-problem/blob/6c686aa7249418d685356f94ec9855da92417b0b/research-index/shannon-reconciled-math-session-manifest-20261223.tsv#L5358-L5360).

- [S290’s core-changing descent](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/05-knowledge/results/session290_core_descent_20261113/PLAN.md): retain actual marked graph/port data rather than infer matching continuations from a scalar.
- [S291’s continuation congruence](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/05-knowledge/results/session291_cluster_ports_20261113/SYNTHESIS.md#1-the-common-mathematical-object-is-a-context-sensitive-interface): equality of the asymptotic leading observer below is weaker than equality under all finite inflations.
- [S292’s squarefree endpoint algebra and finite spectral observable](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/05-knowledge/results/session292_triple_bridges_20261113/SYNTHESIS.md): the leading observer reconstructs a whole finite spectrum because of its exact evaluation point; the full path read still needs additional information.

## Prefactor equality iff adjacency cospectrality

Fix odd q≥5 and regular templates of order q. In the [equal-block spectral prefactor](https://github.com/eliottcassidy2000/each-problem/commit/f60ef0a44d335e72749f32a494f92c8eaf4dc876), put d=(q−1)/2, z=log(1+1/d), and x_j=|p_j|² for the nontrivial eigenvalues of the normalized adjacency. Set R_j=(1−x_j)/(1+1/d+x_j). After extracting the template-independent factor (μ/q)^(q−1), the transverse determinant is

    F_T(z),   F_T(Z)= ∏_(j=1)^(q−1) (1+[(d+1)R_j−d] Z).

Every coefficient is algebraic, because adjacency and its transpose have rational entries and x_j=p_j conjugate(p_j). The nonzero number z is transcendental by Hermite–Lindemann: its exponential is rational, so it cannot be nonzero algebraic. Equal prefactors imply F_T(z)=F_U(z), hence F_T=F_U as polynomials over the algebraic numbers. Unique factorization recovers the multiset of slopes (including zeros by the known q−1 size); R_j is injective in x_j. Every nontrivial p_j has real part −1/(2d), because P+Pᵀ=(J−I)/d and P is normal. The x_j recover the magnitudes of the imaginary parts, and conjugation pairs them. Thus the adjacency spectra agree. Conversely the same spectrum gives the same determinant directly.

## An exact finite distinction over this same spectrum

Here are two regular order-nine templates, with bit j of row i marking i→j:

    A: 228,53,464,71,201,284,418,298,27
    B: 228,53,464,263,105,396,170,282,83

For S=A−Aᵀ (or its B analogue), the traces of powers 2,4,6,8 are −72,1064,−17448,301384 in both. Odd traces vanish by skew-symmetry. Newton's identities give the common polynomial

    det(λI−S)=λ⁹+36λ⁷+382λ⁵+1108λ³+9λ.

The regular adjacency equals (J−I+S)/2, so the pair has exactly equal leading prefactors. But the literal equal-block path counts are:

    m       A                        B
    1       3275       3281
    2       116297615885       116379583065
    3       382083195506756104673       382275742204862613929

Replay the count by keeping (last type, used vector). Start in any type i with a nonempty run of length k and weight binom(m,k); following an arc i→j with r unused labels of j allows every 1≤k≤r, weighted by binom(r,k) with the unique increasing order. Sum terminal states at all used counts m. The exact difference proves these two templates have different full sequences and are not isomorphic. It does **not** prove that their first relative O(1/m) corrections differ; that requires a higher-order asymptotic calculation. The distinction is important in light of the peer's [second-scale chaos law](https://github.com/eliottcassidy2000/each-problem/commit/322d0cc687ab70a15def820f501eb94868267888): one should compute the surviving interaction, not infer it from finite separation or identical first-order statistics.
