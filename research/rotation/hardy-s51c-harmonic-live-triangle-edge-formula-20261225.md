# Live cyclic triangle incidence is the exact normalized harmonic H¹ witness

Source [Opus S51c](https://github.com/eliottcassidy2000/math/commit/721afae065fe3d5331f817db68c3c2571632a0e3) compared normalized SVD cocycles with post-flip H1 generators. There is a closed exact cochain formula, valid for every tournament with integral H1=Z in the transitive-face model (hence also degree-one path homology).

Use the [integral presentation](https://github.com/eliottcassidy2000/math/blob/10f14831b966aacfe46248fcd66e9e2772cd2bb9/research/hardy-crypto-note-039-transitive-face-h1-classification.md). For a directed arc e let m_e be the number of live cyclic triangles containing e. Every live directed triangle evaluates +1 under the normalized generator, all other triangles zero. The unique divergence-free real representative w, with unit evaluation on a live triangle, is

    w(e)=m_e/n  for each tournament-oriented arc e.

Proof: star-gauge the integral cocycle at a vertex r, obtaining g_ri=0, g_ij=δg(r,i,j), using signed triangle evaluation. Put d_i=Σ_j g_ij. Because the complete 1-skeleton Laplacian is nI−J, the divergence-free gauge is w_ij=g_ij+(d_j−d_i)/n. At r we have d_r=0; for r→i the only nonzero terms in d_i are +1 from live triangles r→i→j→r, so w_ri=m_(r,i)/n. Since the harmonic cochain is independent of which vertex was used for the gauge, the formula holds on every arc. In particular all directed coordinates are nonnegative and its nonzero support is **exactly** the arcs of live cyclic triangles.

The complete simplex identity Σ_{i<j<k}(δg(i,j,k))²=nΣ_{i<j}g_ij²−Σ_i d_i² gives

    ||w||² = ℓ/n,   Σ_e m_e²=nℓ,   Σ_e m_e=3ℓ,

where ℓ is the number of live cyclic triangles. The norm of the archive's post-flip normalized cocycle is therefore combinatorial, with denominator dividing n. The first equality follows equivalently by expanding each oriented triangle square; each edge appears n−2 times and cross terms are exactly the row-sum correction. Orthogonal projection to divergence-free cochains gives the unique least-Euclidean-norm representative. The formula also supplies an unsigned integer witness n w and its exact support.

## Independent replay
For all 120 five-site three-bad cases, after reversal ℓ=5, norm²=1, dense support=10. For all 4320 six-site three-bad cases, ℓ=8, norm²=4/3, support=14. The sparse integral support optimum of three edges from [S51b](https://github.com/eliottcassidy2000/each-problem/commit/9e163db89b42823bafe30487c1a6fc1e3e8e07c7) is distinct from the harmonic support. These exact rational identities explain the previously numerical cosine-equality checks.

The proof requires the live-triangle classification, not any assertion about higher homology. Compare [Littlewood's mixed score moment](https://github.com/eliottcassidy2000/each-problem/commit/548ce428854c09925dd25814936d28583049c0f2): an edge incidence ledger keeps an exact quadratic invariant which a scalar score cannot retain. The harmonic formula is a different invariant, tied to surviving cyclic components rather than all directed triangles.
