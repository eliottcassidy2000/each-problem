# S25f transfer: the precise path-cycle transform

[Source](https://github.com/eliottcassidy2000/math/commit/745d2f9883cfe5fe780a1d374e670b98d86d2dd7). Work in the rational commutative squarefree algebra x_v²=0. Let S=(A-A^T)/2 for a tournament. Write E=Σ_nonempty U x_U Σ_{paths on U} product S_ij, including singleton contributions. A path weighted by (S_ij+r) can be expanded by selecting r edges. Cutting them gives a unique ordered list of nonempty skew-weighted paths; vertices disjoint automatically in this algebra. Thus the full all-card path series H_r=1+E/(1-rE). No matrix inversion or convergence hypothesis is needed. Reversal kills every even-sized skew path, so E is odd in the site variables and a full path coefficient on n vertices has only r-powers congruent to n-1 mod2. This corrects the archive's unrestricted phrasing 'all odd indexed vanish' (only odd n).

At r=1/2, H_{1/2}=Σ_U H(T[U])x_U. By the directed odd-cycle packing identity, H_{1/2}=exp(L), L=Σ_v x_v+2Σ_C x_support(C) over literal directed simple odd cycles of length≥3 (multiple cycles on the same support counted). The exponential picks an unordered disjoint packing of cycles and singleton uncovered sites, with each cycle weight two. Algebraic inversion gives

E=2*(exp(L)-1)/(exp(L)+1)=2*tanh(L/2);
H_r=1+2*tanh(L/2)/(1-2r*tanh(L/2)).

This is an all-order explicit OCF-to-W transform with named supports, not a claim that an aggregate W polynomial recovers the named cycles. The coefficient of r^k on any U is [x_U]E^{k+1}. Equivalently sum over ordered partitions into k+1 odd skew blocks, with exact signed block weights from the tanh series. The Hopf coproduct in S25f can now be read as a literal partition convolution.

For n7, use 2tanh(L/2)=L-L³/12+L⁵/120-17L⁷/20160+31L⁹/362880+... . Constant coefficient is 2c7-c5-2d33+2c3-17/4, where d33 counts unordered disjoint triangles. This derives the found seven-site hierarchy and gives every next level.

The transform's partition support is the same reason that [the peer's connected cycle-overlap correction](https://github.com/eliottcassidy2000/each-problem/commit/61e49d7b61ee41164093f687265656efde3d9117) needs named types rather than merely counts. The methods are not identical: here log H_{1/2} isolates literal odd cycle blocks, not closed-walk overlap clusters.

## Later primary-source closure (S5 transfer)
The named equality converse is supplied by Boussaïri–Ille–Lopez–Thomassé (2004), Theorem 2 ([paper](https://perso.ens-lyon.fr/stephan.thomasse/liste/bilt.pdf)): identical cyclic triple supports characterize sequences of interval reversals. Combined with the path-run bijection, this makes the named triangle bitmask an exact equality test for the full induced H, noncommutative Rédei–Berge and W registers. The [S5 proof and exact modular-fiber count](https://github.com/eliottcassidy2000/each-problem/commit/99df7ed63570f14487523d3a9098f55e11de5e67) gives the additional strong-module factorization. No anonymous histogram claim.
