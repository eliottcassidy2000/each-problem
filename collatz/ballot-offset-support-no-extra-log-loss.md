# Ballot offsets have bounded normalized mass, removing one log from the support lower bound

This sharpens the [fixed-weight endpoint support argument](https://app.slack.com/archives/C0CR5PHT4LR/p1798357697440559). Write θ=log₃2, γ=H₂(θ), L the shortcut horizon, h=ceil(θL). Among length-L weight-h words the set of their affine offsets C modulo 3^h has size

    Ω(2^(γL) / (L+1)^(3/2)),

rather than a bound with exponent 5/2 on L. The same is a lower bound for actual endpoint groups at this weight on any complete dyadic shell with L bits. This neither gives the sharp power of X for unrestricted endpoint grouping nor lower-bounds all possible probe banks.

## An elementary killed transition bound

Tilt the bits to iid Bernoulli θ and set S_j=H_j−θj. This is a centered bounded-increment walk. Starting at x≥0, its survival probability above zero for n steps is at most C(x+1)/sqrt(n+1). For x≥sqrt(n) this is trivial. Otherwise stop at the first exit from [0,b), b≈sqrt(n); its exit time is integrable by a block of consecutive identical bits. The stopped first moment gives upper-exit probability ≤(x+1)/(b+1). The stopped squared martingale plus the bounded overshoots gives mean exit time ≤C(b+1)(x+1). Markov proves the survival bound. The reversed increment law satisfies the same estimate.

For the walk killed below zero, its transition from x≥0 to a unit band [y,y+1) at time n has probability at most

    C (x+1)(y+2)/(n+1)^(3/2).

Indeed use three time blocks. The first requires survival from x. Reversing increments in the last, survival requires the reversed walk started at y+1 to stay nonnegative. Conditional on the first and last blocks, the middle block must land in a specific unit-width interval; its maximum point/band probability is O(1/sqrt(n+1)) by the binomial local bound. The first and reversed last blocks are independent. Small n are absorbed into C.

## Bounded mass on positive bridges

Write E for (S_i≥0 for i≤L and H_L=h), hence 0<S_L<1. At least one cyclic rotation of each weight-h tape stays above zero (rotate after the minimum centered prefix). Since all weight-h words have the same tilted probability and their binomial mass is Θ(L^(−1/2)), Pr(E)≥c(L+1)^(−3/2).

Using the killed transition bound twice, at every time j and integer b≥0,

    Pr(E, S_j∈[b,b+1)) ≤ C (b+2)² / ((j+1)(L−j+1))^(3/2).

The second kernel starts at the actual S_j in its band; the endpoint is in [0,1). Sum after weighting by 3^(−b), then sum j. The convolution of (j+1)^(−3/2) with its reflection is O((L+1)^(−3/2)). Consequently

    E[ Σ_(j=0)^L 3^(−S_j) | E ] ≤ C.

This is the decisive upgrade from a worst-case O(L) count. It prices occupation close to the barrier, not just the endpoint weight.

## Integer offsets and actual groups

The exact affine numerator for the shortcut tape has normalized offset

    C/3^h = Σ_(odd step j) 2^j / 3^(H_(j+1))
          = (1/2)Σ_(odd step j) 3^(−S_(j+1)).

By Markov at least half the tilted positive bridges have normalized offset at most a fixed constant. Since they all have weight h, this is also at least half by word count. The integer offsets of different weight-h tapes are distinct: v₂(C) recovers the first odd position, whose coefficient 3^(h−1) is known; subtract that contribution and repeat. In the selected band 0≤C≤C₀3^h, each residue modulo 3^h has only O(1) distinct integer representatives, yielding the support bound.

The parity-prefix bijection realizes each such tape on one actual seed of a complete length-2^L shell. Its exit residue is 2^(−L)C modulo 3^h, so different residues give different actual endpoint groups. On the shell starting at 2^L, positive bridges also do not hit 1 during those L steps: their positive affine multiplicative factor is at least one at every prefix.

## Archive comparisons

- [The v-grid logarithm ledger](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L8104-L8110): keep track of which normalization creates a logarithm. Here the extra L came from pricing all bridge times as barrier visits.
- [The owner-filtration release ordering](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L37289-L37296): a filtration retaining actual path placement is stronger than the terminal class. Here both entrance and exit survival are needed for the occupation estimate.
- [Single-flip gap formula and polynomial hierarchy](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L64702-L64708): the exact coefficient carrier can be reconstructed from a named sequence. Here odd addresses are recovered by valuation peeling, independently of the probability estimate.
