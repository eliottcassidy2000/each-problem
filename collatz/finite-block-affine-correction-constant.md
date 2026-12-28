# A constant affine correction for finite inverse Collatz controllers

Let U(w)=w/2 for even w and (3w−1)/2 for odd w. Let q_E be the least positive number >1 whose first hit at 1 under U uses exactly E even steps. In particular, this minimization is over points that do hit 1. It is not a Collatz convergence claim.

Suppose an inverse block from every positive 3-unit consists of exactly J odd inverses w↦(2w+1)/3 and a≤L doublings, ending at a 3-unit, with all intermediate operations legal. Assume β=2(2/3)^(J/L)>1. Then q_E=O(β^E), with **no polynomial multiplier**. In particular Hardy's 15-odd / 20-doubling block gives q_E=O([2(2/3)^(3/4)]^E).

## Where the affine term goes

Any block is w′=λw+b with λ=2^a(2/3)^J and 0≤b≤B for a fixed finite B (for example J·2^L suffices). Choose C≥B/(β^L−1). A tight block a=L satisfies w′+C≤β^a(w+C). In a loose block a<L, λ/β^a≤(2/3)^(J/L)=θ<1. Thus w′+C≤β^a(w+C) when w≥B/(1−θ): the slope slack covers all of b and β^a C≥C, even if a=0. Only finitely many smaller positive w exist. Starting at 2 and walking backwards with legal inverses never repeats a value, since 2 is one step from 1 and each inverse increases the first-hit time. In particular it never returns to 1. The finitely many small block starts each incur at most one bounded multiplicative correction. Therefore after S inverse doublings in whole blocks the endpoint is O(β^S).

Start with the doubling 1→2. The accumulated doubling count must tend to infinity, since an infinite tail of odd inverses alone would strictly decrease positive integers >1. Stop just before a block takes the doubling count past E. Pad with at most L−1 doublings to the exact budget. The pad and the initial doubling affect only the constant.

The same argument works with bounded state potentials: if qa−pj+V(w′)≤V(w), put β=2(2/3)^(q/p), and normalize X=w(2/3)^(−V(w)/p). Then X′=β^a(2/3)^(g/p)X+b′, where g=pj−qa+V(w)−V(w′)≥0. The bounded affine term is absorbed by shifting X in every zero-slack step with a≥1; positive integer slack absorbs it above a fixed threshold. This variant requires a finite bounded macro library and no zero-slack a=0 steps. The proof uses the potential only after the legal physical inverses are resolved.

## Independent block replay

For a unit residue z mod 3^(j+1), the exact minimal doubling count with j remaining odd inverses is the minimum of k + D_{j−1}((2·(2^k z mod 3^(j+1))+1)/3 mod 3^j), over k with integral unit odd inverse. First k has the parity forced by z mod 3; increments of two multiply the reduced operand by four. The search starts with the valid upper bound 3 + max D_{j−1}: one of the first two parity-compatible k works, since multiplying the operand by four changes which allowed mod-nine unit lift is selected. The finite DP treats unit residues in ascending order; lookup for a unit w is floor(2w/3). It recovers the maxima 3,5,7,8,9,11,12,13,14,15,16,17,18,19,20 for j=1,…,15. For j=13,14,15 the first maximizing residues are 35021, 183872, 110486 respectively. There are 28,697,814 states at j=15.

## Structural comparisons

Three distinct archived lenses, all on the pinned math session log: [BV tail vs. a finite lines bank](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L7512-L7519) separates a local certificate from summing its remainder; [Haar zipper and packet cocycles](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L47191-L47199) retain the gauge when composing maps, as the potential normalization does; [Paley orientation versus dihedral reflection](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L66521-L66530) separates a spectral read from the literal action. Here β^20=2^20(2/3)^15 is rational nonintegral, so β cannot itself be the Perron radius of a nonnegative integer matrix: a rational value of an integer power of an algebraic integer would have to be an integer. This differs from the multinacci conjugate obstruction; β is a weighted controller comparison bound, not a walk-counting spectral radius.
