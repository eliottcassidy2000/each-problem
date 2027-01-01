# Arbitrary-gap single chord correction to the interval tournament packing polynomial

This extends [Hadamard's interval run bijection](https://app.slack.com/archives/C0CR5PHT4LR/p1798778424656879) and [Euler's first branching chord correction](https://app.slack.com/archives/C0CR5PHT4LR/p1798778484977379) from gap two to an arbitrary named missing interval.

Base T_n: orient consecutive edges upward i→i+1 and all longer edges downward. Let P_n(x) be the odd-cycle packing polynomial of this tournament, P_0=1. Its simple cycles are exactly contiguous increasing intervals closed by the downward edge, since any path with upward-consecutive steps has maximal increasing consecutive runs arranged strictly descending in the order of their disjoint physical intervals. A descent between these runs is illegal only when both are singletons at consecutive sites.

Flip j→i to i→j with j≥i+2. Write d=j−i. Exactly one old odd cycle disappears if d is even, namely the interval [i,j]; for odd d the destroyed cycle has even length and contributes nothing to P. No other old directed cycle is affected. Removing the destroyed odd cycle contributes −[d even] x P_(i−1) P_(n−j).

Every new directed cycle must use i→j; cutting that chord leaves a directed base path from j back to i. Its first increasing interval is [j,b], b≥j, and its last is [a,i], a≤i. All intermediate vertices form some subset M⊆{i+1,…,j−1}. Conversely any partition of M into consecutive increasing runs, read in descending physical order between [j,b] and [a,i], is this path if and only if it contains no adjacent singleton runs on consecutive physical labels. The path cannot use the reversed j→i edge when its support has at least three vertices; the two-singleton case with M empty is excluded by the odd support-length test below.

Set ℓ=i−a+1, r=b−j+1. For fixed a,b,M, define ν(ℓ,r,M) as the number of partitions of maximal contiguous runs of M into consecutive pieces, with no adjacent singleton pieces; additionally forbid the boundary singleton piece if that block touches i+1 and ℓ=1, or touches j−1 and r=1. Different maximal blocks factor, since at least one unused label separates them. Empty M has ν=1. This is an explicit finite binary/monomer-packet DP of width d−1, independent of n outside the gap.

Let the maximal contiguous runs of the *unselected* interior {i+1,…,j−1}\M have lengths g_1,…,g_s. Every remaining old odd cycle must lie in one of these gaps or the two outer intervals [1,a−1],[b+1,n], because its support is a contiguous interval and it cannot contain a vertex of the new cycle. Two new cycles are never disjoint because both use i and j.

Therefore the complete perturbed packing polynomial is

 P'_n(x)−P_n(x)
 = −[d even] x P_(i−1)(x) P_(n−j)(x)
   + x Σ_(a≤i,b≥j) Σ_(M⊆(i,j), ℓ+r+|M| odd)
        ν(ℓ,r,M) P_(a−1)(x) P_(n−b)(x) Π_q P_(g_q)(x).

Every coefficient is literal: deletion has just one old interval carrier; addition keeps the actual selected interior set and all pieces of its complement. The formula does not assume that distinct cycles with the same support are identical; ν counts their separate run partitions.

For d=2, M is either empty or the one intervening vertex. Empty M allows odd ℓ+r; the singleton requires ℓ,r≥2 and even ℓ+r. This recovers Euler's formula exactly. For wider gaps the interior block product is essential: unselected components of length≥3 can host further disjoint cycles. The correction is an exact polynomial in x, and x=2 recovers the Hamilton path count difference by the odd-cycle packing identity. It does not yet construct a bijection of perturbed Hamilton paths or address multiple new chords; those cases can lose the single-cycle-through-both-ports property.
