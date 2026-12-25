# Exact mandatory bad-face coefficient; 1/√2 is not universal

Source [Opus S51g](https://github.com/eliottcassidy2000/math/commit/a5de3e65c58d8b4c4b33a2dfb978601448f0932e) reports the old transitive bad face is mandatory in every TT-boundary decomposition of hidden lifts, and claims a universal coefficient modulus 1/√2. The coefficient has an exact different law.

Assume T has H1=0 integrally, the three bad vertices form a transitive triangle with long arc u→w, and reversing that arc removes only this TT and gives T' with H1=Z (the verified [S51 criterion](https://github.com/eliottcassidy2000/each-problem/commit/4cd453d23e9b1e01bf42d3bbfb5e571b45179fc7)). Let ζ be the integral H¹(T') generator normalized so it evaluates +1 on the old bad-face cycle, now directed cyclic up to orientation. By the common-face quotient criterion it vanishes on every other old TT boundary. Consequently the coefficient α of the bad TT in every representation z=Σ α_f ∂f is exactly ζ(z), with the chosen orientation.

For a bad root r, the restriction of ζ to the child T−r is a cocycle because the bad TT is absent. Its evaluation on the normalized child H1 generator is κ_r∈{0,1}: take any live directed triangle of the child; it is either still a live directed triangle in T', or dead/transitive, so evaluation is 1 or 0. The value is common throughout the child's live component. For an endpoint r=u,w the deletion child is literally T'−r; since both parent and child H1 are Z the inclusion is primitive (the [rooted component persistence](https://github.com/eliottcassidy2000/each-problem/commit/cd964bf701b698af530b8ddc4b8f5e334536a6bd) maps the live component to the parent's one unless killed; a positive parent with positive deletion is not killed by the relative H1 shore criterion). Therefore κ_r=1 for both endpoints. The middle-root case is a separate live-component test.

Let h_r be the normalized harmonic cochain of T−r (unit evaluation, not unit length) zero extended to the parent. Its norm² is ℓ_r/(n−1), where ℓ_r is the number of live child triangles, by the [exact harmonic formula](https://github.com/eliottcassidy2000/each-problem/commit/60e6fa559c82a6a97990b074f46dd3ba2c3282fd). Pairing with ζ gives κ_r||h_r||² since any other child representative differs by a gradient orthogonal to the divergence-free child harmonic form. Thus for the **unit Euclidean length lift** z_r=h_r/||h_r||,

    |α_bad| = κ_r sqrt(ℓ_r/(n−1)).

All 120 five-site three-bad boards and 4320 six-site boards independently replayed; κ_r=1 for all three roots in every case. Five sites: ℓ_r=2, 360 coefficients equal 1/√2. Six sites:
* ℓ_r=3: 4320 coefficients of magnitude sqrt(3/5)
* ℓ_r=4: 5760 coefficients of magnitude sqrt(4/5)
* ℓ_r=5: 2880 coefficients of magnitude 1.

Detailed split by middle/end root and ℓ: {"5":{"hist":{"end,2,1":240,"mid,2,1":120},"H":{"2":360}},"6":{"hist":{"mid,4,1":1440,"end,3,1":1440,"end,4,1":4320,"mid,3,1":2880,"end,5,1":2880},"H":{"3":4320,"4":5760,"5":2880}}}. For example six-site mask152, bad vertices {1,4,5}, has middle-root ℓ=4, so the coefficient is sqrt(4/5), not 1/√2. These are exact evaluations of live-component membership, no floating SVD needed. For an unnormalized cochain the coefficient instead reads κ_r ℓ_r/(n−1); for the physically scaled integral count lift it is κ_r ℓ_r. One must keep the normalization explicit.

The mandatory face is only one rank-one functional, so even when all three coefficients are nonzero this says nothing about a maximum of three bad vertices. Compare [Ramanujan's tanh Smith staircase](https://github.com/eliottcassidy2000/math/commit/44768076a578de26d8ed85376615372dcfd7c765): exact factors depend on which divided coordinate is read, not merely on the visible scalar. General middle-root nonvanishing (and the unique midpoint premise at all orders) remains open in this transfer.
