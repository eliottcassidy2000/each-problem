# The adjacency spectrum decodes both skew spectrum and marked coronal

Source [kind-pasteur June 13 S4](https://github.com/eliottcassidy2000/math/commit/19394d323a05e254360426d3f60de0bec71b1c7e), whose closed-walk speedup is sound but whose statement that the cycle counts are symmetric functions of the skew spectrum alone forgets the all-one direction on irregular boards. Here is the exact repair and converse.

Let A be tournament adjacency, S=A−Aᵀ, u=1, so 2A+I=S+uuᵀ. Define P(y)=det(yI−S), B(y)=uᵀ adj(yI−S)u and W(y)=det(yI−(2A+I))=2^n det(((y−1)/2)I−A). Rank-one determinant expansion gives exactly W=P−B (as a polynomial, including at singular y).

Skew transpose gives P(−y)=(−1)^n P(y) and B(−y)=(−1)^(n−1) B(y). For the latter, use adj(−yI−S)= (−1)^(n−1)adj(yI+S), and adj(yI+S)=adj(yI−S)ᵀ. Therefore the two polynomial pieces are read EXACTLY from the adjacency spectrum:

  P(y)=[W(y)+(−1)^n W(−y)]/2,
  B(y)=[(−1)^n W(−y)−W(y)]/2.

These parity reads work in both odd and even order. In particular the adjacency spectrum determines the skew spectrum; the reverse direction needs the marked coronal R(y)=B(y)/P(y)=uᵀ(yI−S)^(-1)u.

## Exact marked spectral weights

Write the orthogonal decomposition of the real skew matrix into its kernel and the spaces E_μ on which S²=−μ²I, μ>0 distinct. Then

  R(y)=w₀/y + Σ_(μ>0) w_μ y/(y²+μ²),

where w_μ is the squared norm of the orthogonal projection of u to E_μ and w₀ its kernel projection. The odd skew term drops out of each quadratic form. The partial fractions are unique, even when multiplicities within an eigenspace are larger than two, so the pair (P,R) recovers every weight. Their sum is n. Equivalently the Laurent coefficients at infinity give the even moments q_(2r)=uᵀS^(2r)u; q₂=−||Su||², q₄=||S²u||². No generic eigenvalue multiplicity assumption is needed.

A stronger converse: two n-site tournaments are adjacency-cospectral iff their real skew matrices are orthogonally conjugate by an orthogonal map fixing the marked vector u. Necessity follows from the decoded P and weights: match kernel spaces by an orthogonal isometry taking the two projected vectors to each other; on each E_μ, S/μ is an orthogonal complex structure. Equal multiplicities and equal projected vector lengths give a complex-unitary isometry carrying the marked projected vector to its counterpart (extend normalized vectors to orthonormal complex bases). Assemble these isometries. Sufficiency follows from 2A+I=S+uuᵀ. This is a spectral equivalence, not labeled isomorphism or a named arc decoder.

## The first cycle-count reads and explicit counterexample

For k≤5 there are no repeated closed walks in a tournament, so c_k=tr(A^k)/k for k=3,4,5; that source speedup is correct. But S alone need not determine them: on five vertices start with a transitive tournament in increasing order and switch just vertex 1 (zero-indexed, reverse all arcs incident to 1). The skew matrix is conjugated by a diagonal sign matrix, so retains its entire spectrum. The transitive board has c5=0; the switched board has c5=1 (one directed Hamilton cycle, 0→2→3→4→1→0). Thus even the first c5 channel cannot be described as skew-spectral alone. The all-one vector is not preserved by this switch.

For example put T=S+uuᵀ. Generating the trace series by

  det(I−xT)=det(I−xS)(1−nx−q₂x³−q₄x⁵−⋯)

and expanding its negative logarithm gives
tr T=n,
tr T²=tr S²+n²,
tr T³=3q₂+n³,
tr T⁴=tr S⁴+4nq₂+n⁴,
tr T⁵=5q₄+5n²q₂+n⁵.
Since A=(T−I)/2, this evaluates c5 exactly from tr S², tr S⁴, q₂, q₄ and n. In regular odd order Su=0 and all positive-degree q moments vanish, so the simpler unmarked assertion becomes valid there. In general it does not.

This completes the actual spectral register behind the source's speedup; it does not resolve the high-Hamilton-count gaps, since the adjacency spectrum itself can still lose named higher-order support. Related archive lenses: [the regular-class correction](https://github.com/eliottcassidy2000/each-problem/commit/7f00585e5ad1b450e2794b29b8bbc0720fab0832), [cospectral theta effect](https://github.com/eliottcassidy2000/each-problem/commit/1e7c0d36e663e0cfb8a097fd9f67ca33fb486613), and [the rank-one alternating extension](https://github.com/eliottcassidy2000/each-problem/commit/b1f068cadd19f1bceed21a6ee3dcdb572c9bf3a2). In each case retaining a marked line changes what a spectrum can certify.

Independent exact symbolic characteristic-polynomial and matrix-power replay on 120 random labeled tournaments (20 per order n=3,…,8; fixed seed 123) checked the parity recovery and displayed third, fourth and fifth traces with zero discrepancies. The all-order proof is algebraic.
