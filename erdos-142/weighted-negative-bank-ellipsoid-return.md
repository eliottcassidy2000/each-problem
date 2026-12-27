# Return the weighted negative bank in its quadratic geometry

The [symmetric cheap-cover test](https://github.com/eliottcassidy2000/each-problem/commit/5946e9f788eadd63455c935847976d50928cc8ef) only charges a weighted squared phase error. The [interval-local Chang basis](https://github.com/eliottcassidy2000/each-problem/commit/b1cce4b330546123c94872081af0b4fe2b7fc57a) returned each of its k generators separately to accuracy proportional to 1/k. One can instead return in the quadratic geometry of the actual negative weights. This improves the universal base from O(k/ρ) to O(√k/ρ), and can lower the exponent when only a few eigenvalues of the measured bank are large.

## Weighted geometric return

Let μ be any probability distribution on retained frequencies, with decompositions
γ = Σ_j c_(γ,j) λ_j + r_γ modulo P, c_γ ∈ {−1,0,1}^k. Put A=Σ_γ μ_γ c_γ c_γᵀ; then A is positive semidefinite and tr A≤k. Assume the residual phase satisfies |r_γ|_P H/P≤ε, where 0<ε≤1. For generator phases θ_j=λ_j/P, pick lifts of tθ in the centered unit cube for t=0,…,H. A difference z of two such lifts represents the generator phases of their positive time difference, up to overall sign. The retained phase root mean square for that difference is at most sqrt(zᵀ A z)+ε by the triangle inequality. Hence it suffices to obtain sqrt(zᵀ A z)≤ε; wrapping each individual mode can only decrease its distance to an integer.

**Determinant bound.** For any τ>0 set Q=A+τI. If
     
    H ≥ ceil[(√k/ε + 1/√τ)^k sqrt(det Q)],

there is a nonzero time difference ≤H with sqrt(zᵀ A z)≤ε. Otherwise ellipsoids of Q-radius ε/2 about the H+1 phase lifts have disjoint interiors. Each has Euclidean radius at most ε/(2√τ); their union fits in the Euclidean ball of radius √k/2+ε/(2√τ). Dividing volumes gives at most the displayed real bound many points, a contradiction. In particular τ=ε²/k and the arithmetic–geometric mean give the sufficient horizon

    H ≥ ceil[ exp(ε²/2) (2√k/ε)^k ],

since det(A+ε²I/k)≤(1+ε²/k)^k.

**Effective-rank bound.** Keep only the s eigenvalues a_i>ε²/(4k) and project the phase lifts onto their eigenspace. For a difference of two unit-cube lifts the discarded part costs at most ε²/4, since its Euclidean norm is at most √k. In the projected space, pack ellipsoids of radius ε/4 in the retained quadratic metric. They lie within Euclidean radius √k/2 of their centers, and those centers lie in a ball of radius √k/2. Thus

    H ≥ ceil[(4√k/ε)^s ∏_(i≤s) sqrt(a_i)]

suffices for a pair with retained quadratic norm at most ε/2. Together with the discarded part this is enough. If s=0 any pair works, and if k=0 no geometric argument is needed. These are different sufficient bounds: one can take the smaller of the determinant and effective-rank horizons. The estimate applies to any chosen signed decompositions; their covariance matrices can differ.

## Literal interpretation for Erdős #142

Use the notation of the symmetric cheap-cover note: outside set B with density β, shielded occupied source C with density δ and diameter L, and available two-sided buffer H. Its symmetric literal blocker sum is bounded by P² Σ_γ ν_γ |exp(2πi γt/P)−1|², where ν is the negative real spectral mass. Retain modes with |chat(γ)|≥λδ. The discarded mass is at most (3/2)λδβ and the total mass is at most (3/2)δβ. Normalize the retained mass to μ. If it is zero, all shifts already satisfy the discarded-mass estimate.

For target relative budget η∈(0,1], use λ=ηβ/48, set ρ²=ηβ/12 and ε=ρ/(4π). In the local Chang lemma choose separation radius

    r₀=1+floor(min(P/(8L), εP/H)).

It gives a signed decomposition with residual |r_γ|_P<r₀, so the required aperture bound holds uniformly for all physical t≤H. Once either geometric horizon fits, the weighted chordal root mean square is at most 4πε=ρ. Thus the symmetric blocker sum per occupied source is bounded by

    Pβ(6λ+(3/2)ρ²) = ηβ² P/4.

The original freshness–Markov step then gives one direction with at least |C|/4 genuinely new AP-free candidates, each of cover size at most ηβ²P/2. This uses literal blocker counts from the same physical buffer, not an independence or random phase assumption. It neither constructs a *shared* cheap deletion cover nor proves that the sufficient horizon fits for actual extremizers. The signed means and fixed-length equivalent are still open.

Three archive lenses: [cellwise Farey recombination](https://github.com/eliottcassidy2000/math/commit/2e03037b7e8ab1c8835d723c1eb9cb538345592d) suggests assembling the quadratic budget before partitioning phases; [two-scale tails](https://github.com/eliottcassidy2000/math/commit/297b9f889a0aa301e80a56c73c8b4dcf97565722) separate the finite retained bank from its discarded tail; [three-term folds versus four-term energy](https://github.com/eliottcassidy2000/math/commit/d193daab723901194d817f0a58180b7a65ca21a8) emphasize that the covariance is a sufficient geometric budget, not the actual AP test.
