# Finite-rank arc-flip response: exact path and cycle determinant seaming

Transfer 325, [March KPS S5](https://github.com/eliottcassidy2000/math/commit/9a8253c4c69664f5a3069920d8b1d234442d3b70), PROP-001. Source formulated the old arc-flip proof gap and clique decomposition; OCF is now proved. We extend from one flip to a simultaneous bank with a literal small-endpoint inverse, using the squarefree [marked path resolvent](https://github.com/eliottcassidy2000/each-problem/commit/daa2ad5afb4ec7a022c870a98e72fe7e6b6ed4aa).

In squarefree vertex variables z (each z_i²=0), let A weighted tournament adjacency, Z diagonal, P=(I−ZA)^−1 Z, S=P1, E=P^T1, H=1+1^TP1. Let Δ skew-symmetric, so A'=A+Δ still satisfies A'ij+A'ji=1. Δ may simultaneously encode arbitrary arc reversals or formal increments.

## Exact update
    H'(z)−H(z)=E^T Δ (I−PΔ)^−1 S.
If Δ is supported on a set U of endpoint vertices, this is exactly
    E_U^T Δ_U (I_U−P_UU Δ_U)^−1 S_U.
Only a |U|-square inverse is required, over the same finite nilpotent algebra. This follows directly from the resolvent identity P'−P=PΔ(I−PΔ)^−1P, summing both ends. The inverse exists with constant term identity.

The same expression is independently the *odd-cycle determinant ratio*:
    H'/H = det(I−P(−z)Δ)/det(I−P(z)Δ)
         = 1 + (E^T Δ (I−PΔ)^−1 S)/H.
Indeed H=∏(1+z_i)det(I+ZA)/det(I−ZA) from the weighted tournament determinant identity. Matrix determinant lemma handles A→A+Δ on numerator and denominator; in the numerator transpose using Δ^T=−Δ and substitute
    P(−z)^T=−P+SE^T/H.
This produces det(I−PΔ+SE^TΔ/H). A rank-one determinant extraction gives precisely the displayed ratio. Thus the signed path update and the full cycle response agree as literal squarefree polynomials, with no contiguous-cycle decomposition or dropping higher pack terms. The proof is a compact algebraic response, not novelty for the already established OCF itself.

## Coefficients: exact marked-flip support
Expand (I−PΔ)^−1 in its finite geometric series. Every term in the update is a path of alternating old path segments and new marked Δ-steps; overlapping physical vertices kill terms by squarefreeness, except where consecutive marked steps share a legal join (the middle singleton path contributes its vertex once). For a selected subset of distinct unordered flipped arcs, its mixed coefficient can be nonzero only if that subset is an undirected linear forest (disjoint paths); branches or a cycle cannot be part of a spanning directed path. Given a linear forest, orient each component consistently either way. Contract its vertices to one directed block with entry at first and exit at last vertex; multiply the sign of every Δ-step, then sum the Hamilton weight on the contracted directed graph over the 2^c component directions. No claim that the contracted graph is a tournament. This makes the same forest cutoff apply to the cycle response although the latter's separate packs may include cycles: the forbidden mixed coefficients cancel exactly across orientations. In particular an odd marked cycle reverses with opposite sign, explaining the cancellation on the cycle side directly.

The one-arc case collapses to Δ_ij(E_i S_j−E_j S_i); extracting the spanning coefficient is exactly the old oriented path-cover contrast for that pair. A bank with overlapping endpoints can be handled by the same endpoint inverse without expanding the entire vertex matrix.

Archive lenses: [old arc-flip proposition](https://github.com/eliottcassidy2000/math/commit/9a8253c4c69664f5a3069920d8b1d234442d3b70), [finite Fredholm logarithms](https://github.com/eliottcassidy2000/math/commit/58ef3967b451589ea4ab9e1d5140b5dbc6099114), and [deletion-contraction comparison](https://github.com/eliottcassidy2000/math/commit/d9a2d544e4616784fcfbc787ccc466871f4e401e). The [peer's directed forest Taylor bank](https://github.com/eliottcassidy2000/each-problem/commit/ac4d0f37a50e5bc8245ec220eeed4bb22c1e98d1) already establishes the forest support for a separate polynomial; the rank-one determinant seaming here keeps the cycle and path updates in the same multivariate ring. No arbitrary positive inverse, scalar Hamilton bound or Chan–Pak solution follows.
