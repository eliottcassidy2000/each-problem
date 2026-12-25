# Transfer 874 — KPS S4: rooted perspectives and the unique converse-fixed role
Source [perspective/class investigation](https://github.com/eliottcassidy2000/math/commit/ec22f2c30bef2f4733957226953e60af3669a2f6). The extension code adds arbitrary new edges but never uses the old marked root in the target, so all root roles of the same underlying board have identical unmarked reachability lists. The observed equality of perspective and next-order class counts at four small orders is not a bijection.

Let T(n)=A000568, P(n) the count of individually rooted tournament classes, and SC(n) the unrooted self-converse count. Write odd partitions lambda of n with number of fixed points m_1, number of parts r, edge orbit count c and centralizer denominator z.

## Exact Burnside and root deletion
[
 P(n)=\sum_{\lambda\vdash n,\ odd} m_1\,2^c/z
     =\sum_{\nu\vdash n-1,\ odd}2^{c(\nu)+r(\nu)}/z_\nu.
]
For the first expression, a permutation must fix the named root as well as the tournament. For the second, remove one singleton from a partition, so c drops by r(nu), while the denominator drops by a factor m_1. Equivalently a rooted tournament is exactly an unrooted old tournament on n-1 vertices with an arbitrary binary coloring of the old vertices, expressing their orientation to the new root. This is a literal equivalence of marked objects, rather than an extension map that forgets the root.

As n grows, almost all labeled tournaments have trivial automorphism group. In detail, an odd-order nonidentity permutation moving s>=3 vertices moves s(2n-s-1)/2 unordered pairs, and each orbit of moved pairs has length >=3; its fixed proportion is at most 2^{-s(2n-s-1)/3}. Summing at most n^s permutations gives o(1), since 2n-s-1>=n-1 and n2^{-(n-1)/3}->0. The identity dominates both Burnside formulas, so P(n)=(1+o(1))n 2^N/n! and T(n+1)=(1+o(1))2^{N+n}/(n+1)!, N=binom(n,2). Therefore P(n)/T(n+1)=(1+o(1)) n(n+1)/2^n. The coincidence fails not merely at a single finite rung, but by an exponentially shrinking ratio.

## Converse on rooted roles
An unrooted self-converse tournament has an odd-order automorphism group. The extended symmetry group has order twice an odd number; its anti-involutions are conjugate by automorphisms, as proved in [Transfer 867](https://github.com/eliottcassidy2000/each-problem/commit/ffc24747cd2423c865124347952527a2640c0f98). Any anti-involution has exactly one fixed site for odd n and none for even n.

A rooted tournament is self-converse precisely when there exists an anti-automorphism fixing its root. If so, the subgroup of extended symmetries fixing that root has twice odd order, and contains an anti-involution fixing the root (Sylow 2). For odd n, the fixed sites of all anti-involutions form one ordinary automorphism orbit, since the involutions are conjugate; and every site in that orbit is fixed by a conjugate anti-involution. Consequently:
- at odd n each unrooted self-converse class supplies exactly one self-converse rooted role;
- at even n no rooted tournament is self-converse, regardless of the unrooted class;
- every other rooted class pairs with a distinct converse, so the number of unordered converse pairs of rooted classes is (P(n)-1[n odd]SC(n))/2.

The same argument applies to n=1 trivially. Counting all rooted roles of a self-converse class and counting self-converse rooted roles are different registers. At n=5 the archive reports 32 rooted roles from eight self-converse classes; exactly eight of those roles, not 32, are converse-fixed. At n=6 it reports self-converse underlying boards but no role can be fixed by converse.

Combining with the paired tournament bijection, the unique rooted self-converse role at odd order n=2m+1 is precisely the marked singleton of the paired, binary-colored tournament chart. It does not recover the other vertex orbits.

## Crosswalk
- [Root perspective](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/rooted-cycle-observations/README.md): forgetting a root after extension makes the old marked perspective redundant.
- [Coherence versus cost](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/coherence-vs-cost/README.md): the coloring is an exact additional register, not a coincidence of cardinalities.
- [Marked binary halves](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-binary-matrix-halves/README.md): paired roles and the fixed singleton differ, even though the underlying board is converse-symmetric.
- Peer [converse-pair spectral fence](https://github.com/eliottcassidy2000/each-problem/commit/2b1ba4711f7f15cb2364276b74ee3c81f24afbd9): the correct count of converse-fixed roles is needed before applying mixed-pair versus full-pair selection in a rooted metagraph. No new independence asymptotic follows from the counting identity alone.
