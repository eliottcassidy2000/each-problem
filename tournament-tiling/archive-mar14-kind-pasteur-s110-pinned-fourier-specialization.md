# Exact Fourier specialization to a pinned descending Hamilton spine

Source: [March 14 S110](https://github.com/eliottcassidy2000/math/commit/9ba573368883ed3cbca342977c096e9de58451d3) contrasts the full orientation cube with the triangular chart. Fix all consecutive spine comparisons, and use independent signs only on off-spine edges. Full converse no longer acts within that cube by a bare sign flip; accordingly odd-degree coefficients may survive there. The exact restricted coefficient for a set S of off-spine marks is

    Ĥ_spine(S) = Σ_(U⊆P) Ĥ_full(S∪U) ∏_(e∈U) x_e,

where P is the set of fixed spine edges and x_e their prescribed signs. This is simply the substitution of constants into the full multilinear expansion. By S70 each summand requires a linear forest with even edge-length per component, and its magnitude and sign are known from the component block count. Thus a surviving odd restricted mark must join at least one fixed-spine edge to complete an even total. This avoids treating a chart reflection as physical full converse.

Already n=3, the one off-spine chord gives H values 1 and 3, hence a nonzero linear term. For any n, at the transitive corner of the pinned chart, flipping only a chord from i to j with span d=j−i≥2 changes H by exactly 2^(d−1). Proof: a path using the sole back arc j→i splits the d−1 interior vertices into a subset placed before j and its complement after i, each in increasing order. The outside vertices have forced positions. The original increasing Hamilton path remains because the changed arc was not consecutive. Thus the local discrete gradient is given by actual subset choices, not the linear Fourier part (which averages over all other chord orientations). The two observers agree only in settings where all higher interactions disappear.

Roots S70 full support, S75 restricted observations, S91 one-backwards-arc subsets. Sylvester S6030 enlarges the admissible window only after checking the named edges; here preserving the exact fixed spine is essential before talking about parity of a coefficient.
