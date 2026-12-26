# S90e transfer: the portal's complete simplicial Hodge spectrum and exact spectator mass

Pass 676, index 412/raw 413. [Archived S90e](https://github.com/eliottcassidy2000/math/commit/61e2b97fdf6070ce0987efcefa9ad745787237b5) numerically observes β₁=1 for the near-transitive board, then switches to a non-chain matrix and crashes. Here is an integral correction and all-order spectral extension.

## Setup and homology

Start with a transitive tournament on n ordered sites and reverse a single edge u→v. Let m≥1 count sites strictly between u and v and r=n−m−2 count sites outside that interval. The cyclic triples are exactly {u,i,v} for the m internal sites i. The directed flag complex K (one simplex for each transitive subset, oriented by its unique tournament order) therefore excludes exactly the sets containing both u,v and at least one inner site. Changing to increasing numeric orientations only changes signs of basis vectors.

For r=0 the complex is the two simplices on u+inner sites and inner sites+v, plus the isolated-in-dimension-two portal edge v→u. The two simplices glue along the full inner simplex; their union collapses to an interval from u to v. Attaching the portal gives K≃S¹, integral H₁=Z, no higher homology. For r≥1 the complex is the join of this core with the simplex on the r spectators, hence contractible.

The same *homology groups* hold for standard regular GLMY path homology. The middle transitive fiber collapses onto its first site by a digraph homotopy (the collapse map points to the identity; arcs between collapsed sites may become equal, and all external arcs are uniform). The r=0 core is thus homotopy equivalent to the directed triangle. For that triangle any regular allowed path of length≥2 has a forbidden face from deleting an internal vertex, unique to that path (one reverse jump reveals the deletion); hence Ω_k=0 for k≥2. If r>0 there is a source or sink and a constant-map digraph contraction. See the original [GLMY definition](https://arxiv.org/abs/1207.2834) and [digraph homotopy](https://arxiv.org/abs/1407.0234). The archive's TT-only matrix is not literally Ω₂, but its image equals ∂Ω₂ on every tournament: forbidden endpoint pairs a,c force coefficients on a→b→c to sum to zero, so generators are differences of two such paths. If b→d, then their boundary difference is the difference of boundaries of transitive triples (a,b,d) and (b,d,c). This identity is integral; hence the original first β₁ test is legitimate, while the later code dropping forbidden faces gives β₁=−4 and is invalid. No identification of all higher GLMY Laplacians with the simplicial ones below is made.

## All-degree spectral law

Use unit orthonormal oriented simplices and usual real simplicial Hodge Laplacian L_k=∂_k^*∂_k+∂_(k+1)∂_(k+1)^*. For k≥1 define

    D_k=binom(n,k+1)−binom(n−2,k−1)+binom(r,k−1),
    a_k=binom(r,k−1),
    b_k=binom(n−2,k)−binom(r,k)−binom(r,k−1).

Then the entire spectrum is

    r       multiplicity a_k
    n−2     multiplicity b_k
    n       multiplicity D_k−a_k−b_k.

Binomial coefficients outside range vanish. L_0 is the usual complete-graph Laplacian, i.e. 0 once and n repeated n−1 times. In particular the portal always carries a single lowest 1-form mode with energy exactly r: even one spectator destroys the homology but raises the zero mode to exactly one, rather than dissolving it into the main spectral bulk.

**Core proof.** On the augmented exterior chain algebra of a simplex with n₀=m+2 vertices, boundary is contraction by the all-ones vector. Its anticommutator with exterior multiplication is n₀I in every degree (including the empty face). In the core, all faces of a present simplex remain present, so its Laplacian is the compression of n₀I minus the contribution from omitted upper faces. For k≥2 every such missing upper face is u,v plus k inner sites; its projected boundary has exactly two entries with unit magnitudes, obtained by removing one extreme. Those projected vectors have disjoint supports as the k inner sites vary. Their rank-one outer products therefore have eigenvalue 2 once each, zero elsewhere. This gives core eigenvalue m with multiplicity binom(m,k), n₀ otherwise. For k=1 the m missing triangle boundaries are the directed cycles z_i=u→i→v→u, common portal coefficient +1. Their Gram is 2I_m+J_m, giving eigenvalues 2 with multiplicity m−1 and n₀ with multiplicity one. Thus core L₁ has eigenvalues 0 once, m (m−1 times), n₀ otherwise. The augmented L₀ and L_{−1} are n₀I.

**Spectator proof.** On the augmented join chain complex, tensor products of simplices have unit norm. The signed tensor differential gives Laplacian L_core⊗I+I⊗L_spectators, because cross terms cancel. The second summand is rI on the augmented r-site simplex (for r=0 use the empty simplex). The grade rule k=i+j+1 multiplies each core multiplicity by binom(r,k−i), where i is core degree. The zero core mode contributes binom(r,k−1). Vandermonde sums the m-eigenspaces into b_k; the subtraction of one at i=1 and the absence at i=0 give the two subtractions in the displayed formula. Counting omitted faces directly gives D_k. For unaugmented degree zero only the all-ones rank-one term is removed.

## The portal is an exact two-line observer

Let p be the directed portal unit edge and h=Σ_i z_i. In the entire n-site board (including spectators),

    ||h||²=m(m+2), <p,h>=m,
    L₁h=rh,
    L₁(z_i−z_j)=(n−2)(z_i−z_j).

Indeed L₁=nI−ZZ^*, Z's columns are the missing triangles, and their Gram remains 2I+J. The portal is perpendicular to every z_i−z_j, and its projection onto h is h/(m+2); the remainder belongs to the n-eigenspace. Therefore the named spectral measure of the portal has exactly two atoms:

    μ_p = m/(m+2) δ_r + 2/(m+2) δ_n,
    <p,exp(−tL₁)p> = [m exp(−rt)+2 exp(−nt)]/(m+2).

This reads the *actual* interval length (m) and number of spectators (r); the low mode retains its entire weight as spectators grow. At r=0 the harmonic representative of the integral H¹ generator is h/(m+2), since it evaluates to 1 on each z_i, and its squared norm is m/(m+2). No Möbius band is required: the simplicial complex has the homotopy type of a circle, not an asserted nonorientable surface.

As a separate combinatorial fact, when r=0 exactly one Hamilton path avoids the portal, and 2^m use it (split the middle sites into those before and after the portal, each in increasing order). The total is 2^m+1, but the 2^m choices are not a deck-transformation group of the homology circle. For r>0 every spectator must lie in its ordinal prefix/suffix; the same H remains, even though H₁ vanishes. Consequently H cannot detect this homological transition, even in the single-reversal family. Q² on scalar odds and the trace values 7,21 cannot prove a Hamilton range obstruction.

## Exact replay and connections

Constructed all present simplex incidence matrices for n=3..9 and each m=1..n−2; checked 140 nonempty positive-degree Laplacians by integer matrix identities (L−rI)(L−(n−2)I)(L−nI)=0, and independently checked trace and trace-square against all three claimed multiplicities. These are exact spectral checks, not floating eigenvalues. The proof holds for every n.

- [THM-224](https://github.com/eliottcassidy2000/math/blob/e16dbbcb2d87ec2b1ecc7778c8309451903d6aa2/01-canon/theorems/THM-224-simplicial-up-laplacian.md) gives the uniform complete-simplex up-spectrum; the missing-triangle Gram is the named low-rank correction.
- [Cauchy's carousel integral higher homology](https://github.com/eliottcassidy2000/math/blob/e16dbbcb2d87ec2b1ecc7778c8309451903d6aa2/research/cauchy-crypto008-carousel-integral-higher-homology.md) separates internal and external joins, and our earlier transfer 665 strengthens that to a wedge homotopy formula. This single interval now has a complete *spectral* read rather than only Betti numbers.
- [Half-tiling abelian square complex](https://github.com/eliottcassidy2000/math/blob/e16dbbcb2d87ec2b1ecc7778c8309451903d6aa2/07-reflections/the-half-tiling-is-an-abelian-square-complex-the-metagraph-is-an-anti-LTC-and-cut-cycle-is-alexander-duality-kps.md) provides a separate cut/cycle lens: keeping the actual common edge is necessary for the rank-one portal projection.
- [Hadamard's monogenic marked trace dual](https://github.com/eliottcassidy2000/math/blob/e16dbbcb2d87ec2b1ecc7778c8309451903d6aa2/research/hadamard-monogenic-coefficient-trace-all-prime-transient-20261223.md), specialized in the preceding transfer gives another exact named observer that survives a known degeneration of the scalar trace. Here a unit edge, rather than an arbitrary eigenspace average, recovers the physical seam.

Next: two reversed edges can share a cyclic-triangle boundary bank. When can a two-port spectral measure still recover the interval overlaps, and when are higher named minors necessary?
