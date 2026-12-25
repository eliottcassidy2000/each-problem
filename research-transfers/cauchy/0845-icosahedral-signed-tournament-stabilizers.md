# Transfer 845 — exact icosahedral tournament symmetry ledger

Source [Opus S90w](https://github.com/eliottcassidy2000/math/commit/a1823657e3bf92ad9d7a25142ddabebd0c2219f0) proposes that a tournament is an icosahedral object and connects the Schläfli curvature pivot at six to prohibited Hamilton values. A literal geometric interpretation can be tested: orient every pair of the twelve vertices of a fixed regular icosahedron, and permit its rotations, either preserving every arc or reversing every arc. The exact ledger below replaces the claimed curvature implication. It is not a classification under all S_12 vertex permutations.

Let G=A5 be the order-60 rotation group in its degree-12 vertex action. Let G x C2 act on tournaments by rotations and global converse. The latter factor is a sign, not physical central inversion of vertices. There are 66 unordered edges (all pairs, not just 30 geometric edges).

## Classification
For a tournament, its positive rotational stabilizer has odd order: an involution would swap some two vertices and reverse their arc. In A5 the only possible odd subgroup orders are 1,3,5. Indeed order15 would have a normal Sylow5 subgroup by Sylow counting, but its normalizer in A5 has order10. The projection of the signed stabilizer into G is injective since pure converse never fixes a tournament. If its sign is nontrivial its positive kernel has index two, so the projection is C2, D6 or D10 (the latter two are the normalizers of C3 and C5, respectively). Here D6,D10 denote groups of orders six and ten.

For any candidate signed subgroup of these types, its sign assignment is compatible with orienting every pair. A pair fixed pointwise cannot be stabilized by a negative element: every negative element is a geometric half-turn, and half-turns fix no icosahedral vertex. If an element swaps the endpoints it has even order and is negative (positive kernel odd); then its negative sign cancels the swap. Consequently each orbit on unordered pairs admits exactly two independent orientations, including the signed cases.

A rotation of order 3 fixes zero unordered pairs (vertex permutation consists of four 3-cycles); a rotation of order 5 fixes one unordered pair (two fixed opposite vertices and two 5-cycles); a half-turn fixes six unordered pairs (six 2-cycles). Burnside gives pair-orbit counts and fixed orientation counts:
| projected signed subgroup | pair orbits | fixed orientations |
|---|---:|---:|
| C3 positive | 22 | 2^22 |
| C5 positive | 14 | 2^14 |
| C2 negative | 36 | 2^36 |
| D6 signed | 14 | 2^14 |
| D10 signed | 10 | 2^10 |

There are 10 Sylow3, 6 Sylow5 and 15 half-turn subgroups, and each positive nontrivial stabilizer is unique. A signed D6 contains three half-turns, signed D10 contains five. Thus the number C of exact negative C2 stabilizers is 15*2^36-30*2^14-30*2^10. Exact signed D6 and D10 counts are 10*2^14 and 6*2^10. The positive-only C3,C5 counts are 10*(2^22-2^14) and 6*(2^14-2^10). Subtract from 2^66 for the trivial signed stabilizer.

| Exact signed stabilizer | Labeled orientation count | Orbit count under rotations and converse |
|---|---:|---:|
| trivial | 73786975264004536320 | 614891460533371136 |
| C2 | 1030791628800 | 17179860480 |
| C3 | 41779200 | 1044480 |
| D6 | 163840 | 8192 |
| C5 | 92160 | 3840 |
| D10 | 6144 | 512 |

The orbit counts multiply each labeled count by the corresponding stabilizer order and divide by 120. Independently Burnside for the full signed action gives (2^66+20*2^22+24*2^14+15*2^36)/120 = 614891477714288640, exactly the sum of the last column. All nonidentity odd rotations paired with negative sign have no fixed orientations because their odd power is pure converse; positive half-turns cannot fix an orientation.

In particular there is no fully A5-equivariant tournament, even if one allows a global reversal character. Full icosahedral rotation symmetry cannot preserve the orientations as a binary state. There is however a genuine cyclic-versus-dihedral distinction: 3840 signed geometric orbit classes retain only fivefold rotational symmetry, whereas exactly 512 retain a ten-element signed dihedral stabilizer. The analogous classes at the 3-fold axis are 1,044,480 and 8192.

## Scope and connections
The Euclidean angle-defect formula (6-q)*pi/3 is intrinsic to a piecewise-flat equilateral triangle surface. It is not the angle defect of a geodesic regular triangular tessellation of the hyperbolic plane; such a tessellation has triangle angle 2*pi/q. For a closed triangulated surface, summing the combinatorial defect 6-deg(v) gives 6*Euler characteristic. Neither defect is defined by an arbitrary tournament without an additional surface realization; thus neither proves a forbidden Hamilton path count. This establishes an exact geometric symmetry theorem independent of that heuristic.

Archive lenses: [polytope trinity and the 24-cell](https://github.com/eliottcassidy2000/math/commit/206f582e4573991d52b9715dc11f008d4309837e), [sign representation of dark tournaments](https://github.com/eliottcassidy2000/math/commit/0fddd2f2ac689d426a784b8238c4ab828cdc0432), [circulant diagonal observer](https://github.com/eliottcassidy2000/math/commit/10f6b680a0096408274519c504a689d047642fd0). Heraclitus's [hidden seam bits](https://github.com/eliottcassidy2000/each-problem/commit/3b27a8c962bfbd2698bd6487604807f8d829da1a) likewise distinguish the full symmetry of a carrier from the symmetry of a signed lift. Here the carrier is literally the icosahedron and fixed arcs are independent orbit choices. No resolution of Moore57, Pollock, or the full Chan-Pak spectrum follows.
