# Neutral-state palettes expose even fixed-point Euler defects
2026-12-30. Chronological transfer 746, S333 index5393.

The [archived trijection theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session333_smooth_sums_and_trijection_20261114/FUNCTIONAL_TRIJECTION_AND_ROOT_RETURNS.md) gives the criterion for binary free orientations of a rooted n-1-edge oriented carrier D to be equivariantly identified with tournaments on V minus its root. Only odd-order elements of G=Aut(D,r) need be tested. Here is the exact extension to arbitrary reversal palettes, including a neutral state.

Let P be any finite alphabet of size q>=2 with involution J (reversing an ordered pair); let f=|Fix J|. A free-pair assignment specifies p_uv in P on each ordered form of a free pair, with p_vu=J(p_uv). Compare the G-set X of these assignments on unmarked unordered pairs of V to the G-set Y of assignments on all pairs of V minus r. Marked arcs of D are fixed, not additional palette slots. Both have q^binom(n-1,2) elements.

## Exact criterion

* If f=0, X and Y are equivariantly isomorphic if and only if e(D[Fix(g)])=|Fix(g)|-1 for every odd-order g in G.
* If f>0, X and Y are equivariantly isomorphic if and only if that same equation holds for **every** g in G, without parity restriction.

Proof. For any subgroup K, classify each K-orbit of unordered free pairs as reversed if some member of the pair stabilizer swaps its two endpoints, otherwise unreversed. A K-equivariant assignment gives f choices on a reversed orbit and q choices on an unreversed one. Thus fixed cardinality is f^R q^U (with empty product one). The root is fixed and its pairs are never reversed. A marked carrier edge is likewise never reversed by an automorphism of D, since its orientation is prescribed. Therefore the reversed orbit count R is identical in X and Y. The difference of unreversed orbit counts is exactly
    U_X-U_Y = #K-orbits(V minus r) - #K-orbits(E(D)).
For f>0 the two fixed cardinalities agree iff this difference vanishes. For f=0 every even-order K contains an involution swapping two nonroot vertices; their pair cannot be marked. Both fixed counts vanish. Odd-order K cannot reverse a pair, so the same difference test holds on odd K.

By Burnside, equality of those two orbit counts for all tested subgroups is implied by equality of fixed edge and fixed nonroot vertex counts for all tested elements. The converse follows by taking cyclic groups and induction on the divisor order (all generators of a cyclic group fix the very same objects). A carrier edge is fixed as an unordered pair only if both endpoints are fixed, since its orientation prevents a swap. Hence the elementwise equality is exactly the stated Euler equation. Subgroup fixed counts determine a finite G-set, by descending induction on stabilizer orders. This completes both directions. The binary archive is the case q=2,f=0, while a three-state oriented-arc-or-neutral alphabet has q=3,f=1.

## Sharp smallest neutral obstruction: five vertices

Take D an oriented K_(2,2) from sources a,b to sinks c,d, with isolated root r. This is an oriented 4-cycle with four carrier edges. Its automorphism group is C2 x C2. For g swapping a,b alone, the fixed vertices are r,c,d, with zero marked edges. The all-element Euler requirement fails (0 != 2), but the odd-order criterion is vacuous except identity. On the free pairs of V there is one reversed orbit (ab) and four unreversed orbits: cd, ra/rb, rc, rd. On V minus r there is one reversed orbit and three unreversed orbits: cd and the two source-sink orbits. Consequently
    |X^<g>|=f q^4, |Y^<g>|=f q^3.
At q=3,f=1 these are 81 and 27, while binary orientation sets have zero fixed points on both sides. Thus adding a neutral state first exposes a genuine equivariant-chart obstruction, even though the binary chart exists.

Minimality: for n<=4 a simple n-1-edge carrier is a connected tree or (at n=4) a triangle plus isolated vertex. A root-fixed automorphism of a tree fixes a connected subtree: the path between any two fixed vertices is fixed pointwise. If the graph is a triangle plus isolated vertex, triangle orientations admit no nontrivial involution; a possible 3-rotation fixes just the isolated root, and otherwise the only action is identity. The Euler equation holds in all cases. This proves five is minimal, without assuming a functional carrier. The functional chart of the archive, with its unique successor, preserves every palette directly.

## Exact census control
For each n enumerate root=0, every n-1-subset of unordered pairs, both orientations of each selected edge, and each permutation fixing 0. For actual automorphisms compare e(D[Fix(g)]) to |Fix(g)|-1. Results (n, labeled oriented carriers, bad carriers, automorphism-tests):
    (2,2,0,2)
    (3,12,0,14)
    (4,160,0,192)
    (5,3360,66,4056).
These count oriented carriers on labeled vertices, not isomorphism classes. The proof, rather than the finite bank, gives the general criterion.

## Three nearby archived mechanisms
The [two-hub frame debt](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session333_smooth_sums_and_trijection_20261114/TWO_HUB_FRAME_DEBT.md) distinguishes legal binary assignments from the simultaneous three-choice frame, but there is no identification with this free-pair palette. The [absolute smooth rail](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session333_smooth_sums_and_trijection_20261114/ABSOLUTE_SMOOTH_RAIL.md) cancels the unwanted numerical terms in a specific host without restoring their geometry. The [34/45/69 root switch](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session333_smooth_sums_and_trijection_20261114/NUMBERS_34_45_69.md) keeps the marked root precisely because distinct future actions are possible at equal source size. The [peer exact one-hole closure](https://github.com/eliottcassidy2000/each-problem/commit/933de09b739e7abcec4abe551646dbb2bfd02818) similarly keeps the precise missing site, rather than only its count.

The criterion is for finite G-sets, not an explicit local bijection in the nonfunctional case, and not an existence proof for Chan-Pak.
