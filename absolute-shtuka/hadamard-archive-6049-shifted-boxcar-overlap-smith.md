# Shifted Rule 30 boxcar clocks: complete joint Smith law by boundary incidence

**Theorem.** On one cyclic width-w packet, take any finite nonempty family of positive boxcar lengths m_i and phase shifts s_i. Stack the actual integer maps
    (D_(m_i,s_i) A)_j = Σ_(0≤k<m_i) A_(s_i+m_i j+k mod w).
Write g_i=gcd(w,m_i), h_i=m_i/g_i, and U_i={s_i mod g_i}⊂Z/w for the physical block-boundary positions. Make a graph on U=∪U_i by connecting all positions in each U_i. Let c be its number of connected components, G=gcd_i m_i, and H=gcd_i h_i=G/gcd(G,w). The rank is R=|U|−c+1. Its nonzero Smith factors are exactly **1 repeated R−1 times, then H**. This holds at every prime, with arbitrary overlap or phase shifts, not merely from individual boxcar Smith forms.

Moreover the exact row lattice consists of the integer circular row-vectors x such that:
1. the discrete jump x_j−x_(j−1) is supported on U;
2. the jumps sum to zero on each component of the boundary graph;
3. Σ_j x_j is divisible by G.

This gives the missing overlap register explicitly. Local determinant costs alone do not express the joint rank, but the joint torsion is cyclic, rather than an independent product of separate torsion factors.

## Roots

- [Rule 30 Mazur cusp clocks](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/rule30_mazur_cusp_clocks_20261209/README.md) proves the single-boxcar Smith law with rank w/g and cokernel C_h.
- [Fifteen-mask dictionary](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/rule30_cusp_mazur_15_probe_dictionary_20261209/README.md) identifies lost physical marks.
- [Adjacent open-five/reflected-six crossing](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/rule30_order5_cube_order6_reflection_20261209/README.md) similarly relocates a missing bit rather than treating the rank match as an induced lift.
- [Peer positioned CRT overlap](https://github.com/eliottcassidy2000/each-problem/commit/fec2d08f6c0adf6c878aa7fec3479886abac21f2) retains the two physical window translations, matching the distinction between identical g_i and different s_i.
- [S6044 integral comparison lattice](https://github.com/eliottcassidy2000/each-problem/commit/849073f2a5a1717e220e2ba207226e44f65fdfa3) uses an analogous elementary relation lattice before diagonalization.

## Proof

Each clock has d_i=w/g_i equal blocks around the circle starting at s_i. Let B be their indicator rows of length w. The clock rows are sums of h_i consecutive B rows, where the start index runs over the d_i block positions (gcd(h_i,d_i)=1). The source's single-boxcar proof, applied to rows, gives the exact row sublattice in these block coefficients: those with coefficient sum divisible by h_i. In particular the row-lattice contains h_i times the constant all-ones vector, because d_i h_i is divisible by h_i.

Define the jump map J: Z^w→Z^w, (Jx)_j=x_j−x_(j−1). Its kernel is precisely constants and its image is the saturated zero-sum lattice. For a single clock the jump of a block coefficient vector is the cyclic list of successive coefficient differences, supported on U_i. Every integral zero-sum list on U_i arises as such a jump; adding a constant to all block coefficients changes their sum by d_i, a unit modulo h_i. Thus the clock's own congruence does not diminish its jump image.

Let L be the sum of all the clock row lattices. The image J(L) is the sum of the zero-sum lattices on U_i. Each U_i yields a complete set of edge differences of the boundary graph, so spanning trees of its components show that J(L) is precisely the direct sum of the saturated zero-sum lattices on the components. It has rank |U|−c. The rank of L is therefore |U|−c+1 (the constant subspace is present). Its saturation in Z^w is the full preimage J^(-1)(J(L)), since that preimage is saturated and has the same rank.

The remaining index is precisely the constant step in L. Since every original row of the clock of length m_i sums to m_i even for windows longer than w, every row in L has total divisible by G. If a constant C belongs to L, then wC is divisible by G, hence C is divisible by G/gcd(G,w). Conversely h_i constants belong to L individually, so their gcd H belongs by Bézout. The two numbers are equal: at every prime the valuation is max(0,min_i v(m_i)−v(w)). Thus the index of L in its saturation is H, entirely carried by one cyclic constant coordinate. This proves the Smith list for the stacked integer matrix, since row-lattice and column-lattice nonzero Smith factors agree.

Finally any integer x satisfying the three stated conditions has the same jump as some y in L. Then x−y is constant and its total is divisible by G, making that constant a multiple of H. Therefore x∈L. Necessity was proved along the way.

## Small examples, exact controls

At w=12, two clock lengths m_i=8 have g_i=4 and h_i=2. Coincident phases have R=3 and Smith (1,1,2); phases 0 and2 have disjoint triples of boundary positions, rank5 and Smith (1,1,1,1,2). Thus shifting one physical read recovers two extra directions without adding an independent order-two obstruction. Adding the length-12 clock kills the remaining torsion (H becomes1) without increasing rank, since it reads only the total.

When all phases are zero, every boundary set contains 0, so c=1 and R=|U|=Σ_{∅≠I}(−1)^(|I|+1)w/lcm_(i∈I) g_i. Thus the mixed-clock rank is exactly the inclusion–exclusion union of the named block boundaries. This is not the same as multiplying the individual ranks. For a direct sum of marked width packets, apply the theorem separately.

Independent exact modular elimination matched the predicted rank R−[p|H] in 15,390 unshifted two-clock controls (w,m,n≤18, p=2,3,5,7,11) and 18,252 shifted two-clock controls (w,m,n≤12, all shifts of the second clock, p=2,3,5). No failures. The prime-power result above is an integral proof, not an extrapolation from those field ranks.

This gives a complete finite local gluing model with explicit integral seam data. It is not an absolute shtuka construction, a proof that local filters retain arbitrary higher products, or a Rule 30 center-column result.
