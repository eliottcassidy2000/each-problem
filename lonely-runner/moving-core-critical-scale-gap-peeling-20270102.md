# S31w: scale-gap peeling with a moving lower core (including the critical seventh clock)

Source [S31w](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1308-from-kind-pasteur-2026-06-22-kps-s31w-inductive-reduction.md), read in full. Its single-large and dilation moves are sound in their regimes, but not every unbounded primitive family possesses an isolated scale gap. This theorem supplies a moving-core criterion, including the critical cluster of seven, and states the remaining limitation.

## Uniform safe mass from a strict margin

Let k integer core speeds have a common witness with each distance to an integer at least α+δ, δ>0. Take Q with 1/Q<δ. Partition the k-dimensional torus into Q^k half-open cubes. For two independent Haar time samples s,t, the probability their core phase vectors lie in the same cube is Σ_b p_b²≥Q^(−k). Their difference t−s is Haar and has every core phase within distance 1/Q of zero on this event. Translation by the witnessed time gives a safe set at threshold α of mass at least Q^(−k), independent of magnitudes. This elementary Bohr-neighborhood lower bound turns a uniform pointwise margin into an actual uniform positive mass. For α=1/14 and a core theorem giving clearance≥1/13 one can take Q=183.

## Subcritical effective moving-core peel

Let q≥2, α=1/(2q), p=1/q, and let G be the core safe set. Its component count on the circle is at most Σ_j c_j≤k max c_j, unless it is empty or all of the circle (the latter has zero comb error). On any interval the integral of the v-periodic bad indicator minus its mean p has absolute value at most p(1−p)/v: the periodic primitive rises by p(1−p)/v during one tooth, then falls by the same amount. Thus with r<q far speeds and ratio R=min v_i/max(1,c_1,...,c_k) we obtain

μ(G minus all far bad sets) ≥ (1−rp) μ(G) − p(1−p)kr/R.

Any uniform core mass c>0 therefore gives a fully effective sufficient ratio R>p(1−p)kr/[(1−rp)c]. Core speeds may move; no fixed absolute cutoff or uniform equidistribution assumption is necessary. The cost is large if c is taken from the crude but exact Bohr lower bound.

## Critical scale-gap theorem

Fix q≥2, k≥0 and r=q. Let both core and far tuples vary along any integer-speed sequence such that

min far v_i / max(1,c_1,...,c_k) → ∞,

and assume the core safe mass at threshold 1/(2q) is bounded below by some c>0. Then the combined safe mass has strictly positive liminf. Equivalently there is a uniform positive mass and finite sufficient scale ratio depending on q,k,c (non-effective here). The earlier [fixed-core endpoint theorem](https://github.com/eliottcassidy2000/each-problem/commit/5164e4ec1b1da385e0728923a95dc3684d9dae36) is a simpler special case, but the base is now a varying phase group rather than a fixed interval.

Proof. Suppose combined mass tends to zero. On the torus of t, core phases, and far phases take the Haar trajectory measures. Along a diagonal subsequence any integer Fourier relation stabilizes; the limit is Haar on the connected saturated-relation subtorus H. Let H0 be its projected base torus (t and core phases); K the kernel and K^0 its identity component. Boundaries of the safe conditions have limit mass zero since each coordinate marginal is Haar. The strict core-safe open subset of H0 has measure≥c. Choose a nonempty open patch B in that subset, with a local lift to the real Lie algebra of H0.

Each far character is nontrivial on K^0. If it were trivial there, a positive multiple would be trivial on the finite quotient K/K^0 and descend to a character on H0. A character of this connected subtorus extends to an integer character on the ambient base torus (its character lattice is the quotient of the ambient integer lattice by the annihilator). This supplies an eventual equality m v_i+d+Σ_j b_j c_j=0 with fixed m≠0, contradicting the strict scale ratio. Hence each far bad band has Haar mass exactly 1/q on every translated K^0.

Our zero combined mass hypothesis requires almost every base point in B to have its full fiber covered a.e. by the q bad bands. On each component their total masses sum to one, forcing pairs to be disjoint a.e. If two far characters are independent on K^0, Haar on that component pushes to full two-torus Haar, giving overlap 1/q². Thus all far characters are proportional. They separate points of K^0, which has zero base coordinates, so dim K^0=1.

Write its circle coordinate u with far coordinates a_i u, a_i nonzero integers. The map of Lie algebras from H to H0 is surjective, so choose a linear right inverse. On the chosen real base patch y, this gives one component through a section whose far coordinates are linear forms b_i(y), **no added constant offsets**. The open bad bands there are ||a_i u+b_i(y)||<1/(2q). Their endpoint functions are

u=(l±1/(2q)−b_i(y))/a_i mod1, l=0,...,|a_i|−1.

For a.e. y in the open patch all bands have disjoint interiors and cover a.e. Each endpoint of any one band must match some endpoint of another, or else a nonempty uncovered interval or overlap occurs. Equality of two affine endpoint functions having different gradients holds only on a null union of real hyperplanes. There are finitely many endpoints; consequently some pair has b_i/a_i=b_j/a_j as linear forms. At u=−b_i(y)/a_i both phases vanish, yielding an interior overlap for every y. Contradiction. The non-effective uniform constants follow by negating the divergent-sequence criterion. This proof allows a moving core, includes any finite disconnected fiber component count, and does not assume pairwise far-clock independence.

## Application and limitation

At threshold 1/14 q=7. Seven far speeds and at most six moving core speeds automatically give core safe mass≥1/7 by the elementary union bound; so a true scale gap between these groups is now covered even if the core grows. For fewer than seven far speeds, any available prior smaller-runner theorem with a uniform strict margin yields moving-core safe mass via the Bohr estimate and the explicit subcritical ratio threshold. No conclusion follows for general unbounded families with no such scale gap, for a critical cluster of more than seven, or for bounded comparable covering cores. In particular this does not verify the source's asserted universal reduction to a finite three-gap base, nor prove LRC14. The prime-omission and dilation branches are separate.
