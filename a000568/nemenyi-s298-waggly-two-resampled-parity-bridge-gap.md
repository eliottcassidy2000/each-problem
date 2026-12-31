# S298: exponentially complete parity mixing inside chart fibres and the two-flip gap

[Actual S298](https://github.com/eliottcassidy2000/math/commit/10bff8c8dc67def0802c1c2ced56b3bee38bc494) compares the reversible resampled one-flip, two-flip and complement operators. The physical two-flip cube walk preserves parity, so a gap bound cannot simply be transferred to class space without proving that the fibres mix the parity sheets. We give a uniform exponential estimate, by a literal involutive matching of strict-spine charts.

Let n≥6, m=binom(n−1,2), X=F_2^m the strict chart cube, and χ(x)=(-1)^|x| its parity. Let R be orthogonal conditional expectation onto class functions for either ordinary or converse-merged tournament classes. Then
  ||Rχ||_2² ≤ (7/8)^floor(n/6).
In particular the nonlazy resampled class chain Q_2 obtained by flipping a uniform unordered pair of distinct chords has mean-zero spectral gap at least
  (4/m)[1−(7/8)^floor(n/6)].
Lazification divides this lower bound by two. These are algebraic gaps (after lazification also ordinary absolute mixing gaps). The actual two-flip physical process still preserves parity exactly.

## Local parity pairing

In a block of six consecutive spine sites write the directed spine as a→v1→v2→v3→v4→b. Cyclically rotate the four middle vertices to the spine order (v2,v3,v4,v1), keeping a,b fixed. This new order is a valid directed path precisely when the three additional arcs a→v2, v4→v1, v1→b exist. They are three distinct free chord bits inside the block, hence the probability is 1/8 under a uniform chart.

To make a genuine involution rather than a one-way move, consider the orbit of the local six-site labeled tournament under this 4-cycle of middle labels, fixing guards. The orbit has length 4: a shorter orbit would give a nonidentity automorphism of even order, impossible because an involution would swap some directed pair. Among the four rotations retain those satisfying the spine constraints. On the four-node cycle take a deterministic maximum matching on the induced retained subgraph, canonically determined by the local orbit (e.g. start at lexicographically least local orientation). Each matched pair differs by one cyclic rotation or its inverse. The number of matched vertices is at least the number of directed successor rotations with both endpoints retained: check isolated points, paths of length ≤3, and the full 4-cycle. Averaging over uniform valid local charts, therefore at least 1/8 are matched. The matching depends only on the six-site induced board.

Use floor(n/6) disjoint consecutive blocks. The eligibility/matched status tests are independent because they use disjoint free bit sets. For any chart choose the *first* matched block and apply its assigned local relabeling to the entire tournament, not just to that block's internal arcs. The other disjoint local tests are unchanged, the chosen pair remains matched, and the guard positions ensure that the spine outside this block stays valid. This is an involution on all charts with a matched block. It preserves tournament isomorphism class and reverses parity: for a strict chart, all spine signs agree, and the parity of the number of reversed chord signs changes by the sign of the vertex relabeling. The relative order change is a 4-cycle, which is odd. Thus all but a fraction at most (7/8)^floor(n/6) of charts have partners in their own fibre of opposite parity.

Each paired fibre's signed parity sum cancels. Therefore E|Rχ| equals the total absolute parity imbalance divided by 2^m, at most the unmatched fraction. Since |Rχ|≤1, the same bound holds for E|Rχ|².

## Two-flip compression
On the full cube the exact order-two kernel A_2 has Walsh eigenvalue
  λ_d=1−4d(m−d)/(m(m−1))
on degree d. Its two eigenvectors of eigenvalue 1 at d=0,m are the constants and χ. The minimum nonzero Dirichlet eigenvalue on their orthogonal complement is 4/m (attained at d=1,m−1). A mean-zero class function f equals Rf, so
 <f,(I−Q_2)f>=<f,(I−A_2)f>
 ≥(4/m)(||f||²−|<f,χ>|²)
 ≥(4/m)(1−||Rχ||²)||f||².
This proves irreducibility and the gap bound. The physical parity sheets have been glued by an explicit local chart conversion rather than an averaging assumption.

For comparison Q_1 is compression of the one-flip operator A_1. The exact cube relation A_2=(m A_1²−I)/(m−1) gives on class functions
  Q_2 = [m(Q_1²+K)−I]/(m−1),  K=RA_1(I−R)A_1R≥0.
The positive memory correction K is precisely the hidden-fibre effect. Q_2 is not in general a polynomial in Q_1, nor does the larger lower bound alone compare their actual gaps or assert exact OU dynamics. Compare the [hidden-memory covariance](https://github.com/eliottcassidy2000/each-problem/commit/506d1673263815efc105307572054b4044cb907d) and [sharp order of lazy resampled chart mixing](https://github.com/eliottcassidy2000/each-problem/commit/53a68414cb56a28df2309ea74bc86c0cc2369076).

Three archive lenses: [S298 three symmetric matrices](https://github.com/eliottcassidy2000/math/commit/10bff8c8dc67def0802c1c2ced56b3bee38bc494), [Gray path versus full cube](https://github.com/eliottcassidy2000/math/commit/fff54300820cabc790265bf4cdfa12ee598471d4), [marked modular occupancy](https://github.com/eliottcassidy2000/math/commit/ea81c64e80d9e9a5d7d9a0952f03bb1b27da5b0e). Scope: uniform physical chart mass, not class-uniform parity or unrestricted automorphism tower.
