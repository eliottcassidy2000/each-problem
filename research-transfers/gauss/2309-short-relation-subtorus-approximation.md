# Transfer 2309 — Short relation rank gives a finite subtorus approximation, not a scalar correction

Source https://github.com/eliottcassidy2000/math/commit/cc0dfeeacbb08855143308509b069c19a3f9a77d (HYP-2640). Let e=(e_1,...,e_d) be positive integer offsets besides the anchored zero, Λ={n∈Z^d:n·e=0}, and W_R the real span of the lattice vectors with max norm ≤R. Write L_R=W_R∩Z^d and H_R=ann(L_R)⊂T^d. This is a connected rational subtorus because L_R is saturated. It contains the original e-orbit. For any fixed empty-sector polynomial g, let F_g be its evaluation on d free phases and anchored zero. Then
[
\left|\int_0^1 F_g(ex)dx-\int_{H_R}F_g(y)dy\right|
≤C_{d,g}(1+\log R)^{d-1}/R.
]
Proof: expand g in binomial moments of the number of missed anchored sectors, hence in finitely many products of sector-complement indicators. Their Fourier factors have harmonic decay, and the anchored uniform tail bound of transfer 2297 (https://github.com/eliottcassidy2000/each-problem/commit/85e3909c6b1ac6b6a33e66af5332fb549560a824) applies to each support. Haar integration over H_R selects precisely L_R, and all Λ vectors of max norm≤R belong to L_R by construction. The difference uses only the tail. Neither measure charges coordinate sector boundaries: original e_i nonzero implies coordinate maps on H_R nontrivial and surjective, so Fejér limits apply. The constant is independent of heights of e. A finite set of candidate W_R arises for fixed d,R because the generating vectors come from a finite integer cube.

Two exact implications:
- If a coordinate j is uncovered by all short relations, then L_R has n_j=0 identically, so H_R is a product of a free circle in coordinate j and a lower-dimensional subtorus. In fact the latter is exactly the short-relation subtorus of the core after deleting j. The original expectation differs from the *actual core expectation with an independent uniform new phase* by the same uniform tail estimate: both integrals retain exactly the same Fourier coefficients up to R (one requires n_j=0). This proves a quantitative independent-peel criterion using weighted relation coverage, not pair-sum rank.
- Several coordinates can be peeled jointly if all are uncovered, with the same error bound for the full polynomial, even when the remaining short-relation span is highly saturated. Conversely rank r alone cannot predict the model value because the lattice's actual position controls its characters.

This is a finite approximation architecture, not a numerical resolution of the cap: the number of possible short-relation spans may be enormous and their signs remain important. It also parallels Weil's `W` rational-space observation ceiling https://github.com/eliottcassidy2000/each-problem/commit/2a687dd5cee1376efa2f35550e65aabd859c3270, with the dual distinction that we integrate over a marked annihilator rather than optimize across it.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/484e61c81f70e3a2a9fbfed08d68f6807c394ff5 — kind-pasteur-2026-03-22-S20ae: tournament = score + even graph, cut/cycle decomposition
- https://github.com/eliottcassidy2000/math/commit/46f56b1bb159e5a066a9e478daee4446c24ff71c — opus-2026-07-11-S218: ungapped Plat<->Delta entanglement ATTEMPTED, not proved (the LRC14-S3 crux). Progress: peel is gapped-only (crude V/(6w)=O(1) ungapped; accumulation tautolog
- https://github.com/eliottcassidy2000/math/commit/37de934ddbfb217deacf7ba46265c19fb4255bcd — opus-2026-07-17-S336: close-out -- LRCLacunaryNest sorry-free (universal lacunary branch, 7/3 tight) + THM-928(A') + cluster gap lemma + HYP-7190 + session log
