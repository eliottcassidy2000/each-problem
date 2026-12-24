# Charged flux sectors: a parity coupling with no rare-conditioning loss

Extend the [S272 plaquette relation-code law](https://github.com/eliottcassidy2000/each-problem/commit/9c8a177c7d475c2b43751fd512c1c939d305aaf8). Let C be any binary charge-check matrix on the faces. Take independent Poisson counts Z_f of means λ_f=−(1/2)log(1−2p_f), where 0≤p_f<1/2 is the independent negative-flux probability. Then B_f=Z_f mod 2 are exactly independent Bernoulli(p_f). For any charge vector b of positive probability, condition both on the same event C B=b. In particular this models an affine/twisted plaquette sector: a nonzero charge is not the curvature of an untwisted global link cochain.

The coupling by reduction mod 2 gives the exact distance

    TV(Law(Z | C B=b), Law(B | C B=b))
      = Pr(any Z_f≥2 | C B=b) ≤ (1/2) Σ_f λ_f².

Indeed under this coupling the count vectors disagree precisely when a site is multiple. The Bernoulli law is supported on simple vectors, so the same event also gives the matching TV lower bound. For the estimate, Poisson factorial shifting gives
    E[(Z_f)_2 · 1{C B=b}] = λ_f² Pr(C B=b),
because adding two at the same face leaves every binary check unchanged. Hence the conditional second factorial moment is exactly λ_f², and the union bound is uniform over all positive-mass charges, even when their probabilities tend to zero or the number of checks grows with the mesh. There is no factor inverse to the conditioning probability.

On one closed connected surface, write L=Σ λ_f and η=+1 for even, −1 for odd. The exact collision probability is
    1 − e^(−L)[∏(1+λ_f) + η∏(1−λ_f)]/[1+η e^(−2L)].
This follows by summing the simple Poisson vectors with the one parity filter. The estimate also applies to the corresponding marked point measures when site locations are distinct (always an upper bound if they are identified). At fixed limiting positive total intensity, the even and odd continuum limits follow by the same Laplace-transform calculation as in S272. In a vanishing-intensity odd sector the finite-mesh approximation still works, but the conditional spatial limit depends on which normalized intensity remains; it cannot be inferred from an unconditioned zero measure.

More generally, assign each site charge g_f in a finite abelian group and let m_f be its order (take m_f=1 for charge zero). Reducing Z_f modulo m_f keeps the total charge. The same proof gives exact TV equal to the probability some Z_f≥m_f in the conditioned law, bounded by Σ λ_f^(m_f)/m_f!. This compares a Poisson residue model, not an identification with a nonbinary gauge Gibbs law.

Three archive lenses: [S156's feedback-state bank](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S156.md) keeps the actual return state, here the unchanged syndrome; [S172's contextual memory](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S172.md) distinguishes a read escaping the context from one that leaves it unchanged, here single versus double insertion; [S251's safe inflation](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S251.md) motivates checking the preservation rule before adding a packet. The [atlas torsion-versus-branching card](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/torsion-quotient-forks/archive-notes.md) provides a contrasting warning: the multi-charge formula uses an actual abelian group label and not just the number of sectors. This controls an abelian flux approximation under refinement, not a spectral or four-dimensional mass-gap claim.
