# Two exact stable-lattice endpoints in the split G₂ Cartan bank

Let G be split Chevalley G₂ over O, a DVR of residue characteristic >3, K₀=G(O), and g∈T(O) for its standard split torus. Count standard-type lattice positions G(K)/K₀, as in the [Cartan enumeration](https://github.com/eliottcassidy2000/each-problem/commit/0fb86ddbbf6e7d0171c7793bd036a98489b67d21).

## Exactly which shells are completely stable

Write α short and β long. A dominant cocharacter λ of pairings (m,n) has maximum root pairing L=3m+2n and maximum short pairing S=2m+n. The entire shell K₀λ(π)K₀/K₀ is g-stable **if and only if** g≡1 mod π^L. The zero shell is fixed trivially.

Necessity. Test the representative w x_γ(1) λ(π), with w a Weyl lift in K₀ and γ the highest root of a specified length. After conjugating g by w x_γ(1), the root parameter is γ(w⁻¹gw)−1. Conjugating by λ(π)⁻¹ multiplies it by π^(−⟨γ,λ⟩). A root group intersects K₀ in its integral parameters, so all shell points can only be fixed if every long-root value is 1 mod π^L and every short-root value is 1 mod π^S. Write u=α(g), v=β(g). The long roots β and 3α+β yield v≡u³≡1 mod π^L. At a nonzero shell S≥1 gives u≡1 mod π; u²+u+1 is then a unit. Thus u≡1 mod π^L as well. The simple roots form the character basis.

Sufficiency. The principal congruence subgroup K_L is normal in K₀. In the [SGA 3 big cell](https://grothendiecksga.com/read/sga3/en/XXII-4.html) around the identity its root parameters are in π^L O, since the open cell coordinates of the reduction are those of the identity. Conjugation by λ(π)⁻¹ changes any root parameter's valuation by at most L and leaves the torus factor unchanged. This puts every conjugate into K₀.

In the seven-weight ball 2m+n≤b, max L=2b, attained at m=0,n=b. Thus the largest ball wholly fixed by g has radius floor(min(vπ(α(g)−1),vπ(β(g)−1))/2), with the identity case unbounded.

## Exact stable count when the seven weights have distinct residues

Integral interpolation projectors onto each weight line exist, so every stable lattice splits along those lines. Unimodular duality for the invariant pairing forces a₀=0 and a_i+a_−i=0 for its weight exponents. Choose the labels of the three short weights to sum to zero. Unit coefficients of the three-form on the (+++) and (---) triples force a₁+a₂+a₃=0 by integrality in both directions. Conversely exactly these exponents are realized by T(K) cocharacters and their lattice positions are fixed by g. The stable count in radius b is therefore the number of triples summing to zero with |a_i|≤b, namely 1+Σ_{j=1}^b 6j=3b²+3b+1. At a Cartan shell this is the Weyl orbit size of λ: 12 in the interior, 6 on either nonzero wall, and 1 at the origin. These count fixed positions, not positions modulo the rational centralizer (transitive here).

This leaves partially stable shells with repeated residue weights, the bad prime 3 (where the necessary short/long length conditions no longer immediately fuse), and arithmetic estimates on the motivic depth. No automorphic occurrence claimed.

Three earlier lenses: [hexagonal A₂ chamber](https://github.com/eliottcassidy2000/math/commit/0ff8cc2e092fad8aa11009db0707fed7619e29cc), [Eisenstein torus lift](https://github.com/eliottcassidy2000/math/commit/b2849466d4a750a087ce49b87868e6166cce14b4), [marked Paley root-line Smith register](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/nemenyi_paley_root_line_quotient_mod3_rank_and_smith_20261212.md).
