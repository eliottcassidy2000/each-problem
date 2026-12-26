# A translation-invariant triangulation of Paley-27 has the minimum genus 46

The [full affine classification](https://github.com/eliottcassidy2000/each-problem/commit/b2b271fa80e3a22813def6943a2dce5b915b4794) gives minimum genus 91 when the rotation must commute with all translations and square multipliers. Keeping just translations gives genus **46**, the absolute orientable graph-genus lower bound for the underlying K27. The tournament is unchanged; only the vertex rotations change.

## Certificate

Write the additive group as F3³. Encode (a,b,c) as a+3b+9c, with arithmetic digitwise modulo 3. Let I(t)=-t. On the 26 nonzero differences define B to cycle each of these triples in written order and fix the remaining eight differences:

```
1, 3, 8
2, 9, 19
4, 10, 25
5, 11, 26
6, 15, 24
21, 22, 23
```

Set the successor of each neighbor difference to rho=B I. This is a single 26-cycle, as can be checked from its explicit cyclic order:
```
1, 9, 18, 19, 26, 13, 5, 7, 11, 2, 3, 15, 22, 17, 23, 16, 21, 24, 12, 6, 8, 10, 20, 25, 14, 4
```
The cyclic list alone certifies the vertex-link condition.

Use this same cyclic order of differences at every vertex. The face step on a dart (x,t) is (x+t,rho(-t))=(x+t,B(t)). On a three-cycle of B, the three differences sum to zero digitwise. On a fixed point of B, three repeats of its nonzero difference also sum to zero and neither one nor two repeats do. Thus every actual face has length three. Directly the 702 darts give 234 faces. Euler gives 2−2g=27−351+234=−90. Conversely a cellular embedding of K27 has no face of length below three, so F≤234 and g≥46. A least-genus embedding can be taken cellular by capping the boundary of a regular neighborhood.

In the named Paley affine group the embedding stabilizer is precisely the translations: any preserving square multiplier must permute the eight fixed differences of B, and a nonidentity square multiplier has order 13 and acts freely on all nonzero differences. Of the 14 face orbits under translations, six are unbranched (the B triples) and eight have stabilizer 3 (the B fixed differences). The quotient has one vertex, thirteen edges and fourteen faces, hence genus zero. This is a statement about the subgroup of the named affine group, not a classification of full map symmetries.

## Archive comparisons

- [Finite-field surface link obstruction](https://github.com/eliottcassidy2000/math/blob/b381367bf6ad262b5d0e6ec7574db1e7452df0c6/05-knowledge/results/session17_prime_surfaces_20261020/independent_audit/GRAPH_GENUS_SUPPLEMENT.md#L18-L45) distinguishes Euler's lower bound from a neighbor link that is actually a single cycle. Here the 26-cycle certifies the latter.
- [Open-boundary Rule 30 wiring](https://github.com/eliottcassidy2000/math/blob/b381367bf6ad262b5d0e6ec7574db1e7452df0c6/05-knowledge/results/fermat_rule30_exact_open_boundary_genus_20261211.md#L19-L32) keeps closure in the physical graph, not merely the local direction alphabet. Here that is the sum-zero test on the three actual steps.
- [Rotation surgery and first returns](https://github.com/eliottcassidy2000/math/blob/b381367bf6ad262b5d0e6ec7574db1e7452df0c6/05-knowledge/results/cauchy_rule30_cone_single_vertex_rotation_barrier_20261211.md#L7-L13) multiplies a successor permutation to compute changed face cycles. Here the six disjoint triple operations are on translation-quotient differences, and the lift records their displacements explicitly.
