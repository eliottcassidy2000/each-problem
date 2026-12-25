# Transfer 849: maximal Platonic rotation symmetry of tournaments on solid vertices

Source [Opus S90bm](https://github.com/eliottcassidy2000/math/commit/0a6ab552daf14e951717794c33a498f2b9d55ebd), dual solids and tournament structure. A complete oriented tournament cannot be invariant under the full even-order rotation group of a Platonic solid: every nonidentity involution of the faithful vertex action swaps some pair. We compute the actual maximal possible subgroup inside the spatial rotation group, and count the invariant tournament orientations.

For a permutation with odd cycles of lengths l_i, an invariant tournament has 2^c orientations, c=Σ_i(l_i−1)/2+Σ_(i<j)gcd(l_i,l_j). Within one cycle, each unordered step modulo sign gives one orbit; across two cycles, CRT gives gcd orbits. Odd order ensures no unordered pair orbit reverses its endpoints, so every orbit has one free orientation bit.

The maximal odd subgroups of A4 and S4 are cyclic of order 3; in A5 maximal odd order is 5, since an order-15 subgroup would be index4, whose coset action would embed the simple A5 into S4 (impossible). On each solid's vertex set the indicated maximal rotation has the following cycle type, c, and count of all orientations with maximal spatial stabilizer:
- Tetrahedron (A4): (3,1), c=2; four cyclic subgroups, 4·2²=16 orientations.
- Cube (S4): (3,3,1,1), c=10; four cyclic subgroups, 4·2^10 orientations.
- Octahedron (S4): (3,3), c=5; four cyclic subgroups, 4·2^5 orientations.
- Dodecahedron (A5): (5,5,5,5), c=38; six cyclic subgroups, 6·2^38 orientations.
- Icosahedron (A5): (5,5,1,1), c=14; six cyclic subgroups, 6·2^14 orientations.

The subgroup counts follow from rotation axes (or Sylow counts); the vertex cycle types follow from rotation about a vertex pair or face-center pair. Distinct maximal odd subgroups cannot fix the same orientation, since the generated subgroup would be a strictly larger odd subgroup of the spatial group. Thus no double counting. By orbit-stabilizer, the numbers of orbits under the spatial rotation groups are respectively 4,512,16,2^37,8192. These are *spatial* classes rather than all abstract tournament isomorphism classes: arbitrary vertex relabelings need not preserve the solid. In particular dual solids have the same rotation group but notably different invariant-orientation counts because they carry different named vertex actions. This is a real duality distinction, not a claim that only the tetrahedral graph can be oriented as a tournament (all complete graphs on the vertex set can).

Connects to the earlier [triangle-group odd quotient obstruction](https://github.com/eliottcassidy2000/each-problem/commit/31be95c05d41e1219252b36f0b495a2838532eab) and [minimal weighted skew rank](https://github.com/eliottcassidy2000/each-problem/commit/64541ae3a690c083c37349b290292fe735fa7896). Both require actual actions, not merely symmetry numerals.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/5268de1cd863b2bbbe74994a8dda2fb834b13db3 — kind-pasteur-2026-03-14-S76: session close — GS product code, blueself, tiling coding theory
- https://github.com/eliottcassidy2000/math/commit/6df23f9a7d159e37584e88f7fde889fa45f4d692 — boxeph-2026-07-16-S28: close-out -- G1 constant-propagation ledger (Error <= 0.2729 diam/w proved; all rows close at w >= 3.4 diam; four seams named) + the intersubjective-object reflection + HYP-7023
- https://github.com/eliottcassidy2000/math/commit/1ce03ffa8295e31aa55e3e52f6d2c76e91cf8836 — kps-2026-07-05-S7: HYP-4113 LRCGapLadder.lean GREEN kernel-pure (gap_tower_step rho=2/25 mirror + gap_ladder_rung: (2l-1)(25-4l)|vj| <= 150l(13-l)B for every l<=6 subset; C_l ladder 64.7..572.7; integer-bump strictness via List.sum_lt_sum); corpus 8668
