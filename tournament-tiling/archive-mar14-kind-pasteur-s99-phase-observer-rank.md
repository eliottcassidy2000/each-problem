# Unit-circle forward-path covariance separates into real noise and a line phase

Source: [March 14 S99](https://github.com/eliottcassidy2000/math/commit/c4fa5c9da4ec3a1f24c11d90fd3252d3f5902560). Independent combinatorial continuation of S96, not an application to hashing. At z=e^(iθ)≠−1 put t=tan(θ/2), and set G_t(T)=F_T(z)/(1+z)^(n−1). From the exact transform, G_t=Σ_j (−t²)^j H_(2j). This is real. For any real s,t and a uniformly random tournament,

    Cov(G_s,G_t)/M² = Σ_(j≥1) (st)^(2j) R_j(n),

using orthogonality, M=E[H] and R_j from S73. In particular real-part magnitudes or the Gaussian norm discard sign, but the signed normalized windows all have positive covariance. That is compatible with the negative centered correlation of G_1 with H: the actual H corresponds to multiplier +1 (parameter t=i), not to a point on the real unit-circle chart.

More structure: take k real phases with pairwise distinct t_i². The covariance matrix after centering has rank min(k,floor((n−1)/2)) provided each t_i≠0. Indeed its Gram factor has rows ((−t_i²)^j√R_j) for 1≤j≤floor((n−1)/2), and every R_j>0. Delete the row t_i=0 if present (it is a constant observation). Division by the nonzero t_i² leaves a Vandermonde matrix. Therefore d=floor((n−1)/2) distinct nonzero phase-squares suffice to reconstruct every H_(2j), after subtracting M. Fewer do not determine all coordinates by linear recombination as functions on the entire cube. The rank statement does not assert pointwise injectivity on the set of tournaments.

The angular chart is a continuum of exact linear reads and has no new transcendental invariant. Its advantage is that the real score-noise model and the fixed line phase are explicitly separated. Roots S73 exact energy, S75 named observer, S96 Gaussian sign. Like Shannon S289's admissible-operation distinction, the statement fixes the observer language before asserting a sharp limit.
